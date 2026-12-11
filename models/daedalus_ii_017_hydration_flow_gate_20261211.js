function run(){
 const R=8.31446261815324,F=96485.33212,M=.01801528,T=298.15,aH=.8,aL=.3,X=R*T*Math.log(aH/aL),v=X/F;
 const benchmark=[{name:"Nafion 117 room-temperature reported coefficient",d:.99},{name:"Tokuyama A201 room-temperature reported coefficient",d:.61},{name:"Nafion saturated-vapor reported transport number; not 30–80% calibration",d:1.4},{name:"D018 conditional 100 mV target",d:.1/v}].map(q=>({...q,linear_Voc_V:q.d*v,ideal_matched_max_power_voltage_V:q.d*v/2}));
 function opt(G,d,K,X,Jcap){const leak=K*X;if(Jcap<leak)return null;let j=Math.min(G*d*X/2,(Jcap-leak)/d),w=d*X-j/G,J=d*j+leak,P=w*j;return {j,w,J,P,entropy_W:X*J-P,eta:J>0?P/(X*J):null}}
 const d0=.99,d1=.1/v,ratio=d1/d0,sameG=ratio**2,waterCap=1e-6;
 const fixedBudget=[d0,d1].map(d=>({d,...opt(2*waterCap/(d*d*X),d,0,X,waterCap)}));
 let seed=77519,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),maxResidual=0,maxGridExcess=0,maxExergyExcess=0,minDiss=Infinity;
 for(let i=0;i<1000;i++){
  let G=.001+rand(),d=.05+5*rand(),K=rand(),X=.1+10*rand(),Jcap=K*X+rand()*G*d*d*X;let q=opt(G,d,K,X,Jcap);
  maxResidual=Math.max(maxResidual,Math.abs(q.entropy_W-(q.j*q.j/G+K*X*X)));minDiss=Math.min(minDiss,q.entropy_W);
  maxExergyExcess=Math.max(maxExergyExcess,q.P-X*q.J);
  const jmax=Math.min(G*d*X,(Jcap-K*X)/d);for(let k=0;k<=200;k++){let j=jmax*k/200;maxGridExcess=Math.max(maxGridExcess,j*(d*X-j/G)-q.P)}
 }
 if(Math.max(maxResidual,maxGridExcess,maxExergyExcess)>1e-9||minDiss<0)throw Error("validation");
 return {T_K:T,relative_humidity:[aL,aH],water_affinity_J_mol:X,water_exergy_J_kg:X/M,volts_per_unit_coupling:v,benchmark,conditional_coupling_ratio:ratio,same_G_no_leak_power_and_water_throughput_ratio:sameG,min_water_g_per_h_per_W:3600*M*1000/X,ideal_matched_load_water_g_per_h_per_W:7200*M*1000/X,fixed_water_budget_examples:fixedBudget,checks:{cases:1000,grid_comparisons:201000,max_entropy_identity_residual:maxResidual,max_grid_excess:maxGridExcess,max_exergy_excess:maxExergyExcess,min_dissipation:minDiss,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
