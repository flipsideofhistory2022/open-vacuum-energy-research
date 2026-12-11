// TALOS-013: single-mode number-dephased squeezed vacuum after pure loss.
function main(){
 const ck=(b,m)=>{if(!b)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0);
 function calc(n,eta,K){
  let q=n/(1+n),D=1-q*(1-eta)**2,A=q*eta*(1-eta)/D,B=q*eta*eta/D,p=[Math.sqrt((1-q)/D)];
  for(let k=0;k<K-1;k++)p.push(((2*k+1)*A*p[k]+(k?k*B*p[k-1]:0))/(k+1));
  let E=sum(p.map((v,k)=>k*v)),mass=sum(p),pass=sum(p.slice().sort((a,b)=>b-a).map((v,k)=>k*v)),lower=Math.max(0,E-pass),tail=Math.max(0,eta*n-E),upper=lower+tail;
  let gauss=.5+eta*n-Math.sqrt(.25+eta*(1-eta)*n);
  let inv=p.reduce((s,v,k)=>s+(k>0&&v>p[k-1]+1e-14?1:0),0);
  ck(Math.abs(mass-1)<1e-9&&Math.abs(eta*n-E)<1e-8&&lower<=upper+1e-12&&upper<=gauss+1e-8&&upper<=eta*n+1e-8,"energy bound");
  return {n,eta,K,mass,E,pass,lower,upper,tail,gauss,adjacentInversions:inv,p0:p[0],p1:p[1],p2:p[2],p3:p[3]};
 }
 const cases=[];let maxRef=0,maxTail=0,maxDirect=0;
 for(let n of [.01,.1,1,5])for(let eta of [0,.25,.5,.75,.9,.99,1]){
  let a=calc(n,eta,512),b=calc(n,eta,1024);maxRef=Math.max(maxRef,Math.abs(a.lower-b.lower));maxTail=Math.max(maxTail,b.tail);
  if(eta===1)ck(Math.abs(b.lower-n/2)<1e-9,"lossless parity");
  if(eta===0)ck(b.upper===0,"vacuum");
  // independent binomial thinning via recurrence of initial pair probabilities; 300 pairs.
  let p=Array(601).fill(0),q=n/(1+n),pn=Math.sqrt(1-q);
  for(let j=0;j<=300;j++){
   let N=2*j;
   if(eta===0)p[0]+=pn;else if(eta===1)p[N]+=pn;else{
    // recursively generate binomial from modal index to avoid underflow at high eta.
    let m=Math.floor((N+1)*eta),w=Array(N+1).fill(0);w[m]=1;
    for(let k=m;k>0;k--)w[k-1]=w[k]*k/(N-k+1)*(1-eta)/eta;
    for(let k=m;k<N;k++)w[k+1]=w[k]*(N-k)/(k+1)*eta/(1-eta);
    let norm=sum(w);for(let k=0;k<=N;k++)p[k]+=pn*w[k]/norm;
   }
   pn*=q*(2*j+1)/(2*j+2);
  }
  let E=sum(p.map((v,k)=>k*v)),W=E-sum(p.slice().sort((a,b)=>b-a).map((v,k)=>k*v));
  maxDirect=Math.max(maxDirect,Math.abs(W-b.lower),Math.abs(p[0]-b.p0),Math.abs(p[1]-b.p1),Math.abs(p[2]-b.p2));ck(Math.abs(W-b.lower)<1e-8,"independent thinning");
  cases.push({coarse:a,fine:b,directWork:W});
 }
 return {status:"PASS",startingCommit:"7cd1b8a660adf2f068f3ad3f62712a7b9c43a6a8",runtime:"ECMAScript isolate; version unavailable",cases,maxRef,maxTail,maxDirect};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
