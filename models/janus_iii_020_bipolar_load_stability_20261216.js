// JANUS-III-020: conditional load-line nonidentifiability; no empirical fit.
// Node.js: node <this file>
// Scaled voltage sqrt(24 fW * 1 MOhm), time C/(1 uS), energy C Vstar^2.
function run(){
const D=1/3, models=[.05,5].map(g=>{const L=g+1,c=L+2*D+2*Math.sqrt(D*(L+D)),b=c+L;return {g,b,c,fold:b*b/(4*c)-g,seed:Math.sqrt(L/c)}});
function integrate(m,lambda,v0,equil=false,dt=.002,T=50){
const {g,b,c}=m,eta=.5*(1-.03/.35),rhs=([v])=>{const j=g*v-(equil?0:b)*v**3+c*v**5,pj=v*j,src=Math.max(0,-pj),loss=Math.max(0,pj),heat=src/eta;return [-(j+lambda*v),heat,lambda*v*v,heat-src+loss]};
let y=[v0,0,0,0];const add=(a,b,s)=>a.map((v,i)=>v+s*b[i]);for(let k=0;k<Math.round(T/dt);k++){const a=rhs(y),b1=rhs(add(y,a,dt/2)),c1=rhs(add(y,b1,dt/2)),d=rhs(add(y,c1,dt));y=y.map((v,i)=>v+dt*(a[i]+2*b1[i]+2*c1[i]+d[i])/6)}
let [v,heat,load,cold]=y;return {v0,v,heat,load,cold,residual:.5*v0*v0+heat-load-cold-.5*v*v};
}
let cases=models.map(m=>{let p=m.seed;let specs=[["zero",1,0,false],["below",1,p*.95,false],["above",1,p*1.05,false],["negative",1,-p*1.05,false],["low_load_resistance",2,p*1.05,false],["equilibrium_control",1,p*1.05,true]];
let runs=specs.map(([name,l,v,e])=>{let r=integrate(m,l,v,e),fine=integrate(m,l,v,e,.001);return {name,lambda:l,equilibrium_control:e,...r,refinement_max_delta:Math.max(...["v","heat","load","cold"].map(k=>Math.abs(r[k]-fine[k])))}});
return {...m,seed_uV:m.seed*Math.sqrt(24e-15*1e6)*1e6,initial_seed_energy_per_F_J:.5*m.seed*m.seed*24e-15*1e6,upper_branch_1M_power_fW:24,zero_slope:m.g+1,upper_branch_slope:2*(m.c-(m.g+1)),runs};});
let checks=cases.flatMap(m=>{const z=Object.fromEntries(m.runs.map(r=>[r.name,r]));return [Math.abs(m.fold-4/3)<1e-12,m.upper_branch_slope>0,Math.abs(z.zero.v)<1e-9,Math.abs(z.below.v)<1e-9,Math.abs(z.above.v-1)<1e-6,Math.abs(z.negative.v+1)<1e-6,Math.abs(z.low_load_resistance.v)<1e-9,Math.abs(z.equilibrium_control.v)<1e-9,z.above.heat>z.above.load,z.equilibrium_control.heat===0,...m.runs.map(r=>Math.abs(r.residual)<1e-7&&r.refinement_max_delta<1e-6)]});
checks.push(cases[1].seed-cases[0].seed>.1);
return {model:"Synthetic odd current polynomial; not fit to experiment",Vstar_uV:Math.sqrt(24e-15*1e6)*1e6,nominal_fold_R_MOhm:.75,normalized_time_horizon:50,dt:.002,thermal_efficiency_assumed:.5*(1-.03/.35),cases,checks_passed:checks.filter(Boolean).length,checks_total:checks.length,pass:checks.every(Boolean)};
}
console.log(JSON.stringify(run(),null,2));
