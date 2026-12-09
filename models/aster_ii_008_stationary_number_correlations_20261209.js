function main(){
const ck=(c,s)=>{if(!c)throw Error(s)},fmt=x=>x.toExponential(8);
function calc(q,l){
 let n0=1;if(l===0)return {n0:Infinity,W:0,I:0,full:0};if(l<1){n0=Math.max(1,Math.floor(1+Math.log(l/((1-l)*(1-q)**2))/Math.log(q))+1);while(n0>1&&l>(1-l)*(1-q)**2*q**(n0-2))n0--;while(l<=(1-l)*(1-q)**2*q**(n0-1))n0++}
 let W=l*q**n0-(1-l)*(1-q)**3*q**(2*n0-1)/(1-q*q),sum=0,I=(l<1?(1-l)*(2*q/(1+q))*Math.log1p(-l):0),full=0;
 for(let n=0;n<Math.ceil(36/(-Math.log(q)));n++){let p=(1-q)*q**n,b=p*p,x=(1-l)*b+l*p;if(x>0)I+=x*Math.log(x/b);if(n>=n0)sum+=Math.max(0,l*p-(1-l)*(1-q)*p*p/q)}
 for(let k=1;k<100000;k++){let s=q**(k*(k+1)/2);full+=s;if(s<1e-16)break}
 full=2*q/(1-q)-full;
 ck(Math.abs(W-sum)<1e-12,"sum");ck(W*(-Math.log(q))<=I+1e-12,"free energy");
 return {n0,W,I,full}
}
let o=["ASTER-II-008: stationary number-correlated thermal marginals; energies in photon gaps.","q | lambda | first pair n | disjoint swap W/gap | kBT I/gap | pure-correlated ergotropy supremum/gap"];
for(let q of [.1,.5,.9,.99])for(let l of [1e-6,.001,.01,.1,.5,1]){let z=calc(q,l);o.push([q,l,z.n0,z.W,z.I/(-Math.log(q)),z.full].map(fmt).join(" "))}
let seed=457,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<2000;i++){let q=.02+.96*r(),l=10**(-7*r()),z=calc(q,l);ck(z.W>=0&&z.full>=z.W-1e-12,"sign");let p=0;for(let n=0;n<Math.ceil(36/(-Math.log(q)));n++)p+=(1-q)*q**n*Math.floor((Math.sqrt(8*n+1)-1)/2);ck(Math.abs(z.full-(2*q/(1-q)-p))<1e-11,"passive shell");}
let q=.5,z=calc(q,1);o.push(`q=.5 perfect correlation: input=${fmt(2*q/(1-q))} gap; max work supremum=${fmt(z.full)} gap; preparation free energy=${fmt(z.I/(-Math.log(q)))} gap`);
o.push("PASS 2000 random disjoint-swap, free-energy and shell-count checks.");return o.join("\n")+"\n"
}
console.log(main().trimEnd());
