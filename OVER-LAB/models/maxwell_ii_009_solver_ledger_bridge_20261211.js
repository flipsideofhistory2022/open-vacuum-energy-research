function bridge(archive,gate){
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function q(n,d=1n){if(typeof n==="string"&&n.includes("/")){if(!/^-?\d+\/[1-9]\d*$/.test(n))throw Error("rational");[n,d]=n.split("/");}n=BigInt(n);d=BigInt(d);if(d<=0n)throw Error("denominator");const k=gcd(n,d);return [n/k,d/k];}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,q(-b[0],b[1])),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],num=a=>Number(a[0])/Number(a[1]),zero=q(0);
const service="synthetic restored electrical output", f=archive.fixture;
const states=f.states.map(s=>({id:s.id,budget_W:num(q(s.total_W)),service,provenance:"TALOS-II-001 declared synthetic tuple"}));
let checks=0;
function row(s,R,plane,aux,claim){
if(!["internal","external"].includes(plane))throw Error("plane");
const [b,c,g,T,F2]=["b_Ns_m","c_ohm","g2_N2_A2","total_W","Fmax2_N2"].map(k=>q(s[k]));
const S=plane==="external"?sub(T,aux):T;
if([b,c,T,F2,S,R].some(x=>cmp(x,zero)<=0n)||cmp(g,zero)<0n||cmp(aux,zero)<0n||cmp(R,q(f.R_min_ohm))<0n||cmp(R,q(f.R_max_ohm))>0n)throw Error("domain");
const a=add(c,R),d=add(mul(b,a),g),D=mul(a,d);
const gross=div(mul(mul(S,g),R),D),coil=div(mul(mul(S,g),c),D),damper=div(mul(mul(S,b),a),d),force=div(mul(S,d),a),loss=add(coil,damper),out=plane==="internal"?sub(gross,aux):gross;
if(cmp(force,F2)>0n||cmp(add(add(out,loss),aux),T)!==0n)throw Error("exact feasibility");
if(claim&&(cmp(out,q(claim.lower_W.fraction))!==0n||cmp(force,q(claim.force2_N2.fraction))!==0n))throw Error("archive witness mismatch");
checks++;
return {id:s.id,service,plane,mechanical_W:num(S),gross_W:num(gross),loss_W:num(loss),aux_W:num(aux),storage_delta_W:0,exact_output:out.join("/"),exact_force2:force.join("/")};
}
const fixed={id:"fixed",rows:f.states.map(s=>row(s,q(archive.fixed.R_ohm.fraction),"internal",zero))};
const designs=[fixed,...archive.adaptive.map(p=>({id:p.policy.plane,rows:f.states.map(s=>{const w=p.states.find(x=>x.id===s.id);return row(s,q(w.R_ohm.fraction),p.policy.plane,q(p.policy.aux_W),w);})}))];
const config={states,designs,baseline:"fixed",target_W:.1}, result=gate(config);
for(const d of result.rows){const expected=d.id==="fixed"?archive.fixed.lower_W.decimal:archive.adaptive.find(p=>p.policy.plane===d.id).worst_service_W[0].decimal;if(Math.abs(d.worst_W-expected)>1e-12)throw Error("worst mismatch");}
const target=gate({...config,target_W:.24});
if(target.winner!=="external"||target.rows.find(x=>x.id==="internal").status!=="INFEASIBLE")throw Error("target");
let rejects=0;
for(const mut of [x=>x.fixed.R_ohm.fraction="11/1",x=>x.adaptive[0].states[0].lower_W.fraction="1/1",x=>x.adaptive[1].states[1].force2_N2.fraction="2/1"]){const x=JSON.parse(JSON.stringify(archive));mut(x);try{const s=x.fixture.states[0];if(x.fixed.R_ohm.fraction==="11/1"){for(const st of x.fixture.states)row(st,q(x.fixed.R_ohm.fraction),"internal",zero);}else{for(const p of x.adaptive)for(const st of x.fixture.states){const w=p.states.find(v=>v.id===st.id);row(st,q(w.R_ohm.fraction),p.policy.plane,q(p.policy.aux_W),w);}}}catch(e){rejects++;}}
if(rejects!==3)throw Error("tamper control");
return {status:"PASS",config,result,target_240mW:target,exact_witness_checks:6,tampered_archives_rejected:rejects,scope:"archive witness bridge; not live solver invocation or independent global optimality proof"};
}
const {gate}=require("./maxwell_ii_008_robust_ledger_gate_20261211.js");const fs=require("fs");console.log(JSON.stringify(bridge(JSON.parse(fs.readFileSync(process.argv[2],"utf8")),gate),null,2));
