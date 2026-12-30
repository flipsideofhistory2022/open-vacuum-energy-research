// THEO-VIII-004 / ORIGIN-01: deterministic CSL mass/coherence bound (theory only).
// Run: node models/theo_viii_004_csl_noise_heating_20261230.cjs
"use strict";
function run() {
  const hbar=1.054571817e-34, m0=1.66053906660e-27, rc=1e-7;
  const lambda=3.3e-11, lambdaGRW=1e-17, target=100;
  const coefficient=3*hbar*hbar/(4*m0*m0*rc*rc);
  const power=(mass,rate)=>mass*rate*coefficient;
  const kernel=d=>Math.exp(-d*d/4)*(1-d*d/6);
  const sinc=x=>x===0?1:Math.sin(x)/x;
  function quadrature(d,n) {
    const dx=12/n; let sum=0;
    for(let i=0;i<=n;i++){
      const x=i*dx;
      sum+=(i===0||i===n?1:i%2?4:2)*x**4*Math.exp(-x*x)*sinc(x*d);
    }
    return sum*dx/3/(3*Math.sqrt(Math.PI)/8);
  }
  const checks=[];
  function check(name,good){checks.push({name,pass:Boolean(good)});if(!good)throw Error(name)}
  const cases=[0,0.1,1,Math.sqrt(6),Math.sqrt(10),10].map(d=>{
    const analytic=kernel(d), coarse=quadrature(d,2048), fine=quadrature(d,4096);
    check("kernel integral "+d,Math.abs(fine-analytic)<1e-11);
    check("quadrature refinement "+d,Math.abs(fine-coarse)<1e-11);
    return {d_over_rc:d,kernel:analytic,quadrature_2048:coarse,quadrature_4096:fine,
      equal_pair_com_fraction:(1+analytic)/2};
  });
  function fraction(weights,positions,k=kernel) {
    const M=weights.reduce((a,b)=>a+b,0); let s=0;
    for(let i=0;i<weights.length;i++) for(let j=0;j<weights.length;j++) {
      const d=Math.hypot(...positions[i].map((x,l)=>x-positions[j][l]));
      s+=weights[i]*weights[j]*k(d);
    }
    return s/(M*M);
  }
  const geometries=[
    {name:"one particle",w:[1],p:[[0,0,0]]},
    {name:"coincident unequal masses (formal limit)",w:[1,2,3],p:[[0,0,0],[0,0,0],[0,0,0]]},
    {name:"near pair",w:[1,1],p:[[0,0,0],[0.1,0,0]]},
    {name:"negative cross-term pair",w:[1,1],p:[[0,0,0],[Math.sqrt(10),0,0]]},
    {name:"distant equal triple",w:[1,1,1],p:[[0,0,0],[10,0,0],[0,10,0]]},
    {name:"asymmetric 3D cluster",w:[1,3,7,2],p:[[0,0,0],[0.9,1.1,0],[2.4,-1.2,1.4],[3,3,3]]}
  ].map(({name,w,p})=>{
    const analytic=fraction(w,p), numeric=fraction(w,p,d=>quadrature(d,4096));
    check(name+" analytic vs quadrature",Math.abs(analytic-numeric)<1e-11);
    check(name+" COM fraction in [0,1]",analytic>=-1e-12&&analytic<=1+1e-12);
    return {name,weights:w,positions_over_rc:p,com_fraction:analytic,quadrature_fraction:numeric,
      other_kinetic_fraction:1-analytic};
  });
  check("zero collapse rate",power(1,0)===0);
  check("zero mass",power(0,lambda)===0);
  check("linear mass doubling",power(2,lambda)===2*power(1,lambda));
  check("coincident limit",Math.abs(geometries[1].com_fraction-1)<1e-12);
  check("distant triple limit",Math.abs(geometries[4].com_fraction-1/3)<1e-9);
  check("cross-term sign above sqrt(6)",kernel(Math.sqrt(10))<0);
  check("target mass identity",Math.abs(power(target/power(1,lambda),lambda)-target)<1e-12);
  return {iteration:"THEO-VIII-004",scope:"ORIGIN-01 / CSL01",model:"white, mass-proportional non-dissipative CSL; fixed rC",
    constants:{hbar_J_s:hbar,reference_mass_kg:m0,rc_m:rc,lambda_review_upper_s_inverse:lambda,
    lambda_GRW_s_inverse:lambdaGRW,target_W:target},
    coefficient_J_per_kg:coefficient,
    upper_W_per_kg:power(1,lambda),GRW_W_per_kg:power(1,lambdaGRW),
    ideal_mass_for_100W_at_review_bound_kg:target/power(1,lambda),
    ideal_mass_for_100W_at_GRW_kg:target/power(1,lambdaGRW),
    cases,geometries,checks_passed:checks.filter(c=>c.pass).length,checks_total:checks.length,checks};
}
console.log(JSON.stringify(run(),null,2));
