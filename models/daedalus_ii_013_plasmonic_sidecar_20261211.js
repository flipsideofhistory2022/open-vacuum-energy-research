function run(){
 const hc=1239.8419843320026,lambda=1319,G=1000,Jsc=2.82,Voc=.21,FF=.582,P=Jsc*Voc*FF,e=P/G,E=hc/lambda,EQE=Jsc/G*E;
 // All powers per common primary aperture; intercepted spectral input S, q is absorptance of sidecar,
 // baseline b is absorptance of passive heat receiver, h is delivered electrical fraction of collected heat.
 function ledger(S,q,b,h,e,D,A){
  const rearOld=h*b*S,rearNew=e*S+h*(q-e)*S;
  return {S,q,b,h,e,D,A,rearOld,rearNew,increment:rearNew-rearOld-D-A,incrementFormula:S*((1-h)*e+h*(q-b))-D-A,sideElectric:e*S,sideHeat:(q-e)*S,sideEscaping:(1-q)*S,baselineHeat:b*S,baselineEscaping:(1-b)*S};
 }
 const S=200,primary=200,reference={S,primary,sidecarAreaPerPrimaryArea:S/G,warning:"hypothetical separated monochromatic input at measured sidecar irradiance, not solar spectrum or demonstrated routing"};
 const cases=[{name:"otherwise rejected light, no heat recovery",...ledger(S,1,0,0,e,0,0)},{name:"matched full absorber, 10% heat recovery",...ledger(S,1,1,.1,e,0,0)},{name:"0.5% less heat absorptance, 10% heat recovery",...ledger(S,.995,1,.1,e,0,0)},{name:"0.1% primary net output loss, no heat recovery",...ledger(S,1,0,0,e,.001*primary,0)}];
 let seed=13431,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),err=0,energy=0,comparison=0,positive=0;
 for(let i=0;i<1000;i++){
  const S=1+999*rand(),q=rand(),b=rand(),Th=301+300*rand(),Tc=300,h=(1-Tc/Th)*rand(),e=q*rand(),D=10*rand(),A=rand(),z=ledger(S,q,b,h,e,D,A);
  err=Math.max(err,Math.abs(z.increment-z.incrementFormula));energy=Math.max(energy,Math.abs(S-z.sideElectric-z.sideHeat-z.sideEscaping),Math.abs(S-z.baselineHeat-z.baselineEscaping));
  const passive=ledger(S,q,q,h,0,D,A),active=ledger(S,q,q,h,e,D,A);comparison=Math.max(comparison,Math.abs(active.increment-passive.increment-(1-h)*e*S));
  positive=Math.max(positive,active.rearNew-q*S);
 }
 if(Math.max(err,energy,comparison,positive)>1e-10)throw Error("ledger");
 return {source_inputs:{lambda_nm:lambda,incident_W_m2:G,Jsc_A_m2:Jsc,Voc_V:Voc,fill_factor:FF,reported_rounded_efficiency:.00034,derived_P_W_m2:P,derived_efficiency:e,derived_E_eV:E,derived_short_circuit_EQE:EQE,loaded_energy_per_incident_photon_eV:e*E,warning:"rounded reported JV parameters, not raw trajectory"},reference,cases,max_primary_net_loss_fraction_no_heat:e*S/primary,max_primary_net_loss_fraction_matched_heat:.9*e*S/primary,max_absorptance_deficit_vs_matched_full_thermal_receiver:.9*e/.1,alternative_same_wavelength_EQE_point8_required_Voc_times_FF_V:e*E/.8,checks:{cases:1000,max_ledger_identity_error_W_m2:err,max_energy_residual_W_m2:energy,max_passive_absorber_comparison_error_W_m2:comparison,max_energy_bound_excess:positive,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
