/* DAEDALUS-009: node models/daedalus_009_bulk_spin_gate_20261209.js */
function run(){
 const out=[],log=(...x)=>out.push(x.join(" ")),f=x=>x.toPrecision(9);
 const S=14.8e-9,sigma=2310,k=1.87,PF=S*S*sigma,D=20,A=1e-4,qmax=15000;
 const p=(t,r,qcap=qmax,fac=1)=>{let q=Math.min(qcap,D/(r+t/k)),w=fac*fac*PF*t*(q/k)**2/4;return {q,w,eta:w/q,v:S*fac*q/k*.01}};
 const opt=(r,qcap=qmax)=>k*Math.max(r,D/qcap-r);
 log("PF_W_mK2",f(PF),"zT_at_300K",f(PF*300/k));
 for(const r of [0,.0001,.0005,.001,.002,.005]){
  const t=opt(r),z=p(t,r);log("contact_m2K_W",r,"topt_mm",f(t*1000),"flux_W_m2",f(z.q),"power_W_m2",f(z.w),"1cm2_W",f(z.w*A),"voltage_V",f(z.v),"eta",f(z.eta),"aligned_3xS_W_m2",f(z.w*9),"required_S_for_1W_m2_V_K",f(S/Math.sqrt(z.w)));
 }
 for(const t of [.0001,.001,.002,.005,.01,.02,.05]){
  const q=qmax,z=p(t,.0005);log("thick_mm",f(t*1e3),"fixed_flux_P_W_m2",f(PF*t*(q/k)**2/4),"required_deltaT_K",f(q*(.0005+t/k)),"limited_P_W_m2",f(z.w),"limited_flux_W_m2",f(z.q));
 }
 let seed=123,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),checks=0,entropy=Infinity;
 for(let j=0;j<1000;j++){
  let r=10**(-6+4*rand()),q=10**(2+3*rand()),t=opt(r,q),z=p(t,r,q);
  for(let a=-50;a<=50;a++){let zz=p(t*10**(a/10),r,q);if(zz.w>z.w*(1+1e-12))throw Error("opt");checks++;}
  let ent=(z.q-z.w)/290-z.q/310;entropy=Math.min(entropy,ent);if(ent<0)throw Error("entropy");
 }
 // Sample isotropic normals, verify projection factor and max bound.
 let mean=0,max=0;for(let j=0;j<100000;j++){let x=2*rand()-1;mean+=x*x/100000;max=Math.max(max,x*x);}
 log("random_optimum_grid_checks",checks,"min_entropy_W_m2_K",f(entropy),"orientation_MC_mean_nx2",f(mean),"max",f(max));
 return out.join("\n")+"\n";
}
process.stdout.write(run());
