function verify(archives){
 const [talos,maxwell]=archives,check=(b,m)=>{if(!b)throw Error(m)};
 // Integer-scaled bounds. Independent witness catalogue: enumerate points once, then filter
 // using closed boxes. Each complete polytope has integral vertices: one unit-coefficient
 // equality; fixed restoration and the auxiliary inequalities form a network of differences.
 const full=[];for(let m=0;m<=3;m++)for(let g=0;g<=3;g++)for(let l=0;l<=3;l++)for(let a=0;a<=3;a++)full.push([m,g,l,a,m-g-l]);
 const contains=(I,x)=>I===null||I[0]<=x&&x<=I[1];
 function witness(box,ext,B,t){const pts=full.filter(p=>p.every((v,i)=>contains(box[i],v)));const feasible=pts.filter(([m,g,l,a,d])=>d===0&&m+(ext?a:0)<=B&&g-(ext?0:a)>=t);
 const extrema=f=>[Math.min(...pts.map(f)),Math.max(...pts.map(f))];
 return {status:!pts.length?"INVALID":!feasible.length?"INFEASIBLE":feasible.length===pts.length?"FEASIBLE":"HOLD",input:pts.length?extrema(p=>p[0]+(ext?p[3]:0)):null,output:pts.length?extrema(p=>p[1]-(ext?0:p[3])):null,storage:pts.length?extrema(p=>p[4]):null,possible:feasible.length>0};}
 // Eliminate M: with D=0, mechanical use equals G+L. Minimum allowed loss and aux
 // and minimum gross satisfying target give smallest achievable G+L; lower mechanical
 // bound can be reached by growing gross or loss within their upper endpoints.
 // This is a different scalar test from the original intersection implementation.
 function possible(box,ext,B,t){const [M,G,L,A,D]=box;if(!contains(D,0))return false;
 const a=A?.[0]??0,cap=B-(ext?a:0),need=t+(ext?0:a);
 const lowG=Math.max(G?.[0]??0,need),highG=G?.[1]??Infinity;
 const lowL=L?.[0]??0,highL=L?.[1]??Infinity;
 const lowM=M?.[0]??0,highM=M?.[1]??Infinity;
 return lowG<=highG&&Math.max(lowM,lowG+lowL)<=Math.min(highM,cap,highG+highL);}
 const boxes=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]],db=[[-1,-1],[-1,0],[-1,1],[0,0],[0,1],[1,1]],as=[[0,0],[0,1],[1,1]];
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);let complete=0,invalid=0,statusCounts={FEASIBLE:0,HOLD:0,INFEASIBLE:0},storageChecks=0;
 for(const M of boxes)for(const G of boxes)for(const L of boxes)for(const A of as)for(const D of db)for(const ext of [false,true]){
 const box=[M,G,L,A,D],z=witness(box,ext,2,1);complete++;if(z.status==="INVALID"){invalid++;continue}
 // Independently derive extrema via signed slack relative to the lower corner.
 // Each other coordinate can span its full independent interval when eliminated.
 const minM=Math.max(M[0],G[0]+L[0]+D[0]),maxM=Math.min(M[1],G[1]+L[1]+D[1]);
 const minG=Math.max(G[0],M[0]-L[1]-D[1]),maxG=Math.min(G[1],M[1]-L[0]-D[0]);
 const minD=Math.max(D[0],M[0]-G[1]-L[1]),maxD=Math.min(D[1],M[1]-G[0]-L[0]);
 check(eq(z.input,[minM+(ext?A[0]:0),maxM+(ext?A[1]:0)]),"input extrema");
 check(eq(z.output,[minG-(ext?0:A[1]),maxG-(ext?0:A[0])]),"output extrema");
 check(eq(z.storage,[minD,maxD]),"storage extrema");storageChecks++;
 const robust=z.input[1]<=2&&z.output[0]>=1&&minD===0&&maxD===0;
 check(z.status===(robust?"FEASIBLE":possible(box,ext,2,1)?"HOLD":"INFEASIBLE"),"complete status");statusCounts[z.status]++;
 }
 check(complete===talos.exhaustive_grid_cases,"Talos count");
 let scalar=0,newlyExcluded=0,scalarErrors=0;
 const singleton=x=>x===null?null:[x,x];
 for(const M of [null,0,1,2,3])for(const G of [null,0,1,2,3])for(const L of [null,0,1,2,3])for(const A of [null,0,1,2])for(const D of [null,-1,0,1])for(const ext of [false,true]){
 const box=[M,G,L,A,D].map(singleton),z=witness(box,ext,2,1),p=possible(box,ext,2,1);if(p!==z.possible)scalarErrors++;
 const oldFail=(D!==null&&D!==0)||(G!==null&&G-(ext?0:(A??0))<1)||((M??0)+(ext?(A??0):0)>2);
 if(box.includes(null)&&!oldFail&&!p)newlyExcluded++;scalar++;}
 check(scalar===maxwell.cases&&newlyExcluded===maxwell.newlyExcluded&&scalarErrors===0,"Maxwell archive");
 // New interval/null controls, varied caps and targets; scaled unit = 1/2 W.
 // With restored M<=B<=3 and nonnegative G,L, every feasible witness lies
 // on 0..3. A can take its minimum; no unknown interpreted as actual zero.
 let partial=0,excluded=0,compatible=0,oldHoldButImpossible=0;
 for(const M of [null,...boxes])for(const G of [null,...boxes])for(const L of [null,...boxes])for(const A of [null,...as])for(const D of [null,...db])for(const ext of [false,true]){
 const box=[M,G,L,A,D];if(!box.includes(null))continue;
 for(const [B,t] of [[1,1],[2,1],[3,2]]){
 const p=possible(box,ext,B,t),z=witness(box,ext,B,t);
 check(p===z.possible,"partial interval completion");
 const oldFail=D&&!contains(D,0)||G&&G[1]-(ext?0:(A?.[0]??0))<t||((M?.[0]??0)+(ext?(A?.[0]??0):0)>B);
 partial++;if(p)compatible++;else{excluded++;if(!oldFail)oldHoldButImpossible++;}
 }}
 // Archive examples: independent witness logic on exact integer-scaled values,
 // including 10^-11 W differences using integer representation (safe here).
 const T=100000000000;
 const cases={
 exact_boundary:[[T,T],[T/5,T/5],[4*T/5,4*T/5],[0,0],[0,0]],
 tiny_shortfall:[[T,T],[T/5-1,T/5-1],[4*T/5+1,4*T/5+1],[0,0],[0,0]],
 tiny_storage:[[T,T],[T/5,T/5],[4*T/5-1,4*T/5-1],[0,0],[1,1]],
 null_with_known_failure:[[T,T],[T/5,T/5],[4*T/5,4*T/5],null,[T/10,T/10]],
 null_only:[[T,T],[T/5,T/5],[4*T/5,4*T/5],null,[0,0]]
 };
 const examples={};for(const [id,b] of Object.entries(cases)){const p=possible(b,false,T,T/5);const status=!p?"INFEASIBLE":b.includes(null)?"HOLD":"FEASIBLE";check(status===talos.examples[id].status,id);examples[id]=status;}
 const distinct=[null,[0,2],[2,3],[0,1],null];
 check(!possible(distinct,false,2,1),"interval loss consumes cap");
 check(possible([null,[0,2],[1,2],[0,1],null],false,2,1),"compatible partial");
 return {status:"PASS_SCOPED",complete:{cases:complete,invalid,statusCounts,storageChecks},partialScalar:{cases:scalar,newlyExcluded,errors:scalarErrors},newPartialInterval:{cases:partial,compatible,excluded,oldHoldButImpossible,units:"half-watt integer scaling; synthetic",budgets_targets_scaled:[[1,1],[2,1],[3,2]]},archiveExamples:examples,newExample:{mechanical:null,gross:[0,1],loss:[1,1.5],aux:[0,.5],storage:null,budget:1,target:.5,status:"INFEASIBLE",reason:"restoration requires gross>=.5 and loss>=1, hence mechanical>=1.5>1 even with minimum aux"}};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,"utf8")))),null,2))}
