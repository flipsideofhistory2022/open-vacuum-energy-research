"use strict";
function run(){
 const R=8.31446261815324,Th=330,Tc=300,s=Math.log(2),amax=s*(Th-Tc)/(Th+Tc),tau=1,heatCap=100;
 function fixture(N,g,a,loss){
  const eh=R*Th*(s-a),ec=R*Tc*(s+a),d=eh-ec,F=Math.tanh(g*tau/2),pEqH=(1+Math.tanh(N*a/2))/2,pEqC=1-pEqH,D=F*(pEqH-pEqC),ph=(1+D)/2,pc=(1-D)/2;
  const gross=d*D/(2*tau),qin=eh*D/(2*tau),qout=ec*D/(2*tau),importW=d*pc/(2*tau),exportW=d*ph/(2*tau),diss=loss*(importW+exportW),active=qin>0?Math.min(1,heatCap/qin):1,net=active*(gross-diss);
  return {N,g,a,loss,D,ph,pc,eh,ec,gross,qin,qout,importW,exportW,diss,active,net,heat:active*qin,entropy:active*((qout+diss)/Tc-qin/Th)};
 }
 function opt(N,g,loss,K=10000){
  let best={net:0,heat:0,active:0,a:0},unlimited=0;
  for(let j=0;j<=K;j++){let v=fixture(N,g,amax*j/K,loss);if(v.net>best.net)best=v;unlimited=Math.max(unlimited,v.gross-v.diss)}
  return {...best,unlimited};
 }
 let checks=0,maxResidual=0,minEntropy=0;
 for(let N of [1,2,10,30,100,300])for(let g of [.01,.1,1,10])for(let l of [0,.01,.05])for(let i=0;i<=100;i++){
  let v=fixture(N,g,amax*i/100,l);
  let res=Math.max(Math.abs(v.qin-v.qout-v.gross),Math.abs(v.exportW-v.importW-v.gross),Math.abs(v.heat-v.active*(v.qout+v.diss)-v.net));
  maxResidual=Math.max(maxResidual,res);minEntropy=Math.min(minEntropy,v.entropy);
  if(res>1e-9||v.entropy< -1e-10||v.heat>heatCap+1e-9||v.net>v.heat*(1-Tc/Th)+1e-9)throw Error("ledger");
  let z=Math.exp(-g*tau),hot=(1+Math.tanh(N*v.a/2))/2,cold=1-hot;
  if(Math.abs(hot+(v.pc-hot)*z-v.ph)>1e-12||Math.abs(cold+(v.ph-cold)*z-v.pc)>1e-12)throw Error("cycle");
  checks++;
 }
 const rows=[];for(let loss of [0,.01]){let baseline=opt(1,1,loss);for(let N of [1,10,100])for(let g of (N===1?[1]:[1,.1,.01])){let v=opt(N,g,loss);let fine=opt(N,g,loss,20000);if(Math.abs(v.net-fine.net)>0.001)throw Error("grid");rows.push({N,g,loss,baseline:baseline.net,...fine});}}
 const a=amax/2,N=100,g=1,target=Math.tanh(g*tau/2)*Math.tanh(a/2)/Math.tanh(N*a/2),threshold=2*Math.atanh(target)/tau;
 return {status:"PASS",Th,Tc,R,s,amax,tau,heatCap,checks,maxResidual,minEntropy,fixedBiasThreshold:{a,N,independentRate:g,collectiveRate:threshold},rows};
}
console.log(JSON.stringify(run(),null,2));
