// Node.js, dependency-free.
function run(){
 const k=8.617333262145e-5,g=.06,T=300,sigma=.045,shift=.035,nB=1/Math.expm1(g/(k*T)),ck=(x,m)=>{if(!x)throw Error(m)},f=x=>1/(1+Math.exp(x/(k*T)));
 function rates(v,N,L){let F=[],R=[];for(let d=1-N;d<N;d++){let q=g*d,a=0,b=0;for(let i=0;i<L;i++){let x=-.8+1.6*(i+.5)/L,y=x-q,K=Math.exp(-.5*((x+shift)/sigma)**2-.5*((y-shift)/sigma)**2),l=f(x),r=f(y-v);a+=K*l*(1-r)*1.6/L;b+=K*r*(1-l)*1.6/L}F.push(a);R.push(b);ck(Math.abs(a-b*Math.exp((-v-q)/(k*T)))<1e-12,"balance")}return {F,R,o:N-1}}
 function matrix(r,N){let M=Array.from({length:N},()=>Array(N).fill(0));for(let i=0;i<N;i++)for(let j=i;j<N;j++){let d=j-i,p=Math.exp(-r);for(let s=i+1;s<=j;s++)p*=r/s;let a=1,b=1+d-r;for(let l=2;l<=i;l++){let c=((2*l-1+d-r)*b-(l-1+d)*a)/l;a=b;b=c}M[i][j]=M[j][i]=p*(i===0?1:b*b)}for(let row of M)ck(row.reduce((a,b)=>a+b)<=1+1e-10,"unitarity");return M}
 function solve(A,b){let N=b.length;for(let i=0;i<N;i++){let p=i;for(let j=i+1;j<N;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[p],A[i]]=[A[i],A[p]];[b[p],b[i]]=[b[i],b[p]];ck(Math.abs(A[i][i])>1e-20,"pivot");for(let j=i+1;j<N;j++){let z=A[j][i]/A[i][i];for(let m=i;m<N;m++)A[j][m]-=z*A[i][m];b[j]-=z*b[i]}}for(let i=N-1;i>=0;i--){for(let j=i+1;j<N;j++)b[i]-=A[i][j]*b[j];b[i]/=A[i][i]}return b}
 const C=2*Math.sqrt(Math.PI)*sigma*(2*shift+Math.sqrt(2)*sigma*Math.exp(-.5))/g;
 function calc(v,r,ratio,N,L){let {F,R,o}=rates(v,N,L),M=matrix(r,N),D=r*(F[o-1]+R[o+1]-F[o+1]-R[o-1]),kap=ratio*Math.abs(D);ck(kap>0,"nonzero damping");
 let W=Array.from({length:N},()=>Array(N).fill(0)),J=Array(N).fill(0),Q=Array(N).fill(0),B=Array(N).fill(0),drift=Array(N).fill(0);
 for(let m=0;m<N;m++)for(let n=0;n<N;n++){let d=n-m,fw=M[m][n]*F[o+d],rv=M[m][n]*R[o-d],b=d===1?kap*nB*(m+1):d===-1?kap*(nB+1)*m:0;J[m]+=fw-rv;Q[m]+=g*d*(fw+rv);B[m]+=g*d*b;drift[m]+=d*(fw+rv+b);if(d){W[n][m]+=fw+rv+b;W[m][m]-=fw+rv+b}}
 for(let m=0;m<N;m++)ck(drift[m]<=C+kap*(nB-m)+1e-10,"drift bound");
 let A=W.map(x=>x.slice()),b=Array(N).fill(0);A[N-1]=Array(N).fill(1);b[N-1]=1;let p=solve(A,b),avg=x=>x.reduce((a,b,i)=>a+b*p[i],0),n=avg(p.map((_,i)=>i)),j=avg(J),qe=avg(Q),qb=avg(B),P=v*j,heat=-P-qe;
 ck(Math.min(...p)>-1e-12,"positive");ck(Math.max(...W.map(row=>Math.abs(row.reduce((a,b,i)=>a+b*p[i],0))))<1e-12,"stationarity");ck(Math.abs(qe+qb)<1e-12&&Math.abs(P+heat-qb)<1e-12,"energy");ck((heat-qb)/T>=-1e-13&&P<=1e-12,"equal-T entropy and power");ck(n<=nB+C/kap+1e-8,"mean bound");
 return {D,kap,n,g2:avg(p.map((_,i)=>i*(i-1)))/(n*n),P,emit:-qb,heat,tail:p.slice(-5).reduce((a,b)=>a+b,0),bound:nB+C/kap,linearStable:D+kap>0};
 }
 let lines=["Te=Tb=300 K; gap 60 meV; illustrative rate scale. Bias V, rho, kappa/|Dlinear|, linear D (1/s), mean n, g2, input eV/s, net bath emission eV/s, lead heat eV/s, tail, bound, converged"];let count=0,good=0,unstable=0,sub=0;
 for(let v of [.09,.12,.15])for(let r of [.25,1,2])for(let ratio of [.1,.5,1.5]){let a=calc(v,r,ratio,56,600),b=calc(v,r,ratio,88,1200),ok=Math.abs(a.n-b.n)<1e-5&&Math.abs(a.P-b.P)<1e-9&&Math.abs(a.emit-b.emit)<1e-9&&Math.abs(a.tail)<1e-8;count++;good+=ok;unstable+=!b.linearStable;sub+=b.g2<1;lines.push([v,r,ratio,b.D,b.n,b.g2,-b.P,b.emit,b.heat,b.tail,b.bound].map(x=>x.toExponential(7)).join(" ")+" "+(ok?"YES":"NO"))}
 let eq=calc(0,1,1,56,600);ck(Math.abs(eq.n-nB)<1e-10&&Math.abs(eq.P)<1e-14&&Math.abs(eq.emit)<1e-12,"equilibrium");
 ck(good===count,"all convergence");
 lines.push(`C=${C.toExponential(8)} photons/s; PASS ${count} paired solves, ${good} converged, ${unstable} unstable linear controls, ${sub} sub-Poisson cases; equilibrium and drift/ledger checks.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
