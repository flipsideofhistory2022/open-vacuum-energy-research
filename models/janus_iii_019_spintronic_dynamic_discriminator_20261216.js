// JANUS-III-019 synthetic low-signal transfer identifiability; not experimental data.
function run(){
 const checks=[];const check=(v,n)=>{if(!v)throw Error(n);checks.push(n)};
 function resp(A,tau,w){const x=w*tau;return {re:1-A+A/(1+x*x),im:-A*x/(1+x*x)}}
 function inverse(H0,re,im,w){const D=H0-re,Y=-im;if(D<=0||Y<=0)return null;const A=D+Y*Y/D;return {A,B:H0-A,tau:D/(w*Y)}}
 const rows=[];
 for(const A of [.25,.75])for(const tau of [.2,1,5])for(const x of [.1,1,10]){
  const w=x/tau,H=resp(A,tau,w),fit=inverse(1,H.re,H.im,w);
  check(Math.abs(fit.A/A-1)<1e-9&&Math.abs(fit.tau/tau-1)<1e-9&&Math.abs(fit.B-(1-A))<1e-9,`inverse ${A} ${tau} ${x}`);
  const hold=resp(A,tau,2.3*w),pred=resp(fit.A,fit.tau,2.3*w);
  check(Math.hypot(hold.re-pred.re,hold.im-pred.im)<1e-9,`held-out ${A} ${tau} ${x}`);
  const pert=[];
  for(const er of [-.01,.01])for(const ei of [-.01,.01]){
   const z=inverse(1,H.re+er,H.im+ei,w);
   pert.push({er,ei,fit:z,physical:!!z&&z.A>=0&&z.A<=1});
  }
  const ph=pert.filter(z=>z.physical).map(z=>z.fit);
  rows.push({A,tau_s:tau,x,w_rad_s:w,H,fit,perturbations:pert,physicalCornerCount:ph.length,physicalCornerRange:ph.length?{A:[Math.min(...ph.map(z=>z.A)),Math.max(...ph.map(z=>z.A))],tau_s:[Math.min(...ph.map(z=>z.tau)),Math.max(...ph.map(z=>z.tau))]}:null});
 }
 check(inverse(1,1,0,1)===null,"pure instantaneous degeneracy");
 // A delayed electrical path with weight A instead of a thermal path is exactly identical.
 for(const A of [.25,.75]){const w=1,tau=.5;const thermal=resp(A,tau,w),electrical={re:(1-A)+A/(1+(w*tau)**2),im:-A*w*tau/(1+(w*tau)**2)};check(thermal.re===electrical.re&&thermal.im===electrical.im,"electrical pole mimic "+A)}
 const periods=[];
 for(const A of [.25,.75]){
  const tau=.5,w=1/tau,eps=.1,Vs=10e-6,rs=60000,rl=60000,Tb=.1,delta=.02,K=1e-7,C=K*tau,N=4096,period=2*Math.PI/w,dt=period/N;
  const E={external_J:0,load_J:0,seriesLoss_J:0,rejectedHeat_J:0,thermalSourceWork_J:0,directSourceWork_J:0,deltaInventory_J:0};let maxResidual=0,maxODE=0,minEntropy=Infinity;
  for(let j=0;j<N;j++){
   const t=(j+.5)*dt,x=w*tau,phase=w*t,co=Math.cos(phase),si=Math.sin(phase),u=1+eps*co,theta=1+eps*(co+x*si)/(1+x*x),thetaDot=eps*w*(-si+x*co)/(1+x*x);
   const thermalV=Vs*A*theta,electricV=Vs*(1-A)*u,amp=(thermalV+electricV)/(rs+rl);
   const Pth=amp*thermalV,Pre=amp*electricV,PL=amp*amp*rl,PR=amp*amp*rs,T=Tb+delta*theta,eta=.5*(1-Tb/T),Qh=Pth/eta,heatIn=K*delta*u,leak=K*(T-Tb),dU=C*delta*thetaDot,external=heatIn+Qh+Pre,heatReject=leak+Qh-Pth+PR;
   maxResidual=Math.max(maxResidual,Math.abs(external-PL-heatReject-dU));maxODE=Math.max(maxODE,Math.abs(tau*thetaDot+theta-u));minEntropy=Math.min(minEntropy,(Qh-Pth)/Tb-Qh/T+leak*(1/Tb-1/T));
   E.external_J+=external*dt;E.load_J+=PL*dt;E.seriesLoss_J+=PR*dt;E.rejectedHeat_J+=heatReject*dt;E.thermalSourceWork_J+=Pth*dt;E.directSourceWork_J+=Pre*dt;E.deltaInventory_J+=dU*dt;
  }
  const energyResidual=E.external_J-E.load_J-E.rejectedHeat_J-E.deltaInventory_J;
  check(maxODE<1e-12&&Math.abs(E.deltaInventory_J)<1e-20&&Math.abs(energyResidual)<1e-20&&maxResidual<1e-20&&minEntropy>=0&&E.load_J<E.external_J,`restored ledger ${A}`);
  periods.push({A,tau_s:tau,w_rad_s:w,period_s:period,syntheticParameters:{Vs_V:Vs,rs_ohm:rs,rl_ohm:rl,Tb_K:Tb,delta_K:delta,K_W_K:K,C_J_K:C,epsilon:eps,N},E,energyResidual_J:energyResidual,maxInstantResidual_W:maxResidual,maxODEError:maxODE,minReservoirEntropy_W_K:minEntropy,loadToExternal:E.load_J/E.external_J});
 }
 return {status:"PASS_SCOPED_DYNAMIC_DISCRIMINATOR",rows,periods,checks:checks.length,check_names:checks};
}
console.log(JSON.stringify(run(),null,2));
