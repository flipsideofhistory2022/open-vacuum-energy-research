function main(){
 const T=298.15,R=8.314462618,M=.01801528,p=3167,D=25.8e-6,L=.002;
 const f=(hi,lo,P,eta)=>{const e=R*T/M*Math.log(hi/lo),dp=p*(hi-lo),j=P/(eta*e),per=j/dp,free=D*M/(R*T*L);return {e,dp,j,per,frac:per/free}};
 const rows=["VULCAN-002 | conditional isothermal two-vapor-reservoir model at 25 C","high RH | low RH | P (W/m2) | eta | exergy (kJ/kg) | flux (kg/m2/day) | required permeance (g/m2/h/Pa) | ratio to 2mm stagnant air"];
 for(const hi of [.75,.8,.9,1])for(const eta of [1,.1])for(const P of [.01,.0515,.515]){const a=f(hi,.7,P,eta);rows.push([hi,.7,P,eta,a.e/1000,a.j*86400,a.per*3.6e6,a.frac].map(x=>x.toPrecision(7)).join(" | "))}
 let n=0;
 for(let i=1;i<=100;i++)for(let k=1;k<=100;k++){let hi=.7+.3*i/100,eta=k/100,a=f(hi,.7,.515,eta),b=f(hi,.7,.515/10,eta);if(Math.abs(a.j*a.e*eta-.515)>1e-12||Math.abs(a.per*a.dp-a.j)>1e-12||Math.abs(b.frac/a.frac-.1)>1e-12)throw Error("ledger");n++}
 rows.push("PASS "+n+" algebra/units scaling checks; no device fit or independent validation.");
 rows.push("Proposed combined contact loss budget relative to 9k load: Rseries < "+(9000*.01)+" ohms (lumped ohmic only).");
 return rows.join("\n")+"\n";
}
console.log(main().trimEnd());
