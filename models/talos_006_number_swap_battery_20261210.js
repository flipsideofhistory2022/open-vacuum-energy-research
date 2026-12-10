// TALOS-006: explicit battery for Aster-II-008 disjoint number swaps.
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},h=p=>p>0?-p*Math.log(p):0;
 function calc(q,l,M){
  const x=-Math.log(q),b=(1-l)*(1-q)**2;
  let n0=1;if(l===0)n0=Infinity;else if(l<1){n0=Math.max(1,Math.floor(1+Math.log(l/b)/Math.log(q))+1);while(n0>1&&l>b*q**(n0-2))n0--;while(l<=b*q**(n0-1))n0++}
  let plus=0,minus=0,closedP=0,closedM=0;
  if(n0<=M){let count=M-n0+1,g1=-Math.expm1(count*Math.log(q)),g2=-Math.expm1(2*count*Math.log(q));
   closedP=b*q**(2*n0)*g2/(1-q*q)+l*q**n0*g1;closedM=b*q**(2*n0-1)*g2/(1-q*q);
   for(let n=n0;n<=M;n++){let ph=b*q**(2*n)+l*(1-q)*q**n,pl=b*q**(2*n-1);ck(ph>=pl-1e-15,"inversion");plus+=ph;minus+=pl;}
  }
  let p0=1-plus-minus,mean=plus-minus,S=h(plus)+h(minus)+h(p0),F=mean-S/x;
  let sorted=[minus,p0,plus].sort((a,b)=>b-a),erg=mean-sorted[1]-2*sorted[2],mutual=S;
  let witness=M>=n0?l*q**n0-(1-l)*(1-q)**3*q**(2*n0-1)/(1-q*q):0;
  let err=Math.max(Math.abs(plus-closedP),Math.abs(minus-closedM));
  ck(err<1e-12&&p0>=-1e-12&&mean>=-1e-12&&plus<=q+1e-12&&F<=1e-12&&mean<=witness+1e-12,"probability/work/free energy");
  ck(Math.abs((-mean)+F+mutual/x)<1e-12,"joint free energy ledger");
  return {q,lambda:l,M,n0:Number.isFinite(n0)?n0:null,plus,minus,p0,mean,S,deltaF:F,deltaErgotropy:erg,mutual,fieldDeltaF:-mean,correlationF:mutual/x,err};
 }
 let cases=[];for(let q of [.1,.5,.9,.99])for(let l of [0,.001,.01,.1,1])for(let M of [8,64,4096])cases.push(calc(q,l,M));
 let seed=6062026;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 let maxErr=0,maxF=0,positive=0,positiveErg=0;
 for(let i=0;i<2000;i++){let q=.02+.96*rnd(),l=10**(-6*rnd()),M=1+Math.floor(1000*rnd()),z=calc(q,l,M);maxErr=Math.max(maxErr,z.err);maxF=Math.max(maxF,z.deltaF);positive+=z.mean>0;positiveErg+=z.deltaErgotropy>0;}
 // Explicit permutation on truncated field and battery, leaving all unselected levels alone.
 let permutationChecks=0,maxPermutationError=0;
 for(let q of [.2,.5,.8])for(let l of [0,.01,.1,1]){
  let M=8,z=calc(q,l,M),dim=3*(M+1)**2,idx=(a,b,k)=>3*(a*(M+1)+b)+k,perm=Array.from({length:dim},(_,i)=>i),energy=i=>{let k=i%3,j=(i-k)/3,b=j%(M+1),a=(j-b)/(M+1);return a+b+k};
  function swap(a,b){ck(perm[a]===a&&perm[b]===b&&energy(a)===energy(b),"disjoint energy conserving");perm[a]=b;perm[b]=a}
  if(z.n0!==null)for(let n=z.n0;n<=M;n++){swap(idx(n,n,1),idx(n,n-1,2));swap(idx(n,n-1,1),idx(n,n,0))}
  ck(new Set(perm).size===dim,"bijection");
  let pre=Array(dim).fill(0),post=Array(dim).fill(0),b=(1-l)*(1-q)**2;
  for(let a=0;a<=M;a++)for(let c=0;c<=M;c++)pre[idx(a,c,1)]=b*q**(a+c)+(a===c?l*(1-q)*q**a:0);
  for(let i=0;i<dim;i++)post[perm[i]]=pre[i];
  let P=[0,0,0];for(let i=0;i<dim;i++)P[i%3]+=post[i];let tail=1-pre.reduce((a,b)=>a+b,0);P[1]+=tail;
  let fieldErr=0;for(let a=0;a<=M;a++)for(let c=0;c<=M;c++){let old=pre[idx(a,c,1)],expected=old;
   if(z.n0!==null&&a>=z.n0&&a<=M&&(c===a||c===a-1))expected=pre[idx(a,c===a?a-1:a,1)];
   fieldErr=Math.max(fieldErr,Math.abs(expected-post[idx(a,c,0)]-post[idx(a,c,1)]-post[idx(a,c,2)]));}
  let err=Math.max(fieldErr,Math.abs(P[0]-z.minus),Math.abs(P[1]-z.p0),Math.abs(P[2]-z.plus));ck(err<1e-12,"permutation marginal");maxPermutationError=Math.max(maxPermutationError,err);permutationChecks++;
 }
 return {status:"PASS",startingCommit:"db87397f011130b9885261dc0fb1d497d172630f",runtime:"ECMAScript isolate; version unavailable",seed:6062026,cases,randomChecks:2000,positive,positiveErg,maxErr,maxF,permutationChecks,maxPermutationError};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
