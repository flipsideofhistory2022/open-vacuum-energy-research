function experiment(){
 let checks=0,maxerr=0;function check(x,msg){checks++;if(!x)throw Error(msg)}
 const h=p=>p<=0||p>=1?0:-p*Math.log(p)-(1-p)*Math.log1p(-p);
 const d=(q,p)=>(q<=0?0:q*Math.log(q/p))+(q>=1?0:(1-q)*Math.log((1-q)/(1-p)));
 function run(N,p,e,exhaustive){
  const b=[(1-p)**N];for(let k=0;k<N;k++)b.push(b[k]*(N-k)*p/((k+1)*(1-p)));
  const sum=b.reduce((a,v)=>a+v,0);check(Math.abs(sum-1)<1e-12,"mass");
  function score(f){
   let y=0,z=0,m=0,n=0;for(let k=0;k<=N;k++){let a=e+(1-2*e)*Number(f(k));y+=b[k]*a;z+=b[k]*(1-a);m+=b[k]*a*k/N;n+=b[k]*(1-a)*k/N}
   const q1=y?m/y:p,q0=z?n/z:p,local=N*(y*d(q1,p)+z*d(q0,p)),reset=-(y?y*Math.log(y):0)-(z?z*Math.log(z):0),joint=reset-h(e);
   const residual=joint-reset+h(e);maxerr=Math.max(maxerr,Math.abs(residual));
   check(local<=joint+1e-12,`local ${local} joint ${joint}`);check(joint<=reset+1e-12,"reset");check(Math.abs(y*q1+z*q0-p)<1e-12,"mean");
   return {local,joint,reset,net_joint:joint-reset,net_local:local-reset,y,q0,q1};
  }
  let best={local:-Infinity};for(let k=1;k<=N;k++){const s=score(j=>j>=k);if(s.local>best.local)best={threshold:k,...s}}
  const parity=score(k=>k%2===1);
  let full=null;if(exhaustive){full={local:-Infinity};for(let mask=1;mask<(1<<(N+1))-1;mask++){const s=score(k=>(mask>>k)&1);if(s.local>full.local)full={mask,...s}}check(Math.abs(full.local-best.local)<1e-12,"optimum")}
  return {N,p,flip:e,best_threshold:best,parity,exhaustive_best:full};
 }
 const rows=[run(8,.25,0,true),run(8,.25,.1,true),run(32,.25,0,false),run(32,.25,.1,false)];
 return {rows,checks,maxerr,units:"kBT per readout",scope:"fixed binomial body, binary deterministic encoder, independent binary symmetric channel, receiver record independent erasure"};
}
console.log(JSON.stringify(experiment(),null,2));
