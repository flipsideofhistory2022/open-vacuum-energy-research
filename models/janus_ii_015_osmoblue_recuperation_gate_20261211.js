function run(){
 const Q=2530,H=11.12/.9,A=2.24+3.59+.41+1.44,nom=3.43,recap=.9;
 const f=(eta,rho,B=0)=>({P:eta*H-A-B,heat:Q*(1-rho),efficiency:(eta*H-A-B)/(Q*(1-rho))});
 const out=["JANUS-II-015 OsmoBlue Fig6 conditional fixed-operating-point recovery gate; not actual electrical output."];
 out.push(JSON.stringify({Q,H,A,reportedNet:nom,roundedNet:f(.9,0).P,carnot:1-285.15/353.15,reportedEfficiency:nom/Q,optimisticPerfectConverter:f(1,recap),assumed90PercentConverter:f(.9,recap)}));
 for(const c of [.005,.01,.02,.04]){
 let a=f(.9,recap),b=f(1,recap);
 out.push(JSON.stringify({conventionalNetEfficiency:c,requiredRecovery90:1-f(.9,0).P/(c*Q),requiredRecovery100:1-f(1,0).P/(c*Q),incrementalRecoveryAuxAllowance90:a.P-c*a.heat,incrementalRecoveryAuxAllowance100:b.P-c*b.heat,conventionalPowerAtSame253W:c*a.heat}));
 }
 const c=.02,aux=.25;
 const s=f(.9,.9,aux);out.push(JSON.stringify({exampleExtraAux:aux,actualEquivalent:s,wholeBudgetCombined:s.P+c*(Q-s.heat),conventionalWholeBudget:c*Q,opportunityCostDeficit:c*s.heat-s.P}));
 const r=1-f(.9,0).P/(.0066*Q);out.push(JSON.stringify({fixedStateRecoveryEquivalentToProjected0066:r,comment:"not inference of actual projected operating state"}));
 let seed=1515;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let max=0;
 for(let i=0;i<1000;i++){const eta=u(),rho=.9*u(),B=2*u(),c=.001+.05*u();const a=f(eta,rho,B);const delta=a.P-c*a.heat,combined=a.P+c*(Q-a.heat)-c*Q;max=Math.max(max,Math.abs(delta-combined));if(Math.abs(delta-combined)>1e-10||a.P>f(1,.9).P+1e-12||a.heat<.1*Q-1e-10||a.efficiency>f(1,.9).efficiency+1e-12)throw Error("bound/ledger");}
 out.push(`PASS 1000 seeded opportunity-cost and optimistic-cap identity checks; max difference ${max.toExponential(8)} W.`);
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
