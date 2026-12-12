// DAEDALUS-III-004; node models/daedalus_iii_004_pressure_transformer_20261212.js
function run(){
 const source={p:300000,Q:.01},H=source.p*source.Q,etaM=.035,target=100,auxCap=1;
 function k2(e){return 4*e/(1+e)**2}
 function eta(k,x){return k*x*(1-x)/(1-k*x)}
 function candidate(e,t,aMax,s){
  const k=k2(e),xs=(1+e)/2,d=1-k*xs,limit=(1-t*d/(s*aMax*aMax))/k;
  if(limit<0)return{e,t,aMax,s,feasible:false,limit};
  const x=Math.min(xs,limit),a=Math.sqrt(t*d/(s*(1-k*x))),p=a*source.p,q=t*source.Q/a,mem=p*q,P=mem*eta(k,x),transLoss=H-mem,memLoss=mem-P;
  if(Math.abs(H-P-transLoss-memLoss)>1e-9||a>aMax+1e-10||P>H*t*e+1e-9||memLoss<0)throw Error("ledger");
  return{e,t,aMax,s,feasible:true,k,x,pressure_ratio:a,pressure_bar:p/1e5,flow_L_s:q*1000,membrane_input_W:mem,gross_W:P,net_at_aux_cap_W:P-auxCap,transformer_loss_W:transLoss,membrane_loss_W:memLoss,meets_gross:P>=target,conventional_W:H*.55};
 }
 let rows=[];for(let e of [.026,.035,.044])for(let t of [.9,.95,.98,1])for(let s of [1/16,1/4,1])for(let a of [2,4,6])rows.push(candidate(e,t,a,s));
 const main=candidate(etaM,.98,4,1/16),low=candidate(etaM,.95,4,1/16),tight=candidate(etaM,.98,3.9,1/16);
 const k=k2(etaM),xs=(1+etaM)/2,d=1-k*xs,s=1/16,direct=H*s*k/(4*d);
 let checks=0,maxGridGap=0,seed=34922;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return(seed+.5)/4294967296}
 for(let i=0;i<160;i++){let e=.005+.25*rand(),t=.5+.5*rand(),s=.02+.8*rand(),a=1+5*rand(),o=candidate(e,t,a,s),k=k2(e),d=1-k*(1+e)/2,best=-1;
 for(let j=0;j<=2000;j++){let x=j/2000;if(t*d/(s*(1-k*x))<=a*a+1e-12)best=Math.max(best,t*H*eta(k,x));checks++}
 if(o.feasible&&best>=0){if(o.gross_W+1e-8<best)throw Error("optimization");maxGridGap=Math.max(maxGridGap,o.gross_W-best)}else if(!o.feasible&&best>=0)throw Error("feasibility")}
 if(Math.abs(eta(k,xs)-etaM)>1e-12||Math.abs(candidate(.035,1,4,1/16).gross_W-105)>1e-9)throw Error("limit");
 return{source,source_W:H,etaM,target,auxCap,eta_transformer_min:target/(H*etaM),source_min_W_at_98:target/(.98*etaM),main,low,tight,direct_same_area_W:direct,full_area_direct_W:H*etaM,rows,checks:{grid:checks,max_analytic_minus_grid_W:maxGridGap,random_cases:160,seed_initial:34922}};
}
console.log(JSON.stringify(run(),null,2));
