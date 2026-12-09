function run(log){
const F=96485.3321233,M=.0586934,rho=8900,t=38e-9,z=2,area=0.02e-12,qs=z*F*rho*t/M;
log(`Ni(0)->Ni(II) charge capacity at 38 nm: ${qs.toFixed(6)} C/m2; overlap ${qs*area*1e12} pC`);
for(const [R,P] of [[680,1.217e-12],[2200,1.141e-12],[680,.5e-12],[2200,.5e-12]]){
 const I=Math.sqrt(P/R),Q=I*86400,m=Q*M/(z*F),A=Q/qs;
 log(`R=${R} P=${P*1e12} pW I=${(I*1e9).toFixed(6)} nA 24h Q=${(Q*1e3).toFixed(6)} mC E=${(P*86400*1e9).toFixed(6)} nJ Ni minimum ${(m*1e9).toFixed(6)} ug area ${(A*1e6).toFixed(6)} mm2 overlap duration ${(qs*area/I*1e3).toFixed(6)} ms`);
 log(`  fully accessible 100x100 um pad duration ${(qs*1e-8/I/60).toFixed(6)} min; 1 mm2 duration ${(qs*1e-6/I/3600).toFixed(6)} h; Ni change for 1% charge contribution ${(m*1e12*.01).toFixed(6)} ng`);
}
let seed=63;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let j=0;j<10000;j++){const A=10**(-14+9*u()),I=10**(-12+6*u()),f=.01+.99*u(),tt=qs*A*f/I,m=rho*t*A*f;if(Math.abs(I*tt-z*F*m/M)>1e-12*Math.max(I*tt,1e-25))throw Error("Faradaic ledger");}
log("PASS 10000 charge/mass/area identity checks");
}
run(console.log);
