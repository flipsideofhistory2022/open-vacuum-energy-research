// Node.js, no dependencies.
function run(){
const k=8.617333262145e-5,g=.06,T=300,ck=(x,m)=>{if(!x)throw Error(m)},bose=t=>t?1/Math.expm1(g/(k*t)):0,f=x=>1/(1+Math.exp(x/(k*T)));
function lag(n,d,r){let a=1,b=1+d-r;if(n===0)return a;for(let i=2;i<=n;i++){let c=((2*i-1+d-r)*b-(i-1+d)*a)/i;a=b;b=c}return b}
function matrix(r,N){let M=Array.from({length:N},()=>Array(N).fill(0));for(let i=0;i<N;i++)for(let j=i;j<N;j++){let d=j-i,p=Math.exp(-r)*r**d;for(let s=i+1;s<=j;s++)p/=s;M[i][j]=M[j][i]=p*lag(i,d,r)**2}for(let row of M)ck(row.reduce((a,b)=>a+b)<=1+1e-10,"displacement norm");return M}
function rates(a,v,N,L=600){let F=[],R=[];for(let d=1-N;d<N;d++){let q=g*d,s=0,t=0;for(let i=0;i<L;i++){let x=-.8+1.6*(i+.5)/L,y=x-q,M=Math.exp(-.5*((x+a*.035)/.045)**2-.5*((y-a*.035)/.045)**2),l=f(x),r=f(y-v);s+=M*l*(1-r)*1.6/L;t+=M*r*(1-l)*1.6/L}F.push(s);R.push(t);ck(Math.abs(s-t*Math.exp((-v-q)/(k*T)))<1e-12,"KMS")}return {F,R}}
function gauss(A,b){let N=b.length;for(let i=0;i<N;i++){let p=i;for(let j=i+1;j<N;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[p],A[i]]=[A[i],A[p]];[b[p],b[i]]=[b[i],b[p]];ck(Math.abs(A[i][i])>1e-20,"pivot");for(let j=i+1;j<N;j++){let z=A[j][i]/A[i][i];for(let m=i;m<N;m++)A[j][m]-=z*A[i][m];b[j]-=z*b[i]}}for(let i=N-1;i>=0;i--){for(let j=i+1;j<N;j++)b[i]-=A[i][j]*b[j];b[i]/=A[i][i]}return b}
function prep(r,a,v,N,L=600){let M=matrix(r,N),{F,R}=rates(a,v,N,L),o=N-1,up=M[0][1]*(F[o+1]+R[o-1]),down=M[0][1]*(F[o-1]+R[o+1]);return {M,F,R,N,D:down-up}}
function calc(z,t,kap,clamp=false){let {M,F,R,N}=z,o=N-1,nb=bose(t),W=Array.from({length:N},()=>Array(N).fill(0)),j=Array(N).fill(0),qe=Array(N).fill(0),qb=Array(N).fill(0);
for(let i=0;i<N;i++)for(let m=0;m<N;m++){let d=m-i,fw=M[i][m]*F[o+d],rv=M[i][m]*R[o-d],w=fw+rv;j[i]+=fw-rv;qe[i]+=g*d*w;if(d){let b=d===1?kap*nb*(i+1):d===-1?kap*(nb+1)*i:0;qb[i]+=g*d*b;W[m][i]+=w+b;W[i][i]-=w+b}}
let p;if(clamp){let u=nb/(1+nb);p=Array.from({length:N},(_,i)=>u**i);let s=p.reduce((a,b)=>a+b);p=p.map(x=>x/s)}else{let A=W.map(x=>x.slice()),b=Array(N).fill(0);A[N-1]=Array(N).fill(1);b[N-1]=1;p=gauss(A,b);ck(Math.min(...p)>-1e-12,"positivity");let res=Math.max(...W.map(row=>Math.abs(row.reduce((s,x,i)=>s+x*p[i],0))));ck(res<1e-12,"stationary")}
const avg=x=>x.reduce((s,y,i)=>s+y*p[i],0),n=avg(p.map((_,i)=>i)),g2=avg(p.map((_,i)=>i*(i-1)))/(n*n||1),J=avg(j),Qe=avg(qe),Qb=avg(qb);if(!clamp)ck(Math.abs(Qe+Qb)<1e-12,"energy");
// Independently group net fluxes by jump size to verify the zero-bias charge/heat identity.
let JJ=0,QQ=0;for(let d=1;d<N;d++){let A=F[o+d]+R[o-d],B=F[o-d]+R[o+d],C=F[o+d]-R[o-d],u=0;for(let m=0;m<N-d;m++)u+=M[m][m+d]*(A*p[m]-B*p[m+d]);if(A>0)JJ+=C/A*u;QQ+=g*d*u}
ck(Math.abs(JJ-J)<1e-12&&Math.abs(QQ-Qe)<1e-12,"grouped flux identity");
return {J,n,g2,Qe,Qb,tail:p.slice(-4).reduce((a,b)=>a+b,0),p}}
let lines=["Te=300K, g=.06eV, zero bias; exact displacement sidebands, illustrative rates.","rho Tb kappa/D01 | J/Jclamp | Q/Qclamp | n | g2 | single-photon law"];let count=0,maxDev=0;
for(let r of [.01,.1,1,2]){let z=prep(r,1,0,32),fine=prep(r,1,0,48,1200);for(let t of [0,300,600]){let cl=calc(z,t,0,true);for(let x of [0,.1,1,10,100]){let a=calc(z,t,x*z.D),b=calc(fine,t,x*fine.D);ck(Math.abs(a.J-b.J)<1e-9&&Math.abs(a.n-b.n)<1e-6,"convergence");ck(Math.abs(a.tail)<1e-8,"tail");if(t===300||x===0)ck(Math.abs(a.J)<1e-12&&Math.abs(a.n-bose(T))<1e-10,"equilibrium");if(t>0)ck(-a.Qb/t-a.Qe/T>=-1e-12,"entropy");count++;if(t!==300){let jr=a.J/cl.J,qr=a.Qe/cl.Qe;maxDev=Math.max(maxDev,Math.abs(jr-x/(1+x)));lines.push([r,t,x,jr,qr,a.n,a.g2,x/(1+x)].map(v=>v.toFixed(8)).join(" "))}}}}
lines.push(`PASS ${count} paired truncation/quadrature cases; max deviation from single-photon law ${maxDev.toFixed(8)}; grouped flux identities checked.`);
return lines.join("\n")+"\n"
}
console.log(run().trimEnd());
