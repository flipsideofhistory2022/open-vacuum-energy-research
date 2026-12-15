"use strict";
function run(){
 const sum=a=>a.reduce((s,x)=>s+x,0),mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j))),mul=(A,B)=>A.map(row=>B[0].map((_,j)=>sum(row.map((v,k)=>v*B[k][j])))),T=A=>A[0].map((_,i)=>A.map(row=>row[i])),tr=A=>sum(A.map((r,i)=>r[i])),det2=A=>A[0][0]*A[1][1]-A[0][1]*A[1][0],block=(A,i,j)=>A.slice(i,i+2).map(r=>r.slice(j,j+2));
 let checks=0,maxResidual=0;const ck=x=>{checks++;if(!x)throw Error("check "+checks)},eq=(a,b)=>{maxResidual=Math.max(maxResidual,Math.abs(a-b));ck(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(a),Math.abs(b)))};
 const entropy=nu=>{let n=Math.max(0,nu-.5);return (n+1)*Math.log1p(n)-(n===0?0:n*Math.log(n))};
 function calc(k,t){
  const wp=Math.sqrt(1+k),wm=Math.sqrt(1-k),xp=1/(2*wp),xm=1/(2*wm),pp=wp/2,pm=wm/2,eta=t,c=Math.sqrt(1-eta),s=Math.sqrt(eta);
  // local order x1,p1,x2,p2, receiver x3,p3,x4,p4
  const G=mat(8,(i,j)=>{if(i>=4||j>=4)return i===j?.5:0;if(i%2!==j%2)return 0;let a=i%2===0?xp:pp,b=i%2===0?xm:pm;return (a+(Math.floor(i/2)===Math.floor(j/2)?b:-b))/2});
  const B=mat(8,(i,j)=>i===j?c:(i<4&&j===i+4?-s:i>=4&&j===i-4?s:0)),F=mul(mul(B,G),T(B));
  const J=mat(8,(i,j)=>i%2===0&&j===i+1?1:i%2===1&&j===i-1?-1:0),JJ=mul(mul(B,J),T(B));for(let i=0;i<8;i++)for(let j=0;j<8;j++)eq(JJ[i][j],J[i][j]);
  const field=F.slice(0,4).map(r=>r.slice(0,4)),rec=F.slice(4).map(r=>r.slice(4)),R0=G.slice(0,4).map(r=>r.slice(0,4)),V0=k*G[0][2],V1=k*F[0][2],W=(tr(F)-tr(G))/2+V1-V0,Erec=(tr(rec)-2)/2,Efield=(tr(field)-tr(R0))/2+V1-V0;
  const a=.5+eta*(xp-.5),b=.5+eta*(pm-.5),u=.5+eta*(xm-.5),v=.5+eta*(pp-.5);
  const z=2*Math.sqrt(a*b),LN=Math.max(0,-Math.log(z)),direct=2*Math.sinh(LN/2)**2;
  // independently compute partial-transpose symplectic spectrum via 2x2 block invariants; normal-mode determinant via x,p block products
  const D=det2(block(rec,0,0))+det2(block(rec,2,2))-2*det2(block(rec,0,2)),det=(rec[0][0]*rec[2][2]-rec[0][2]**2)*(rec[1][1]*rec[3][3]-rec[1][3]**2);
  const nu2=2*det/(D+Math.sqrt(Math.max(0,D*D-4*det)));eq(Math.sqrt(nu2),Math.sqrt(a*b));eq(W,-eta*V0);eq(W,Erec+Efield);eq(tr(F),tr(G));
  eq(Erec,eta*(xp+xm+pp+pm-2)/2);
  const Sr=entropy(Math.sqrt(a*v))+entropy(Math.sqrt(u*b));const Sf=entropy(Math.sqrt((.5+(1-eta)*(xp-.5))*(.5+(1-eta)*(pp-.5))))+entropy(Math.sqrt((.5+(1-eta)*(xm-.5))*(.5+(1-eta)*(pm-.5))));
  eq(Sr,Sf);ck(W>=-1e-12&&Efield>=-1e-12&&Erec>=direct-1e-12);
  if(k===0||eta===0)eq(LN,0);else ck(LN>0);
  return {k,eta,fieldGroundEnergy:(wp+wm)/2,initialInteraction:V0,drive:W,receiverEnergy:Erec,fieldExcitation:Efield,logNegativity:LN,partialTransposeNu:Math.sqrt(nu2),directSameLogNegEnergy:direct,receiverEntropy:Sr,fieldReceiverMutualInformation:2*Sr,driveToDirectRatio:direct>1e-14?W/direct:null};
 }
 const rows=[];for(const k of [0,.01,.1,.4,.8,.95,.99])for(const eta of [0,.01,.1,.5,1])rows.push(calc(k,eta));
 // resolution test near weak local transfer: analytic first order log negativity and linear drive
 const weak=[1e-3,1e-4,1e-5].map(eta=>calc(.8,eta));
 const positive=calc(.8,1);ck(positive.logNegativity>0&&positive.receiverEntropy<1e-12);
 return {checks,maxResidual,cases:rows.length+weak.length+1,rows,weak,positive};
}
console.log(JSON.stringify(run(),null,2));
