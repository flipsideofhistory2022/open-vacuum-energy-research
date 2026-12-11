// Reproduce: node models/theo_iv_006_catalyst_restoration_20261211.js
function run(){
 const chk=(v,m)=>{if(!v)throw Error(m)},h=x=>x>0&&x<1?-x*Math.log(x)-(1-x)*Math.log1p(-x):0;
 const H=p=>-p.reduce((s,v)=>s+(v>0?v*Math.log(v):0),0),energy=p=>p.reduce((s,v,k)=>s+k*v,0),dist=(p,q)=>.5*p.reduce((s,v,k)=>s+Math.abs(v-q[k]),0);
 const bound=(eps,D,range,kt)=>eps*range+kt*(eps*Math.log(D-1)+h(eps));
 let rows=[],maxResidual=0;
 for(const d of [10,100,1000,10000])for(const n of [1,5,10]){
  const D=d+n,p=Array.from({length:D},(_,k)=>k>=n?1/d:0);let q=p.slice();
  for(let j=0;j<n;j++){chk(q[0]<1e-14,"unpowered boundary");q=q.slice(1).concat(0);}
  const eps=dist(p,q),loss=energy(p)-energy(q),ds=H(q)-H(p),work=n,restore=loss+ds;
  maxResidual=Math.max(maxResidual,Math.abs(loss-work),Math.abs(ds),Math.abs(eps-Math.min(n/d,1)));
  chk(Math.abs(loss-work)<1e-8&&Math.abs(ds)<1e-10&&Math.abs(eps-Math.min(n/d,1))<1e-10&&loss<=eps*(D-1)+1e-8,"shift ledger");
  const rootF=p.reduce((s,v,k)=>s+Math.sqrt(v*q[k]),0);
  rows.push({d,n,D,traceDistance:eps,squaredFidelity:rootF**2,initialEnergy:energy(p),finalEnergy:energy(q),batteryWork:work,restoreLowerBoundAtKT1:restore,entropyChange:ds,energyContinuityBound:eps*(D-1),freeEnergyContinuityBoundAtKT1:bound(eps,D,D-1,1)});
 }
 // Separate, exact-return degenerate majorization comparator.
 const p=[.5,.25,.25,0],q=[.4,.4,.1,.1],c=[.6,.4];
 const tensor=(a,b)=>a.flatMap(x=>b.map(y=>x*y));
 const partial=a=>a.slice().sort((x,y)=>y-x).map((v,k,l)=>l.slice(0,k+1).reduce((s,w)=>s+w,0));
 const bare=partial(p).map((v,k)=>v-partial(q)[k]),cat=partial(tensor(p,c)).map((v,k)=>v-partial(tensor(q,c))[k]);
 chk(bare.some(x=>x< -1e-10)&&cat.every(x=>x>=-1e-10)&&H(q)>H(p),"majorization");
 // Classical randomized continuity controls (not general quantum proof).
 let seed=6721;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<1000;i++){let D=2+i%20;let a=Array.from({length:D},rng),b=Array.from({length:D},rng);a=a.map(v=>v/a.reduce((s,x)=>s+x,0));b=b.map(v=>v/b.reduce((s,x)=>s+x,0));const e=dist(a,b);chk(Math.abs(energy(a)-energy(b))<=e*(D-1)+1e-10&&Math.abs(H(a)-H(b))<=e*Math.log(D-1)+h(e)+1e-10,"continuity");}
 return {status:"PASS",units:"E=ladder gap, kBT=E for illustrative free-energy bounds",rows,maxResidual,majorization:{p,q,c,bare,cat,entropyIncrease:H(q)-H(p)},classicalContinuityChecks:1000};
}
console.log(JSON.stringify(run(),null,2));
