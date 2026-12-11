// Archive comparison, not independent solver or physical replication.
// node models/maxwell_ii_001_archive_reconciliation_20261211.js <actions.json> <local.json> <codex.txt>
const fs=require("fs");
const [A,B,C]=process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,"utf8")));
let max=0,n=0;
const check=(x,y)=>{if(typeof x==="number"){if(!Number.isFinite(x)||!Number.isFinite(y))throw Error("nonfinite");max=Math.max(max,Math.abs(x-y));n++;}else if(JSON.stringify(x)!==JSON.stringify(y))throw Error("mismatch")};
if(A.cases.length!==24||B.cases.length!==24||C.rows.length!==24)throw Error("case count");
for(let i=0;i<A.cases.length;i++){let x=A.cases[i],y=B.cases[i],z=C.rows[i];for(let k of Object.keys(x))check(x[k],y[k]);for(let [k,v] of Object.entries({case:z.case,x:z.x,energy:z.e,blind:z.blind,best:z.best.net,labels:z.best.labels,full_cycle_best:z.best.full,full_cycle_conditional:z.best.fullcond,mutual:z.best.mi,record_entropy:z.best.hm}))check(x[k],v);}
if(A.case_count!==24||C.policy_count!==360||C.status!=="PASS_SCOPED"||max>1e-12)throw Error("acceptance");
console.log(JSON.stringify({status:"PASS_archive_consistency",cases:24,compared_numeric_fields:n,max_abs_difference:max,independent_review:"CODEX-II-012",review_status:C.status,improved:C.improved,unresolved_grid_margin:C.unresolved,full_cycle_positive_residual:C.maxima.fullCycle},null,2));