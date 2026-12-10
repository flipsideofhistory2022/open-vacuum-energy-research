function run(){
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), mv=(A,x)=>A.map(a=>dot(a,x));
 const A=[[4,0,2],[0,2,1],[2,1,2]], v=[1,-1,0], B=A.map((r,i)=>r.map((a,j)=>a+4*v[i]*v[j]));
 const out=[], fmt=x=>Number(x.toFixed(9)), vec=x=>x.map(fmt);
 function check(b,msg){if(!b)throw Error(msg);}
 function ledger(L,x){const j=mv(L,x), feed=x[0]*j[0]+x[1]*j[1],p=-x[2]*j[2],loss=dot(x,j);check(Math.abs(feed-p-loss)<1e-10,"ledger");return {flux:vec(j),resource:fmt(feed),electric:fmt(p),dissipation:fmt(loss)}}
 out.push("JANUS-II-001: normalized conjugate flux/force model; synthetic, not measured.");
 out.push("A="+JSON.stringify(A)+" B="+JSON.stringify(B));
 for(const x of [[1,1,-1],[1,.9,-1],[1,1.1,-1]])out.push(JSON.stringify({force:x,A:ledger(A,x),B:ledger(B,x)}));
 let maxP=-Infinity,maxE=0;
 for(let i=0;i<=1500;i++){let x=[1,1,-i/1000],a=mv(A,x),b=mv(B,x);check(a.every((z,k)=>Math.abs(z-b[k])<1e-12),"sweep");let p=-x[2]*a[2];if(p>maxP){maxP=p;maxE=x[2]}}
 out.push("1501 identical full generating-load points; max power="+fmt(maxP)+" at electric force="+fmt(maxE));
 const delta=.1, lo=[1,1-delta,-1],hi=[1,1+delta,-1];
 for(const [name,L] of [["A",A],["B",B]])out.push(name+" centered water-force derivative="+JSON.stringify(vec(mv(L,hi).map((q,i)=>(q-mv(L,lo)[i])/(2*delta)))));
 out.push("With exact force step and independent bounded absolute flux error epsilon per endpoint, derivative error <= epsilon/delta; salt derivative intervals disjoint if epsilon < "+2*delta+" (normalized only).");
 let seed=101;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<10000;i++){const x=[0,0,0].map(()=>4*rand()-2),a=dot(x,mv(A,x)),b=dot(x,mv(B,x));const sa=(2*x[0]+x[2])**2+x[1]**2+(x[1]+x[2])**2;check(Math.abs(a-sa)<1e-10&&Math.abs(b-sa-4*dot(v,x)**2)<1e-10&&a>=-1e-10&&b>=-1e-10,"PSD");ledger(A,x);ledger(B,x);}
 out.push("10000 seeded three-force tests: sum-of-squares dissipation and signed resource ledger passed for both models.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
