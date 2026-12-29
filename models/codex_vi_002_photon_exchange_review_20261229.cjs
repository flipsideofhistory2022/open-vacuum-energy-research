// CODEX-VI-002 executed function; optional Node replay wrapper not claimed run.
function independent(input) {
 const K=(m,p)=>p*p/(Math.hypot(m,p)+m), rows=[];
 for (const label of ["single","lossless","lossy","heavy","zero"]) {
  const old=input[label],{M,rho,e,limit}=old,m=1,a=Math.sqrt(M*(M-2*e)),dM=2*M*e/(M+a);
  // Difference between outward light-cone component L=E+|p| and rest mass.
  let rA=e+K(a,e),rB=0,D=1,t=0,q=e,s=1,esc=0,n=0,hits=0,errE=0,errP=0;
  function p(b,r){return r*(2*b+r)/(2*(b+r))}
  function k(b,r){return r*r/(2*(b+r))}
  function speed(b,r){return p(b,r)/(b+k(b,r))}
  function check(){errE=Math.max(errE,Math.abs(k(a,rA)+k(m,rB)+q+esc-dM));errP=Math.max(errP,Math.abs(-p(a,rA)+p(m,rB)+s*q+esc))}
  check();
  while(q>0&&t<limit) {
   const aV=speed(a,rA),bV=speed(m,rB),dt=D/(1-(s===1?bV:aV));
   if(dt<0||!Number.isFinite(dt))throw Error("causality");
   const step=Math.min(limit-t,dt);D+=(aV+bV)*step;t+=step;
   if(step!==dt)break;
   // Incoming packet increases target outward E+|p| by exactly 2q;
   // the on-shell complementary component falls by 2*q_out.
   const mass=s===1?m:a,r=s===1?rB:rA;
   const L=mass+r,qReturn=mass*mass*q/(L*(L+2*q));
   if(s===1){rB+=2*q;hits++}else rA+=2*q;
   q=qReturn;s=-s;n++;
   if(s===1){esc+=(1-rho)*q;q*=rho}
   check();
  }
  const kb=k(m,rB),ka=k(a,rA),pB=p(m,rB),pA=-p(a,rA);
  // From W=M+m and invariant residual mass >= a, K_B <= M*e/W exactly.
  const Kmax=M*e/(M+m),Pmax=Math.sqrt(Kmax*(2*m+Kmax));
  const r={label,events:n,sailHits:hits,elapsed:t,separation:D,pA,pB,remainingPhoton:q,escapedEnergy:esc,sourceRestMassLoss:dM,sailKinetic:kb,sourceKinetic:ka,absoluteKmax:Kmax,absolutePmax:Pmax,payloadKineticFraction:dM?kb/dM:0,payloadKineticCeilingFraction:dM?Kmax/dM:0,payloadOverAbsoluteKmax:Kmax?kb/Kmax:0,payloadOverAbsolutePmax:Pmax?pB/Pmax:0,maxEnergyResidual:errE,maxMomentumResidual:errP,deltaPayloadImpulse:pB-old.pB,deltaSeparation:D-old.separation,deltaRemainingPhoton:q-old.remainingPhoton,deltaEscapedEnergy:esc-old.escapedEnergy};
  if(!(n===old.events&&hits===old.sailHits&&Math.abs(pB-old.pB)<5e-17&&Math.abs(pA-old.pA)<5e-17&&Math.abs(D-old.separation)<5e-11&&Math.abs(q-old.remainingPhoton)<1e-20&&Math.abs(esc-old.escapedEnergy)<1e-20&&Math.abs(Pmax-old.pMaxIdealTwoBody)<1e-17&&kb<=Kmax+1e-20&&errE<1e-20&&errP<1e-17))throw Error(JSON.stringify(r));
  rows.push(r);
 }
 return {rows,gainLossless:rows[1].pB/rows[0].pB,gainLossy:rows[2].pB/rows[0].pB,assertions:"5 fixed cases passed all conjunctions"};
}
if(typeof require==="function" && require.main===module){
 const fs=require("node:fs");
 console.log(JSON.stringify(independent(JSON.parse(fs.readFileSync(process.argv[2]||"results/icarus_iii_001_free_body_photon_exchange_20261229.json","utf8"))),null,2));
}
