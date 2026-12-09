// Node.js; dependency free.
function run(){
 const k=8.617333262145e-5,g=.06,T=300,ck=(x,m)=>{if(!x)throw Error(m)},f=x=>1/(1+Math.exp(x/(k*T))),bose=t=>t?1/Math.expm1(g/(k*t)):0;
 function rates(v,a,N=600){const out=[];for(const q of [g,-g,0]){let F=0,R=0;for(let i=0;i<N;i++){let x=-.8+1.6*(i+.5)/N,y=x-q,M=Math.exp(-.5*((x+a*.035)/.045)**2-.5*((y-a*.035)/.045)**2),l=f(x),r=f(y-v);F+=M*l*(1-r)*1.6/N;R+=M*r*(1-l)*1.6/N}ck(Math.abs(F-R*Math.exp((-v-q)/(k*T)))<1e-12,"local balance");out.push([F,R])}return out}
 function solve(v,a,t,kappa,N=600){
 const [[Fp,Rp],[Fm,Rm],[F0,R0]]=rates(v,a,N),A=Fp+Rm,B=Fm+Rp,D=B-A,L=kappa+D,nb=bose(t);
 if(L<=0)return {A,B,D,L,stable:false};
 const n=(A+kappa*nb)/L,J0=Fp-Rm,J1=Fp+Fm-Rp-Rm,J=F0-R0+J0+J1*n,P=v*J,qe=g*(A-D*n),qb=g*kappa*(nb-n),qLead=-P-qe;
 ck(Math.abs(qe+qb)<1e-12,"steady cavity");ck(Math.abs(P-qb+qLead)<1e-12,"first law");
 if(t>0){let S=qLead/T-qb/t;ck(S>=-1e-13,"entropy");if(P>1e-12){let hot=t>T?qb:-qLead;ck(hot>0&&P<=hot*(1-Math.min(t,T)/Math.max(t,T))+1e-12,"Carnot")}}
 if(kappa===0)ck(P<=1e-12,"isolated cavity cannot power load");
 if(t===T&&v===0)ck(Math.abs(n-bose(T))<1e-12&&Math.abs(J)<1e-12,"equilibrium");
 if(Math.abs(v)<=g)ck(D>=-1e-12,"subgap no gain");
 const u=(A+kappa*nb)/(B+kappa*(1+nb));
 if(u<.90){let p=1,sum=0,m=0;for(let i=0;i<400;i++){sum+=p;m+=i*p;p*=u}ck(Math.abs(m/sum-n)<1e-10,"geometric mean");}
 return {A,B,D,L,n,J,P,qb,qLead,stable:true,J0,J1};
 }
 const lines=["Single-photon golden-rule model; Te=300 K, gap 60 meV, illustrative rate scale 1/(eV s).","Zero bias a=1: Tb, kappa/(B-A), mean n, J (e/s), Qbath into cavity (eV/s)."];
 const ref=solve(0,1,300,0),D=ref.D,ne=bose(T);let count=0;
 for(const t of [0,300,600])for(const ratio of [0,.01,.1,1,10,100]){let z=solve(0,1,t,ratio*D),Jinf=z.J1*(bose(t)-ne);ck(Math.abs(z.J-Jinf*ratio/(1+ratio))<1e-12,"suppression");lines.push([t,ratio,z.n,z.J,z.qb].map(x=>x.toExponential(8)).join(" "));count++}
 lines.push("Tb=600 K,a=1: ratio, sampled optimum mV, P(eV/s), heat input(eV/s)");
 for(const ratio of [0,.01,.1,1,10,100]){
 let best={P:0,v:0,qb:0};for(let i=-30;i<=30;i++){let v=i*.001,z=solve(v,1,600,ratio*D);if(z.P>best.P)best={...z,v};count++}
 let fine=solve(best.v,1,600,ratio*D,1200);ck(Math.abs(best.P-fine.P)<1e-12,"quadrature");lines.push([ratio,best.v*1000,fine.P,fine.qb].map(x=>x.toExponential(8)).join(" "))
 }
 let gain=0,unstable=0;
 for(const a of [-1,0,1])for(const t of [0,300,600])for(const ratio of [0,.1,1,10])for(let i=-12;i<=12;i++){let v=i*.01,z=solve(v,a,t,ratio*D);if(z.D<0){ck(Math.abs(v)>g,"gain threshold");gain++}if(!z.stable)unstable++;count++}
 lines.push(`D0=${D.toExponential(8)} per s; equilibrium mean=${ne.toFixed(8)}`);
 lines.push(`PASS ${count} parameter cases (unstable cases flagged, not assigned stationary power); negative electron damping cases=${gain}, unstable=${unstable}.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
