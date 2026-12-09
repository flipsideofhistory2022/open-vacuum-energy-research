function run(log){
const T=298.15,H=700,b=.8,h=12,K=25,base=H/(h-b+K),P0=200;
function calc(z,k,m){
 const a=z*k/300, c=a*m/(1+m)**2;
 function state(d){const p=c*d*d,th=(H+K*d-p)/(K+h-b),tc=th-d,I2R=a*d*d/(1+m)**2,q=k*d+a*(T+th)*d/(1+m)-.5*I2R;return {d,p,th,tc,q,err:q-H+(h-b)*th,net:p-b*(th-base),entropy:(q-p)/(T+tc)-q/(T+th)};}
 let lo=0,hi=H/(h-b);for(let i=0;i<100;i++){let d=(lo+hi)/2;if(state(d).err>0)hi=d;else lo=d;}return state((lo+hi)/2);
}
log(`Baseline direct cooler: PV ${ (P0-b*base).toFixed(6)} W/m2; temperature rise ${base.toFixed(6)} K; equal sink K=${K}, front h=${h}, PV slope b=${b}.`);
log(`Hybrid gain condition P_TEG/dT > ${(b*K/(K+h)).toFixed(6)} W/m2/K`);
for(const z of [.2,.5,.8,1,1.5,2,3]){
 let best=null;for(let i=0;i<=180;i++)for(let j=0;j<=60;j++){const k=.2*1000**(i/180),m=.1*100**(j/60),s=calc(z,k,m);if(!best||s.net>best.net)best={...s,k,m};}
 log(`ZT300=${z}: grid best gain ${best.net.toFixed(5)} W/m2, TEG ${best.p.toFixed(5)}, PV penalty ${(b*(best.th-base)).toFixed(5)}, dT ${best.d.toFixed(5)} K, k ${best.k.toFixed(4)}, load ratio ${best.m.toFixed(4)}`);
}
for(const z of [.8,1.5,3])for(const k of [5,10,20,50]){const s=calc(z,k,1);log(`z=${z} k=${k} m=1: dT=${s.d.toFixed(4)} K, TEG=${s.p.toFixed(4)}, gain=${s.net.toFixed(4)} W/m2`);}
let seed=52;const u=()=>((seed=(Math.imul(seed,1664525,seed)+1013904223)>>>0)/4294967296);
for(let i=0;i<10000;i++){const s=calc(.1+3*u(),2+100*u(),.1+5*u());if(Math.abs(s.err)>1e-9||s.entropy< -1e-10||Math.abs(s.q-s.p-K*s.tc)>1e-9||Math.abs(s.net-(s.p*(K+h)-b*K*s.d)/(K+h-b))>1e-9)throw Error("check");}
log("PASS 10000 first-law, entropy and matched-cooling crossover checks");
}
run(console.log);
