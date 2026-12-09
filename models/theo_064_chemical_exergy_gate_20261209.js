function run(log){
 const R=8.314462618,T=298.15,G=211660,GU=213000,M=.0586934,rho=8900,h=38e-9,V=1e-6,t=86400,F=96485.3321233;
 const local=0.02e-12;
 const eA=rho*h/M*G;
 log(`NiO formation standard Gibbs magnitude ${G} J/mol; energy per metallic film area ${eA.toFixed(6)} J/m2; assumed conservative scenario GU=${GU} J/mol (not certified uncertainty bound)`);
 log(`Local overlap ${local} m2: standard-state chemical energy ${(eA*local*1e12).toFixed(6)} pJ; 100x100 um film ${(eA*1e-8*1e6).toFixed(6)} uJ`);
 for(const [r,p] of [[680,1.217e-12],[2200,1.141e-12],[680,.5e-12]]){
  const W=p*t,I=Math.sqrt(p/r),Q=I*t,md=Q*M/(2*F),m=W*M/G,A=m/(rho*h),n=W/(2*GU);
  log(`R=${r}, P=${p*1e12} pW, W=${(W*1e9).toFixed(6)} nJ; nominal reversible Ni mass ${(m*1e15).toFixed(6)} pg, area ${(A*1e12).toFixed(6)} um2, direct/energy mass ratio ${(md/m).toFixed(3)}, local duration ${(eA*local/p).toFixed(6)} s`);
  for(const f of [1,.1,.01]){
   log(`  allocated fraction ${f}: Ni mass cap ${(f*W*M/GU*1e15).toFixed(6)} pg; oxygen total ${(f*n*1e12).toFixed(9)} pmol; 1 cm3 initial-only pO2 cap ${(f*n*R*T/V).toExponential(9)} Pa; inflow-only throughput cap ${(f*n*R*T/t).toExponential(9)} Pa m3/s`);
  }
 }
 log("Initial pressure + equivalent cumulative oxygen inflow pressure must share the SAME allocation; neither may independently use the whole budget.");
 const seed0=64;let seed=seed0;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let j=0;j<10000;j++){
  const p0=10**(-8+13*u()),fraction=u(),vol=10**(-9+6*u()),n=p0*vol/(R*T),used=fraction*n;
  // Analytic reversible integral for consumed oxygen at fixed volume.
  // p=p0*(1-x); integral_0^fraction log(1-x) dx = -fraction-(1-fraction)*log(1-fraction).
  const actual=2*G*used+R*T*n*(fraction*Math.log(p0/1e5)-fraction-(1-fraction)*Math.log1p(-fraction));
  if(actual>2*GU*used+1e-12*Math.max(1,2*GU*used)||Math.abs(n*R*T-p0*vol)>1e-12*Math.max(1,p0*vol))throw Error("ledger");
 }
 log("PASS 10000 sealed-gas depletion and inventory inequality checks");
}
run(console.log);
