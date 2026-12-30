function analyze(){
 let checks=0,maxResidual=0;function eq(a,b,tol=2e-10){const d=Math.abs(a-b);if(d>tol*Math.max(1,Math.abs(a),Math.abs(b)))throw Error("mismatch "+a+" "+b);maxResidual=Math.max(maxResidual,d);checks++}
 function ok(a){if(!a)throw Error("failed check "+checks);checks++}
 function h(p){return p===0||p===1?0:-p*Math.log(p)-(1-p)*Math.log1p(-p)}
 function calc(x,p,N){if(p===0)return {P:0,H:0,HB:0,conditional:0,energy:0,batteryF:0,net:0};
 const P=-Math.expm1(N*Math.log1p(-p)),H=P*h(p)/p,HB=h(P);
 return {P,H,HB,conditional:H-HB,energy:P*x,batteryF:P*x-HB,net:P*x-H}}
 const rows=[];
 for(const x of [.1,.5,1,2,5,10])for(const N of [1,2,10,100,1000]){
  const q=Math.exp(-x),r=calc(x,q,N);
  let survival=1,entropy=0,s=0,m=0;for(let k=1;k<=N;k++){const a=survival*q;s+=a;if(a>0)entropy-=a*Math.log(a);survival*=1-q;m=q*(1-m)}
  if(survival>0)entropy-=survival*Math.log(survival);
  eq(s+survival,1);eq(r.P,s);eq(r.H,entropy);eq(r.batteryF-r.conditional,r.net);ok(r.conditional>=-1e-12);ok(r.net<0);ok(m<=q+1e-14);ok(r.P>=q-1e-14);
  rows.push({x,N,q,...r,memorylessP:m,attempts:r.P/q});
 }
 // finite oscillator Gibbs weights, exact discrete branch enumeration of the controlled swap.
 const finite=[];
 for(const x of [.5,2,5])for(const L of [1,3,5])for(const N of [1,3,5]){
  const q=Math.exp(-x),weights=Array.from({length:L+1},(_,n)=>q**n),Z=weights.reduce((a,b)=>a+b,0),g=weights.map(a=>a/Z),p=1-g[0];
  eq(p,q*(1-g[L]));ok(p<=q+1e-14);
  // swap (0,n)<->(1,n-1) on each shell, boundaries fixed.
  const swap=(b,n)=>b===0&&n>0?[1,n-1]:b===1&&n<L?[0,n+1]:[b,n];
  for(let b=0;b<2;b++)for(let n=0;n<=L;n++){const [bb,nn]=swap(b,n);eq(b+n,bb+nn,0);const [bbb,nnn]=swap(bb,nn);eq(b,bbb,0);eq(n,nnn,0)}
  const bins=Array(N+1).fill(0);let paths=0,flux=0;
  function recurse(k,b,first,w,loss){
   if(k===N){bins[first]+=w;flux+=w*loss;eq(loss,b,0);paths++;return}
   for(let n=0;n<=L;n++){const [bb,nn]=first===0?swap(b,n):[b,n];const f=first===0&&bb===1?k+1:first;recurse(k+1,bb,f,w*g[n],loss+n-nn)}
  }
  recurse(0,0,0,1,0);
  const r=calc(x,p,N),mass=bins.reduce((a,b)=>a+b,0),P=1-bins[0],H=-bins.reduce((a,b)=>a+(b>0?b*Math.log(b):0),0);
  eq(mass,1);eq(P,r.P);eq(H,r.H);eq(flux,r.P);ok(r.net<=0);
  for(let k=1;k<=N;k++)eq(bins[k],p*(1-p)**(k-1));
  finite.push({x,L,N,p,paths,P,H,net:r.net,expectedBathEnergyLossInGapUnits:flux});
 }
 const zero=calc(2,0,100);eq(zero.P,0,0);eq(zero.net,0,0);
 return {units:"energy/free energy in k_B T; entropy nats; x=gap/(k_B T)",rows,finite,zero,checks,maxResidual}
}
console.log(JSON.stringify(analyze(),null,2));
