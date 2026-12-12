function verify(a){
let checks=0,maxerr=0;const ck=(v,m)=>{checks++;if(!v)throw Error(m)},near=(x,y)=>{const e=Math.abs(x-y)/Math.max(1e-30,Math.abs(x),Math.abs(y));maxerr=Math.max(maxerr,e);ck(e<1e-10,"relative discrepancy "+x+" "+y)};
const hbar=1.054571817e-34,c=299792458,eps=8.8541878128e-12;
// Dimensionless normalized local independent patch model: gap unit 200 nm,
// voltage unit 1 mV. Equal areas, all regions fixed potential.
function fit(reg,n){
 const w=reg.map(q=>q.area/q.gap**n),W=w.reduce((s,v)=>s+v,0),p=w.map(v=>v/W),mu=p.reduce((s,v,i)=>s+v*reg[i].u,0);
 const var0=p.reduce((s,v,i)=>s+v*(reg[i].u-mu)**2,0);
 const val=V=>reg.reduce((s,q,i)=>s+w[i]*(V-q.u)**2,0);
 return {p,W,mu,var0,S:W*var0,val};
}
const reg=a.regions.map(q=>({area:1,gap:q.gap/2e-7,u:q.voltage*1000}));const F=fit(reg,2),G=fit(reg,3);
near(F.mu/1000,a.mismatch.force_vertex_V);near(G.mu/1000,a.mismatch.gradient_vertex_V);near(F.val(G.mu)/F.S,a.mismatch.force_residual_ratio_at_gradient_vertex);near(G.val(F.mu)/G.S,a.mismatch.gradient_residual_ratio_at_force_vertex);
const spheres=a.sphere.map(z=>{const d=z.d_m,R=z.R_m,v=z.illustrative_bias_error_V;const Fc=Math.PI**3*hbar*c*R/(360*d**3),Gc=3*Fc/d,Fe=Math.PI*eps*R*v*v/d,Ge=Fe/d;
for(const [x,y] of [[Fc,z.ideal_Casimir_force_N],[Gc,z.ideal_Casimir_gradient_N_m],[Fe,z.uniform_bias_extra_force_N],[Ge,z.uniform_bias_extra_gradient_N_m],[Fe/Fc,z.force_fraction],[Ge/Gc,z.gradient_fraction],[Math.sqrt(.01*Gc*d*d/(Math.PI*eps*R)),z.bias_for_1pct_ideal_gradient_V]])near(x,y);
return {R_m:R,d_m:d,ideal_force_N:Fc,ideal_gradient_N_m:Gc,uniform_bias_example_V:v,uniform_gradient_fraction:Ge/Gc};
});
// Exact equality of both vertices for symmetric +/-u pairs at each gap.
// Arbitrary amplitude shows vertex agreement has no finite residual upper bound
// without independently bounded potentials. No actual large voltage claimed.
const identical=[0,1,10,30].map(u=>{const s=[{area:1,gap:1,u:-u},{area:1,gap:1,u},{area:1,gap:2,u:-u},{area:1,gap:2,u}];
const f=fit(s,2),g=fit(s,3);ck(Math.abs(f.mu)<1e-13&&Math.abs(g.mu)<1e-13,"shared vertex");near(f.var0||1,u*u||1);near(g.var0||1,u*u||1);
return {patch_amplitude_mV:u,force_vertex_mV:f.mu,gradient_vertex_mV:g.mu,force_weighted_rms_mV:Math.sqrt(f.var0),gradient_weighted_rms_mV:Math.sqrt(g.var0),force_normalized_residual:f.S,gradient_normalized_residual:g.S};});
// Difference between distinct weighted vertices gives LOWER bound on residual,
// when vertices measured with common absolute reference and weights known.
function bound(f,g){
const delta=g.mu-f.mu,chi=g.p.reduce((s,v,i)=>s+(v-f.p[i])**2/f.p[i],0);
return {delta,chi,lower_variance:chi===0?null:delta**2/chi,actual_variance:f.var0};
}
const bF=bound(F,G),bG=bound(G,F);near(bF.lower_variance,F.var0);near(bG.lower_variance,G.var0);
let seed=4313;const rng=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
let strict=0;
for(let i=0;i<250;i++){
 const p=Array.from({length:5},()=>({gap:.5+4*rng(),area:.1+2*rng(),u:40*rng()-20}));
 const f=fit(p,2),g=fit(p,3);
 for(const q of [bound(f,g),bound(g,f)]){ck(q.lower_variance<=q.actual_variance+1e-10,"Cauchy bound");if(q.lower_variance<q.actual_variance-1e-8)strict++}
 const V=40*rng()-20;
 near(f.val(V),f.S+f.W*(V-f.mu)**2);near(g.val(V),g.S+g.W*(V-g.mu)**2);
}
return {status:"PASS_SCOPED",checks,max_relative_archive_or_identity_error:maxerr,spheres,original_two_region:{force_vertex_mV:F.mu,gradient_vertex_mV:G.mu,force_residual_ratio:F.val(G.mu)/F.S,gradient_residual_ratio:G.val(F.mu)/G.S,force_variance_mV2:F.var0,gradient_variance_mV2:G.var0,force_lower_bound:bF,gradient_lower_bound:bG},identical_vertex_counterexamples:identical,strict_random_bound_cases:strict,physical_status:"HOLD",scope:"local independent parallel-region model; uniform residual ideal PFA; not measured patch maps, force, or CAV-G0 electrical output"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2))}
