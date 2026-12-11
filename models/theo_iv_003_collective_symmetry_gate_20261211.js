// Reproduce: node models/theo_iv_003_collective_symmetry_gate_20261211.js
function run(){
 const check=(x,m)=>{if(!x)throw Error(m)};
 const N=8,A=Math.PI/8,xh=.2,xc=.4,ph=1/(1+Math.exp(xh)),pc=1/(1+Math.exp(xc)),d=ph-pc;
 const mean=a=>a.reduce((s,v,k)=>s+v*k,0);
 function solve(r){let p=Array(r.length+1).fill(0);p[0]=1;const step=(a,f)=>{let b=a.slice();for(let k=0;k<r.length;k++){let j=r[k]*(f*a[k]-(1-f)*a[k+1]);b[k]-=j;b[k+1]+=j;}return b;};let err=1,i=0;for(;i<100000&&err>1e-14;i++){let c=step(step(p,ph),pc);err=Math.max(...c.map((v,k)=>Math.abs(v-p[k])));p=c;}check(err<1e-14,"convergence");let b=step(p,ph),q=mean(b)-mean(p);check(Math.abs(mean(b)-mean(step(b,pc))-q)<1e-11&&Math.abs(p.reduce((a,b)=>a+b,0)-1)<1e-10&&p.every(v=>v>=0)&&q>=0&&q<=d,"cycle");return {p,q,err,i};}
 const g=Array.from({length:N},(_,k)=>Math.sqrt((N-k)*(k+1)/N)),peak=Math.max(...g),r=g.map(v=>Math.sin(A*v)**2);
 const base=solve(r),mapped=solve(g.map(v=>Math.sin(A*v)**2)),single=solve([Math.sin(A)**2]),peakSingle=solve([Math.sin(A*peak)**2]),peakLimited=solve(g.map(v=>Math.sin(A*v/peak)**2)),uniform=solve(g.map(()=>Math.sin(A)**2));
 check(Math.abs(base.q-.010352526909128912)<1e-10,"archived case");check(Math.abs(base.q-mapped.q)<1e-15,"mapped equivalence");
 const choose=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v*= (n-i+1)/i;return Math.round(v);};
 const ent=x=>x>0?-x*Math.log(x):0;
 function cost(p,eps){return p.reduce((s,pk,k)=>{let D=choose(p.length-1,k);return s+pk*(ent(1-eps+eps/D)+(D-1)*ent(eps/D));},0);}
 const thermalFactor=2.5,surplus=base.q-single.q,peakSurplus=peakLimited.q-single.q,originalPeakMargin=base.q-peakSingle.q;
 function threshold(p,margin){if(margin<=0)return 0;let lo=0,hi=1;check(thermalFactor*cost(p,hi)>margin,"threshold bracket");for(let i=0;i<70;i++){let mid=(lo+hi)/2;if(thermalFactor*cost(p,mid)>margin)hi=mid;else lo=mid;}return (lo+hi)/2;}
 const eps=threshold(base.p,surplus),epsPeak=threshold(peakLimited.p,peakSurplus),epsOriginalPeak=threshold(base.p,originalPeakMargin);
 check(Math.abs(thermalFactor*cost(base.p,eps)-surplus)<1e-12&&Math.abs(thermalFactor*cost(base.p,epsOriginalPeak)-originalPeakMargin)<1e-12&&Math.abs(thermalFactor*cost(peakLimited.p,epsPeak)-peakSurplus)<1e-12,"break-even");check(cost(base.p,0)===0,"zero noise");check(Math.abs(cost(base.p,1)-base.p.reduce((s,v,k)=>s+v*Math.log(choose(N,k)),0))<1e-13,"complete dephasing");check(cost([.5,.5],1)===0,"single no sector entropy");
 return {status:"PASS",N,A,xh,xc,ph,pc,peak,g,base,mapped,single,peakSingle,peakLimited,uniform,surplus,peakSurplus,originalPeakMargin,thermalFactor,eps,epsPeak,epsOriginalPeak,completeCost:thermalFactor*cost(base.p,1),costAt001:thermalFactor*cost(base.p,.001),costAt0001:thermalFactor*cost(base.p,.0001)};
}
console.log(JSON.stringify(run(),null,2));
