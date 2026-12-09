function main(){
 const F=96485.33212,R=8.314462618,T=293.15,Q=.414,dt=40,A=.001,rho=2230,cp=830,Cl=.0001*4180,days=30;
 const n=.01*Q/(4*F),L=n*R*T/(days*86400)*10; // Pa m3/s to mbar L/s = 10
 const o=["VULCAN-015 | proposed oxygen allocation and glass sensible-heat inventory","O2 allowance nmol "+(n*1e9).toFixed(6),"30d O2 throughput mbar L/s at 293.15K "+L.toExponential(8),"30d O2 throughput atm cc/s at 293.15K "+(L/1.01325).toExponential(8),"100uL water surrogate heat capacity J/K "+Cl.toFixed(6),"total glass area 10 cm2 | thickness um | wall heat capacity J/K | heat per 40K J | wall/liquid capacity | extra heating J at hypothetical 70% recuperation"];
 for(const t of [50,100,200,500,1000]){let C=A*t*1e-6*rho*cp;o.push([t,C,C*dt,C/Cl,.3*C*dt].map(v=>v.toFixed(6)).join(" | "))}
 o.push("Thickness um for 10% of water surrogate C "+(.1*Cl/(A*rho*cp)*1e6).toFixed(6)+" (NOT mechanical recommendation)");
 let checks=0;for(let i=1;i<=10000;i++){let d=i/100,rate=n*R*T/(d*86400)*10;if(Math.abs(rate/10*d*86400/(R*T)/n-1)>1e-12)throw Error("throughput");checks++}
 o.push("PASS "+checks+" throughput conversion checks; not a physical leak test.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
