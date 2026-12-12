// DAEDALUS-III-015; node models/daedalus_iii_015_streaming_work_recovery_20261212.js
function run(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 function ledger(Q,S,s,a,e,D,r,A){
  const Qactive=Q-(1-s)*S,G=a*Qactive,other=G-D;
  assert(other>=-1e-12,"feasible acoustic budget");
  const P=e*other+r*D,Qreject=Q-P;
  const Pbase=e*a*(Q-S),Psep=e*other;
  return{Q,S,s,a,e,D,r,A,Qactive,G,other,Pgross:P,Pnet:P-A,Qreject,base:Pbase,separate:Psep,gain:P-A-Pbase,identity:e*a*s*S-(e-r)*D-A,margin_separate:r*D-A,entropy_W_K:Qreject/300-Q/600};
 }
 const paper=[{id:"700W reported corrected",P:51.1,Qcorrected:700},{id:"900W corrected gasket",P:62.2,Qcorrected:900},{id:"1300W corrected pre-onset revision",P:72.5,Qcorrected:1300},{id:"1300W corrected revised",P:73.3,Qcorrected:1300}].map(o=>({...o,corrected_ratio:o.P/o.Qcorrected,conditional_all_heat_W:o.Qcorrected+900,conditional_full_ratio:o.P/(o.Qcorrected+900),corrected_heat_for_100W:100*o.Qcorrected/o.P,conditional_full_heat_for_100W:100*(o.Qcorrected+900)/o.P}));
 const example=ledger(2200,300,.8,.1,.6,30,.4,1);
 const requiredR=(example.base+example.A-example.e*(example.G-example.D))/example.D;
 const examples=[0,.4,.6,1].map(r=>ledger(2200,300,.8,.1,.6,30,r,1));
 let seed=9901,err=0,sepErr=0,minEntropy=Infinity;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296};
 for(let i=0;i<2000;i++){const Q=100+1000*rand(),S=Q*rand(),s=rand(),a=.5*rand(),e=rand(),D=a*(Q-(1-s)*S)*rand(),r=rand(),A=rand();const o=ledger(Q,S,s,a,e,D,r,A);err=Math.max(err,Math.abs(o.gain-o.identity),Math.abs(o.Qreject+o.Pgross-Q));sepErr=Math.max(sepErr,Math.abs(o.Pnet-o.separate-o.margin_separate));minEntropy=Math.min(minEntropy,o.entropy_W_K);assert(o.entropy_W_K>=-1e-12&&err<1e-9&&sepErr<1e-9,"ledger")}
 let maxSplitErr=0;
 for(let j=0;j<1000;j++){const n=2+Math.floor(rand()*12),areas=Array.from({length:n},()=>.01+rand()),vel=areas.map(()=>2*rand()-1),A=areas.reduce((s,x)=>s+x,0),U=areas.reduce((s,x,i)=>s+x*vel[i],0),loss=areas.reduce((s,x,i)=>s+x*vel[i]**2,0),lower=U*U/A;assert(loss>=lower-1e-12,"area Jensen");maxSplitErr=Math.max(maxSplitErr,Math.abs(loss-lower-areas.reduce((s,x,i)=>s+x*(vel[i]-U/A)**2,0)))}
 return{paper,example,examples,requiredR,checks:{ledger_cases:2000,split_cases:1000,maxLedgerResidual_W:err,maxSeparateResidual_W:sepErr,minEntropy_W_K:minEntropy,maxSplitResidual:maxSplitErr,seed_initial:9901}};
}
console.log(JSON.stringify(run(),null,2));
