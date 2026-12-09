function run(log){
const Q=7.2e-3*250*60,W=5.2,ec=Q*.47,ed=ec+W;
log(`Qin=${Q.toFixed(3)} C/g active materials; W=${W} J/g reported net cell energy`);
log("Mean charge voltage sensitivity | charge J/g | discharge J/g | min symmetric conversion efficiency | min roundtrip");
for(const v of [.3,.35,.4,.47,.55,.65,.7]){
const c=Q*v,d=c+W;
log([v,c.toFixed(3),d.toFixed(3),(100*Math.sqrt(c/d)).toFixed(4),(100*c/d).toFixed(4)].join(" | "));
}
log("Symmetric converter efficiency | net J/g | fraction of original net");
for(const e of [.9,.94,.95,.96,.97,.98,.99,1]){
const w=e*ed-ec/e;log([e,w.toFixed(6),(w/W).toFixed(6)].join(" | "));
}
const x=0.5*W;const e=(x+Math.sqrt(x*x+4*ec*ed))/(2*ed);
log(`minimum symmetric efficiency retaining half of cell net (0.47 V): ${(100*e).toFixed(5)}%`);
const H0=W/.037,H50=W/.057,C=2*(H0-H50),H=H0-C;
log(`inferred normalized heats J/g: total at 0 recuperation ${H0.toFixed(5)}, sensible ${C.toFixed(5)}, remaining ${H.toFixed(5)}`);
for(const r of [0,.5,.8,1])for(const e of [.95,.97,.99,1]){
 const w=e*ed-ec/e,heat=H+(1-r)*C;log(`r=${r} e=${e}: bus thermal efficiency ${(100*w/heat).toFixed(5)}%`);
}
const dt=13.4;log(`approx 13.4 h illustrated cycle: cell net ${(W/dt/3.6).toFixed(6)} W/kg, bus at .97 ${( (.97*ed-ec/.97)/dt/3.6).toFixed(6)} W/kg`);
let seed=50;const u=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
for(let i=0;i<10000;i++){
 const c=1+100*u(),w=.1+10*u(),d=c+w,a=.7+.3*u(),b=.7+.3*u(),s=.7+.3*u();
 const out=a*b*d-c/s,loss=(1-a*b)*d+(1/s-1)*c;
 if(Math.abs(out+loss-w)>1e-10 || ((out>0)!==(a*b*s>c/d)))throw Error("check");
 const y=Math.sqrt(c/d);if(Math.abs(y*d-c/y)>1e-10)throw Error("root");
}
log("PASS 10000 converter energy balances, positivity and symmetric break-even checks");
}
run(console.log);
