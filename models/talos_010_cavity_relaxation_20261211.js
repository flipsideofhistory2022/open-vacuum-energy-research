// TALOS-010: inherited ASTER014 generator, independent uniformization propagation.
function main(){
 const kb=8.617333262145e-5,g=.06,Te=300,ck=(x,m)=>{if(!x)throw Error(m)},f=x=>1/(1+Math.exp(x/(kb*Te))),bose=T=>T?1/Math.expm1(g/(kb*T)):0;
 function rates(v,N,asym=1,grid=600){
  let F=[],R=[];for(let l=1-N;l<N;l++){let a=0,b=0,q=g*l;for(let i=0;i<grid;i++){let x=-.8+1.6*(i+.5)/grid,y=x-q,K=Math.exp(-.5*((x+asym*.035)/.045)**2-.5*((y-asym*.035)/.045)**2),u=f(x),w=f(y-v);a+=K*u*(1-w)*1.6/grid;b+=K*w*(1-u)*1.6/grid;} F.push(a);R.push(b);ck(Math.abs(a-b*Math.exp((-v-q)/(kb*Te)))<1e-12,"KMS");}return {F,R};
 }
 function weights(N,rho){
  let W=Array.from({length:N},()=>Array(N).fill(0));
  for(let m=0;m<N;m++)for(let n=m;n<N;n++){let a=n-m,L=1,prev=0;for(let j=1;j<=m;j++){let next=((2*j-1+a-rho)*L-(j-1+a)*prev)/j;prev=L;L=next;}let ratio=1;for(let j=m+1;j<=n;j++)ratio*=rho/j;W[m][n]=W[n][m]=Math.exp(-rho)*ratio*L*L;}
  for(let m=0;m<N;m++)ck(W[m].reduce((a,b)=>a+b)<=1+1e-11,"displacement norm");return W;
 }
 function solve(A,b){let N=b.length;A=A.map((r,i)=>[...r,b[i]]);for(let k=0;k<N;k++){let j=k;for(let i=k+1;i<N;i++)if(Math.abs(A[i][k])>Math.abs(A[j][k]))j=i;[A[j],A[k]]=[A[k],A[j]];ck(Math.abs(A[k][k])>1e-22,"pivot");let s=A[k][k];for(let l=k;l<=N;l++)A[k][l]/=s;for(let i=0;i<N;i++)if(i!==k){let s=A[i][k];for(let l=k;l<=N;l++)A[i][l]-=s*A[k][l];}}return A.map(r=>r[N]);}

 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mat=N=>Array.from({length:N},()=>Array(N).fill(0)),id=N=>mat(N).map((r,i)=>r.map((_,j)=>i===j?1:0));
 const mul=(A,B)=>{let N=A.length,C=mat(N);for(let i=0;i<N;i++)for(let k=0;k<N;k++)if(A[i][k]!==0)for(let j=0;j<N;j++)C[i][j]+=A[i][k]*B[k][j];return C;};
 const mv=(A,p)=>A.map(r=>dot(r,p)),entropy=p=>-p.reduce((s,x)=>s+(x>0?x*Math.log(x):0),0),nb=bose(Te);
 function setup(N,v,rho,ratio,grid){
  let {F,R}=rates(v,N,1,grid),W=weights(N,rho),o=N-1,D=rho*(F[o-1]+R[o+1]-F[o+1]-R[o-1]),kap=ratio*Math.abs(D);
  let A=mat(N+3),en=Array.from({length:N},(_,i)=>g*i);
  for(let m=0;m<N;m++)for(let n=0;n<N;n++){let l=n-m,fw=W[m][n]*F[o+l],rv=W[m][n]*R[o-l],b=l===1?kap*nb*n:l===-1?kap*(1+nb)*m:0;
   if(l){A[n][m]+=fw+rv+b;A[m][m]-=fw+rv+b;}
   A[N][m]+=-v*(fw-rv);A[N+1][m]+=v*(rv-fw)-g*l*(fw+rv);A[N+2][m]+=-g*l*b;
  }
  for(let m=0;m<N;m++)ck(Math.abs(dot(en,A.slice(0,N).map(r=>r[m]))-A[N][m]+A[N+1][m]+A[N+2][m])<1e-11,"generator first law");
  return {N,A,en,kap};
 }
 function exp(A,t){let N=A.length,norm=Math.max(...A.map(r=>r.reduce((s,x)=>s+Math.abs(x),0)))*t,s=Math.max(0,Math.ceil(Math.log2(norm/.25))),B=A.map(r=>r.map(x=>x*t/2**s)),E=id(N),term=id(N);
  for(let k=1;k<=24;k++){term=mul(term,B).map(r=>r.map(x=>x/k));for(let i=0;i<N;i++)for(let j=0;j<N;j++)E[i][j]+=term[i][j];}
  for(let k=0;k<s;k++)E=mul(E,E);return E;
 }

 function run(N,v,grid){
  let z=setup(N,v,.1,.25,grid),A=z.A,L=A.slice(0,N).map(r=>r.slice(0,N)),M=L.map(r=>r.slice()),rhs=Array(N).fill(0);M[N-1]=Array(N).fill(1);rhs[N-1]=1;
  let pstar=solve(M,rhs),p0=Array.from({length:N},(_,i)=>Math.exp(-g*i/(kb*Te)));let s=p0.reduce((a,b)=>a+b,0);p0=p0.map(x=>x/s);
  const U=p=>dot(z.en,p),erg=p=>U(p)-dot(z.en,p.slice().sort((a,b)=>b-a)),tv=p=>.5*p.reduce((s,x,i)=>s+Math.abs(x-pstar[i]),0);
  const rate=Math.max(...L.map((r,i)=>-r[i])),dim=N+3;
  // Augmented generator: rewards propagated by same series, not probabilities.
  let P=id(dim).map((r,i)=>r.map((x,j)=>x+A[i][j]/rate));
  ck(P.slice(0,N).every(row=>row.slice(0,N).every(x=>x>=-1e-12)),"stochastic transition");
  function prop(y,T){let pieces=Math.max(1,Math.ceil(T*rate/8)),mu=T*rate/pieces;for(let j=0;j<pieces;j++){
    let term=y.slice(),w=Math.exp(-mu),o=term.map(x=>w*x);
    for(let k=1;k<=60;k++){term=mv(P,term);w*=mu/k;for(let i=0;i<dim;i++)o[i]+=w*term[i];}y=o;
   }return y;
  }
  let y=[...p0,0,0,0],prev=0,rows=[],maxLedger=0,maxCompare=0;
  for(let t of [0,50,200,800,1600,3200,6400,12800]){
   y=prop(y,t-prev);prev=t;let p=y.slice(0,N),input=y[N],ql=y[N+1],qb=y[N+2],du=U(p)-U(p0),W=erg(p),deltaF=du-kb*Te*(entropy(p)-entropy(p0)),sigma=kb*Te*(entropy(p)-entropy(p0))+ql+qb;
   let ledger=Math.abs(input-du-ql-qb);maxLedger=Math.max(maxLedger,ledger);
   ck(Math.abs(p.reduce((a,b)=>a+b,0)-1)<2e-10&&p.every(x=>x>=-1e-12)&&ledger<1e-8&&sigma>=-1e-8&&Math.abs(input-deltaF-sigma)<1e-8&&W>=-1e-9&&deltaF>=W-1e-8,"transient ledger");
   if(t===800||t===3200){let check=mv(exp(A,t),[...p0,0,0,0]);maxCompare=Math.max(maxCompare,...check.map((x,i)=>Math.abs(x-y[i])));}
   rows.push({t,mean:U(p)/g,erg:W,deltaF,input,ql,qb,tv:tv(p),entropyProductionEnergy:sigma,tail:p.slice(-4).reduce((a,b)=>a+b,0)});
  }
  ck(Math.max(...mv(L,pstar).map(Math.abs))<1e-10&&pstar.every(x=>x>=-1e-12),"stationary");
  ck(maxCompare<1e-7,"independent propagation");
  if(v===0)ck(rows.every(x=>Math.abs(x.input)<1e-10&&Math.abs(x.deltaF)<1e-10&&Math.abs(x.erg)<1e-10),"Gibbs control");
  return {N,v,grid,kap:z.kap,rate,stationaryMean:U(pstar)/g,stationaryErg:erg(pstar),rows,maxLedger,maxCompare};
 }
 let coarse=run(48,.2,600),fine=run(72,.2,1200),nullCase=run(48,0,600),maxRefine=0;
 for(let i=0;i<fine.rows.length;i++)for(let k of ["mean","erg","deltaF","input","ql","qb","tv"])maxRefine=Math.max(maxRefine,Math.abs(fine.rows[i][k]-coarse.rows[i][k]));
 ck(maxRefine<1e-6&&fine.rows.every(x=>x.tail<1e-9),"cutoff convergence");
 return {status:"PASS",startingCommit:"79bc876206df0f1b16f1fd1cdb28bc86f723b7c1",runtime:"ECMAScript isolate; version unavailable",coarse,fine,nullCase,maxRefine};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
