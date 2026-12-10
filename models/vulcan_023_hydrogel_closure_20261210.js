function main(){
 const F=96485.33212,Q=6.76,c=.4,ce=.35,rf=7.38,ri=.23;
 const n=Q/F,V=n/ce,ef=c*(rf-1)/(rf+1),ei=2*c*(1-ri)/(1+3*ri);
 const ferri=e=>(c+e)/(c-e),iodine=e=>(c-e/2)/(c+3*e/2);
 const o=["VULCAN-023 | conditional ideal stoichiometric closure audit; not a measured loss or activity model",
 "corrected conditioning charge C "+Q.toFixed(6),
 "electron amount umol "+(n*1e6).toFixed(6),
 "implied compartment volume mL if 0.35 mol/L electron equivalent applies "+(V*1000).toFixed(6),
 "reported ratio-derived electron equivalent M | ferri/ferrocyanide | triiodide/iodide",
 [ef,ei].map(x=>x.toFixed(8)).join(" | "),
 "fraction of reported 0.35 M | "+[ef/ce,ei/ce].map(x=>x.toFixed(8)).join(" | "),
 "conditional ratio-derived charge C at equal inferred volumes | "+[ef,ei].map(x=>(F*V*x).toFixed(8)).join(" | "),
 "ratio predicted by 0.35 M under fixed volume exclusive reactions | "+[ferri(ce),iodine(ce)].map(x=>x.toFixed(8)).join(" | "),
 "ratio-derived electron-equivalent discrepancy M "+(ei-ef).toFixed(8),
 "volume required mL if each ratio exact and all 6.76 C Faradaic | "+[ef,ei].map(x=>(1000*n/x).toFixed(8)).join(" | "),
 "illustrative one-day mean W/m2 for 3280 J/m2 one pair of 2h legs and full restoration "+(3280/86400).toFixed(8)];
 let checks=0;for(let i=1;i<=1000;i++){let e=c*i/1001,rf=ferri(e),ri=iodine(e);if(Math.abs(c*(rf-1)/(rf+1)-e)>1e-12||Math.abs(2*c*(1-ri)/(1+3*ri)-e)>1e-12)throw Error("inverse");checks++}
 o.push("PASS "+checks+" forward/inverse stoichiometric checks; no empirical validation.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
