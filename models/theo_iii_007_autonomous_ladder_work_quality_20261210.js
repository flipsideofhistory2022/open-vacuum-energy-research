function run(log){
function metrics(L,a){let z=0,m=0,s=0;for(let n=0;n<=L;n++){let w=Math.exp(a*(n-L));z+=w;m+=n*w;}m/=z;for(let n=0;n<=L;n++){let p=Math.exp(a*(n-L))/z;if(p)s-=p*Math.log(p);}let W=a>0?2*m-L:0;let q=Math.exp(-a),u=1/(1+q),t=0,term=1;for(let i=1;i<=L;i++){t+=term/u;term=1+q*term;}return {m,s,W,frac:W/m,t};}
function minimum(a,target){let lo=1,hi=1;while(metrics(hi,a).frac<target)hi*=2;while(lo<hi){let m=(lo+hi)>>1;if(metrics(m,a).frac>=target)hi=m;else lo=m+1;}return lo;}
const x=1,th=350,tc=300;
for(let a of [0,.001,.01,.1,.5]){
 const z=metrics(20,a),eh=(1+a)/(1-tc/th),eta=1/eh;
 log(`A=${a} L=20 eta_gap=${eta.toFixed(9)} mean_E=${z.m.toFixed(9)} ergotropy_E=${z.W.toFixed(9)} ratio=${z.frac.toFixed(9)} entropy=${z.s.toFixed(9)} first_hit_rate_time=${z.t.toFixed(9)}`);
 if(a>0){let L=minimum(a,.9),m=metrics(L,a);if(L>1&&metrics(L-1,a).frac>=.9)throw Error("minimum predecessor");log(`  target90 L=${L} fraction=${m.frac.toFixed(9)} first_hit_rate_time=${m.t.toFixed(9)} useful_E=${m.W.toFixed(9)}`);}
}
let seed=74;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let e=0;
for(let j=0;j<2000;j++){let L=1+Math.floor(150*u()),a=.00001+2*u();let z=metrics(L,a),q=Math.exp(-a),up=1/(1+q),dn=1-up;let probs=Array.from({length:L+1},(_,n)=>Math.exp(a*(n-L)));let norm=probs.reduce((s,v)=>s+v,0);probs=probs.map(v=>v/norm);let passive=probs.slice().sort((a,b)=>b-a).reduce((s,p,n)=>s+n*p,0);let T=0,diff=0;for(let i=0;i<L;i++){diff=(1+dn*diff)/up;T+=diff;}let err=Math.max(Math.abs(z.W-(z.m-passive)),Math.abs(T-z.t)/Math.max(1,T));for(let i=0;i<L;i++)err=Math.max(err,Math.abs(up*probs[i]-dn*probs[i+1]));e=Math.max(e,err);if(err>1e-10||z.W< -1e-10||z.W>z.m+1e-10)throw Error("verification");}
log(`PASS 2000 independent sorting, edge balance and backward hitting-time checks; max error=${e.toExponential(6)}`);
}
run(console.log);
