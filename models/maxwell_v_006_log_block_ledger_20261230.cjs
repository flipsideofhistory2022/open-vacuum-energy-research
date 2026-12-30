// MAXWELL-V-006: log-domain block-probability technical regression for ASTER-V-006.
// node models/maxwell_v_006_log_block_ledger_20261230.cjs
function review(ownerSource){
 const marker="  const examples=";
 if(!ownerSource.includes("function run(){")||!ownerSource.includes(marker))throw Error("owner source interface changed");
 const ownerCase=Function(ownerSource.slice(ownerSource.indexOf("function run(){"),ownerSource.indexOf(marker))+"\n return caseAt;\n}\nreturn run();")();
 let checks=0,maxResidual=0;
 const ck=(b,msg)=>{if(!b)throw Error(msg);checks++};
 const eq=(a,b,msg)=>{const residual=Math.abs(a-b);maxResidual=Math.max(maxResidual,residual);ck(residual<=2e-12*Math.max(1,Math.abs(a),Math.abs(b)),msg+" "+a+" "+b)};
 const sp=x=>Math.max(0,x)+Math.log1p(Math.exp(-Math.abs(x)));
 const logBern=x=>[-sp(x),-sp(-x)]; // log p(B=0), log p(B=1) for log odds x.
 const klLog=(p,q)=>p.reduce((s,lp,i)=>s+Math.exp(lp)*(lp-q[i]),0);
 function stable(e,d,J){
  const logZ0=sp(-d),logZ1=-e+sp(J-d),ell=logZ1-logZ0;
  const [logB,logA]=logBern(ell),a=Math.exp(logA),b=Math.exp(logB),m=Math.tanh(ell/2);
  const c0=logBern(-d),c1=logBern(J-d);
  const d10=klLog(c1,c0),d01=klLog(c0,c1);
  const marginal=m*ell,conditional=a*d10+b*d01;
  const p=[Math.exp(logB+c0[0]),Math.exp(logA+c1[0]),Math.exp(logB+c0[1]),Math.exp(logA+c1[1])];
  const logs=[logB+c0[0],logA+c1[0],logB+c0[1],logA+c1[1]],swap=[1,0,3,2];
  const fullKL=swap.reduce((s,j,i)=>s+p[j]*(logs[j]-logs[i]),0);
  const x=p[1]-p[0],y=p[3]-p[2],deficit=(J-e)*y-e*x;
  const bare=e*m,switching=J*y;
  eq(c0.reduce((s,v)=>s+Math.exp(v),0),1,"conditional 0 normalized");
  eq(c1.reduce((s,v)=>s+Math.exp(v),0),1,"conditional 1 normalized");
  eq(a+b,1,"block masses normalized");
  eq(x+y,m,"polarization");
  eq(fullKL,marginal+conditional,"direct log joint KL vs block chain");
  eq(deficit,fullKL,"energy vs joint KL");
  eq(deficit,switching-bare,"signed coupling ledger");
  ck([ell,logA,logB,marginal,conditional,d10,d01,deficit].every(Number.isFinite),"finite log ledger");
  ck(marginal>=-1e-13&&conditional>=-1e-13&&d10>=-1e-13&&d01>=-1e-13,"nonnegative relative entropies");
  return {e,d,J,a,b,logA,logB,ell,m,bare,switching,deficit,marginal,conditional,d10,d01,fullKL,conditional0:c0.map(Math.exp),conditional1:c1.map(Math.exp),joint:p};
 }
 const cases=[];
 const fixtures=[["no interaction",1,1,0],["original threshold",1,1,2],["original inversion",1,1,3],["near saturated preoverflow",1,1,35],["saturated binary64 complement",1,1,40],["stronger saturated",1,1,45]];
 for(const [label,e,d,J] of fixtures){
  let old,err;try{const o=ownerCase(e,d,J);old={a:o.a,deficit:o.deficit,marginal:o.marginal,conditional:o.conditional,complement:1-o.a,conditional0_sum:(o.p[0]+o.p[2])/(1-o.a)};}catch(ex){err=String(ex)}
  const newRow=stable(e,d,J);
  if(J<=3){ck(!!old,label+" old normal");eq(old.deficit,newRow.deficit,"original energy");eq(old.conditional,newRow.conditional,"original penalty");eq(old.marginal,newRow.marginal,"original marginal");}
  if(J===35){ck(!!old,"old passes near saturated");ck(Math.abs(old.conditional-newRow.conditional)>.005,"distorted penalty despite passed chain check");ck(Math.abs(old.conditional0_sum-1)>.005,"old unnormalized environment");eq(old.deficit,newRow.deficit,"energy remains correct");}
  if(J>=40){ck(!old&&err?.includes("chain"),"old fails at finite parameters");ck(newRow.b>0&&newRow.a===1,"rounded main population, retained small block");}
  cases.push({label,old:old??null,error:err??null,stable:newRow,conditional_difference:old?old.conditional-newRow.conditional:null});
 }
 const expectedLimit=sp(1); // D(delta_{B=1} || Gibbs B with gap d=1) = -log p(B=1|A=0).
 const last=cases[cases.length-1].stable;
 eq(last.conditional,expectedLimit,"large J environment penalty approaches finite analytic value");
 return {checks,max_absolute_identity_residual:maxResidual,cases,analytic_large_J_environment_penalty:expectedLimit,scope:"technical finite-parameter log-domain regression; owner model and scientific no-positive-cycle conclusion unchanged; no interval certification or noncommuting numerical extension"};
}
if(typeof require==="function"&&require.main===module){
 const fs=require("node:fs"),path=require("node:path");
 console.log(JSON.stringify(review(fs.readFileSync(path.join(__dirname,"aster_v_006_mean_force_inversion_20261230.cjs"),"utf8")),null,2));
}
