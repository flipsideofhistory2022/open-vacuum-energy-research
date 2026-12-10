/* DAEDALUS-034: node models/daedalus_034_phase_contact_potential_20261210.js */
function run(){
 const o=[],log=(...a)=>o.push(a.join(" ")),f=x=>x.toPrecision(10),eps0=8.8541878128e-12,A=1e-4,t=100e-9,rho=4570,L=30000,a=.18,b=.15;
 const Q=2*A*t*rho*L, ratio=(a+b)**2/(a*a+b*b);
 log("electrode_area_m2_each",A,"assumed_film_m",t,"assumed_density_kg_m3",rho,"separate_powder_latent_J_kg",L,"latent_heat_proxy_J",f(Q),"opposite_shifts_V",a,b,"simultaneous_gain",f(ratio));
 for(let d of [1e-6,100e-9,10e-9,1e-9]){
  let C=eps0*A/d,W=C*(a+b)**2,base=C*(a*a+b*b);
  log("vacuum_equivalent_gap_m",d,"C_F",f(C),"pair_J_cycle",f(W),"two_reference_J_cycle",f(base),"latent_only_efficiency_pct",f(100*W/Q),"illustrative_1Hz_W",f(W));
 }
 for(let eta of [.0001,.001,.01])log("target_fraction",eta,"required_C_F",f(eta*Q/(a+b)**2),"required_C_per_m2_F",f(eta*Q/(a+b)**2/A),"equivalent_vacuum_gap_m",f(eps0*A*(a+b)**2/(eta*Q)));
 for(let x of [0,.1,.5,1,2,5,10])log("step_delay_over_RC",x,"isolated_stroke_pair_to_reference",f(1+2*a*b/(a*a+b*b)*Math.exp(-x)));
 let seed=347,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
 // independent integration of two abrupt same-direction steps, exact exponential propagation
 for(let i=0;i<10000;i++){
  let a=rand(),b=rand(),x=10*rand(),C=1+rand(),u=a,heat1=.5*C*u*u*(-Math.expm1(-2*x));u*=Math.exp(-x);u+=b;let heat2=.5*C*u*u;
  let exact=.5*C*(a*a+b*b+2*a*b*Math.exp(-x));err=Math.max(err,Math.abs(heat1+heat2-exact));if(exact>.5*C*(a+b)**2+1e-12||exact<.5*C*(a*a+b*b)-1e-12)throw Error("ledger");
 }
 log("random_step_energy_checks",10000,"maximum_abs_residual_normalized_J",f(err));return o.join("\n")+"\n";
}
process.stdout.write(run());
