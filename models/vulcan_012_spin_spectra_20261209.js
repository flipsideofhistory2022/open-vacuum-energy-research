function main(){
 const k=.08617333262; const out=["VULCAN-012 PTM measured cryogenic energies extrapolated CONDITIONALLY; not room-T data","T K | neutral triplet probability | reduced ground doublet | reduced excited doublet | reduced excited quartet"];
 for(const T of [.07,4,77,300,350]){const n=3*Math.exp(-4.65/(k*T)),a=2*Math.exp(-20/(k*T)),b=4*Math.exp(-25/(k*T)),z=2+a+b;out.push([T,n/(1+n),2/z,a/z,b/z].map(x=>x.toPrecision(8)).join(" | "))}
 out.push("hot gap meV | ideal single-cycle stall mV (300/350K) | gap separation from 4.65 meV | Lorentzian HWHM for 1% spectral leakage meV");
 for(const E of [20,25,100])out.push([E,E*(1-300/350),E-4.65,(E-4.65)/Math.sqrt(99)].map(x=>x.toPrecision(8)).join(" | "));
 out.push("5 meV branch spacing: 1% leakage HWHM "+(5/Math.sqrt(99)).toFixed(8)+" meV");
 out.push("300 K ideal thermal broadening of Fermi derivative FWHM meV "+(4*Math.acosh(Math.sqrt(2))*k*300).toFixed(8));
 let checks=0;for(let i=1;i<=10000;i++){let d=i*.01,w=d/Math.sqrt(99),l=1/(1+(d/w)**2);if(Math.abs(l-.01)>1e-12)throw Error("width");checks++}out.push("PASS "+checks+" linewidth arithmetic checks; no material validation.");return out.join("\n")+"\n";
}
console.log(main().trimEnd());
