// CODEX-II-009: independent reduced local/dressed steady-state audit.
function audit(A){
 const f=(w,t)=>1/(1+Math.exp(w/t)),assert=(x,m)=>{if(!x)throw Error(m)};
 function solve(M,b){M=M.map((r,i)=>[...r,b[i]]);let n=b.length;for(let k=0;k<n;k++){let j=k;for(let i=k+1;i<n;i++)if(Math.abs(M[i][k])>Math.abs(M[j][k]))j=i;[M[k],M[j]]=[M[j],M[k]];let v=M[k][k];assert(Math.abs(v)>1e-14,"singular");M[k]=M[k].map(x=>x/v);for(let i=0;i<n;i++)if(i!==k){let a=M[i][k];M[i]=M[i].map((x,j)=>x-a*M[k][j])}}return M.map(x=>x[n])}
 const mv=(M,x)=>M.map(r=>r.reduce((s,v,i)=>s+v*x[i],0));
 function generator(n,edges){const M=Array.from({length:n},()=>Array(n).fill(0));for(const {i,j,u,d} of edges){M[j][i]+=u;M[i][i]-=u;M[i][j]+=d;M[j][j]-=d}return M}
 const steady=M=>{let n=M.length,L=M.map(r=>r.slice());L[0]=Array.from({length:n},(_,i)=>i<4?1:0);return solve(L,[1,...Array(n-1).fill(0)])};
 const pair=(i,j,w,t,g)=>({i,j,u:g*f(w,t),d:g*(1-f(w,t)),w}),heat=(es,p)=>es.reduce((s,e)=>s+e.w*(e.u*p[e.i]-e.d*p[e.j]),0);
 let max={archive:0,local_stationarity:0,global_stationarity:0,energy:0,gibbs:0,bare_work_closure:0},minEig=1,minBareS=Infinity,minGlobalS=Infinity,rows=[];
 for(const c of A.cases){
 const {wa,wb,g,ta,tb,ga,gb}=c,delta=wa-wb,G=(ga+gb)/2;
 const a=[pair(0,2,wa,ta,ga),pair(1,3,wa,ta,ga)],b=[pair(0,1,wb,tb,gb),pair(2,3,wb,tb,gb)];
 let L=generator(6,[...a,...b]);L[1][5]=-2*g;L[2][5]=2*g;L[4][4]=-G;L[4][5]=-delta;L[5][4]=delta;L[5][5]=-G;L[5][1]=g;L[5][2]=-g;
 const p=steady(L),qA=heat(a,p),qB=heat(b,p),JA=qA-ga*g*p[4],JB=qB-gb*g*p[4],sL=-JA/ta-JB/tb,work=-(qA+qB),sBare=-qA/ta-qB/tb;
 const locMin=Math.min(p[0],p[3],(p[1]+p[2]-Math.hypot(p[1]-p[2],2*p[4],2*p[5]))/2);
 max.local_stationarity=Math.max(max.local_stationarity,...mv(L,p).map(Math.abs));
 const split=Math.hypot(delta/2,g),w0=(wa+wb)/2-split,w1=(wa+wb)/2+split,x0=(1-delta/(2*split))/2,x1=1-x0;
 const ae=[pair(0,1,w0,ta,ga*x0),pair(2,3,w0,ta,ga*x0),pair(0,2,w1,ta,ga*x1),pair(1,3,w1,ta,ga*x1)],be=[pair(0,1,w0,tb,gb*(1-x0)),pair(2,3,w0,tb,gb*(1-x0)),pair(0,2,w1,tb,gb*(1-x1)),pair(1,3,w1,tb,gb*(1-x1))];
 const Q=generator(4,[...ae,...be]),pg=steady(Q),JG=heat(ae,pg),KG=heat(be,pg),sG=-JG/ta-KG/tb;
 max.global_stationarity=Math.max(max.global_stationarity,...mv(Q,pg).map(Math.abs));minEig=Math.min(minEig,locMin,...pg);minBareS=Math.min(minBareS,sBare);minGlobalS=Math.min(minGlobalS,sG);
 max.archive=Math.max(max.archive,...[JA-c.local_heat_A,JB-c.local_heat_B,JG-c.global_heat_A,KG-c.global_heat_B,sL-c.local_entropy,sG-c.global_entropy].map(Math.abs));
 max.energy=Math.max(max.energy,Math.abs(JA+JB),Math.abs(JG+KG));max.bare_work_closure=Math.max(max.bare_work_closure,Math.abs(work+(ga+gb)*g*p[4]));
 let localGibbs=null;
 if(ta===tb){let w=[0,w0,w1,wa+wb].map(e=>Math.exp(-e/ta)),z=w.reduce((s,x)=>s+x,0);w=w.map(x=>x/z);const co=(g/split)/2*(w[2]-w[1]),bare=[w[0],(1-x0)*w[1]+(1-x1)*w[2],x0*w[1]+x1*w[2],w[3]];localGibbs=Math.max(...bare.map((x,i)=>Math.abs(x-p[i])),Math.hypot(co-p[4],p[5]));max.gibbs=Math.max(max.gibbs,...w.map((x,i)=>Math.abs(x-pg[i])),Math.abs(localGibbs-c.local_gibbs_error));assert(Math.abs(JG)<1e-10&&Math.abs(KG)<1e-10,"equal T global")}
 assert(sG>=-1e-12&&sBare>=-1e-12&&locMin>=-1e-12&&Math.min(...pg)>=-1e-12,"physical state or entropy");if(g===0)assert(Math.max(Math.abs(JA),Math.abs(JG))<1e-10,"decoupled");
 rows.push({wa,wb,g,ta,tb,JA,JB,JG,KG,sL,sG,bare_heat_A:qA,bare_heat_B:qB,implied_work_input:work,bare_entropy:sBare,local_min_eigen:locMin,localGibbs,frequency_split:2*split});
 }
 assert(Object.values(max).every(x=>x<1e-10),"verification "+JSON.stringify(max));
 let eq=rows.find(x=>x.wa===.8&&x.g===.08&&x.ta===1&&x.tb===1),bad=rows.find(x=>x.wa===.8&&x.g===.08&&x.ta===.9&&x.tb===1);
 assert(eq.JA>1e-5&&Math.abs(eq.JG)<1e-10&&bad.sL<-1e-6&&bad.sG>1e-6&&bad.implied_work_input>0,"witness");
 return {status:"PASS_SCOPED",cases:rows.length,maxima:max,minEig,minBareS,minGlobalS,negative_local_entropy_cases:rows.filter(x=>x.sL<-1e-10).length,equal_temperature_spurious_cases:rows.filter(x=>x.ta===x.tb&&Math.abs(x.JA)>1e-10).length,equal_temperature:eq,cold_to_hot:bad,conditional_refrigerator_COP:bad.bare_heat_A/bad.implied_work_input,carnot_COP:bad.ta/(bad.tb-bad.ta),rows};
}
const fs=require('fs');console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
