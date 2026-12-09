function main(){
 const R=8.314462618,F=96485.33212,H=30000,S=80,spin=R*Math.log(5);
 const pop=(T,h=H,s=S)=>1/(1+Math.exp((h-T*s)/(R*T)));
 const out=["VULCAN-013 | solution-fit thermodynamic inputs; ideal noninteracting two-state illustration, NOT regular-solution refit","delta H kJ/mol | equivalent meV/molecule (NOT spectral gap) | delta S J/mol/K | ideal spin multiplicity entropy J/mol/K | residual entropy J/mol/K",[H/1000,H/F*1000,S,spin,S-spin].map(x=>x.toFixed(6)).join(" | "),"T K | central ideal HS fraction | spin-only entropy counterfactual fraction"];
 for(const T of [238,300,328,350,375,400])out.push([T,pop(T),pop(T,H,spin)].map(x=>x.toPrecision(8)).join(" | "));
 const delta=pop(350)-pop(300);
 out.push("300->350 K ideal fractional swing "+delta.toFixed(8));
 out.push("enthalpy associated with population swing kJ/mol "+(H*delta/1000).toFixed(8));
 out.push("Carnot fraction for 350/300 K "+(1-300/350).toFixed(8));
 out.push("if 1 mol complete transition heat supplied at 350 K, reversible exergy kJ/mol "+(H*(1-300/350)/1000).toFixed(8)+" (not electrical output)");
 let n=0;for(let i=1;i<=10000;i++){let t=200+i/100,p=pop(t);if(p<0||p>1||pop(t+.01)<=p||Math.abs(Math.log(p/(1-p))-(S/R-H/(R*t)))>1e-10)throw Error("check");n++}
 out.push("PASS "+n+" arithmetic and monotonicity checks, not physical validation.");return out.join("\n")+"\n";
}
console.log(main().trimEnd());
