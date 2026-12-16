// JANUS-III-022: conditional classical Gaussian same-endpoint return comparator
// Node.js: node this-file.js; actual run in JS isolate.
function run(){
const k=.08617333262145;
function model(Th,Tc,r,N){
const a=Math.sqrt(Tc/Th)/Math.cosh(r),t=k*Tc,VB=[t/a,t/a],VC=[k*Th*Math.exp(2*r),k*Th*Math.exp(-2*r)],U=v=>(v[0]+v[1])/2,ds=(v,w)=>.5*Math.log(v[0]*v[1]/(w[0]*w[1])),uB=U(VB),uC=U(VC),Qh=uC-uB,dSh=ds(VC,VB),Wotto=(1-a)*Qh,QcoldOtto=-a*Qh,F=uC-uB-t*dSh;
const KC=VC.map(v=>t/v),KB=VB.map(v=>t/v);let K=KC.slice(),V=VC.slice(),w=uC-t,q=0,sigma=0,minSigma=Infinity,deltaSum=0;
for(let i=1;i<=N;i++){
let z=KC.map((v,j)=>Math.exp(Math.log(v)+i/N*(Math.log(KB[j])-Math.log(v)))),nv=z.map(v=>t/v);let dW=.5*((K[0]-z[0])*V[0]+(K[1]-z[1])*V[1]);let dQ=.5*(z[0]*(nv[0]-V[0])+z[1]*(nv[1]-V[1]));let dS=ds(nv,V);let s=dS-dQ/t;w+=dW;q+=dQ;sigma+=s;minSigma=Math.min(minSigma,s);deltaSum+=dS;V=nv;K=z;}
w+=t-uB;
return {Th,Tc,r,a,N,Qh_meV:Qh,dS_hot_kB:dSh,otto_work_meV:Wotto,otto_cold_heat_into_mode_meV:QcoldOtto,otto_cold_entropy_production_kB:-dSh-QcoldOtto/t,reversible_bound_meV:F,reference_cold_heat_into_mode_meV:q,reference_work_meV:w,reference_entropy_production_kB:sigma,min_step_entropy_production_kB:minSigma,mode_energy_residual_meV:Qh+q-w,free_energy_residual_meV:F-w-t*sigma,entropy_reset_residual_kB:dSh+deltaSum,reference_gap_meV:F-w,endpoint_cov_relative_error:Math.max(...V.map((v,j)=>Math.abs(v/VB[j]-1)))};
}
const configs=[{name:"paper_nominal",Th:10000,Tc:9500,r:.4},{name:"unsqueezed",Th:10000,Tc:9500,r:0},{name:"equilibrium_null",Th:9500,Tc:9500,r:0},{name:"same_temperature_nonthermal",Th:9500,Tc:9500,r:.4}];
const checks=[],cases=configs.map(c=>{const rows=[1,10,100,1000,10000].map(n=>model(c.Th,c.Tc,c.r,n));for(let i=0;i<rows.length;i++){const a=rows[i];checks.push(Math.abs(a.mode_energy_residual_meV)<1e-8,Math.abs(a.free_energy_residual_meV)<1e-8,Math.abs(a.entropy_reset_residual_kB)<1e-10,a.min_step_entropy_production_kB>=-1e-11,a.otto_cold_entropy_production_kB>=-1e-11,a.endpoint_cov_relative_error<1e-12,a.reference_gap_meV>=-1e-8,Math.abs(a.otto_work_meV-a.Qh_meV-a.otto_cold_heat_into_mode_meV)<1e-9);if(i>0)checks.push(a.reference_gap_meV<=rows[i-1].reference_gap_meV+1e-8);}
let b=rows.at(-1);checks.push(b.reference_gap_meV<.1);
return {name:c.name,rows};});
let b=cases[0].rows.at(-1),nullcase=cases[2].rows.at(-1),pos=cases[3].rows.at(-1);
checks.push(b.reversible_bound_meV>b.otto_work_meV,b.reference_work_meV>b.otto_work_meV,Math.abs(nullcase.reference_work_meV)<1e-9,Math.abs(nullcase.otto_work_meV)<1e-9,pos.reference_work_meV>0);
return {cases,nominal:{otto_work_meV:b.otto_work_meV,reversible_bound_meV:b.reversible_bound_meV,finite_return_meV:b.reference_work_meV,ratio_bound_to_otto:b.reversible_bound_meV/b.otto_work_meV,otto_exergy_fraction:b.otto_work_meV/b.reversible_bound_meV,cold_heat_otto_meV:b.otto_cold_heat_into_mode_meV,cold_heat_reversible_meV:b.reversible_bound_meV-b.Qh_meV,mode_entropy_change_hot_kB:b.dS_hot_kB},check_count:checks.length,passed:checks.filter(Boolean).length,pass:checks.every(Boolean)};
}
console.log(JSON.stringify(run(),null,2));
