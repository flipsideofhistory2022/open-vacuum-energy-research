// Replay: node models/theo_iv_012_photon_nernst_reciprocity_20261211.js
function run(){
const ck=(b,m)=>{if(!b)throw Error(m)},rows=[];let checks=0,maxRel=0;
for(const z of [.0001,.0024,.1,1,10,100])for(const etaC of [.001,.01,.05,.1])for(const sign of [-1,1]){
// Normalized L11=L22=1, L12=sign*sqrt(z), L21=-L12. Tc=1 in consistent nondimensional units.
let X=etaC,c=sign*Math.sqrt(z),Isc=c*X,Voc=Isc,Qsc=X,Vm=Voc/2,I=Isc/2,P=Vm*I,Q=Qsc+c*Vm,eta=P/Q,ratio=(Q-Qsc)/(2*P/etaC);
let x=1/(1+Math.sqrt(1+z)),etaOpt=etaC*z*x*(1-x)/(1+z*x);
ck(Math.abs(ratio-1)<1e-9&&eta<=etaC/2+1e-12&&etaOpt>=eta-1e-12&&etaOpt<=etaC+1e-12,"mpp");
for(let i=0;i<=100;i++){let f=i/100,V=f*Voc,J=Isc-V,H=Qsc+c*V,W=V*J,S=H*etaC-W,truth=V*V+X*X;ck(Math.abs(S-truth)<=1e-9*Math.max(1,truth)&&W>=-1e-12&&W<=P+1e-12&&W/H<=etaOpt+1e-12,"load");maxRel=Math.max(maxRel,Math.abs(S-truth)/Math.max(1,truth));checks++;}
rows.push({z,etaC,sign,P,Q,eta,etaAtMaxPowerFractionCarnot:eta/etaC,etaOptimalFractionCarnot:etaOpt/etaC,optimalLoadVoltageFraction:x,incrementalHeatAtMPP:Q-Qsc});
}
const sourceProxy={reportedEfficiency:0.0001,reportedFractionCarnot:.0012,hotWattsPerGrossWatt:10000,idealZT1MinimumFractionCarnot:(Math.sqrt(2)-1)/(Math.sqrt(2)+1),idealZT1MinimumRatioToReportedFraction:((Math.sqrt(2)-1)/(Math.sqrt(2)+1))/.0012};
return {status:"PASS",rows,checks,maxRel,sourceProxy,sourceProxyQualification:"indexed manuscript excerpt only; no load point, full text or raw data verified"};
}
console.log(JSON.stringify(run(),null,2));
