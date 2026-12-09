/* DAEDALUS-024: node models/daedalus_024_thermal_bridge_20261209.js */
function run(){
 const o=[],log=(...a)=>o.push(a.join(" ")),f=x=>x.toPrecision(9),Th=363,Tc=278,lo=283,hi=333,Tcurie=292,guard=1,delta=hi-lo,lim=(Tcurie-guard-lo)/(delta/2),zmax=-Math.log(1-lim)/2;
 function model(r,z){
  const u=delta/2*(-Math.expm1(-2*z)),a=lo+u,b=hi-u,heat=Math.log((Th-a)/(Th-hi)),cool=Math.log((b-Tc)/(lo-Tc)),dwell=z/r,period=dwell+Math.max(heat,cool);
  return{u,heat,cool,dwell,period,heatSaved:u/delta,entropy:C=>C*Math.log(a*b/(lo*hi))};
 }
 const base=model(1,0);log("reservoir_K",Th,Tc,"assumed_core_endpoints_K",lo,hi,"reported_Curie_K",Tcurie,"guard_K",guard,"base_half_period_C_over_G",f(base.period),"regen_max_z",f(zmax),"max_preheat_K",f(model(1,zmax).u),"max_sensible_heat_saving_pct",f(100*model(1,zmax).heatSaved),"small_dwell_speed_threshold_Gregen_over_G",f((hi-Tc)/delta));
 for(const r of [.5,1,1.1,1.25,2,5,10]){
 let best={period:Infinity};for(let i=0;i<=1000;i++){let z=zmax*i/1000,q=model(r,z);if(q.period<best.period)best={z,...q};}
 let q=model(r,zmax);
 log("conductance_ratio",r,"best_z",f(best.z),"best_half_period",f(best.period),"cycle_rate_gain",f(base.period/best.period),"sensible_heat_saving_pct",f(100*best.heatSaved),"full_guard_heat_saving_pct",f(100*q.heatSaved),"full_guard_cycle_rate_gain",f(base.period/q.period),"max_electrical_work_loss_fraction_for_equal_power",f(1-best.period/base.period),"regen_entropy_per_C",f(best.entropy(1)));
 }
 let seed=121,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
 for(let i=0;i<10000;i++){let r=.01+10*rand(),z=zmax*rand(),q=model(r,z);err=Math.max(err,Math.abs((lo+q.u)+(hi-q.u)-lo-hi));if(q.entropy(1)<-1e-12||lo+q.u>Tcurie-guard+1e-10||q.heatSaved<0||q.period<=0)throw Error("ledger");}
 log("random_heat_exchange_checks",10000,"max_temperature_sum_error_K",f(err));
 return o.join("\n")+"\n";
}
process.stdout.write(run());
