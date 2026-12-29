"use strict";
function run(){
 const rows=[];let checks=0,maxEqualityResidual=0,maxLedgerResidual=0,maxRefinement=0;
 const ck=(x,msg)=>{checks++;if(!x)throw Error(msg)};
 const eq=(a,b,tol,msg)=>{const err=Math.abs(a-b);maxEqualityResidual=Math.max(maxEqualityResidual,err);ck(err<=tol*Math.max(1,Math.abs(a),Math.abs(b)),msg)};
 function stationary(g,k,J){
  const s=k-g;
  if(!(s>0&&4*J*J>g*k))return null;
  const b=g/(s*(1-g*k/(4*J*J)));
  const a=b*(1+k*s/(4*J*J));
  const y=-k*b/(2*J);
  return {a,b,y,pump:g*(a+1),load:k*b};
 }
 // State [n_a,n_b,Im(<a†b>),cumulative gain jumps,cumulative load jumps].
 function deriv(x,g,k,J){const [a,b,y]=x,G=g*(a+1),L=k*b;return [G+2*J*y,-L-2*J*y,(g-k)*y/2+J*(b-a),G,L]}
 function integrate(g,k,J,T,steps){
  let x=[0,0,0,0,0],dt=T/steps;
  let maxLed=0;
  const add=(a,b,f)=>a.map((v,i)=>v+f*b[i]);
  for(let n=0;n<steps;n++){
   const k1=deriv(x,g,k,J),k2=deriv(add(x,k1,dt/2),g,k,J),k3=deriv(add(x,k2,dt/2),g,k,J),k4=deriv(add(x,k3,dt),g,k,J);
   x=x.map((v,i)=>v+dt*(k1[i]+2*k2[i]+2*k3[i]+k4[i])/6);
   maxLed=Math.max(maxLed,Math.abs(x[0]+x[1]-x[3]+x[4]));
  }
  return {x,maxLed,steps,dt,T};
 }
 for(const [label,g,k,J] of [
  ["zero_gain_EP",0,2,.5],["EP_half_gain",.5,2,.625],["EP_gain_one",1,2,.75],["EP_near_balance",1,1.2,.55],
  ["off_EP",1,2,.8],["strong_coupling",1,2,2]
 ]){
  const st=stationary(g,k,J);ck(st!==null,"stable");
  const ep=(g+k)/4,disc=ep*ep-J*J,decay=(k-g)/4-Math.sqrt(Math.max(0,disc));
  ck(decay>0,"stable drift");
  const T=80/(k-g),steps=Math.ceil(T/.04);
  const r1=integrate(g,k,J,T,steps),r2=integrate(g,k,J,T,2*steps);
  const y=r2.x,[a,b,v,P,L]=y;
  for(let i=0;i<3;i++){const expected=[st.a,st.b,st.y][i];eq(y[i],expected,2e-8,label+" steady "+i);maxRefinement=Math.max(maxRefinement,Math.abs(r1.x[i]-y[i])/Math.max(1,Math.abs(y[i])));eq(r1.x[i],y[i],2e-8,"refined state")}
  eq(P-L,a+b,2e-9,"startup ledger");maxLedgerResidual=Math.max(maxLedgerResidual,r1.maxLed,r2.maxLed);
  const der=deriv([st.a,st.b,st.y],g,k,J);
  for(let i=0;i<3;i++)eq(der[i],0,1e-8,"stationary derivative");
  eq(st.pump,st.load,1e-10,"steady ledger");
  ck(st.a>=0&&st.b>=0&&st.a*st.b>=st.y*st.y-1e-8*Math.max(1,st.a*st.b),"covariance positivity");
  const ordinaryBare=g/(k-g),ordinaryBareFlux=k*ordinaryBare;
  const matchedGain=st.load/(1+st.load/k),matchedPopulation=matchedGain/(k-matchedGain),matchedPump=matchedGain*(matchedPopulation+1);
  ck(matchedGain<k,"reference stable");
  eq(k*matchedPopulation,st.load,1e-8,"equal actual pump reference flux");
  eq(matchedPump,st.pump,1e-8,"equal actual pump");
  if(Math.abs(J-ep)<1e-12){eq(st.b,g*(k+g)**2/(k-g)**3,1e-10,"EP closed form");if(g===0)eq(st.load,0,0,"vacuum null");else eq(st.load/ordinaryBareFlux,(k+g)**2/(k-g)**2,1e-10,"EP bare rate ratio")}
  rows.push({label,g,k,J,driftDecay:decay,stationary:st,ordinarySameBareRateFlux:ordinaryBareFlux,bareRateFluxRatio:g>0?st.load/ordinaryBareFlux:null,matchedGain,matchedFlux:k*matchedPopulation,fine:r2,coarse:r1});
 }
 ck(stationary(1,1,.5)===null,"balanced EP nonstable");
 ck(stationary(1,2,.6)===null,"below threshold unstable");
 return {units:"rates in inverse time; populations dimensionless; energy flux in carrier-energy units per time",checks,maxEqualityResidual,maxLedgerResidual,maxRefinement,rows};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={run};
