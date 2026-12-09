// Node.js; no dependencies.
function run(){
const e=1.602176634e-19,NA=6.02214076e23,F=e*NA,ck=(x,m)=>{if(!x)throw Error(m)},I=20e-9,t=4*3600,P=1.4e-12,Q=I*t,E=P*t;
const layers=[["Pd",12020,.10642,8.3,.6,1],["Ni",8900,.0586934,38,2,2],["NiO",6670,.0746924,1,2,2],["Al2O3",3950,.101960,0.7,6,3]];
// Density values illustrative bulk density approximations; z and w are assumed charge/free-energy budgets per formula unit, not verified reactions.
const lines=["Four-hour short-circuit benchmark 20 nA; separate hypothetical 4 h at 1.4 pW.","Q_C "+Q.toExponential(9)+" electrons "+(Q/e).toExponential(9)+" E_J "+E.toExponential(9),"Layer | active area um2 | units | direct charge C | time s | free energy J | ideal energy time s | direct charge required area um2 | energy required area um2"];
let rows=0;
for(let area of [.014,.020,.026])for(let [name,density,mass,thick,z,w] of layers){
 let volume=area*1e-12*thick*1e-9,units=density*volume/mass*NA,q=units*z*e,energy=units*w*e,aq=area*Q/q,ae=area*E/energy;
 ck(Math.abs(q-density*volume/mass*z*F)<1e-22,"Faraday identity");ck(Math.abs(aq*q/area-Q)<1e-18&&Math.abs(ae*energy/area-E)<1e-20,"area inversion");
 lines.push([name,area,units,q,q/I,energy,energy/P,aq,ae].map(x=>typeof x==="number"?x.toExponential(8):x).join(" "));rows++;
}
lines.push("Pd H inventory sensitivity: x H/Pd | free energy eV/H | useful fraction | required area for direct 1e/H (um2) | required area for hypothetical load (um2)");
let cases=0;
for(let x of [.001,.01,.1,.6,1])for(let w of [.1,1])for(let eta of [.01,.1,1]){
 let perArea=12020*1e-12*8.3e-9/.10642*NA*x;
 let aq=Q/(e*perArea),ae=E/(e*w*eta*perArea);
 ck(Math.abs(aq*perArea*e/Q-1)<1e-12&&Math.abs(ae*perArea*w*eta*e/E-1)<1e-12,"sensitivity");
 lines.push([x,w,eta,aq,ae].map(v=>v.toExponential(7)).join(" "));cases++;
}
// A chemical free-energy source driving a Thevenin emf can transfer far more circuit charge than one e per consumed atom.
// This is a bookkeeping counterexample, not a proposed device. At V_oc=1 mV, R=50 kohm, I_sc=20 nA.
const u=.001,R=50000;
for(let load of [0,R,10*R]){let j=u/(R+load),pin=u*j,pl=j*j*load,heat=j*j*R;ck(Math.abs(pin-pl-heat)<1e-24,"load ledger");lines.push(`counterexample load_ohm=${load} I_A=${j.toExponential(8)} source_W=${pin.toExponential(8)} load_W=${pl.toExponential(8)} heat_W=${heat.toExponential(8)} electrons_per_1eV_resource=${1/u}`)}
lines.push(`PASS ${rows} layer/area budgets, ${cases} sensitivity cases and 3 load balances. Assumed material inventories are scenarios, not measured bounds.`);
return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
