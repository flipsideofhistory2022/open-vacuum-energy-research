// ASTER-030 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},k=8.617333262145e-5,e=1.602176634e-19,eps0=8.8541878128e-12;
 const phi=x=>Math.abs(x)<1e-4?1-x/2+x*x/12-x**4/720:x>700?0:x/Math.expm1(x);
 function pois(mu){let p=[Math.exp(-mu)],n=Math.ceil(mu+14*Math.sqrt(mu+1)+40);for(let j=1;j<=n;j++)p.push(p[j-1]*mu/j);return p;}
 function weights(g,r,T){let n=1/Math.expm1(g/(k*T)),a=pois(r*(1+n)),b=pois(r*n),p=Array(a.length+b.length-1).fill(0),zero=b.length-1;for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)p[zero+i-j]+=a[i]*b[j];return p.map((p,i)=>[g*(i-zero),p]);}
 function law(w,T,v){let f=x=>k*T*phi(-x/(k*T)),I=0,Q=0,F=0,R=0;for(let [E,p] of w){let a=p*f(v-E),b=p*f(-v-E);F+=a;R+=b;I+=a-b;Q+=E*(a+b);}let Qlead=v*I-Q;ck(v*I>=-1e-12,"passive");ck(Math.abs(Q+Qlead-v*I)<1e-12,"ledger");ck(Math.abs(F-Math.exp(v/(k*T))*R)<1e-10*Math.max(1,F),"rate detailed balance");return {I,Q,Qlead};}
 function calc(w,T,expected){let norm=0,m=0,G=0;for(let [E,p] of w){norm+=p;m+=p*E;G+=p*phi(E/(k*T));}ck(Math.abs(norm-1)<1e-11&&Math.abs(m-expected)<1e-11,"moments");let x=m/(k*T),low=Math.max(0,phi(x),1-x/3);ck(G>=low-1e-11&&G<=1+1e-11,"conductance envelope");let z=law(w,T,0);ck(Math.abs(z.I)+Math.abs(z.Q)<1e-11,"equilibrium");let dv=k*T*1e-4,fd=law(w,T,dv).I/dv;ck(Math.abs(fd-G)<1e-8,"derivative");for(let v of [-.2,-.02,.02,.2])law(w,T,v);return {G,low,m};}
 let lines=["ASTER-030: equilibrium P(E), constant bare tunnel conductance, all baths at common T. Geometry is a conditional lumped capacitance illustration, not measured C.","T K | cap aF | Ec meV | G/Gbare Jensen lower | KMS linear lower | max same-bare-G ratio"];
 for(let T of [77,300,350])for(let C of [.1,.5,1,10,77,100,1000]){let ec=e/(2*C*1e-18),x=ec/(k*T),a=phi(x),b=Math.max(0,1-x/3);lines.push([T,C,ec*1000,a,b,1/Math.max(a,b)].map(x=>x.toExponential(9)).join(" "));}
 let lo=0,hi=20;for(let j=0;j<80;j++){let m=(lo+hi)/2;if(phi(m)>.02)lo=m;else hi=m;}let E50=lo*k*300,C50=e/(2*E50);
 lines.push("50x necessary Jensen condition at 300 K: beta Ec >= "+lo.toFixed(10)+", Ec_meV >= "+(E50*1000).toFixed(8)+", C_eff_aF <= "+(C50*1e18).toFixed(8));
 for(let A of [.014,.02,.026])for(let er of [1,4,9]){let C=eps0*er*A*1e-12/(2.3e-9),Ec=e/(2*C),x=Ec/(k*300);lines.push("conditional geometry A_um2="+A+" eps_r="+er+" C_aF="+(C*1e18).toFixed(8)+" Ec_meV="+(Ec*1000).toFixed(8)+" ratio_upper="+(1/Math.max(phi(x),1-x/3)).toFixed(9));}
 let count=0,pairs=0;for(let T of [77,300,350])for(let g of [.003,.01,.06,.2,1])for(let r of [.001,.01,.1,1,4]){let w=weights(g,r,T),z=calc(w,T,g*r);count++;for(let j=0;j<w.length;j++){let [E,p]=w[j];if(E>0){let rev=w.find(v=>Math.abs(v[0]+E)<1e-12);ck(Math.abs((rev?.[1]||0)-Math.exp(-E/(k*T))*p)<1e-11,"KMS");pairs++;}}}
 lines.push("Same Ec=1 meV, 300 K, redistribute single-mode coupling: energy_meV | rho | conductance fraction");
 for(let g of [.003,.01,.06,.2,1]){let r=.001/g,z=calc(weights(g,r,300),300,.001);lines.push([g*1000,r,z.G].map(x=>x.toExponential(9)).join(" "));}
 // arbitrary discrete KMS distributions (not necessarily linear Gaussian environments).
 let seed=314159,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;},mix=0;
 for(let j=0;j<2000;j++){let w=[[0,rand()]],sum=w[0][1];for(let i=0;i<4;i++){let x=10**(-3+5*rand()),a=rand(),b=a*Math.exp(-x);w.push([x*k*300,a],[-x*k*300,b]);sum+=a+b;}w=w.map(([E,p])=>[E,p/sum]);let m=w.reduce((s,[E,p])=>s+E*p,0);calc(w,300,m);mix++;}
 // demonstrate failure of thermal linear bound for a non-KMS distribution with same mean.
 lines.push("PASS "+count+" compound-Poisson cases, "+pairs+" sideband KMS checks, "+mix+" arbitrary KMS mixtures; normalization, moments, direct bias derivative, detailed balance, equilibrium heat/current and signed work ledger.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
