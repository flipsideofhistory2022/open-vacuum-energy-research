function run(){
 function model(f,u,k){
  const s=1-f+f/u,m=1-f+f*k/u,t=1-f+f*u,n=1-f+f*k;
  const jS=m/(2*s),eD=1-jS,eW=(k-jS)/u,eP=n/(2*t);
  const ps=m*m/s,pp=n*n/t,pi=1-f+f*k*k/u;
  return {f,u,k,series:ps,parallel:pp,ideal_independent:pi,series_current:jS,series_local_fields:[eD,eW],parallel_field:eP,series_source_work:4*((1-f)*eD+f*k*eW),series_joule:4*((1-f)*eD*eD+f*u*eW*eW),parallel_source_work:4*n*eP,parallel_joule:4*t*eP*eP,threshold_series:u*(Math.sqrt(s)-(1-f))/f,threshold_parallel:(Math.sqrt(t)-(1-f))/f,threshold_independent:Math.sqrt(u)};
 }
 const f=.0125,u=10,example=[1,2,4,6,10].map(k=>model(f,u,k)),sample=[{geometry:"electrodes parallel to walls",V:33,I:330e-12},{geometry:"electrodes perpendicular to walls",V:7,I:100e-12}].map(q=>({...q,R_ohm:q.V/q.I,linear_P_W:q.V*q.I/4}));
 const area=80e-6*300e-6,irradiance=55*1e4;
 let seed=48003,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),maxUpper=0,maxLedger=0,maxNoSourceGain=0,maxThresholdError=0;
 for(let i=0;i<1000;i++){const f=.001+.998*rand(),u=1+99*rand(),k=.05+30*rand(),z=model(f,u,k);
  maxUpper=Math.max(maxUpper,z.series-z.ideal_independent,z.parallel-z.ideal_independent);
  maxLedger=Math.max(maxLedger,Math.abs(z.series_source_work-z.series_joule-z.series),Math.abs(z.parallel_source_work-z.parallel_joule-z.parallel));
  const q=model(f,u,1);maxNoSourceGain=Math.max(maxNoSourceGain,q.series-1,q.parallel-1,q.ideal_independent-1);
  maxThresholdError=Math.max(maxThresholdError,Math.abs(model(f,u,z.threshold_series).series-1),Math.abs(model(f,u,z.threshold_parallel).parallel-1));
 }
 if(Math.max(maxUpper,maxLedger,maxNoSourceGain,maxThresholdError)>1e-9)throw Error("validation");
 return{source_reported_endpoints:sample,aperture_assumption:{gap_m:80e-6,electrode_length_m:300e-6,area_m2:area,laser_irradiance_W_m2:irradiance,conditional_incident_W:area*irradiance,conditional_linear_efficiency:sample[0].linear_P_W/(area*irradiance),conditional_linear_power_density_W_m2:sample[0].linear_P_W/area,warning:"linear IV proxy; uniform gap illumination assumed, no raw measured MPP or area-integrated optical flux"},example,checks:{cases:1000,max_independent_bound_excess:maxUpper,max_ledger_residual:maxLedger,max_conductivity_only_gain:maxNoSourceGain,max_threshold_residual:maxThresholdError,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
