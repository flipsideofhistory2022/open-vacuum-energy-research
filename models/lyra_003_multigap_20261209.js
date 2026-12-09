function run(){
const k=8.617333262145e-5,Tc=300,Th=600,v=.009;
const n=(d,t)=>1/Math.expm1(d/(k*t));
const R=(d,v)=>{let x=Math.exp((v-d)/(k*Tc));return (n(d,Th)-x*(1+n(d,Th)))/(x*(1+n(d,Tc))-n(d,Tc))};
function calc(d,r,s,v,th=Th){
let f=1/(1+Math.exp(-d/2/(k*Tc))),g=1/(1+Math.exp((d/2-v)/(k*Tc))),a=f,b=1-f,c=1-g,e=g,h=n(d,th),l=n(d,Tc),u=h+r*l,w=1+h+r*(1+l);
let z0=b*c+b*w+u*c /* replaced below by tree weights */;
z0=b*c+b*w+u*c; // trees to empty: L->0,R->0; L->0,R->L; L->R,R->0
let z1=a*w+a*c+e*w,z2=e*u+e*b+a*u,Z=z0+z1+z2,p=z0/Z,q=z1/Z,t=z2/Z;
let j=s*(t*c-p*e),jh=s*(q*h-t*(1+h)),jc=s*r*(q*l-t*(1+l)),Q=d*jh,C=(d-v)*j-d*jc;
if(Math.abs(j-jh-jc)>1e-10||Math.abs(j-s*(p*a-q*b))>1e-10||Math.abs(Q-C-v*j)>1e-10||C/Tc-Q/th< -1e-12)throw Error("ledger");
return {j,Q,C};
}
let lines=["Lyra 003: two independent parallel three-state junctions; eV, s, K.","gap A=.12, gap B=.06, v=.009, Tc=300, Th=600; A scale=1, rA=0; B scale=.01."];
let A=calc(.12,0,1,v);let count=0;
for(let r of [0,1,10,100,1000,1000000]){let B=calc(.06,r,.01,v),J=A.j+B.j; if(J<=0)throw Error("counterexample");lines.push(`rB=${r} jA=${A.j.toPrecision(9)} jB=${B.j.toPrecision(9)} total=${J.toPrecision(9)} P=${(v*J).toPrecision(9)} R_B=${R(.06,v).toPrecision(9)}`);}
for(let d of [.03,.06,.12,.24])for(let r of [0,1,10,100,1000])for(let m=1;m<=80;m++){let x=m/1000,z=calc(d,r,1,x);if(Math.abs(z.j)>1e-12&&(z.j>0)!==(r<R(d,x)))throw Error("sign");count++;}
for(let d of [.06,.12])if(Math.abs(calc(d,100,1,0,Tc).j)>1e-12)throw Error("equilibrium");
lines.push(`PASS ${count} single-gap sign checks, all energy/entropy ledgers, equilibrium controls and six parallel counterexamples.`);
return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
