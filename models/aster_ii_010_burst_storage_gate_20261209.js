function main(){
 const p=10,etaCW=.311,peak=100,etaPeak=.624,d=.1,Q=peak*etaPeak,CW=p*etaCW,ck=(v,m)=>{if(!v)throw Error(m)},fmt=x=>x.toFixed(9);
 function cap(q,d,x){if(x===0)return q*d;return q*Math.exp(-x*(1-d))*(-Math.expm1(-x*d))/(-Math.expm1(-x))}
 function state(q,d,x,l,t){if(x===0)return t<=d?(q-l)*t:(q-l)*d-l*(t-d);const at=(q-l)*(-Math.expm1(-x*Math.min(t,d)))/x;return t<=d?at:at*Math.exp(-x*(t-d))-l*(-Math.expm1(-x*(t-d)))/x}
 let lo=0,hi=20;for(let i=0;i<100;i++){let m=(lo+hi)/2;if(cap(Q,d,m)>CW)lo=m;else hi=m}let z=(lo+hi)/2;
 let o=["ASTER-II-010: measured CW endpoints used as quasi-static pulse hypothesis; not measured burst output.",`mean RF=${p} uW; peak=${peak} uW; duty=${d}; CW DC=${CW} uW; burst gross=${Q*d} uW`,`threshold T/tau=${fmt(z)}; tau/T=${fmt(1/z)}; peak storage uJ per second period at threshold=${fmt(state(Q,d,z,CW,d))}`,"T/tau | constant load uW | peak store uJ per second of period | leakage uW"];
 for(let x of [0,.1,.5,1,z,2,5,10]){let l=cap(Q,d,x);o.push([x,l,state(Q,d,x,l,d),Q*d-l].map(fmt).join(" "))}
 let seed=711,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<10000;i++){let q=.1+100*r(),d=.001+.998*r(),x=10*r(),l=cap(q,d,x),s=state(q,d,x,l,d);ck(l>=0&&l<=q*d+1e-10&&s>=0&&Math.abs(state(q,d,x,l,1))<1e-10,"periodic");let eon=((q-l)*d-s)/x,eoff=(s-l*(1-d))/x;ck(eon>=-1e-9&&eoff>=-1e-9&&Math.abs(x*(eon+eoff)+l-q*d)<1e-9,"ledger");ck(cap(q,d,x+1e-3)<=l+1e-10,"monotonic");if(i<100){let sum=0,N=1000;for(let j=0;j<N;j++){sum+=state(q,d,x,l,(j+.5)*d/N)*d/N;sum+=state(q,d,x,l,d+(j+.5)*(1-d)/N)*(1-d)/N}ck(Math.abs(x*sum-(q*d-l))<1e-4,"integral")}}
 o.push("PASS 10000 periodic boundary, leakage ledger and monotonicity checks; 100 independent midpoint heat integral checks.");return o.join("\n")+"\n"
}
console.log(main().trimEnd());
