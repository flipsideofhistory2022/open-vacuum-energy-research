function experiment(j){
const f=j.fixed.find(x=>x.rec===.8),W=f.net,H=f.H,Q0=f.qh0,cap=j.cap,eta=j.etaTE,ref=cap*eta;
// qhot rate cap per reference period, all work normalized per installed kg.
// t is duration ratio; recovery is fixed operating state. idle fraction optimized.
function evaluate(r,t,a){
const q=Q0-r*H,active=Math.min(1,cap*t/q),energy=active*(W-a*r*H),power=energy/t;return {r,t,a,q,active,energy,power,margin:power-ref};}
const recs=[.5,.8,.9,.95,1], rows=[];
for(const r of recs){const q=Q0-r*H, tK=q/cap;const threshold=(W-ref*tK)/(r*H);const fullTimeMax=W/ref;rows.push({r,q,tK,fullTimeMax,maxLossFractionAtKnee:threshold,atKnee:evaluate(r,tK,0),atReference:evaluate(r,1,0)});}
let residual=0,checks=0;for(const r of recs)for(const a of [0,.001,.002,.005]){let q=Q0-r*H,knee=q/cap;let optimum=evaluate(r,knee,a).power;for(let i=1;i<=4000;i++){let t=i/1000;const v=evaluate(r,t,a);if(W-a*r*H>=0&&v.power>optimum+1e-10)throw Error("knee");residual=Math.max(residual,Math.abs(v.energy-v.active*(W-a*r*H)));checks++;}}
const t0=1, caseA=evaluate(.8,t0,.001),caseB=evaluate(.8,1.1,.001),caseC=evaluate(.8,1.2,.001);
const control=evaluate(.8,1,0);if(Math.abs(control.margin-(W-ref))>1e-10||caseB.margin>=0||caseA.margin<=0)throw Error("control");
return {status:"PASS",source:{W,H,Q0,cap,eta,ref},rows,examples:[caseA,caseB,caseC],checks,residual};
}
const j=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8"));console.log(JSON.stringify(experiment(j),null,2));
