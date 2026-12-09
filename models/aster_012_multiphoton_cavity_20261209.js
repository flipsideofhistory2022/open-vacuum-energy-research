// ASTER-012: Node.js, no dependencies.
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
 function calc(N,rho,v,T,kappa,clamped=false,grid=600,linear=false){
  const {F,R}=rates(v,N,1,grid),W=weights(N,rho),nb=bose(T),ne=bose(Te),off=N-1;
  if(linear)for(let m=0;m<N;m++)for(let n=0;n<N;n++)W[m][n]=m===n?1:Math.abs(m-n)===1?rho*Math.max(m,n):0;
  let A=Array.from({length:N},()=>Array(N).fill(0));
  for(let m=0;m<N;m++)for(let n=0;n<N;n++)if(m!==n){let l=n-m,r=W[m][n]*(F[off+l]+R[off-l]);if(n===m+1)r+=kappa*nb*n;if(n===m-1)r+=kappa*(1+nb)*m;A[n][m]+=r;A[m][m]-=r;}
  let p;if(clamped){p=Array.from({length:N},(_,m)=>(nb/(1+nb))**m);let z=p.reduce((a,b)=>a+b);p=p.map(x=>x/z);}
  else {let B=A.map(r=>[...r]);B[N-1]=Array(N).fill(1);let b=Array(N).fill(0);b[N-1]=1;p=solve(B,b);ck(p.every(x=>x>=-1e-13),"positivity");ck(Math.abs(p.reduce((a,b)=>a+b)-1)<1e-10,"norm");ck(A.every(row=>Math.abs(row.reduce((s,x,i)=>s+x*p[i],0))<1e-11),"stationary");}
  let J=0,Qe=0,Qb=0,mean=0,n2=0,tail=0,S=0;
  for(let m=0;m<N;m++){mean+=m*p[m];n2+=m*(m-1)*p[m];if(m>=N-4)tail+=p[m];
   for(let n=0;n<N;n++){let l=n-m,fw=p[m]*W[m][n]*F[off+l],rv=p[n]*W[m][n]*R[off+l],j=fw-rv;J+=j;Qe+=g*l*j;if(fw>0&&rv>0)S+=kb*j*Math.log(fw/rv);}
   if(m<N-1){let fw=p[m]*kappa*nb*(m+1),rv=p[m+1]*kappa*(1+nb)*(m+1);Qb+=g*(fw-rv);if(fw>0&&rv>0)S+=kb*(fw-rv)*Math.log(fw/rv);}
  }
  let P=v*J,Qlead=-P-Qe;
  if(!clamped){ck(Math.abs(Qe+Qb)<1e-11,"heat balance");if(T>0){let sr=Qlead/Te-Qb/T;ck(sr>=-1e-13&&Math.abs(sr-S)<1e-10,"entropy");if(P>1e-12){let hot=T>Te?Qb:-Qlead;ck(P<=hot*(1-Math.min(T,Te)/Math.max(T,Te))+1e-11,"Carnot");}}
   if(v===0&&(T===Te||kappa===0)){ck(Math.abs(J)<1e-12&&Math.abs(mean-ne)<1e-9,"equilibrium");}if(kappa===0)ck(P<=1e-12,"isolated power");}
  return {J,Qe,Qb,mean,g2:n2/(mean*mean),tail,P};
 }
 const {F,R}=rates(0,3),D=F[0+1]+R[2+1]||0; // replaced below by explicit q indices
 const ref= rates(0,3),d0=ref.F[1]+ref.R[3]-ref.F[3]-ref.R[1];
 ck(Math.abs(d0-.037455156)<1e-8,"Theo reproduction damping");
 const lines=["ASTER-012: Te=300K, gap=.06eV, Gaussian asymmetric filter as Theo 015/016; illustrative rates.",
 "rho kappa/(rho D0) J/J_clamped single_photon_prediction heat_ratio mean_n g2 deviation_current_heat_ratio tail"];
 let count=0,maxdiff=0;
 for(let rho of [.01,.3,1,3]){
  const cl=calc(40,rho,0,600,0,true);for(let r of [0,.01,.1,1,10,100]){
   let k=r*rho*d0,x=calc(24,rho,0,600,k),y=calc(40,rho,0,600,k, false,1200);
   maxdiff=Math.max(maxdiff,Math.abs(x.J-y.J));ck(Math.abs(x.J-y.J)<1e-9&&Math.abs(x.mean-y.mean)<1e-7,"cutoff/grid");
   ck(y.tail<1e-12,"tail");const jr=y.J/cl.J,hr=y.Qb/(-cl.Qe);
   lines.push([rho,r,jr,r/(1+r),hr,y.mean,y.g2,jr-hr,y.tail].map(z=>z.toExponential(8)).join(" "));count++;
  }
 }
 for(let rho of [.01,.3,1,3])for(let T of [0,300,600])for(let v of [-.02,0,.005,.01,.02])for(let r of [0,.1,1,10]){let z=calc(24,rho,v,T,r*rho*d0);ck(z.tail<1e-8,"grid tail");count++;}
 for(let r of [.01,.1,1,10,100]){let cl=calc(40,1,0,600,0,true,600,true),x=calc(40,1,0,600,r*d0,false,600,true);ck(Math.abs(x.J/cl.J-r/(1+r))<1e-10,"Theo suppression");}
 lines.push(`PASS ${count} cases plus 5 linear controls; maximum current cutoff/grid difference ${maxdiff.toExponential(8)} e/s; stationary, KMS, first law, entropy, Carnot, isolated and equilibrium checks.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
