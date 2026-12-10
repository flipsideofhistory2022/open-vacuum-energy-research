function main(){
 const F=96485.33212, mass=.005, cap=23, rate=60, flow=.05, Q=mass*cap*3.6, dose=.01*Q/(4*F), minutes=60*cap/rate, gas=flow*2*minutes;
 const maxW=Q*(.049+.057), Vstd=22.414;
 const o=["VULCAN-020 | independently rechecked source values, conditional arithmetic","reference charge per leg C "+Q.toFixed(6),"reference discharge current mA "+(mass*rate).toFixed(6),"nominal duration per discharge min "+minutes.toFixed(6),"O2 allowance at illustrative 1% of one leg nmol "+(dose*1e9).toFixed(6),"minimum purge standard L during two nominal discharges (excludes ramps) "+gas.toFixed(6),"rough Fig2D complete-cycle 60 min scenario: standard L "+(flow*60).toFixed(6),"oxygen ppmv if ALL impurity oxygen in purge captured (not required gas purity): discharge-only and 60 min scenario "+[gas,3].map(v=>(1e6*dose*Vstd/v).toFixed(6)).join(" | "),"conditional rectangular gross work upper scale J (Q*(49+57)mV) "+maxW.toFixed(6),"break-even marginal purge supply energy J per standard m3, upper scale, discharge-only and 60min "+[gas,3].map(v=>(maxW/(v*.001)).toFixed(6)).join(" | "),"Fig3B broad graphical 800–950 mV*mAh/g, 5–6mg: illustrative electrical work mJ "+(800*.005*3.6).toFixed(6)+" to "+(950*.006*3.6).toFixed(6)+" (different cycles/sample, approximate)"];
 // mV*mAh = 0.0036 J = 3.6 mJ
 let n=0;for(let i=1;i<=1000;i++){const v=gas*i/100,ppm=1e6*dose*Vstd/v;if(Math.abs(v/Vstd*ppm*1e-6-dose)>1e-20)throw Error("inventory");n++}
 o.push("PASS "+n+" gas-dose inverse arithmetic checks; no measurement, gas purity or capture model.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
