function run(){
const out=[];const say=x=>out.push(x);const assert=(x,m)=>{if(!x)throw Error(m)};
const h=6.62607015e-34,k=1.380649e-23;
function A(N,q){let z=0,a=0,b=0,p=1;for(let j=0;j<=N;j++){z+=p;a+=p*(N-j)*(j+1);b+=p*j*(N-j+1);p*=q}return [a/z,b/z,z]}
function ratio(N,x){const q=Math.exp(-x);return A(N,q)[0]*(1+q)/N}
for(const x of [.01,.1,1,2.3996215366831104]){
 say(`x=${x.toFixed(6)} finite-gap ceiling=${(1/Math.tanh(x/2)).toFixed(8)} `+[2,10,100,1000].map(N=>`N=${N}: ${ratio(N,x).toFixed(8)}`).join(" "));
}
for(const N of [2,10,100,1000]){
 const x=h*5e9/(k*.1),q=Math.exp(-x),a=A(N,q),cost=N*Math.log1p(q)-Math.log(a[2]);
 say(`5 GHz, 0.1 K, N=${N}, ratio=${ratio(N,x).toFixed(8)}, symmetry prep F/kT=${cost.toFixed(8)}`);
}
let seed=2301;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){
 const N=1+Math.floor(rand()*200),x=.001+8*rand(),q=Math.exp(-x),a=A(N,q),R=a[0]*(1+q)/N;
 assert(Math.abs(a[1]-q*a[0])<1e-9*Math.max(1,a[0]),"detailed balance");
 assert(R<=1/Math.tanh(x/2)+1e-9,"ceiling");
 const nh=1/Math.expm1(x),nc=1/Math.expm1(x*(1+rand())),gh=.01+rand(),gc=.01+rand(),nb=(gh*nh+gc*nc)/(gh+gc),qb=nb/(1+nb),[aa,bb]=A(N,qb);
 const JH=gh*(nh*aa-(nh+1)*bb),JC=gc*(nc*aa-(nc+1)*bb);
 assert(Math.abs(JH+JC)<1e-8*Math.max(1,Math.abs(JH)),"heat ledger");
 assert(JH>=-1e-9,"entropy sign");
 const expected=gh*gc/(gh+gc)*(nh-nc)*aa/(1+nb);
 assert(Math.abs(JH-expected)<1e-8*Math.max(1,Math.abs(JH)),"current formula");
}
say("10000 random detailed balance, finite-gap ceiling, signed heat and current checks passed.");
function binom(n,m){if(m<0)return 0;let z=1;for(let j=1;j<=m;j++)z*= (n-j+1)/j;return z}
for(const N of [2,3,10,20,50,100])for(const x of [.01,.1,1,3]){
 const q=Math.exp(-x);let z=0,a=0;
 for(let l=0;l<=Math.floor(N/2);l++){const L=N-2*l,mult=binom(N,l)-binom(N,l-1),[aa,bb,Z]=A(L,q),weight=mult*q**l*Z;z+=weight;a+=weight*aa;}
 assert(Math.abs(z/(1+q)**N-1)<1e-10,"partition");
 assert(Math.abs(a/z/(N/(1+q))-1)<1e-10,"full thermal sector cancellation");
}
say("24 exact spin-sector mixtures recover independent current.");
return out.join("\n")+"\n";
}
console.log(run().trimEnd());
