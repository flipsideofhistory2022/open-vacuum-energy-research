"use strict";
function experiment(){
 const H=p=>p===0?0:-p*Math.log(p),h=p=>H(p)+H(1-p),term=(p,r)=>p===0?0:p*Math.log(p/r);
 let maxEnergy=0,maxLedger=0,maxPop=0,count=0,examples=[];
 function calc(q,l,M){
  const b=q/(1+q),x=-Math.log(q),pairs=[];let up=0,ds=0,loss=0,mass=0;
  for(let n=1;n<=M;n++){
   const a=(1-l)*(1-q)**2*q**(2*n)+l*(1-q)*q**n,c=(1-l)*(1-q)**2*q**(2*n-1);
   const v=[a*(1-b),a*b,c*(1-b),c*b],w=[v[3],v[1],v[2],v[0]],ah=w[0]+w[1],ch=w[2]+w[3];
   up+=w[3]-v[3];loss+=a-ah;ds+=H(ah)+H(ch)-H(a)-H(c);mass+=a+c;pairs.push({w,ah,ch});
  }
  const z=b+up,exact=b+l*b*(1-q**M),dU=z-b,dS=h(z)-h(b),dF=dU-dS/x,fieldDF=-loss-ds/x;
  let I=(1-mass)*(term(1-b,1-z)+term(b,z));
  for(const {w,ah,ch} of pairs)I+=term(w[0],ah*(1-z))+term(w[1],ah*z)+term(w[2],ch*(1-z))+term(w[3],ch*z);
  const ledger=fieldDF+dF+I/x,kl=term(z,b)+term(1-z,1-b);
  maxEnergy=Math.max(maxEnergy,Math.abs(dU-loss));maxLedger=Math.max(maxLedger,Math.abs(ledger),Math.abs(ds+dS-I),Math.abs(dF-kl/x));maxPop=Math.max(maxPop,Math.abs(z-exact));
  if(Math.abs(z-exact)>1e-12||Math.abs(ledger)>1e-11||Math.abs(dU-loss)>1e-12||dF< -1e-12||I< -1e-12||(l===0&&(Math.abs(dU)>1e-12||Math.abs(dF)>1e-12||Math.abs(I)>1e-12))||(l>0&&M>0&&dF<=0))throw Error("failed");
  count++;return {q,lambda:l,M,b_initial:b,b_final:z,energy_gain_E:dU,free_energy_gain_E:dF,ergotropy_E:Math.max(0,2*z-1),field_free_energy_change_E:fieldDF,mutual_information_nats:I,ledger_residual_E:ledger};
 }
 for(const q of [.2,.5,.8,.95])for(const l of [0,.001,.1,1])for(const M of [0,1,8,64]){const a=calc(q,l,M);if(q===.5&&(M===1||M===8)&&[.001,1].includes(l))examples.push(a);}
 const noCorrelation=calc(.5,0,8);
 return {status:"PASS",cases:count,maxEnergy,maxLedger,maxPop,examples,noCorrelation};
}
console.log(JSON.stringify(experiment(),null,2));
