function run(){
 const out=["JANUS-II-014: self-excited acoustic envelope with reciprocal resistive alternator; synthetic."];
 const check=(x,m)=>{if(!x)throw Error(m)};
 function optimum(r,B){return r*B/(r+B+Math.sqrt(r*r-r*B+B*B));}
 function steady(g,d,B,beta,b,eta){const U=Math.max(0,(g-d-b)/beta),P=b*(1-b/B)*U,Q=g*U/eta;return {b,loadOverCopper:B/b-1,U,P,Q,efficiency:Q?P/Q:0};}
 function finite(g,d,B,beta,b,eta,U0,t){
 const a=g-d-b,z=Math.abs(a)<1e-10?t:Math.expm1(a*t)/a,D=1+beta*U0*z;
 const U=U0*Math.exp(a*t)/D,I=Math.log1p(beta*U0*z)/beta,I2=(a*I-(U-U0))/beta;
 const W=b*(1-b/B)*I,Q=g*I/eta,copper=b*b/B*I,internal=d*I+beta*I2,reject=Q-g*I+copper+internal;
 check(Math.abs(Q-W-reject-(U-U0))<1e-9*Math.max(1,Q),"finite ledger");
 return {seconds:t,U0,U,workJ:W,heatJ:Q,copperJ:copper,internalLossJ:internal,rejectedJ:reject,averageW:W/t,netAfterIdealSeedAndNoRecovery:W-U0,efficiency:Q?W/Q:0};
 }
 const g=.6,d=.2,B=1,beta=.02,eta=.2,r=g-d,b=optimum(r,B);
 out.push(JSON.stringify({g,d,B,beta,eta,Th:600,Tc:300,optimal:steady(g,d,B,beta,b,eta),fixedAmplitudeMatch:steady(g,d,B,beta,B/2,eta),finite60s:finite(g,d,B,beta,b,eta,.001,60),finite600s:finite(g,d,B,beta,b,eta,.001,600)}));
 let seed=1414,max=0;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<300;i++){const g=.2+u(),d=g*.9*u(),B=.05+2*u(),beta=.01+u(),r=g-d,b=optimum(r,B),eta=.1+.3*u(),s=steady(g,d,B,beta,b,eta);check(b>0&&b<Math.min(B,r),"domain");for(let j=0;j<=1000;j++){const q=steady(g,d,B,beta,Math.min(B,r)*j/1000,eta);check(s.P>=q.P-1e-12,"optimum");}const t=1+30*u(),x=finite(g,d,B,beta,b,eta,.001+u(),t);max=Math.max(max,Math.abs(x.heatJ-x.workJ-x.rejectedJ-x.U+x.U0));check(x.rejectedJ/300-x.heatJ/600>=-1e-10,"entropy");}
 out.push(`PASS 300 analytic optima, 300300 grid comparisons and 300 finite-time ledgers; maximum energy residual ${max.toExponential(8)} J.`);
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
