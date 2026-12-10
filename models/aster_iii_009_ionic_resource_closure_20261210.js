function main(){
const A=.009*.014, R=5100,T=3600, E=553.9*A,peak=.41*A,Vmax=.6556,F=96485.33212,Cu=63.546,fmt=x=>x.toFixed(6);
// Visual readings of supplementary Fig S19 5100-ohm gold curve, not raw data.
const points=[[0,.46],[300,.38],[600,.35],[900,.33],[1200,.314],[1500,.303],[1800,.295],[2100,.289],[2400,.286],[2700,.283],[3000,.277],[3300,.274],[3600,.274]];
function integ(shift=0){let e=0,q=0;for(let k=1;k<points.length;k++){let [t0,v0]=points[k-1],[t1,v1]=points[k];let a=Math.max(0,v0+shift),b=Math.max(0,v1+shift),dt=t1-t0;e+=dt*(a*a+a*b+b*b)/(3*R);q+=dt*(a+b)/(2*R);}return {e,q};}
const a=integ(),lo=integ(-.015),hi=integ(.015),rms=Math.sqrt(E*R/T),qlo=E/Vmax,qhi=Math.sqrt(T*E/R),cap=2*E/Vmax**2;
let low=0,high=10;for(let j=0;j<100;j++){let c=(low+high)/2;let y=.5*c*Vmax**2*(-Math.expm1(-2*T/(R*c)));if(y<E)low=c;else high=c;}
const C=(low+high)/2,CuEquivalent=q=>q*Cu/(2*F)*1000;
const scQ=.2*A*(3000-600)*60;
const out=["ASTER-III-009: He2023 published summaries + explicitly approximate S19 visual readings; no new experiment.",
`nominal face area ${fmt(A*1e4)} cm2; separate-load peak ${fmt(peak*1e6)} uW; 1h energy ${fmt(E*1000)} mJ and mean ${fmt(E/T*1e6)} uW; RMS at 5100ohm ${fmt(rms)} V`,
`S19 visual trapezoid-linear voltage integration energy ${fmt(a.e*1000)} mJ (${fmt(a.e/A)} J/m2), charge ${fmt(a.q)} C, difference vs published ${fmt(100*(a.e/E-1))}%`,
`illustrative common +/-15mV reading offset: ${fmt(lo.e*1000)} to ${fmt(hi.e*1000)} mJ (NOT calibrated uncertainty or rigorous envelope)`,
`S19 visual late .274V, power ${fmt(.274**2/R*1e6)} uW; not long-run steady-state bound`,
`if 0<=V<=.6556V on load, charge bounds ${fmt(qlo)} to ${fmt(qhi)} C; equivalent Cu(II) oxidation ${fmt(CuEquivalent(qlo))} to ${fmt(CuEquivalent(qhi))} mg IF all supplied by Cu, NOT observed corrosion`,
`finite capacitive-only null: ideal C >= ${fmt(cap)} F from total energy; direct 5100ohm RC with V0=.6556V requires C >= ${fmt(C)} F over 3600s (no series loss), NOT measured capacitance`,
`S23 illustrative .2 A/m2 for 600-3000min yields ${fmt(scQ)} C, Cu(II) equivalent ${fmt(CuEquivalent(scQ))} mg; short circuit has zero useful external load work ideally`,
`one 55mJ event/day+21nW clock needs ${fmt(.055+21e-9*86400)} J/day; 1h reported output can meet energy-only target if net capture > ${fmt(100*(.055+21e-9*86400)/E)}% (no startup/receiver/delivery claim)`,
`Carnot at assumed 320/300K ${fmt(100*(1-300/320))}%; if fully restored heat-only source, hot heat >= ${fmt(E/(1-300/320))} J in 1h; no measured hot heat.`,
];
let n=0;const ck=(x,y)=>{if(Math.abs(x-y)>1e-10*Math.max(1,Math.abs(y)))throw Error("identity");n++};
ck(E,T*rms*rms/R);ck(a.e,integ().e);ck(C*Vmax*Vmax/2*(-Math.expm1(-2*T/(R*C))),E);ck(qlo*Vmax,E);ck(qhi*qhi*R/T,E);ck(CuEquivalent(scQ)/1000*2*F/Cu,scQ);if(!(lo.e<a.e&&a.e<hi.e&&qlo<qhi&&C>=cap))throw Error("bounds");n+=4;
out.push(`PASS ${n} arithmetic and bound checks.`);return out.join("\n")+"\n";
}
console.log(main().trimEnd());
