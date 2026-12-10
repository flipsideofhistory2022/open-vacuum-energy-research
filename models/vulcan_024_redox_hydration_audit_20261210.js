function main(){
 const F=96485.33212,M=18.01528,R=8.314462618,T=298.15,v=R*T/F*Math.log(.8/.3),target=.1/v;
 let o=["VULCAN-024 | conditional stoichiometric and thermodynamic scale; not measured vapor response","30/80% RH at 298.15 K, water-only reversible potential per differential water mV "+(v*1000).toFixed(8),"100mV requires log-averaged reversible differential water/e "+target.toFixed(8),"aqueous reported hydration numbers | conditional water-only mass slope ug/mC | 100mV target/aqueous number (dimensionless; NOT transfer efficiency)"];
 for(const w of [2.2,3.9,3.83,13.7,565,40.3])o.push([w,1000*M*w/F,target/w].map(x=>x.toFixed(8)).join(" | "));
 o.push("perrhenate-only mass slope ug/mC "+(1000*250.203/F).toFixed(8));
 o.push("inferred waters/e from rounded 3.00 and 3.31 ug/mC slopes "+[3,3.31].map(s=>((F*s/1000-250.203)/M).toFixed(8)).join(" | "));
 o.push("565/3.83 aqueous hydration ratio "+(565/3.83).toFixed(8)+"; 565/40.3 "+(565/40.3).toFixed(8));
 let n=0;for(let i=1;i<=1000;i++){const w=i/7,s=1000*(M*w+250.203)/F;if(Math.abs((F*s/1000-250.203)/M-w)>1e-10)throw Error("inverse");n++}
 o.push("PASS "+n+" mass-balance inverse checks; no physical validation.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
