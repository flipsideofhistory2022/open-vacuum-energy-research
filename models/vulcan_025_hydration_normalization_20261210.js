function main(){
 const M=18.01528,rho=0.9982,R=8.314462618,F=96485.33212,T=298.15;
 const a=[["20C conclusion/earlier results",269,565],["20C later results sentence",369,565],["30C later results",65.2,153],["40C later results",18,40.3]];
 const o=["VULCAN-025 | audit of indexed source numbers; no measured vapor response or device simulation","case | water mmol/cm3 dry polymer (reported basis) | water per ion | implied ion mmol/cm3 | equivalent pure-water cm3/cm3 dry polymer (assumed density 0.9982g/cm3)"];
 for(const [name,w,n] of a)o.push([name,w,n,(w/n).toFixed(6),(w*M/1000/rho).toFixed(6)].join(" | "));
 o.push("369 vs 269: relative increase "+((369/269-1)*100).toFixed(6)+"%");
 o.push("Ratio of inferred ion densities 20C variant / 30C "+[269,369].map(w=>((w/565)/(65.2/153)).toFixed(6)).join(" | "));
 o.push("Ideal one-monovalent-ion chemical potential difference per decade at 298.15K mV "+(1000*R*T/F*Math.log(10)).toFixed(6));
 o.push("Ideal ion activity ratio producing 100mV for unit stoichiometry "+Math.exp(.1*F/(R*T)).toFixed(6));
 let checks=0;for(const [name,w,n] of a){if(Math.abs((w/n)*n-w)>1e-10)throw Error("normalization");checks++}o.push("PASS "+checks+" arithmetic checks. No physical validation or correction of original paper.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
