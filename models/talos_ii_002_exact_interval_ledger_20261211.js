function experiment(){
const start=Date.now();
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
if([M,G,L,A,D].some(v=>v===null))return {status:impossible.length?"INFEASIBLE":"HOLD",reason:impossible.length?impossible:["missing physical input"],complete:false};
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
const exact=v=>[v,v],s={id:"A",service:"restored work",provenance:"synthetic fixture",budget_W:"1"};
const r=(o={})=>({id:"A",service:s.service,plane:"internal",mechanical_W:exact("1"),gross_W:exact("1/5"),loss_W:exact("4/5"),aux_W:exact("0"),storage_delta_W:exact("0"),...o});
const c={states:[s],designs:[{id:"fixed",rows:[r()]}],baseline:"fixed",target_W:"1/5"};
let tests=0;const check=(b,msg)=>{tests++;if(!b)throw Error(msg)};
function run(o){return gate({...c,designs:[{id:"fixed",rows:[r(o)]}]} )[0]}
const examples={
exact_boundary:run({}),
tiny_shortfall:run({gross_W:exact("19999999999/100000000000"),loss_W:exact("80000000001/100000000000")}),
tiny_storage:run({gross_W:exact("1/5"),loss_W:exact("79999999999/100000000000"),storage_delta_W:exact("1/100000000000")}),
null_with_known_failure:run({aux_W:null,storage_delta_W:exact("1/10")}),
null_only:run({aux_W:null}),
overlapping_uncertainty:run({gross_W:["19/100","21/100"],loss_W:["79/100","81/100"]}),
ledger_tightens:run({gross_W:["1/10","3/10"],loss_W:exact("4/5")}),
external_joint_failure:run({plane:"external",mechanical_W:["3/5","1"],gross_W:["1/10","3/10"],loss_W:exact("3/5"),aux_W:exact("3/10")}),
external_joint_possible:run({plane:"external",mechanical_W:["3/5","1"],gross_W:["1/10","3/10"],loss_W:exact("3/5"),aux_W:exact("1/5")}),
internal_joint_failure:run({mechanical_W:["9/10","11/10"],gross_W:["1/10","3/10"],loss_W:exact("9/10"),aux_W:exact("1/20")})
};
for(const [k,v] of Object.entries({exact_boundary:"FEASIBLE",tiny_shortfall:"INFEASIBLE",tiny_storage:"INFEASIBLE",null_with_known_failure:"INFEASIBLE",null_only:"HOLD",overlapping_uncertainty:"HOLD",ledger_tightens:"FEASIBLE",external_joint_failure:"INFEASIBLE",external_joint_possible:"HOLD",internal_joint_failure:"INFEASIBLE"}))check(examples[k].status===v,k);
const bad=[{aux_W:null,gross_W:["-1","0"]},{aux_W:null,loss_W:undefined},{gross_W:exact("1/3")},{aux_W:["1","0"]},{aux_W:[0,0]},{aux_W:null,gross_W:["abc","1"]}];let rejected=0;
for(const x of bad){try{run(x)}catch(e){rejected++}}check(rejected===bad.length,"malformed");
const states=[s,{...s,id:"B"}];const mk=(id,p)=>r({id,gross_W:exact(p),loss_W:exact(fmt(sub(q(1),parse(p))))});
const paired=gate({states,target_W:"1/10",baseline:"fixed",designs:[{id:"fixed",rows:[mk("A","1/10"),mk("B","1/5")]},{id:"candidate",rows:[mk("A","3/20"),mk("B","19/100")]}]});
check(paired[1].paired_lower_bound_W==="-1/100"&&paired[1].difference_of_minima_bounds_W[0]==="1/20","paired");
 // Exhaustive integer-grid boxes. All endpoints integral; equality feasibility and linear
 // extrema attained at integer vertices; joint feasibility also integral for this special structure.
let gridCases=0;const boxes=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]],db=[[-1,-1],[-1,0],[-1,1],[0,0],[0,1],[1,1]];
const strs=a=>a.map(String);
for(const M of boxes)for(const G of boxes)for(const L of boxes)for(const A of [[0,0],[0,1],[1,1]])for(const D of db)for(const plane of ["internal","external"]){
let n=0,pass=0,minP=Infinity,maxP=-Infinity,minI=Infinity,maxI=-Infinity;
for(let m=M[0];m<=M[1];m++)for(let g=G[0];g<=G[1];g++)for(let l=L[0];l<=L[1];l++)for(let a=A[0];a<=A[1];a++)for(let d=D[0];d<=D[1];d++)if(m===g+l+d){n++;const p=g-(plane==="internal"?a:0),i=m+(plane==="external"?a:0);minP=Math.min(minP,p);maxP=Math.max(maxP,p);minI=Math.min(minI,i);maxI=Math.max(maxI,i);if(p>=1&&i<=2&&d===0)pass++}
let z;try{z=row(r({plane,mechanical_W:strs(M),gross_W:strs(G),loss_W:strs(L),aux_W:strs(A),storage_delta_W:strs(D)}),{...s,budget_W:"2"},q(1))}catch(e){if(n)throw e;gridCases++;continue}
if(!n||z.status!==(pass===n?"FEASIBLE":pass?"HOLD":"INFEASIBLE")||z.output_W.join(",")!==[minP+"/1",maxP+"/1"].join(",")||z.input_W.join(",")!==[minI+"/1",maxI+"/1"].join(","))throw Error("grid discrepancy");
gridCases++;
}
return {status:"PASS",runtime_ms:Date.now()-start,environment:"ECMAScript isolate exact BigInt rational arithmetic",examples,malformed_rejected:rejected,paired,assertions:tests,exhaustive_grid_cases:gridCases};
}
console.log(JSON.stringify(experiment(),null,2));
