'use strict';
const pi=Math.PI,a=pi*pi/3,qc=pi/(2*(a-1));
let checks=0;
function check(x,msg){if(!x)throw Error(msg);checks++}
const near=(x,y,t=1e-11)=>Math.abs(x-y)<=t*Math.max(1,Math.abs(x),Math.abs(y));
const A=y=>y===0?1:(pi*y)/Math.tanh(pi*y);
const S=y=>y===0?1:(pi*y)/Math.sinh(pi*y);
const dr=y=>y*y/(Math.hypot(1,y)+1);
const decay=(Q,y)=>Math.exp(-pi/Q*dr(y));
const R=(Q,y)=>A(y)/(1+y*y)*decay(Q,y);
const Rs=(Q,y)=>S(y)/(1+y*y)*decay(Q,y);
const cap=(Q,y)=>Math.exp((2*(a-1)-pi/Q)*dr(y));
const scalarCap=(Q,y)=>decay(Q,y)/(1+y*y);
// Conservative interval upper from monotone A, denominator and decay.
function intervalUpper(Q,lo,hi){return A(hi)/(1+lo*lo)*decay(Q,lo);}
function optimize(Q,tol=2e-7){
 let best=1,ybest=0;
 for(let i=0;i<=10000;i++){const y=i/1000,v=R(Q,y);if(v>best){best=v;ybest=y}}
 let stack=[[0,10]],visited=0,maxPruned=0;
 while(stack.length){
  const [lo,hi]=stack.pop(),u=intervalUpper(Q,lo,hi)+2e-14;visited++;
  if(u<=best+tol){maxPruned=Math.max(maxPruned,u);continue}
  const mid=(lo+hi)/2,v=R(Q,mid);
  if(v>best){best=v;ybest=mid}
  if(visited>2e6||mid===lo||mid===hi)throw Error('interval check did not converge');
  stack.push([lo,mid],[mid,hi]);
 }
 const tail=pi/10+.01; // coth z <= 1+1/z; for y>=10
 const upper=Math.max(best,maxPruned,tail);
 check(upper>=best&&upper-best<=tol+1e-13,'interval bound');
 check(tail<1,'tail');
 const ef=1/(1+ybest*ybest);
 return {Q,y_candidate:ybest,rate_ratio_lower:best,rate_ratio_upper:upper,relative_rate_advantage:best-1,electric_energy_fraction:ef,magnetic_energy_fraction:1-ef,fixed_rest_energy_budget_time_ratio:1/best,restored_magnetic_budget_time_ratio:ef/best,scalar_rate_ratio_same_split:Rs(Q,ybest),intervals_visited:visited,tolerance:tol};
}
const rows=[];
for(const Q of [.1,.5,qc,.7,.8,1,2,5]){
 check(near(R(Q,0),1)&&near(Rs(Q,0),1),'pure E');
 for(let j=0;j<=2000;j++){
  const y=j/200;
  check(A(y)<=1+a*y*y+1e-12,'partial fraction bound');
  check(Math.log(A(y)/(1+y*y))<=2*(a-1)*dr(y)+1e-12,'log bound');
  check(Rs(Q,y)<=scalarCap(Q,y)+1e-12&&Rs(Q,y)<=1+1e-12,'scalar control');
  if(Q<=qc)check(R(Q,y)<=1+1e-12&&R(Q,y)<=cap(Q,y)+1e-12,'threshold');
 }
 if(Q<=qc)rows.push({Q,y_candidate:0,rate_ratio_lower:1,rate_ratio_upper:1,analytic:true});
 else rows.push(optimize(Q));
}
for(const y of [.01,.05,.1,.5,1,2]){
 let spin=1,scalar=0;
 for(let n=1;n<=3000;n++)spin+=2*Math.exp(-2*pi*y*n);
 for(let n=0;n<3000;n++)scalar+=2*Math.exp(-(2*n+1)*pi*y);
 check(near(pi*y*spin,A(y))&&near(pi*y*scalar,S(y)),'Landau geometric sums');
}
for(const Q of [.5,.8,1,2]){
 const y=1e-4;
 const numerical=(R(Q,y)-1)/(y*y);
 check(Math.abs(numerical-(a-1-pi/(2*Q)))<2e-7,'quadratic expansion');
}
function invariantRatio(Q,m,cosAngle,scalar=false){
 const E=Q/Math.hypot(1,m),B=m*E;
 const F=(E*E-B*B)/2,G=E*B*cosAngle,root=Math.hypot(F,G);
 const x=Math.sqrt(Math.max(0,root+F)),v=Math.sqrt(Math.max(0,root-F));
 if(x===0)return 0;
 const y=v/x;
 const pref=scalar?S(y):A(y);
 return (x*x/(Q*Q))*pref*Math.exp(-pi*(1/x-1/Q));
}
for(const Q of [.5,1,2])for(const m of [.05,.2,.5,1,2,5]){
 let prev=0;
 for(let i=0;i<=100;i++){
  const p=invariantRatio(Q,m,i/100);
  check(p>=prev-2e-14,'orientation monotonic');
  check(p<=R(Q,m)+2e-14,'parallel upper');
  check(invariantRatio(Q,m,i/100,true)<=1+2e-14,'scalar arbitrary orientation');
  prev=p;
 }
 check(near(prev,R(Q,m)),'parallel identity');
}
check(near(invariantRatio(1,1,0),0),'null crossed field');
// Normalized rest-energy ledger at the candidate with total field budget 1:
for(const row of rows.filter(x=>!x.analytic)){
 const f=row.electric_energy_fraction,rate=row.rate_ratio_lower;
 for(const eta of [0,.4,1]){
  const time=f/rate,restYield=rate*time,delivered=eta*restYield;
  check(near(restYield,f),'finite E-only depletion bound');
  check(delivered<=f+1e-12&&delivered+(1-f)<=1+1e-12,'magnetic restored ledger');
 }
}
console.log(JSON.stringify({scope:'dimensionless prescribed constant external fields; not apparatus or empirical data',threshold_Q:qc,series_coefficient:a-1,checks,rows},null,2));
