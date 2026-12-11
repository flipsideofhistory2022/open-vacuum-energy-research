function verify(archive){
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b),Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<=0n)throw Error("denominator");let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,Q(-b[0],b[1])),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>Q(a[0]**BigInt(k),a[1]**BigInt(k)),num=a=>Number(a[0])/Number(a[1]),lg=a=>{let s=a.toString();return s.length-1+Math.log10(Number(s.slice(0,15))/10**(Math.min(15,s.length)-1))},log=a=>lg(a[0])-lg(a[1]),toN=a=>10**log(a),fmt=a=>a.join("/");
const C=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=Math.min(k,n-k);j++)a=a*BigInt(n-j+1)/BigInt(j);return a};
const check=(b,m)=>{if(!b)throw Error(m)};
const specs=[[1,1,1,2],[1,1,1,4],[1,1,1,10],[1,10,1,4],[5,1,1,10]];
let maxRatioRel=0,maxLogErr=0;
const cases=specs.map(([N,Nd,E,Ed],i)=>{
 const n=Q(N,Nd),eta=Q(E,Ed),q=div(n,add(Q(1),n)),oneEta=sub(Q(1),eta),D=sub(Q(1),mul(q,pow(oneEta,2))),p02=div(sub(Q(1),q),D),A=div(mul(mul(q,eta),oneEta),D),B=div(mul(q,pow(eta,2)),D);
 // Direct binomial coefficient extraction, no recurrence from original code.
 function coeff(j){let s=Q(0);for(let h=Math.ceil(j/2);h<=j;h++){let w=Q(C(2*h,h)*C(h,j-h),4n**BigInt(h));s=add(s,mul(w,mul(pow(mul(Q(2),A),2*h-j),pow(B,j-h))))}return s}
 const {k,ratio,log10_work}=archive.cases[i];const pk=coeff(k),p2k=coeff(2*k+1),pPlus=mul(p02,p2k),pMinus=mul(p02,pow(pk,2)),work=sub(pPlus,pMinus),rr=div(pPlus,pMinus),rcv=mul(Q(2),mul(eta,n)),prepared=mul(Q(2),n),r2=div(coeff(2),coeff(1));
 check(work[0]>0n,"exact activation");check(sub(rcv,work)[0]>=0n,"energy");check(sub(Q(1),r2)[0]>=0n,"single-passivity criterion");
 const rel=Math.abs(toN(rr)/ratio-1),le=Math.abs(log(work)-log10_work);check(rel<1e-10&&le<1e-9,"archived witness mismatch");maxRatioRel=Math.max(maxRatioRel,rel);maxLogErr=Math.max(maxLogErr,le);
 const p=toN(pPlus),m=toN(pMinus),s=p+m;
 const entropy=-p*Math.log(p)-m*Math.log(m)-(1-s)*Math.log1p(-s);
 const w=toN(work),temperature=w/entropy;
 check(Number.isFinite(temperature)&&temperature>0,"battery entropy");
 if(i===0)check(fmt(work)==="24/2401","Janus exact witness");
 return {n:num(n),eta:num(eta),k,exact_sign:true,ratio:toN(rr),log10_work_gap:log(work),exact_work_gap:fmt(work),single_copy_r2:num(r2),prepared_pair_energy_gap:num(prepared),received_pair_energy_gap:num(rcv),recovery_fraction_of_preparation:toN(div(work,prepared)),battery:{up_probability:p,down_probability:m,entropy_nats:entropy,critical_kBT_over_gap:temperature}};
});
const g=Q(1,3);for(let k=1;k<=32;k++){let pg=j=>mul(sub(Q(1),g),pow(g,j));check(fmt(div(mul(pg(0),pg(2*k+1)),pow(pg(k),2)))==="1/3","Gibbs negative control")}
return {status:"PASS_SCOPED",cases,max_ratio_relative_error:maxRatioRel,max_log10_work_error:maxLogErr,controls:{gibbs_exact_cases:32,janus_exact_work_gap:"24/2401",ground_no_work:true,lossless_single_active:true},scope:"independent direct positive binomial coefficient extraction; battery marginal entropy conditional on Janus ideal three-level permutation; no physical validation"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2))}
