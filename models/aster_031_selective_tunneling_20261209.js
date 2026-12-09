// ASTER-031 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},k=8.617333262145e-5,e=1.602176634e-19;
 const phi=x=>Math.abs(x)<1e-4?1-x/2+x*x/12-x**4/720:x>700?0:x/Math.expm1(x);
 const pair=x=>x===0?1:x>700?0:x/Math.sinh(x);
 const cost=(q,T)=>q*Math.tanh(q/(2*k*T));
 const clip=x=>Math.max(0,x);
 function floor(m,T,Q,K){return K*pair(Q/(k*T))*clip(1-m/cost(Q,T));}
 function gaussian(m,T,w,N=2048){let s2=2*m*k*T,fac=w===Infinity?1:w*w/(s2+w*w),mu=m*fac,s=Math.sqrt(s2*fac),Z=Math.sqrt(fac)*Math.exp(-m*m*(1-fac)/(2*s2)),p=[];for(let j=0;j<N;j++){let z=-12+(j+.5)*24/N;p.push([mu+s*z,Z*Math.exp(-z*z/2)*24/N/Math.sqrt(2*Math.PI)]);}let G=p.reduce((a,[q,v])=>a+v*phi(q/(k*T)),0);ck(G<=Z+1e-12&&G>=Z*Math.max(phi(mu/(k*T)),1-mu/(3*k*T))-1e-12,"factor");return {G,Z,mu,s,p};}
 function law(w,T,v){let F=0,R=0,Q=0;for(let [q,p] of w){let a=p*k*T*phi((q-v)/(k*T)),b=p*k*T*phi((q+v)/(k*T));F+=a;R+=b;Q+=q*(a+b);}let I=F-R,lead=v*I-Q;ck(v*I>=-1e-12&&Math.abs(Q+lead-v*I)<1e-12&&Math.abs(F-Math.exp(v/(k*T))*R)<1e-10*Math.max(1,F),"ledger/detailed balance");if(v===0)ck(Math.abs(I)+Math.abs(Q)<1e-11,"equilibrium");return I;}
 let T=300,m=e/(2*77e-18),s=Math.sqrt(2*m*k*T);
 let lines=["ASTER-031 equilibrium energy-selective tunneling, illustrative C_eff=77 aF, no measured kernel.","m_meV "+(m*1000).toFixed(9)+" sigma_meV "+(s*1000).toFixed(9),"filter width meV | G/Gbare | high bias slope/Gbare | effective mean meV"];
 for(let w of [.00005,.0001,.00015,.0002,.0005,.001,.002,.005,.01,.02,Infinity]){let z=gaussian(m,T,w);lines.push([w*1000,z.G,z.Z,z.mu*1000].map(x=>x.toExponential(10)).join(" "));}
 let lo=0,hi=s;for(let i=0;i<60;i++){let w=(lo+hi)/2;if(gaussian(m,T,w,1024).G<.02)lo=w;else hi=w;}
 let w=(lo+hi)/2,z=gaussian(m,T,w,4096);
 lines.push("50-fold target: width_meV "+(w*1000).toFixed(10)+" G "+z.G.toFixed(12)+" high_bias_slope "+z.Z.toFixed(12)+" sigma_eff_meV "+(z.s*1000).toFixed(10));
 for(let v of [.0001,.001,.01,.05,.1,.2]){let I=law(z.p,T,v);lines.push("target I/V/Gbare at V="+v+" : "+(I/v).toFixed(12));}
 lines.push("same kernel, same m, discrete high-energy mode 1 eV: elastic mass (Poisson limit) "+Math.exp(-m).toFixed(12)+" (finite-T correction <1e-15 for this mode)");
 // Direct independent positive/negative sideband sum, exact thermal harmonic distribution.
 let rho=m,g=1,nb=1/Math.expm1(g/(k*T)),a=[Math.exp(-rho*(1+nb))],b=[Math.exp(-rho*nb)];for(let j=1;j<=12;j++){a.push(a[j-1]*rho*(1+nb)/j);b.push(b[j-1]*rho*nb/j);}
 let ww=[],G=0,mean=0,norm=0;for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){let q=g*(i-j),p=a[i]*b[j];G+=p*Math.exp(-q*q/(2*w*w))*phi(q/(k*T));norm+=p;mean+=q*p;ww.push([q,p*Math.exp(-q*q/(2*w*w))]);}ck(Math.abs(mean-m)<1e-12&&Math.abs(norm-1)<1e-12,"harmonic moments");law(ww,T,0);
 lines.push("actual harmonic G/Gbare "+G.toFixed(12)+" ratio versus Gaussian "+(G/z.G).toFixed(9));
 lines.push("Q_meV | required lower kernel floor to exclude 50x vs Gbare | G lower if K>=0.1 within window");
 for(let Q of [.005,.008,.01,.015,.02,.03,.05,.1]){let f=floor(m,T,Q,1);lines.push([Q*1000,f? .02/f:Infinity,.1*f].map(x=>x.toExponential(9)).join(" "));}
 let opt={f:0};for(let i=1;i<=2000;i++){let Q=i*.00005,f=floor(m,T,Q,1);if(f>opt.f)opt={f,Q};}lines.push("best sampled Q_meV "+(opt.Q*1000).toFixed(5)+" floor threshold "+(.02/opt.f).toFixed(10));
 let tests=0,maxerr=0;
 for(let temp of [77,300,350])for(let mm of [.0001,.001,.01])for(let width of [.00005,.0002,.001,.01,Infinity]){
  let a=gaussian(mm,temp,width,512),b=gaussian(mm,temp,width,2048);maxerr=Math.max(maxerr,Math.abs(a.G-b.G));
  for(let Q of [.001,.005,.01,.02,.05,.1])ck(b.G>=floor(mm,temp,Q,Math.exp(-Q*Q/(2*width*width)))-1e-11,"Gaussian floor");
  let dv=k*temp*1e-4;ck(Math.abs(law(b.p,temp,dv)/dv-b.G)<1e-8,"derivative");for(let v of [-.2,-.02,0,.02,.2])law(b.p,temp,v);tests++;
 }
 let seed=1949,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;},mix=0;
 for(let j=0;j<2000;j++){let t=[77,300,350][j%3],w=.0001*Math.pow(500,rand()),arr=[[0,rand()]],sum=arr[0][1];for(let i=0;i<4;i++){let q=.00001*Math.pow(10000,rand()),p=rand();arr.push([q,p],[-q,p*Math.exp(-q/(k*t))]);sum+=p*(1+Math.exp(-q/(k*t)));}arr=arr.map(([q,p])=>[q,p/sum]);let m=arr.reduce((a,[q,p])=>a+q*p,0),G=arr.reduce((a,[q,p])=>a+p*phi(q/(k*t))*Math.exp(-q*q/(2*w*w)),0);for(let Q of [.001,.005,.01,.02,.05,.1])ck(G>=floor(m,t,Q,Math.exp(-Q*Q/(2*w*w)))-1e-12,"arbitrary KMS floor");mix++;}
 lines.push("PASS "+tests+" paired Gaussian quadratures/finite-bias ledgers; "+mix+" arbitrary KMS mixtures x 6 windows; max quadrature difference "+maxerr.toExponential(9)+".");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
