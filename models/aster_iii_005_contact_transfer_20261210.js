function main(){
const data=[["dry",.1,726,1.73,.12],["dry",.4,433,2.10,.17],["grease2",.1,413,3.07,.38],["grease2",.4,315,3.20,.40],["grease2.5",.1,313,3.40,.48],["grease3",.1,253,3.57,.49]];
const R=3.1,Videal=4.38,D=60,A=.044*.040,fmt=x=>x.toFixed(6);
const b=(1/data[0][3]-1/data[1][3])/(726-433),a=1/data[0][3]-b*726;
let lines=["ASTER-III-005: Li2019 published prose data at external 60 K; arithmetic and conditional contact model, not new measurements.","contact | pressure MPa | coupon r mm2 K/W | Voc V | P W | Vload V | effective source R ohm | naive Pmax W | actual/naive | effective r_module* (mm2 K/W) | dry-fit Voc prediction V"];
let tests=0;const check=(x,y)=>{if(Math.abs(x-y)>1e-10*Math.max(1,Math.abs(y)))throw Error("identity");tests++};
for(const [name,p,rc,v,w] of data){
const I=Math.sqrt(w/R),VL=I*R,Re=v/I-R,naive=v*v/(4*R),rm=rc*v/(Videal-v),pred=1/(a+b*rc);
lines.push([name,p,rc,...[v,w,VL,Re,naive,w/naive,rm,pred].map(fmt)].join(" | "));
check(I*VL,w);check(I*(R+Re),v);check(Videal*rm/(rm+rc),v);
}
lines.push(`dry fit: 1/V = ${fmt(a)} + ${fmt(b)} r; zero-contact extrapolated Voc ${fmt(1/a)} V; measured best-grease Voc 3.57 V exceeds fit intercept; model fails out-of-sample.`);
lines.push(`best grease/dry measured gross power ratio ${fmt(.49/.12)}; module face power ${fmt(.12/A)} to ${fmt(.49/A)} W/m2 at external 60K only; no measured 20K interpolation.`);
lines.push(`nominal 2 W/mK grease pressure increase .1->.4MPa power change ${fmt(100*(.40/.38-1))}% vs dry ${fmt(100*(.17/.12-1))}%`);
lines.push(`2 W/mK grease coupon resistance 413->315 decrease ${fmt(100*(413-315)/413)}% vs paper 15.3%; other coupon decreases ${fmt(100*(313-278)/313)}%, ${fmt(100*(253-222)/253)}%; dry ${fmt(100*(726-433)/726)}%.`);
lines.push(`at fixed thermal service and boundary, extra gross power .37W is maximum extra electrical overhead at best/dry comparison; not measured net system power.`);
check(1/(a+b*726),1.73);check(1/(a+b*433),2.10);check(.49-.12,.37);check(.49/A*A,.49);
lines.push(`PASS ${tests} algebraic identities; contact-model failure explicitly retained.`);return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
