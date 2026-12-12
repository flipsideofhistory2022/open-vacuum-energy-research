// DAEDALUS-III-009; node models/daedalus_iii_009_salinity_front_isolation_20261212.js
function run(){
 const a=(ok,msg)=>{if(!ok)throw Error(msg)};
 const R=8.314462618,T=298.15,F=96485.33212,cH=513,cL=17,cm=(cH+cL)/2;
 const idealWhPair=2*R*T*(cH*Math.log(cH/cm)+cL*Math.log(cL/cm))/3600;
 const nernst=R*T/F*Math.log(cH/cL);
 const grossPlateau=120,frontFraction=.2,auxPerSegment=.1,cap=1;
 const calc=(N,frac,plateau,p)=>({N,front_fraction:frac,plateau_W:plateau,aux_W:N*p,gross_W:plateau*(1-2*frac/(3*N)),net_W:plateau*(1-2*frac/(3*N))-N*p,transition_loss_W:plateau*2*frac/(3*N)});
 const cases=[1,2,4,8,10].map(N=>calc(N,frontFraction,grossPlateau,auxPerSegment));
 const feasible=Array.from({length:Math.floor(cap/auxPerSegment+1e-9)},(_,i)=>calc(i+1,frontFraction,grossPlateau,auxPerSegment));
 const best=feasible.reduce((p,q)=>p.net_W>=q.net_W?p:q),base=cases[0];
 let checks=0,maxVariance=0,maxLedger=0,maxQuadrature=0;
 let seed=88317;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296};
 for(let j=0;j<200;j++){
  const n=1+Math.floor(rand()*16),E=Array.from({length:n},()=>2*rand()-1),G=Array.from({length:n},()=>.01+rand());
  const g=G.reduce((s,x)=>s+x,0),mean=E.reduce((s,x,i)=>s+x*G[i],0)/g;
  const shared=mean/2,pc=g*shared**2,ps=E.reduce((s,x,i)=>s+G[i]*x*x/4,0);
  const variance=E.reduce((s,x,i)=>s+G[i]*(x-mean)**2,0)/g;
  const wc=E.reduce((s,x,i)=>s+x*G[i]*(x-shared),0),hc=E.reduce((s,x,i)=>s+G[i]*(x-shared)**2,0);
  const ws=2*ps;
  maxVariance=Math.max(maxVariance,Math.abs(ps-pc-g*variance/4));
  maxLedger=Math.max(maxLedger,Math.abs(wc-hc-pc),Math.abs(wc-ws-g*variance/2),Math.abs(ws-ps-ps));
  a(pc<=ps+1e-12&&maxVariance<1e-11&&maxLedger<1e-11,"variance/ledger");checks++;
 }
 let samples=0;
 for(const N of [1,2,3,4,5,8,10,16]){
  let sum=0;const M=1000*N;
  for(let k=0;k<M;k++){
   let u=(k+.5)/M;
   const e=Array.from({length:N},(_,i)=>2*Math.max(0,Math.min(1,N*u-i))-1);
   const p=e.reduce((s,v)=>s+v*v,0)/N;
   sum+=p;const reverse=e.map(v=>-v);
   a(Math.abs(p-reverse.reduce((s,v)=>s+v*v,0)/N)<1e-12,"reverse");samples++;
  }
  const error=Math.abs(sum/M-(1-2/(3*N)));maxQuadrature=Math.max(maxQuadrature,error);a(error<1e-6,"quadrature");
 }
 a(calc(1,0,grossPlateau,0).gross_W===grossPlateau,"zero-front");
 a(best.aux_W<=cap+1e-12&&best.net_W>=base.net_W,"opt");
 const crossover=(grossPlateau-auxPerSegment-best.net_W)*3/(2*grossPlateau);
 a(Math.abs(calc(1,crossover,grossPlateau,auxPerSegment).net_W-best.net_W)<1e-11,"comparator crossover");
 return{source:{cH_mol_m3:cH,cL_mol_m3:cL,T_K:T,ideal_Wh_per_equal_pair_of_1m3_streams:idealWhPair,ideal_equal_stream_flow_each_m3_h_for_100W:100/idealWhPair,ideal_total_flow_m3_h_for_100W:200/idealWhPair,one_ion_nernst_V:nernst,reported_mean_W_m2:.411,reported_quoted_plus_minus:.014,area_equivalent_for_100W_m2:100/.411},illustrative:{plateau_W:grossPlateau,front_fraction:frontFraction,per_segment_aux_W:auxPerSegment,cap_W:cap,cases,best,base,increment_W:best.net_W-base.net_W,continuous_optimum_N:Math.sqrt(2*grossPlateau*frontFraction/(3*auxPerSegment)),max_added_per_extra_segment_W_vs_shared_for_N10:(best.gross_W-base.gross_W)/(best.N-1),optimized_shared_front_fraction_break_even:crossover,no_front_segmented_net_W:calc(10,0,grossPlateau,auxPerSegment).net_W,no_front_shared_net_W:calc(1,0,grossPlateau,auxPerSegment).net_W},checks:{random_cases:checks,midpoint_samples:samples,maxVariance,maxLedger,maxQuadrature,seed_initial:88317}};
}
console.log(JSON.stringify(run(),null,2));
