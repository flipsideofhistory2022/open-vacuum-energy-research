// CODEX-II-010: shell-capacity work audit and exact multi-copy activation.
function audit(A){
 const check=(b,m)=>{if(!b)throw Error(m)},C=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)},S=(shell,n)=>-shell.reduce((s,p,k)=>s+(p>0?C(n,k)*p*Math.log(p):0),0);
 // Fill ascending energy capacities with descending-probability blocks, without expanding bit strings.
 function fill(blocks,n){let sorted=blocks.slice().sort((a,b)=>b.p-a.p),e=0,cap=1,W=0;for(let b of sorted){let count=b.count;while(count>0){let take=Math.min(count,cap);W+=e*take*b.p;count-=take;cap-=take;if(cap===0&&e<n){e++;cap=C(n,e)}}}return W}
 let max={archive:0,normalization:0,marginal:0,energy:0,freeEnergyIdentity:0},active=0,rows=[];
 for(let a of A.cases){let {n,q,f}=a,T=1/Math.log((1-q)/q),b=Array.from({length:n+1},(_,k)=>Math.exp(k*Math.log(q)+(n-k)*Math.log1p(-q))),d=f*(f>=0?Math.min(...b.filter((_,k)=>k%2===1)):Math.min(...b.filter((_,k)=>k%2===0))),p=b.map((x,k)=>Math.max(0,x+d*(k%2?-1:1))),mass=p.reduce((s,v,k)=>s+C(n,k)*v,0),mean=p.reduce((s,v,k)=>s+C(n,k)*k*v,0),passE=fill(p.map((v,k)=>({p:v,count:C(n,k)})),n),W=mean-passE,F=T*(S(b,n)-S(p,n)),D=p.reduce((s,v,k)=>s+(v>0?C(n,k)*v*Math.log(v/b[k]):0),0);
 let marg=0;for(let k=0;k<n;k++)marg=Math.max(marg,Math.abs(p[k]+p[k+1]-Math.exp(k*Math.log(q)+(n-1-k)*Math.log1p(-q))));
 let passive=p.every((v,k)=>k===n||v>=p[k+1]-1e-13);active+=!passive;
 max.archive=Math.max(max.archive,Math.abs(W-a.ergotropy),Math.abs(F-a.free_energy_excess),Math.abs(d-a.delta),Math.abs(mean-a.mean_energy));max.normalization=Math.max(max.normalization,Math.abs(mass-1));max.marginal=Math.max(max.marginal,marg);max.energy=Math.max(max.energy,Math.abs(mean-n*q));max.freeEnergyIdentity=Math.max(max.freeEnergyIdentity,Math.abs(F-T*D));
 check(passive===a.passive&&W>=-1e-12&&W<=F+1e-12,"case");rows.push({n,q,f,delta:d,W,F,passive,passive_excess:F-W});
 }
 check(active===A.active_count&&Object.values(max).every(x=>x<1e-10),"archive");
 // Exact rational witness for n=3,q=2/5,delta=.0064. Per-string numerators over 10000.
 const nums=[2224n,1376n,1024n,576n],deg=[1,3,3,1],T=1/Math.log(1.5),single=rows.find(x=>x.n===3&&x.q===.4&&x.f===.1);
 let copies=[],first=null;
 for(let m=1;m<=10;m++){let blocks=[];function visit(k,left,counts,mult,p,e){if(k===3){let a=left;blocks.push({counts:[...counts,a],count:mult*deg[k]**a,p:p*nums[k]**BigInt(a),e:e+k*a});return}for(let a=0;a<=left;a++)visit(k+1,left-a,[...counts,a],mult*C(left,a)*deg[k]**a,p*nums[k]**BigInt(a),e+k*a)}visit(0,m,[],1,1n,0);
 const den=10000n**BigInt(m),sum=blocks.reduce((s,b)=>s+BigInt(b.count)*b.p,0n);check(sum===den,"exact mass");
 let lo=Array(3*m+1).fill(null),hi=Array(3*m+1).fill(null);
 for(let b of blocks){if(lo[b.e]===null||b.p<lo[b.e].p)lo[b.e]=b;if(hi[b.e]===null||b.p>hi[b.e].p)hi[b.e]=b}
 let inversion=null;
 for(let e=0;e<3*m;e++)if(lo[e].p<hi[e+1].p){inversion={low_energy:e,high_energy:e+1,low_counts:lo[e].counts,high_counts:hi[e+1].counts,low_numerator:lo[e].p.toString(),high_numerator:hi[e+1].p.toString(),swap_work:Number(hi[e+1].p-lo[e].p)/Number(den)};break}
 let sorted=blocks.slice().sort((a,b)=>a.p>b.p?-1:a.p<b.p?1:0),e=0,cap=1,pass=0n,initial=blocks.reduce((s,b)=>s+BigInt(b.e)*BigInt(b.count)*b.p,0n);
 for(let b of sorted){let count=b.count;while(count>0){let take=Math.min(cap,count);pass+=BigInt(e)*BigInt(take)*b.p;cap-=take;count-=take;if(cap===0&&e<3*m){e++;cap=C(3*m,e)}}}
 const W=Number(initial-pass)/Number(den);check((W>0)===!!inversion&&W<=m*single.F+1e-12,"activation bound");
 const record={copies:m,blocks:blocks.length,dimension:2**(3*m),W,W_per_copy:W/m,formation_free_energy:m*single.F,remaining_free_energy:m*single.F-W,inversion};copies.push(record);if(inversion&&!first)first=record;
 }
 return {status:"PASS_SCOPED",case_count:rows.length,active_count:active,maxima:max,active_witness:rows.find(x=>x.n===3&&x.q===.4&&x.f===.9),passive_witness:single,first_activation:first,multi_copy:copies,rows};
}
const fs=require('fs');console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
