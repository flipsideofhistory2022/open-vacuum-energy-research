// TALOS-015: analytic single-copy passivity boundary of dephased squeezed vacuum.
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 function threshold(n){let b=(1+Math.sqrt(1+8/(1+n)))/2;return b/(1+b)}
 function evalCase(n,eta,K=256){
  let q=n/(1+n),D=1-q*(1-eta)**2,A=q*eta*(1-eta)/D,B=q*eta*eta/D,b=eta/(1-eta),p0=Math.sqrt((1-q)/D);
  if(eta===0||n===0)return {n,eta,passive:true,r2:0,witness:0,maxRatio:0};
  if(eta===1)return {n,eta,passive:false,r2:null,witness:p0*q/2,maxRatio:null};
  let r2=(3*A+b)/2,passive=eta<=threshold(n),rr=A,maxRatio=rr,maxBoundSlack=0;
  ck((r2<=1+1e-12||!passive)&&(r2>=1-1e-12||passive),"boundary");
  for(let k=1;k<K;k++){
   let next=((2*k+1)*A+k*B/rr)/(k+1);
   maxRatio=Math.max(maxRatio,next);
   if(passive){ck(next<=1+1e-12,"monotonic");if(k>=2){
    let lb=A*((2*k-1)+(k-1)*b)/k,ub=((2*k+1)/(2+b)+k*k*b/((2+b)*k-(1+b)))/(k+1);
    ck(rr+1e-12>=lb&&next<=ub+1e-12&&ub<=1+1e-12,"induction");maxBoundSlack=Math.max(maxBoundSlack,next-ub);
   }}
   rr=next;
  }
  let witness=p0*A*(r2-1);
  ck(passive?witness<=1e-12:witness>=-1e-12,"swap");
  return {n,eta,passive,r2,witness:Math.max(0,witness),maxRatio,maxBoundSlack};
 }
 let cases=[],seed=15015,rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let n of [.000001,.01,.1,1,5,100,1000000]){let t=threshold(n);cases.push({n,threshold:t,below:evalCase(n,t-1e-6),above:evalCase(n,t+1e-6),half:evalCase(n,.5)});}
 let checks=0,passive=0,active=0;
 for(let j=0;j<10000;j++){let n=10**(-6+12*rnd()),eta=rnd(),z=evalCase(n,eta);if(z.passive)passive++;else active++;checks++}
 let janus=evalCase(1,.5);ck(Math.abs(janus.r2-5/7)<1e-12,"Janus");
 return {status:"PASS",startingCommit:"3823ac3a978887b70b4e479fb1fa0f4a59516215",runtime:"ECMAScript isolate; version unavailable",cases,checks,passive,active,janus};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
