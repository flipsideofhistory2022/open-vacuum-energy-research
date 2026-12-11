function verify(ref){
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,Q(-b[0],b[1])),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v>0n?1:v<0n?-1:0},num=a=>Number(a[0])/Number(a[1]),str=a=>a.join("/"),min=a=>a.reduce((x,y)=>cmp(x,y)<=0?x:y);
const assert=(b,m)=>{if(!b)throw Error(m)};const point=(k,g)=>{k=BigInt(k);g=BigInt(g);const h=k+5n+5n*g*g;
const gross=Q(5n*k*g*g,h*h),coil=Q(25n*g*g,h*h),mechanical=Q((k+5n)**2n,h*h),source=Q(k+5n,h);
assert(cmp(source,add(add(gross,coil),mechanical))===0,"exact ledger");
return {k:Number(k),gross,coil,mechanical,source}};
const grids=[1,3].map(g=>Array.from({length:100},(_,i)=>point(i+1,g)));
const maxBy=(a,fn)=>a.reduce((x,y)=>cmp(fn(x),fn(y))>=0?x:y);
const aux=[Q(0),Q(1,200),Q(1,20)],target=Q(23,200);
const fixed=Array.from({length:100},(_,i)=>({id:"fixed",k:i+1,rows:grids.map(g=>g[i]),aux:aux[0],size:10}));
const adaptive=aux.slice(1).map((a,i)=>({id:i?"adaptive_high":"adaptive_low",k:null,rows:grids.map(g=>maxBy(g,x=>x.gross)),aux:a,size:11}));
const all=[...fixed,...adaptive];for(const d of all){d.net=d.rows.map(x=>sub(x.gross,d.aux));d.worst=min(d.net);d.feasible=cmp(d.worst,target)>=0;}
const base=maxBy(fixed,x=>x.worst);for(const d of all)d.paired=min(d.net.map((x,i)=>sub(x,base.net[i])));
const front=all.filter(a=>a.feasible&&!all.some(b=>b.feasible&&cmp(b.worst,a.worst)>=0&&b.size<=a.size&&(cmp(b.worst,a.worst)>0||b.size<a.size)));
const exact=d=>({id:d.id,R:d.k===null?null:d.k/5,worst_W:num(d.worst),worst_exact:str(d.worst),paired_lower_W:num(d.paired),paired_exact:str(d.paired),feasible:d.feasible,rows:d.rows.map((p,i)=>({state:i?"B":"A",R:p.k/5,gross:num(p.gross),source:num(p.source),coil:num(p.coil),mechanical:num(p.mechanical),net:num(d.net[i]),exergy_input:num(add(p.source,d.aux)),heat_input:null}))});
let maxError=0,checks=0;function compare(a,b,path){if(typeof a==="number"){assert(typeof b==="number","missing "+path);maxError=Math.max(maxError,Math.abs(a-b));assert(Math.abs(a-b)<=1e-12,path);checks++;}else if(a===null||typeof a!=="object"){assert(a===b,path);checks++;}else for(const k of Object.keys(a)){if(k==="worst_exact"||k==="paired_exact")continue;compare(a[k],b[k],path+"."+k)}}
compare(exact(base),ref.fixed,"fixed");compare(adaptive.map(exact),ref.adaptive,"adaptive");
compare(front.map(d=>({id:d.id,R:d.k===null?null:d.k/5,worst_W:num(d.worst),paired_lower_W:num(d.paired)})),ref.pareto,"pareto");
assert(all.length===ref.candidate_count,"candidate count");assert(ref.any_feasible===all.some(d=>d.feasible),"any feasible");
const single=maxBy(grids[0],x=>x.gross);assert(single.k===10&&cmp(single.gross,Q(1,8))===0,"analytic single optimum");assert(!all.some(d=>cmp(d.worst,Q(13,50))>=0),"impossible target");
compare({single_optimum_R:single.k/5,single_optimum_W:num(single.gross),infeasible_target_W:.26,infeasible_detected:true},ref.controls,"controls");
const b=[Q(1,10),Q(1,5)],c=[Q(3,20),Q(19,100)],deltaMin=sub(min(c),min(b)),paired=min(c.map((x,i)=>sub(x,b[i])));assert(cmp(deltaMin,Q(0))>0&&cmp(paired,Q(0))<0,"paired regression negative control");
const a=adaptive[0];const inputDelta=sub(a.rows[1].source,base.rows[1].source),grossDelta=sub(a.rows[1].gross,base.rows[1].gross);
return {status:"PASS_SCOPED",exact_ledger_points:200,candidate_count:all.length,archive_field_checks:checks,max_archive_absolute_error_W:maxError,fixed:exact(base),adaptive:adaptive.map(exact),feasible_counts:{fixed:fixed.filter(d=>d.feasible).length,adaptive:adaptive.filter(d=>d.feasible).length},pareto:front.map(exact),controls:{single_optimum_R:single.k/5,single_optimum_W:num(single.gross),impossible_target_W:.26,impossible_detected:true,paired_regression:{baseline:b.map(num),candidate:c.map(num),difference_of_minima:num(deltaMin),paired_lower:num(paired)}},state_B:{extra_mechanical_input_W:num(inputDelta),extra_gross_output_W:num(grossDelta),fixed_gross_efficiency:num(Q(1,2)),adaptive_gross_efficiency:num(Q(9,22)),adaptive_low_internal_aux_efficiency:num(Q(2,5)),adaptive_low_external_aux_efficiency:num(Q(15,37))},analytic:{R_A_ohm:2,R_B_ohm:10,P_A_W:.125,P_B_W:.225,continuous_fixed_maximin_W:.125,zero_overhead_adaptive_maximin_W:.125,mechanical_available_power_ceiling_W:.25}};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2))}
