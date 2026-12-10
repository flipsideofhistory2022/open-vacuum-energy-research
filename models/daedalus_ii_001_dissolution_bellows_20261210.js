function benchmark(){
 const R=8.314462618,T=298.15,rho=1000,p0=1e5,V=.001,P=1000,period=86400,omega=2*Math.PI/period,C0=V/p0;
 const alpha=h=>R*T*rho*h/1e5, threshold=1e5/(R*T*rho);
 function calc(h,f,z,B){
  const a=alpha(h),u=1-f+f*a/(1+z*z),v=f*a*z/(1+z*z),m=Math.hypot(u,v),b=B??1/m,den=(1+b*v)**2+(b*u)**2;
  return {u,v,m,b,load:Math.PI*P*P*C0*b*m*m/den,loss:Math.PI*P*P*C0*v/den,den};
 }
 const baseline=calc(.034,0,0),rows=[];
 for(const h of [.034,.035,.045])for(const z of [0,.1,1,10]){const q=calc(h,.5,z);rows.push({H_mol_kg_bar:h,alpha:alpha(h),omega_tau:z,W_load_J:q.load,mean_ideal_load_uW:q.load/period*1e6,ratio:q.load/baseline.load,W_internal_J:q.loss});}
 let seed=9812,rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32),maxLedger=0,maxGridExcess=0,maxBoundExcess=0,maxQuadrature=0;
 for(let i=0;i<1000;i++){
  const h=.005+.08*rand(),f=.95*rand(),z=10**(-3+6*rand()),q=calc(h,f,z);
  for(let k=-30;k<=30;k++){const t=calc(h,f,z,q.b*10**(k/10));maxGridExcess=Math.max(maxGridExcess,t.load-q.load);}
  const bound=baseline.load*(1-f+f*alpha(h));maxBoundExcess=Math.max(maxBoundExcess,q.load-bound);
  if(alpha(h)<=1&&q.load>baseline.load+1e-12)throw Error("gas comparator");
  const ar=1+q.b*q.v,ai=q.b*q.u,pr=ar/q.den,pi=-ai/q.den,xr=q.u*pr+q.v*pi,xi=q.u*pi-q.v*pr;
  let ext=0,load=0,internal=0;const N=256;
  for(let k=0;k<N;k++){const t=2*Math.PI*(k+.5)/N,cs=Math.cos(t),sn=Math.sin(t),vel=omega*C0*P*(-xr*sn-xi*cs),pin=P*(pr*cs-pi*sn);ext+=P*cs*vel*period/N;load+=q.b/(omega*C0)*vel*vel*period/N;internal+=pin*vel*period/N;}
  maxLedger=Math.max(maxLedger,Math.abs(ext-load-internal));maxQuadrature=Math.max(maxQuadrature,Math.abs(load-q.load),Math.abs(internal-q.loss));
 }
 if(maxLedger>1e-12||maxQuadrature>1e-12||maxGridExcess>1e-12||maxBoundExcess>1e-12)throw Error("acceptance");
 return {inputs:{T_K:T,rho_assumed_kg_m3:rho,p0_Pa:p0,V_m3:V,pressure_peak_Pa:P,period_s:period},threshold_mol_kg_bar:threshold,baseline:{W_J:baseline.load,mean_ideal_load_uW:baseline.load/period*1e6},rows,checks:{cases:1000,load_grid_points:61000,quadrature_points_per_case:256,max_ledger_residual_J:maxLedger,max_quadrature_residual_J:maxQuadrature,max_grid_excess_J:maxGridExcess,max_bound_excess_J:maxBoundExcess,constant_pressure_control_J:0,status:"PASS"}};
}
process.stdout.write(JSON.stringify(benchmark(),null,2)+"\n");
