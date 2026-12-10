// Volpe et al. 2026 DOI 10.1016/j.seppur.2025.135857 Fig5c/Table A2/B2, Eq4/10.
// Graph read-offs and conditional affine inversion, not raw measured terminal values.
function calc(){
const A=.8,ae=.08,rows=[[.5,1.38,.27,35.8,585,2.11],[1,1.67,.28,42,567,2.48],[2,1.87,.29,41.3,538,2.73]];
const tab=rows.map(([v,E,R,J,y,N])=>{const I=J*ae,L=E/I-R,G=A*(658-y)*8/(658-446),H=G-N,flow=10*.1*.00027*v/100*3600,raw=I*I*L;return {v,E,R,J,y,I,L,G,H,raw,minimumPrintedGross:E*I,printedRequiredBlank:R+L-E*E/G,squaredRequiredBlank:R+L-E*Math.sqrt(L/G),rawMinusHydraulic:raw-H,rawMinusPumpAt75:raw-H/.75,reportedYieldWhPerSingleM3:N/flow,reportedYieldWhPerCombinedM3:N/(2*flow),terminalProxyYieldWhPerCombinedM3:(raw-H/.75)/(2*flow),grossReadOffAllowanceW:A*8*2/(658-446)}});
const blank=tab.reduce((a,x)=>a+x.squaredRequiredBlank,0)/tab.length;
const fit=tab.map(x=>({v:x.v,commonBlank:blank,predictedSquaredGross:x.E*x.E*x.L/(x.R+x.L-blank)**2,predictedPrintedGross:x.E*x.E/(x.R+x.L-blank),observedCorrectedGross:x.G}));
const rinseQ=.15/1000/60;return {tab,blank,fit,rinseHydraulicSinglePressure_W:rinseQ*5000,rinseFlowLh:9,segmentedReportedPartialW:4.1*.8,segmentedProxyGainW:(4.1-3.4)*.8};
}
console.log(JSON.stringify(calc(),null,2));
