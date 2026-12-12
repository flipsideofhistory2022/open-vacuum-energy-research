const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<=0n)throw Error("denominator");const g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,q(-b[0],b[1])),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<0n?a:b,max=(a,b)=>cmp(a,b)>0n?a:b,Z=q(0),fmt=a=>a.join("/");
function parse(s){if(typeof s!=="string"||!/^[-]?\d+(\/[1-9]\d*)?$/.test(s)||s.length>80)throw Error("rational string required");return q(...s.split("/"))}
function interval(v,signed=false){if(v===null)return null;if(!Array.isArray(v)||v.length!==2)throw Error("explicit interval or null required");const a=v.map(parse);if(cmp(a[0],a[1])>0n||(!signed&&cmp(a[0],Z)<0n))throw Error("invalid interval");return a}
const Iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],Isub=(a,b)=>[sub(a[0],b[1]),sub(a[1],b[0])],inter=(a,b)=>[max(a[0],b[0]),min(a[1],b[1])],empty=a=>cmp(a[0],a[1])>0n,fmtI=a=>a.map(fmt);
const keys=["mechanical_W","gross_W","loss_W","aux_W","storage_delta_W"];
function validateRow(x,s){if(!x||x.service!==s.service||!["internal","external"].includes(x.plane))throw Error("service/plane");return keys.map((k,i)=>{if(!Object.hasOwn(x,k))throw Error("missing field "+k);return interval(x[k],i===4)})}
function row(x,s,t){
const [M,G,L,A,D]=validateRow(x,s),B=parse(s.budget_W),internal=x.plane==="internal";
const knownOutputUpper=G?(internal?(A?sub(G[1],A[0]):G[1]):G[1]):null;
const knownInputLower=M?(internal?M[0]:(A?add(M[0],A[0]):M[0])):(!internal&&A?A[0]:null);
const impossible=[];
if(D&&(cmp(D[0],Z)>0n||cmp(D[1],Z)<0n))impossible.push("storage cannot be restored");
if(knownOutputUpper&&cmp(knownOutputUpper,t)<0n)impossible.push("output upper below target");
if(knownInputLower&&cmp(knownInputLower,B)>0n)impossible.push("input lower exceeds budget");
if([M,G,L,A,D].some(v=>v===null)){
// Unknowns remain unknown; use favorable endpoints only for an existential exclusion.
const amin=A?A[0]:Z,cap=internal?B:sub(B,amin),need=internal?add(t,amin):t;
const bound=(v,lo)=>inter(v||[Z,cap],[lo,cap]);
const m=bound(M,Z),g=bound(G,need),l=bound(L,Z);
const possible=!impossible.length&&cmp(cap,Z)>=0&&![m,g,l].some(empty)&&!empty(inter(m,Iadd(g,l)));
return {status:possible?"HOLD":"INFEASIBLE",reason:possible?["missing physical input; compatible restored completion exists"]:["no jointly feasible restored completion"],complete:false,possible};
}
// Mechanical ledger M=G+L+D, auxiliary independent; project equality onto each variable.
const m=inter(M,Iadd(Iadd(G,L),D)),g=inter(G,Isub(Isub(M,L),D)),d=inter(D,Isub(Isub(M,G),L));
if([m,g,d].some(empty))throw Error("no conservation-consistent completion");
const input=internal?m:Iadd(m,A),out=internal?Isub(g,A):g;
const all=cmp(input[1],B)<=0n&&cmp(out[0],t)>=0n&&cmp(d[0],Z)===0n&&cmp(d[1],Z)===0n;
// Existence: choose D=0 and minimum auxiliary, then project M=G+L with input cap and target.
const restored=cmp(D[0],Z)<=0n&&cmp(D[1],Z)>=0n;
const mcap=inter(M,[Z,internal?B:sub(B,A[0])]);
const gtarget=inter(G,[internal?add(t,A[0]):t,G[1]]);
const possible=restored&&!empty(mcap)&&!empty(gtarget)&&!empty(inter(mcap,Iadd(gtarget,L)));
return {status:all?"FEASIBLE":possible?"HOLD":"INFEASIBLE",complete:true,reason:all?["all ledger-consistent completions meet exact limits"]:possible?["mixed feasible and infeasible completions"]:["no jointly feasible restored completion"],input_W:fmtI(input),output_W:fmtI(out),storage_delta_W:fmtI(d),all,possible};
}
function gate(c){
if(!Array.isArray(c.states)||!c.states.length||!Array.isArray(c.designs)||!c.designs.length)throw Error("config");
const t=parse(c.target_W);if(cmp(t,Z)<0n)throw Error("negative target");
const valid=s=>typeof s==="string"&&s.trim().length>0;
const ids=c.states.map(s=>s.id);if(ids.some(x=>!valid(x))||new Set(ids).size!==ids.length)throw Error("state id");
for(const s of c.states)if(!valid(s.service)||!valid(s.provenance)||cmp(parse(s.budget_W),Z)<0n)throw Error("state metadata");
const ds=c.designs.map(d=>d.id);if(ds.some(x=>!valid(x))||new Set(ds).size!==ds.length||!ds.includes(c.baseline))throw Error("design ids/baseline");
const results=c.designs.map(d=>{
if(!Array.isArray(d.rows)||d.rows.length!==ids.length||new Set(d.rows.map(x=>x.id)).size!==ids.length||d.rows.some(x=>!ids.includes(x.id)))throw Error("coverage");
const rows=c.states.map(s=>({id:s.id,...row(d.rows.find(x=>x.id===s.id),s,t)}));
const status=rows.some(x=>x.status==="INFEASIBLE")?"INFEASIBLE":rows.some(x=>x.status==="HOLD")?"HOLD":"FEASIBLE";
const worst=status==="FEASIBLE"?[rows.map(x=>parse(x.output_W[0])).reduce(min),rows.map(x=>parse(x.output_W[1])).reduce(min)]:null;
return {id:d.id,status,rows,worst_W:worst?fmtI(worst):null};
});
const ref=results.find(x=>x.id===c.baseline);
for(const d of results){d.paired_lower_bound_W=null;d.difference_of_minima_bounds_W=null;
if(d.status==="FEASIBLE"&&ref.status==="FEASIBLE"){if(d.id===ref.id){d.paired_lower_bound_W="0/1";d.difference_of_minima_bounds_W=["0/1","0/1"];continue}
const paired=d.rows.map((x,i)=>sub(parse(x.output_W[0]),parse(ref.rows[i].output_W[1]))).reduce(min);
d.paired_lower_bound_W=fmt(paired);d.difference_of_minima_bounds_W=fmtI(Isub(d.worst_W.map(parse),ref.worst_W.map(parse)))}}
return results;
}

module.exports={gate};
