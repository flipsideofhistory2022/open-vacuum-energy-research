function main(){
const F=96485.33212,Q=.005*23*3.6,A=1,L=.0127,C=.0003,V=.1,t=7200;
const q=p=>F*p*A*C*t/L; const exact=p=>F*C*V*(-Math.expm1(-p*A*t/(L*V)));
const o=["VULCAN-009 | conditional ferricyanide crossover, not measured TREC","Q_ref C="+Q+"; A cm2="+A+"; nominal L cm="+L+"; donor C mol/cm3="+C+"; hypothetical t s="+t,"permeability cm2/s | constant gradient charge equiv C | % reference charge | depleted donor perfect sink equiv C"];
for(const p of [3e-13,1e-11,1e-10,3.05e-10,1e-9,1e-8,1e-7])o.push([p,q(p),100*q(p)/Q,exact(p)].map(x=>x.toPrecision(8)).join(" | "));
o.push("1% constant-gradient permeability gate "+(.01*Q*L/(F*A*C*t)).toExponential(8)+" cm2/s");
o.push("1% one-leg inventory equivalent nmol "+(.01*Q/F*1e9).toFixed(6));
let n=0;for(let i=1;i<=10000;i++){const p=i*1e-10;if(exact(p)>q(p)+1e-12||exact(p)>F*C*V+1e-12||exact(p)<0)throw Error("bound");n++}o.push("PASS "+n+" finite inventory/constant-gradient inequalities; no physical validation.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
