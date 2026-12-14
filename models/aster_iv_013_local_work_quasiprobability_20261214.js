"use strict";
function run(){
 const I=[[1,0],[0,1]],Z=[[1,0],[0,-1]],X=[[0,1],[1,0]],P=[[[1,0],[0,0]],[[0,0],[0,1]]],sg=[1,-1];
 const add=(a,b)=>a.map((row,i)=>row.map((x,j)=>x+b[i][j])),scale=(a,s)=>a.map(row=>row.map(x=>x*s)),mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((v,x,k)=>v+x*b[k][j],0))),tr=a=>a[0][0]+a[1][1],T=a=>a[0].map((_,i)=>a.map(row=>row[i])),E=(h,r)=>tr(mul(h,r)),evolve=(u,r)=>mul(mul(u,r),T(u));
 let checks=0,maxResidual=0;const ck=x=>{checks++;if(!x)throw Error("failed check "+checks)},eq=(x,y)=>{maxResidual=Math.max(maxResidual,Math.abs(x-y));ck(Math.abs(x-y)<2e-12*Math.max(1,Math.abs(x),Math.abs(y)))};
 function calc(m,g,delta){
  const R=Math.hypot(m,g),phi=Math.atan2(g,m),C=Math.cos(delta),S=Math.sin(delta),h=add(scale(Z,m),scale(X,g)),L=scale(Z,m),V=scale(X,g),rho=scale(add(I,scale(h,-1/R)),.5),u=[[Math.cos(delta/2),Math.sin(delta/2)],[-Math.sin(delta/2),Math.cos(delta/2)]],f=evolve(u,rho),d=add(mul(mul(P[0],rho),P[0]),mul(mul(P[1],rho),P[1])),fd=evolve(u,d);
  const mh=P.map(pi=>P.map(pj=>tr(mul(pj,evolve(u,mul(pi,rho)))))),tpm=P.map(pi=>P.map(pj=>tr(mul(pj,evolve(u,mul(mul(pi,rho),pi))))));
  const rz=-m/R,rf=-Math.cos(phi-delta);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){eq(mh[i][j],(1+sg[i]*rz+sg[j]*rf+sg[i]*sg[j]*C)/4);ck(tpm[i][j]>=-1e-14)}
  const W=E(h,f)-E(h,rho),WL=E(L,f)-E(L,rho),WV=E(V,f)-E(V,rho),measurement=E(h,d)-E(h,rho),drive=E(h,fd)-E(h,d),tpmLocal=E(L,fd)-E(L,d);
  eq(W,R*(1-C));eq(WL,m*(Math.cos(phi)-Math.cos(phi-delta)));eq(W,WL+WV);eq(measurement,g*g/R);eq(drive,m*m/R*(1-C)+g*m/R*S);eq(tpmLocal,m*m/R*(1-C));
  let avg=0,avgTPM=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++){avg+=m*(sg[j]-sg[i])*mh[i][j];avgTPM+=m*(sg[j]-sg[i])*tpm[i][j]}
  eq(avg,WL);eq(avgTPM,tpmLocal);eq(mh.flat().reduce((s,x)=>s+x,0),1);eq(tpm.flat().reduce((s,x)=>s+x,0),1);
  const excited=scale(add(I,scale(h,1/R)),.5),prob=tr(mul(excited,f));eq(prob,Math.sin(delta/2)**2);eq(2*R*prob,W);
  if(delta>0&&delta<phi-1e-12){ck(WL<0);ck(mh[1][0]<0);ck(W>0)}if(Math.abs(delta-phi/2)<1e-12){let c=Math.cos(phi/2);eq(mh[1][0],(c*c-c)/2)}
  return {m,g,delta,phi,globalWork:W,bareChange:WL,interactionChange:WV,negativeMHWeight:mh[1][0],mh,tpm,measurementInput:measurement,driveAfterMeasurement:drive,localTPMChange:tpmLocal,globalTPMExcitedProbability:prob,apparentRatio:W>1e-14?-WL/W:null};
 }
 const rows=[];for(const g of [.1,.5,1,2,10]){let phi=Math.atan(g);for(const f of [0,.001,.1,.5,.9,1,1.5,2])rows.push(calc(1,g,f*phi))}
 const weak=[.001,.01,.1].map(d=>calc(1,1,d));return {checks,maxResidual,cases:rows.length+weak.length,selected:rows.filter(x=>x.g===1),weak,negativeWeights:rows.filter(x=>x.negativeMHWeight<-1e-12).length};
}
console.log(JSON.stringify(run(),null,2));
