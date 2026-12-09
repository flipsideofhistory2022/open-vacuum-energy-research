function run(log){
 const e=.231,p=.25,d=e/p,q=d-e,b=.85,h=.90;
 log(`Nominal repeated-cycle normalized electric ${e}, heat-to-power input proxy ${d}, power-block rejected energy proxy ${q}, other loss proxy ${1-d}. Ratios from rounded reported efficiencies, not independently metered heat recovery.`);
 for(const a of [0,.25,.5,.75,1]){
  const Q=a*q;
  log(`Heat utilization ${a}: electric ${100*e} kWh, useful heat ${100*Q} kWh per 100 kWh charged; separate battery/direct heat input ${(100*(e/b+Q/h)).toFixed(6)} kWh; battery/heat pump COP3 input ${(100*(e+Q/3)/b).toFixed(6)} kWh; useful exergy at 333K heat/300K ref ${(100*(e+Q*(1-300/333))).toFixed(6)} kWh`);
 }
 log(`Separate battery .85 and heat storage .90: required useful-heat fraction ${(1-e/b)*h/q}; battery with heat pump: maximum COP permitting energy-input advantage at full heat capture ${q/(b-e)}`);
 const tpv=2.39/(29.1/.99-.99*23.28),a=.98*.90,ep=a*tpv,qp=a*(1-tpv);
 log(`Distinct conditional TPV scenario: charge .98, retained/delivered heat .90, optical conversion ${tpv}; electric fraction ${ep}, ALL residual power-block energy (optimistic heat ceiling) ${qp}; required fraction of residual heat for separate baseline ${(1-ep/b)*h/qp}.`);
 let seed=74;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){
 const d=u(),p=u(),r=u(),b=.1+.9*u(),h=.1+.9*u(),e=d*p,q=d*(1-p),Q=r*q,crit=h*(1-e/b),base=e/b+Q/h;
 if(Math.abs(e+q-d)>1e-12||e+Q>1+1e-12||Math.abs(base-1-(Q-crit)/h)>1e-12)throw Error("ledger");
 }
 log("PASS 10000 matched-service energy and threshold identities.");
}
run(console.log);
