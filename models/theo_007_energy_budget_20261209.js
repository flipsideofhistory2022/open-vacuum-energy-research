// Theo OVER 007: conditional energy inventory for published Moddel output.
// Run node models/theo_007_energy_budget_20261209.js
function run(){
 const hbar=1.054571817e-34,c=299792458,e=1.602176634e-19,eps=8.8541878128e-12,P=1.4e-12,A=.02e-12,d=33e-9,t=4*3600;
 const U=Math.PI**2*hbar*c*A/(720*d**3),energy=P*t;
 const lines=[`Active area m^2: ${A}`,`Inferred power W: ${P}`,`Active-area power density W/m^2: ${P/A}`,`Hypothetical 4-hour matched-load energy J: ${energy}`,`Ideal static Casimir interaction magnitude J: ${U}`,`U/P seconds: ${U/P}`,`4-hour energy / U: ${energy/U}`];
 for(const V of [.001,.01,.1,1]){
  const C=2*energy/V**2;
  lines.push(`Stored voltage ${V} V: minimum capacitance ${C.toExponential(8)} F (entire energy, 100% recovery)`);
 }
 for(const er of [4,10,100]){
  const C=eps*er*A/2e-9;
  lines.push(`Illustrative junction er=${er}, 2 nm, 1 V: C=${C.toExponential(8)} F, maximum duration ${(C/2/P).toExponential(8)} s`);
 }
 for(const g of [1e9,1e10])lines.push(`Hypothetical chemical free energy density ${g} J/m^3: minimum volume ${(energy/g/1e-18).toFixed(6)} um^3`);
 for(const delta of [.01,.1,1,10]) {
  const carnot=delta/(300+delta);
  lines.push(`Heat engine Tc=300 K dT=${delta} K: minimum heat input ${(P/carnot).toExponential(8)} W`);
 }
 if(Math.abs(P/A-70)>1e-10||Math.abs(U/P*(energy/U)-t)>1e-8)throw Error("unit check");
 lines.push("All arithmetic identities passed. These are conditional energy-budget estimates, not a fit.");
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
