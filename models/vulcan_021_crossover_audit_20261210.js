function main(){
 const F=96485.33212,Q=.414,A=1,L=.0127,C=.0003,eps=.01,n=eps*Q/F;
 const o=["VULCAN-021 | conditional diffusion-only acceptance; no same-cell measurements","Qref C "+Q+"; area cm2 "+A+"; nominal thickness cm "+L+"; concentration difference mol/cm3 "+C,"1% of ONE reference leg, maximum one-electron equivalent transfer nmol "+(n*1e9).toFixed(6),"exposure | allowable P cm2/s | ratio of published alkaline assay floor (3e-13) to allowable P"];
 for(const [label,t] of [["2 h",7200],["30 d",30*86400],["365 d",365*86400]]){const p=n*L/(A*C*t);o.push([label,p.toExponential(8),(3e-13/p).toFixed(6)].join(" | "))}
 o.push("receiver volume mL | concentration corresponding to entire 1% allowance uM | 1uM detection floor nmol");
 for(const v of [.1,1,10,100])o.push([v,n/(v*.001)*1e6,v].map(x=>x.toFixed(6)).join(" | "));
 o.push("at 1 uM detection floor, maximum receiver volume mL for detecting full allowance "+(n/1e-6*1000).toFixed(6));
 o.push("T-CEM after/before conductivity ratio in reported 1mM NaCl "+(10.4/16.06).toFixed(6)+"; not TREC conductivity");
 o.push("T-CEM reported effective diffusion coefficient converted dm2/s to cm2/s "+(3.05e-12*100).toExponential(6));
 let k=0;for(let i=1;i<=1000;i++){const t=i*3600,p=n*L/(A*C*t);if(Math.abs(p*A*C*t/L-n)>1e-18)throw Error("inverse");k++}
 o.push("PASS "+k+" dimensional inversion checks; not empirical validation.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
