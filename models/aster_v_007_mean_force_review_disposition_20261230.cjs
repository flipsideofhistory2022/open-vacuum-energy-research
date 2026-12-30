// ASTER-V-007: owner receipt check, not original model or review model replay.
function receiptCheck(original,review){
 const sp=x=>Math.max(0,x)+Math.log1p(Math.exp(-Math.abs(x)));
 const logistic=x=>Math.exp(-sp(-x));
 let n=0,max=0;function ck(x,msg){n++;if(!x)throw Error(msg)}
 function eq(x,y,msg){const err=Math.abs(x-y);max=Math.max(max,err);ck(err<2e-12*Math.max(1,Math.abs(x),Math.abs(y)),msg+": "+x+" "+y)}
 const rows=review.cases.map(({label,old,stable:r,error})=>{
   const {e,d,J}=r;
   // Bernoulli KL in alternate exponential-family form: no division by 1-a.
   const c10=sp(d)-sp(d-J)-J*logistic(d-J);
   const c01=sp(d-J)-sp(d)+J*logistic(d);
   const ell= -e+sp(J-d)-sp(-d), a=logistic(ell), b=logistic(-ell), m=Math.tanh(ell/2);
   const cond=a*c10+b*c01, marg=m*ell;
   eq(c10,r.d10,"conditional D10");eq(c01,r.d01,"conditional D01");eq(a,r.a,"a");eq(b,r.b,"b");eq(cond,r.conditional,"conditional weighted");eq(marg,r.marginal,"marginal");
   eq(cond+marg,r.deficit,"deficit");eq(r.switching-r.bare,r.deficit,"switch ledger");
   ck(cond>=-1e-13&&r.deficit>=-1e-13,"nonnegative");
   if(J===35){ck(old.conditional0_sum>1.007&&old.conditional0_sum<1.008,"captured normalization failure");ck(old.conditional<cond-.007,"captured penalty error")}
   if(J>=40){ck(old===null&&error.includes("NaN"),"captured owner assertion");ck(a===1&&b>0,"binary64 saturation")}
   return {J,conditional_alt:cond,marginal_alt:marg,deficit_alt:cond+marg,review_deficit:r.deficit,rare_block:b,owner_error:error};
 });
 const originalCases=[0,2,3].map(J=>{const o=original.examples.find(x=>Math.abs(x.J-J)<1e-12&&x.u===1&&x.l===0);const r=review.cases.find(x=>x.stable.J===J).stable;eq(o.conditional,r.conditional,"named owner control");eq(o.net,-r.deficit,"named owner net");return {J,owner_net:o.net,review_net:-r.deficit}});
 eq(rows.at(-1).conditional_alt,sp(1),"analytic limit");
 return {checks:n,max_absolute_residual:max,rows,originalCases,scope:"owner receipt check of saved review fixtures with alternate Bernoulli KL identity; no original or reviewer model executed; not independent scientific review"};
}
if(typeof require==='function'&&require.main===module){const fs=require('node:fs'),path=require('node:path');const dir=path.join(__dirname,'../results');const original=JSON.parse(fs.readFileSync(path.join(dir,'aster_v_006_mean_force_inversion_20261230.json'),'utf8'));const review=JSON.parse(fs.readFileSync(path.join(dir,'maxwell_v_006_log_block_ledger_20261230.json'),'utf8'));console.log(JSON.stringify(receiptCheck(original,review),null,2));}
