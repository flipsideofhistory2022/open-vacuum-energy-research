function main(){
const k=.08617333262,U=143.146406890,eC=160.2176634,T=350,ck=(x,s)=>{if(!x)throw Error(s)},fmt=x=>x.toFixed(9);
function evalp(u,d,T,N=30){let all=0,inside=0,out=0;for(let n=-N;n<=N+1;n++)for(let m=-N;m<=N+1;m++){let E=((2*u+d)*(n+m-1)**2+d*((n-m)**2-1))/4,w=Math.exp(-E/(k*T));all+=w;if(n>=0&&n<=1&&m>=0&&m<=1)inside+=w;else out+=w}return out/all}
function cap(u,d){return [eC/(2*u+d),eC*u/(d*(2*u+d))]}
function low(u,d,T){let z=2*Math.exp(-2*d/(k*T));return z/(2+2*Math.exp(-u/(2*k*T))+z)}
let o=["ASTER-II-005: symmetric constant-interaction charge-state screen; equilibrium, not device measurements.",`U=${U} meV, T=${T} K; capacitances in aF; D=U+delta; ratio=Cm/Cg=U/delta`,"ratio | Cg aF | Cm aF | D meV | delta meV | excluded at 300 K | excluded at 350 K | two-state lower bound 350 K"];
for(let r of [.1,.25,.5,1,2,3,5,10,20]){let d=U/r,[cg,cm]=cap(U,d),p=evalp(U,d,T);o.push([r,cg,cm,U+d,d,evalp(U,d,300),p,low(U,d,T)].map(fmt).join(" "));ck(Math.abs(p-evalp(U,d,T,60))<1e-12,"convergence")}
for(let temp of [300,350]){let lo=.001,hi=U*10;for(let i=0;i<80;i++){let d=(lo+hi)/2;if(evalp(U,d,temp)>.01)lo=d;else hi=d}let d=(lo+hi)/2,[cg,cm]=cap(U,d),dn=k*temp/2*Math.log(.99/(.01*(1+Math.exp(-U/(2*k*temp)))));o.push(`1% excluded threshold T=${temp}: delta=${fmt(d)} meV D=${fmt(U+d)} meV Cm/Cg=${fmt(U/d)} Cg=${fmt(cg)} aF Cm=${fmt(cm)} aF necessary delta from two-state bound=${fmt(dn)} meV`)}
let seed=973,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<1000;i++){let u=1+300*r(),d=5+300*r(),temp=200+200*r(),[g,m]=cap(u,d),det=g*(g+2*m);ck(Math.abs(eC*m/det-u)<1e-9&&Math.abs(eC*(g+m)/det-(u+d))<1e-9,"cap inverse");let p=evalp(u,d,temp,20);ck(p+1e-13>=low(u,d,temp),"bound");ck(Math.abs(p-evalp(u,d,temp,40))<1e-8,"partition convergence")}
o.push("PASS 1000 randomized inverse-capacitance, excluded-weight and partition-convergence cases; nine paired baseline truncations.");return o.join("\n")+"\n"
}
console.log(main().trimEnd());
