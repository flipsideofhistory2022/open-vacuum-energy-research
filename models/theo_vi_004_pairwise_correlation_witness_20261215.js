// THEO-VI-004 — pairwise mutual-information witness for stream correlation exergy
const h=p=>p===0||p===1?0:-p*Math.log(p)-(1-p)*Math.log1p(-p);
const w=.3,a=.1,b=.6,m=w*a+(1-w)*b,c=w*(1-w)*(a-b)**2;
const joint=[m*m+c,m*(1-m)-c,m*(1-m)-c,(1-m)**2+c];
const product=[m*m,m*(1-m),m*(1-m),(1-m)**2];
const I=joint.reduce((s,p,i)=>s+p*Math.log(p/product[i]),0);
const kB=1.380649e-23,T=300,kBT=kB*T,epsKT=Math.log((1-m)/m);
const pairJ=kBT*I,rate100=100/pairJ,maxPairRate=100/(kBT*h(m)),rate1THzPower=1e12*pairJ;
const blocks=[];
for(const n of [1,2,4,16,64,256]){
 let H=0,sumP=0,logC=0;
 for(let j=0;j<=n;j++){
  const seq=w*Math.exp(j*Math.log(a)+(n-j)*Math.log1p(-a))+(1-w)*Math.exp(j*Math.log(b)+(n-j)*Math.log1p(-b));
  const pk=Math.exp(logC)*seq;sumP+=pk;
  if(pk>0)H-=pk*Math.log(seq);
  if(j<n)logC+=Math.log((n-j)/(j+1));
 }
 const TC=n*h(m)-H,lower=Math.floor(n/2)*I;
 blocks.push({n,probability_sum:sumP,total_correlation_nats:TC,pairwise_lower_bound_nats:lower,lower_bound_fraction:TC?lower/TC:0});
}
const tests=[
 Math.abs(joint.reduce((s,x)=>s+x,0)-1)<1e-14,
 Math.abs(joint[0]+joint[1]-m)<1e-14,
 Math.abs(joint[0]-m*m-c)<1e-14,
 epsKT>0,I>0,
 Math.abs(blocks[0].total_correlation_nats)<1e-14,
 Math.abs(blocks[1].total_correlation_nats-I)<1e-12,
 ...blocks.map(x=>Math.abs(x.probability_sum-1)<1e-12),
 ...blocks.map(x=>x.pairwise_lower_bound_nats<=x.total_correlation_nats+1e-9),
 rate100>maxPairRate
];
if(!tests.every(Boolean))throw Error(JSON.stringify(tests));
const result={fixture:{w,a,b,m,covariance:c,joint,thermal_gap_over_kBT:epsKT},pair_mutual_information_nats:I,kBT_J:kBT,pair_exergy_J:pairJ,pair_rate_for_100W:rate100,mode_rate_for_100W:2*rate100,max_pair_rate_for_100W_at_this_marginal:maxPairRate,exergy_at_1e12_pairs_per_second_W:rate1THzPower,blocks,assertions:tests.length,passed:tests.filter(Boolean).length};
console.log(JSON.stringify(result,null,2));