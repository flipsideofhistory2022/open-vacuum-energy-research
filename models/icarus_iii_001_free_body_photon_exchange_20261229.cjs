function experiment(){
 const e0=1e-8, H=20000, c=299792458;
 const kinetic=(m,p)=>p*p/(Math.hypot(m,p)+m);
 const assert=(b,msg)=>{if(!b)throw Error(msg)};
 function run(M,rho,limit=H,e=e0){
  let m=1, Mrest=Math.sqrt(M*(M-2*e)), dM=2*M*e/(M+Mrest), pA=-e,pB=0,xA=0,xB=1,x=0,t=0,s=1,q=e,leakE=0,leakP=0,n=0,sailHits=0,maxEnergyError=0,maxMomentumError=0,maxCollisionError=0;
  const pmax=Math.sqrt(dM*(2*(M+m)-dM)*((M+m)-(Mrest-m))*((M+m)+(Mrest-m)))/(2*(M+m));
  function check(){
    let er=Math.abs(kinetic(Mrest,pA)+kinetic(m,pB)+q+leakE-dM),pr=Math.abs(pA+pB+s*q+leakP);
    maxEnergyError=Math.max(maxEnergyError,er);maxMomentumError=Math.max(maxMomentumError,pr);
  }
  check();
  while(t<limit && q>0){
   const vA=pA/Math.hypot(Mrest,pA),vB=pB/Math.hypot(m,pB);
   const target=s===1?xB:xA,vt=s===1?vB:vA;
   const dt=(target-x)/(s-vt);
   assert(dt>=0 && Number.isFinite(dt),"causal event");
   if(t+dt>limit){let step=limit-t;xA+=vA*step;xB+=vB*step;x+=s*step;t=limit;break}
   t+=dt;xA+=vA*dt;xB+=vB*dt;x=s===1?xB:xA;
   let mass=s===1?m:Mrest,p=s===1?pB:pA, a=Math.hypot(mass,p);
   const old=q, out=q*(a-s*p)/(a+s*p+2*q), pn=p+s*(q+out);
   maxCollisionError=Math.max(maxCollisionError,Math.abs(kinetic(mass,pn)-kinetic(mass,p)+out-old));
   if(s===1){pB=pn;sailHits++}else{pA=pn}
   s=-s;q=out;n++;
   if(s===1){const lost=(1-rho)*q; leakE+=lost;leakP+=lost;q*=rho}
   check();
   assert(xB>=xA&&Math.abs(pB)<=pmax+e,"separation and momentum bound");
  }
  check();
  assert(maxEnergyError<1e-11* Math.max(dM,1e-20),"total energy");
  assert(maxMomentumError<1e-10*Math.max(e,1e-20),"total momentum");
  const Kb=kinetic(m,pB),Ka=kinetic(Mrest,pA);
  assert(maxCollisionError<1e-11*Math.max(e,1e-20),"collision closure");
  assert(Kb+Ka<=dM+1e-16,"available kinetic energy");
  return {M,rho,e,limit,events:n,sailHits,elapsed:t,pA,pB,remainingPhoton:q,remainingDirection:s,escapedEnergy:leakE,escapedMomentum:leakP,sourceRestMassLoss:dM,sourceKinetic:Ka,sailKinetic:Kb,kineticFraction:e?Kb/dM:0,bothKineticFraction:e?(Kb+Ka)/dM:0,separation:xB-xA,sailSpeed_m_s:c*pB/Math.hypot(m,pB),sourceSpeed_m_s:c*pA/Math.hypot(Mrest,pA),pMaxIdealTwoBody:pmax,pSailOverPmax:pmax?pB/pmax:0,maxEnergyError,maxMomentumError,maxCollisionError};
 }
 const single=run(1,1,1),lossless=run(1,1),lossy=run(1,.9999),heavy=run(10,1),zero=run(1,1,H,0);
 assert(single.sailHits===1&&single.events===1,"single reflection");
 assert(Math.abs(single.pB-(e0+e0/(1+2*e0)))<1e-18,"analytic fixed-input single reflection");
 assert(zero.pB===0&&zero.events===0,"zero pulse null");
 assert(lossless.pB>lossy.pB&&lossy.pB>single.pB,"positive recycle and loss ordering");
 assert(heavy.kineticFraction>lossless.kineticFraction,"heavier source improves payload share");
 return {model:"1D exact relativistic two-body, normalized rest mass 1 and starting separation 1; c=1",input:e0,horizon:H,single,lossless,lossy,heavy,zero,losslessImpulseGain:lossless.pB/single.pB,lossyImpulseGain:lossy.pB/single.pB,assertions:"all passed"};
}
if(typeof module!=='undefined' && require.main===module) console.log(JSON.stringify(experiment(),null,2));
