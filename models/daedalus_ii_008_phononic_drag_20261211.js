function run(){
 function power(z,u,m){return 4*z*u*m/((1+m)*(1+u)+z*u)**2;}
 function load(z,u){const m=1+z*u/(1+u);return {m,p:power(z,u,m)};}
 function both(z){const u=1/Math.sqrt(1+z);return {u,...load(z,u),closed:z/(1+Math.sqrt(1+z))**2};}
 function fixed(z,u,p,k){return load(z*p/k,k*u).p;}
 function threshold(z,u,k){return (1+k*u)**2/((1+u)**2+z*u*u*(1-k));}
 const z=.1,k=.79,d=.34,base=both(z);
 const cases=[0,.5,.7,1].map(retention=>{const p=(1-d+d*retention)**2,zz=z*p/k,q=both(zz);return {drag_retention:retention,power_factor_retention:p,zT:zz,normalized_max_power:q.p,optimized_power_ratio:q.p/base.p,optimal_contact_ratio:q.u,optimal_load_ratio:q.m};});
 let seed=8721,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),mxLoad=0,mxGeom=0,mxClosed=0,mxThreshold=0,minEntropy=Infinity,mxEnergy=0,mxEntropyResidual=0;
 for(let i=0;i<1000;i++){
  const z=.001+5*rand(),u=.01+10*rand(),k=.1+.9*rand(),p=threshold(z,u,k),q=load(z,u),b=both(z);
  mxClosed=Math.max(mxClosed,Math.abs(b.p-b.closed));mxThreshold=Math.max(mxThreshold,Math.abs(fixed(z,u,p,k)-q.p));
  for(let j=0;j<101;j++){let m=Math.exp(-5+j*.1),g=Math.exp(-5+j*.1);mxLoad=Math.max(mxLoad,power(z,u,m)-q.p);mxGeom=Math.max(mxGeom,load(z,g).p-b.p);}
  const T=1,delta=.001,R=1,K=u,S=Math.sqrt(z*u),m=q.m,RL=m*R,dev=delta/(1+K+T*S*S/(R+RL)),I=S*dev/(R+RL),Q=K*dev+T*S*I,P=I*I*RL;
  const Qh=Q+P/2,Qc=Q-P/2;mxEnergy=Math.max(mxEnergy,Math.abs(Qh-Qc-P));minEntropy=Math.min(minEntropy,Q*delta-P);
  mxEntropyResidual=Math.max(mxEntropyResidual,Math.abs(Q*delta-P-(Q*Q+K*dev*dev+I*I*R)));
 }
 if(Math.max(mxLoad,mxGeom,mxClosed,mxThreshold,mxEnergy,mxEntropyResidual)>1e-12||minEntropy<0)throw Error("validation");
 return {inputs:{baseline_zT:z,assumed_thermal_conductance_retention:k,assumed_drag_fraction:d,electrical_conductivity_retention:1,warning:"21% thermal conductivity change and 34% drag fraction are separate experimental systems, combined only as illustrative stress test"},baseline:base,cases,geometry_optimized_drag_retention_threshold:(Math.sqrt(k)-(1-d))/d,fixed_geometry:[.01,.1,1,10].map(u=>({baseline_contact_ratio:u,required_power_factor_retention:threshold(z,u,k),fixed_geometry_power_ratio_if_full_PF:fixed(z,u,1,k)/load(z,u).p})),checks:{seeded_cases:1000,load_grid_comparisons:101000,geometry_grid_comparisons:101000,max_load_grid_excess:mxLoad,max_geometry_grid_excess:mxGeom,max_closed_form_error:mxClosed,max_fixed_threshold_error:mxThreshold,max_second_order_energy_residual:mxEnergy,min_leading_order_entropy_normalized:minEntropy,max_entropy_decomposition_residual:mxEntropyResidual,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
