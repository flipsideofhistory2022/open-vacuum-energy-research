function main(){
const ck=(x,s)=>{if(!x)throw Error(s)}, f=x=>x.toFixed(9);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],scale=(a,x)=>a.map(t=>t*x),conj=a=>[a[0],-a[1]],sub=(a,b)=>add(a,scale(b,-1)),n=a=>a[0]**2+a[1]**2,div=(a,b)=>scale(mul(a,conj(b)),1/n(b)),polar=(r,p)=>[r*Math.cos(p),r*Math.sin(p)];
let seed=19237,random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},count=0;
for(let j=0;j<20000;j++){let S=polar(.99*random(),6.283185307*random()),c=polar(2*random(),6.283185307*random()),a=polar(100*random(),6.283185307*random()),q=1-n(S),b=add(c,mul(S,a)),P=n(b)-n(a),U=n(c)/q,astar=scale(mul(conj(S),c),1/q);ck(Math.abs(P-(U-q*n(sub(a,astar))))<1e-8*(1+Math.abs(P)+U),"square");ck(P<=U+1e-8*(1+U),"upper");let gamma=conj(S),bm=div(c,sub([1,0],mul(S,gamma))),am=mul(gamma,bm);ck(Math.abs(n(bm)-n(am)-U)<1e-8*(1+U),"match");count++}
const T=300,k=1.380649e-23,B=1e6,kTB=k*T*B*1e12;
let eq=0;for(let j=0;j<10000;j++){let S=polar(.98*random(),6.283185307*random()),G=polar(.98*random(),6.283185307*random()),D=n(sub([1,0],mul(S,G))),Cs=(1-n(S))*kTB,Cd=(1-n(G))*kTB;let Ps=(1-n(G))*Cs/D,Pd=(1-n(S))*Cd/D;ck(Math.abs(Ps-Pd)<1e-12,"equilibrium");let hot=1+random()*9,P=hot*Ps-Pd,entropy=P*(1/T-1/(hot*T));ck(P>=-1e-12&&entropy>=-1e-12,"thermal ledger");eq++}
let residual=.792552243,t=4,cap=residual/(3.6*t),C=.01,out=["ASTER-II-002: AC reflection bound. Synthetic examples; no laboratory data.",`unallocated full-time cap pW ${f(cap)}; matched emitted power pW ${f(C)}`,`reflection amplitude | max net input pW | revised residual nJ | allowable matched emission pW`];
for(let s of [0,.5,.8,.9,.95,.99]){let u=C/(1-s*s);out.push([s,u,residual-3.6*t*u,cap*(1-s*s)].map(f).join(" "))}
out.push(`strict reflection threshold at .01 pW: ${f(Math.sqrt(1-C/cap))}`);
out.push(`300 K, 1 MHz, classical matched thermal power pW: ${f(kTB)}`);
let S=[1.1,0];for(let epsilon of [.1,.01,.001]){let G=[(1-epsilon)/1.1,0],u=(1-n(G))*C/n(sub([1,0],mul(S,G)));out.push(`active S=1.1, loop gap ${epsilon}: stable algebraic net pW ${f(u)}`)}
out.push(`PASS ${count} arbitrary-wave square identities and conjugate-match witnesses; ${eq} equal-temperature cancellations and hot-to-cold entropy signs.`);
return out.join("\n")+"\n"
}
console.log(main().trimEnd());
