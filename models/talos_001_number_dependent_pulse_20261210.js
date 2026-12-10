// TALOS-001, adapted from ASTER-014 (Aster), pinned starting commit ffc91367963a96bb4291ed26b391775d2463bce2. Node.js, no dependencies.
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
 function cycle(z,E,k,theta=null){
  let N=z.N,h=k*g,b=1/(1+Math.exp(h/(kb*Te))),S=mat(N),out=Array(N).fill(0);
  function prob(m){if(m<k||m>=N)return 0;if(theta===null)return 1;let a=1;for(let j=0;j<k;j++)a*=Math.sqrt((m-j)/(k+5-j));return Math.sin(theta*a)**2;}
  for(let m=0;m<N;m++){let d=(1-b)*prob(m),u=b*prob(m+k);if(m>=k)S[m-k][m]+=d;if(m+k<N)S[m+k][m]+=u;S[m][m]+=1-d-u;out[m]=d+b-u;}
  let P=E.slice(0,N).map(r=>r.slice(0,N)),M=mul(P,S),A=M.map((r,i)=>r.map((x,j)=>x-(i===j?1:0)));A[N-1]=Array(N).fill(1);let rhs=Array(N).fill(0);rhs[N-1]=1;
  let p=solve(A,rhs);ck(p.every(x=>x>=-1e-11),"probability");p=p.map(x=>Math.max(0,x));let sum=p.reduce((a,b)=>a+b);p=p.map(x=>x/sum);
  let q=mv(S,p),res=mv(E,[...q,0,0,0]),c=dot(out,p),input=res[N],ql=res[N+1],qb=res[N+2],energy=h*(c-b),ds=entropy([1-c,c])-entropy([1-b,b]),free=energy-kb*Te*ds,erg=h*Math.max(0,2*c-1),mi=entropy(q)-entropy(p)+ds;
  ck(Math.max(...p.map((x,i)=>Math.abs(x-res[i])))<1e-9,"cycle residual");
  ck(Math.abs(dot(z.en,p)-dot(z.en,q)-energy)<1e-9,"collision energy");
  ck(mi>=-1e-9,"collision mutual info");
  let sc=kb*Te*(entropy(p)-entropy(q))+ql+qb;
  ck(sc>=-1e-9&&Math.abs(input-free-sc-kb*Te*mi)<1e-8,"entropy budget");
  ck(Math.abs(input-energy-ql-qb)<1e-8&&free>=-1e-10&&input>=free-1e-8,"cycle work");
  return {input,energy,free,erg,c,mi,sc,tail:p.slice(-4).reduce((a,b)=>a+b),mean:dot(z.en,p)/g};
 }
 const scan=(z,E,k,steps)=>{let best=null;for(let j=0;j<=steps;j++){let theta=Math.PI*j/steps,x=cycle(z,E,k,theta);if(!best||x.free>best.free)best={theta,...x};}return best;};
 let results=[],maxError=0,maxGridDelta=0;
 for(let t of [200,800,3200]){
 let a=setup(48,.2,.1,.25,600),b=setup(72,.2,.1,.25,1200),E=exp(a.A,t),F=exp(b.A,t);
 for(let k of [1,4,8,12]){
 let ideal=cycle(b,F,k),coarse=scan(a,E,k,32),fine=scan(b,F,k,64),matched=cycle(a,E,k,fine.theta);
 let err=Math.max(Math.abs(matched.free-fine.free),Math.abs(matched.input-fine.input));maxError=Math.max(err,maxError);maxGridDelta=Math.max(maxGridDelta,Math.abs(fine.free-coarse.free));
 ck(err<1e-6&&fine.tail<1e-9,"cutoff convergence");ck(fine.free>=coarse.free-1e-6,"nested grid");
 let none=cycle(b,F,k,0);ck(Math.abs(none.free)<1e-10&&Math.abs(none.energy)<1e-10,"zero pulse");
 results.push({t,k,ideal,coarse,fine,freeRatio:fine.free/ideal.free,rateUpper:fine.free/t,efficiency:fine.free/fine.input});
 }}
 let z=setup(48,0,.1,.25,600),E=exp(z.A,200);
 for(let k of [1,4,8,12])for(let theta of [0,.13,Math.PI/2,Math.PI]){let x=cycle(z,E,k,theta);ck(Math.abs(x.free)<1e-10&&Math.abs(x.input)<1e-10&&Math.abs(x.energy)<1e-10,"equilibrium");}
 return {status:"PASS",startingCommit:"ffc91367963a96bb4291ed26b391775d2463bce2",runtime:"ECMAScript",randomSeeds:[],parameters:{k:[1,4,8,12],recharge_s:[200,800,3200],thetaRange:[0,Math.PI],referencePhotonNumber:"k+5",cutoff:[48,72],quadrature:[600,1200],gridIntervals:[32,64]},maxError,maxGridDelta,zeroPulseControls:12,equilibriumControls:16,results};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
