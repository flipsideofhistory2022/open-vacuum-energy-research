function main(){
 const F=96485.33212,Mw=18.01528,Mr=186.207+4*15.999,cal=17.524;
 const mass=M=>M*1000/F;const water=mass(Mw);
 const out=["VULCAN-010: EQCM mass-charge discrimination; one electron per redox site, monovalent ion","water ug/mC "+water.toFixed(8),"perrhenate-only ug/mC "+mass(Mr).toFixed(8),"material | published total ug/mC | recalculated water/e after ion subtraction | nominal water-only ng at 10 uC | sensor Hz equivalent at 10 uC"];
 for(const [name,s] of [["PVFc",3],["PFPMAm",3.31]]){const w=(s-mass(Mr))/water;out.push([name,s,w.toFixed(6),((s-mass(Mr))*10).toFixed(6),((s-mass(Mr))*10/cal).toFixed(6)].join(" | "))}
 out.push("species | apparent water/e if 1 ion/e mistakenly counted as water | max stoichiometry uncertainty for <=0.5 water/e");
 for(const [name,m] of [["Na+",22.98977],["K+",39.0983],["Cl-",35.45],["ClO4-",99.446],["ReO4-",Mr]])out.push([name,(m/Mw).toFixed(6),(.5*Mw/m).toFixed(6)].join(" | "));
 out.push("allowable mass/charge absolute error for .5 water/e with perfect ion accounting ug/mC "+(.5*water).toFixed(8));
 out.push("water-only signal for .5 water/e at 10 uC ng="+(.5*water*10).toFixed(8)+" Hz="+(.5*water*10/cal).toFixed(8));
 let n=0;for(let i=0;i<10000;i++){const w=i/1000,nu=(i%101)/100,s=mass(w*Mw+nu*Mr);if(Math.abs((s-mass(nu*Mr))/water-w)>1e-10)throw Error("inverse");n++}out.push("PASS "+n+" inverse mass/charge arithmetic checks; no actual sensor calibration.");return out.join("\n")+"\n";
}
console.log(main().trimEnd());
