// MAXWELL-V-008: preserve the failure branch of the adaptive thermal battery at tiny positive gaps.
// node models/maxwell_v_008_thermal_retry_sign_20261230.cjs
function review(ownerSource){
 const m=" const rows=[];";
 if(!ownerSource.includes(m)||!ownerSource.includes("function analyze(){"))throw Error("owner interface changed");
 const original=Function(ownerSource.slice(0,ownerSource.indexOf(m))+"\nreturn calc;\n}\nreturn analyze();")();
 let checks=0,maxRelativeResidual=0;
 function ck(x,msg){if(!x)throw Error(msg);checks++}
 function rel(a,b,msg,tol=5e-12){
  const scale=Math.max(Math.abs(a),Math.abs(b),1e-300),r=Math.abs(a-b)/scale;
  maxRelativeResidual=Math.max(maxRelativeResidual,r);ck(r<=tol,msg+" "+a+" "+b);
 }
 // Infinite oscillator p=exp(-x), with positive x and normal binary64 p.
 // Keep failure probability/log separately, and evaluate the strictly signed exact deficit.
 function stable(x,N){
  if(!(x>0&&Number.isFinite(x)&&Number.isSafeInteger(N)&&N>=1))throw Error("invalid finite gap/attempt count");
  const p=Math.exp(-x);
  if(!(p>=2**(-1022)))throw Error("numerical indeterminacy: success probability subnormal/underflow");
  const f=-Math.expm1(-x);
  const lnF=x<=Math.LN2?Math.log(f):Math.log1p(-p);
  const beta=N*lnF; // log no-success probability
  const noSuccess=Math.exp(beta),P=-Math.expm1(beta);
  const lnP=beta>=-Math.LN2?Math.log(P):Math.log1p(-noSuccess);
  const coeff=x<=Math.LN2?(f/p)*lnF:(1-p)*(lnF/p); // (1-p) ln(1-p)/p, negative
  const net=P*coeff,H=P*(x-coeff),HB=-P*lnP-noSuccess*beta;
  const conditional=N===1?0:H-HB,energy=P*x,batteryF=energy-HB;
  ck([lnF,beta,P,coeff,net,H,HB,conditional].every(Number.isFinite),"finite stable ledger");
  ck(lnF<0&&coeff<0&&P>0&&net<0,"strict negative bound in tested representable domain");
  ck(conditional>=-1e-14*Math.max(H,HB,1e-300),"conditional entropy nonnegative to numeric tolerance");
  rel(H,P*x-net,"entropy from direct signed deficit");
  rel(batteryF-conditional,net,"complete ledger identity",1e-10);
  return {x,N,p,f,lnF,noSuccess,lnNoSuccess:beta,P,H,HB,conditional,energy,batteryF,net,coeff};
 }
 const rows=[];
 const fixtures=[
  ["owner example",2,100],["owner one-attempt",2,1],["owner high-gap control",10,1000],
  ["near-degenerate relative error",1e-16,100],["rounded success",5e-17,100],
  ["rounded success 1 slot",1e-17,1],["rounded success 100 slots",1e-17,100]
 ];
 for(const [label,x,N] of fixtures){
  const p=Math.exp(-x),old=original(x,p,N),now=stable(x,N);
  if(x>=.1){rel(old.P,now.P,"original success preserved");rel(old.H,now.H,"original record entropy preserved");rel(old.net,now.net,"original net preserved");}
  else {
   // For x -> 0, f ~ x, p ~1, and signed deficit per P ~ x ln x.
   rel(now.coeff,x*Math.log(x),"small-gap analytic asymptotic control",1e-12);
   ck(now.f>0&&now.lnF<0,"rare failure retained");
   if(p===1){ck(old.net>0&&old.H===0,"actual false positive in old function");ck(now.H>now.energy&&now.net<0,"stable reset deficit");}
   else ck(Math.abs(old.net/now.net-1)>.1,"greater than 10 percent signed loss error");
  }
  if(N===1){rel(now.H,now.HB,"one-slot conditional reset exact zero");ck(now.conditional===0,"one slot exact conditional");}
  rows.push({label,x,N,old,stable:now,old_to_stable_net_ratio:old.net/now.net});
 }
 let error=null;try{stable(750,1)}catch(e){error=String(e)}ck(error?.includes("underflow"),"explicit no-classification underflow");
 return {checks,maxRelativeResidual,rows,underflow_control:error,scope:"infinite oscillator p=exp(-x), specific technical sign regression. Tiny x theoretical only; no arbitrary precision or interval/finite oscillator extension; owner exact theorem retained"};
}
if(typeof require==="function"&&require.main===module){
 const fs=require("node:fs"),path=require("node:path");
 console.log(JSON.stringify(review(fs.readFileSync(path.join(__dirname,"daedalus_vi_004_adaptive_thermal_battery_20261230.cjs"),"utf8")),null,2));
}
