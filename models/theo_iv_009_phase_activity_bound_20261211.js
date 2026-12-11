// Reproduce: node models/theo_iv_009_phase_activity_bound_20261211.js results/aster_iv_004_collective_phase_kinetics_20261211.json
function run(j){
 const ck=(v,m)=>{if(!v)throw Error(m)}, rows=[];let maxLedger=0;
 for(const x of j.rows.filter(x=>x.active>0)){
 const {N,g,a,D,loss}=x,tau=j.tau,t=Math.tanh(N*a/2);
 const A=g*tau*(1-t*t)/2+t*D; // macro transitions / group / contact
 const required=m=>D/(m*tau*Math.tanh(m*a/2));
 const macroBound=N*(A/N)*Math.tanh(N*a/2);
 ck(D<=macroBound+1e-11,"macro activity bound");
 const entropyMaterial=2*N*a*D;
 const lowerMacro=4*D*Math.atanh(D/A);
 ck(lowerMacro<=entropyMaterial+1e-10,"macro entropy bound");
 const bus=x.exportW+x.importW;
 const resid=Math.abs(x.net-x.active*(x.gross-x.diss));
 ck(resid<1e-9&&Math.abs(x.gross-bus*D)<1e-9,"archived signed work");
 maxLedger=Math.max(maxLedger,resid);
 rows.push({N,g,loss,a,D,netWmol:x.net,requiredLocalActivityPerConstituentPerSecond:required(1),requiredTwoConstituentActivity:required(2),macroActivityPerGroupPerContact:A,macroActivityPerConstituentPerSecond:A/(N*tau),macroBound,entropyMaterial,lowerMacro});
 }
 const nu=rows.find(x=>x.N===1&&x.g===1&&x.loss===0).macroActivityPerConstituentPerSecond;
 const Dmax=nu*j.tau*Math.tanh(j.amax/2),minimumNu=.01/(j.tau*Math.tanh(j.amax/2));
 ck(Dmax<.01,"local bus loss closure");
 // Analytic inequality cross-check, arbitrary finite integrated edge traffic: convex current-entropy bound.
 let seed=1947;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let minSlack=Infinity;
 for(let k=0;k<2000;k++){
  let A=0,S=0,delta=0,m=1+k%4;
  for(let i=0;i<6;i++){let f=.001+rnd(),r=.001+rnd(),step=1+Math.floor(m*rnd());A+=f+r;S+=(f-r)*Math.log(f/r);delta+=step*(f-r);}
  let q=Math.abs(delta)/m,lower=2*q*Math.atanh(q/A);
  ck(S+1e-12>=lower,"entropy-activity inequality");minSlack=Math.min(minSlack,S-lower);
 }
 return {status:"PASS",inputBlob:"1e29c6d6e121d8b44bfc95e7207a7790f19372c9",rows,matchedIllustrativeLocalActivity:nu,localContrastCeilingAllBiases:Dmax,minimumLocalActivityForPositiveNetAtLoss01:minimumNu,maxLedgerResidual:maxLedger,randomTrafficChecks:2000,minSlack};
}
const fs=require("fs");console.log(JSON.stringify(run(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2));
