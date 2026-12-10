function main(){
const A=5.76,baseMin=.002/(.0004*A),baseMax=.002/(.00025*A),f=.9;
const out=["VULCAN-018 | membrane-only ohmic comparison, not measured HEC output","24x24 mm active area; assumed homogeneous through-plane conductivity; same EMF and all other resistances","SP-01 20um estimated membrane R min/max ohm "+baseMin.toFixed(6)+" | "+baseMax.toFixed(6),"material | thickness um | conductivity mS/cm | area resistance ohm cm2 | R ohm | retained power fraction at 36ohm | at 3.4ohm (both other R=0, baseline R=min)"];
for(const [label,t,s] of [["SP-01 standard thickness high sigma",150,.4],["SP-01 standard thickness low sigma",150,.25],["LAGTP unsealed",250,.77],["LAGTP epoxy",250,.44],["LAGTP epoxy LiCl air",250,.88],["LAGTP epoxy LiCl partly Ar",250,.72],["LAGTP epoxy LiCl all Ar",250,.43]]){const asr=t*1e-4/(s*1e-3),rr=asr/A;out.push([label,t,s,asr.toFixed(6),rr.toFixed(6),...([36,3.4].map(R=>((R+baseMin)/(R+rr))**2)).map(x=>x.toFixed(6))].join(" | "))}
out.push("max thickness um for 90% retained power conditional sufficient criterion, minimum baseline R and other R=0");
for(const R of [36,3.4])for(const s of [.88,.72,.44,.43]){const maxR=(R+baseMin)/Math.sqrt(f)-R;out.push([R,s,maxR,(maxR*A*s*1e-3*1e4)].map(x=>x.toFixed(6)).join(" | "))}
const cost=36980,other=cost*.02;out.push("historical cost scenario only: 50% total cost target requires membrane <= JPY "+(.5*cost-other).toFixed(2)+"; 90% reduction requires <= "+(.1*cost-other).toFixed(2));
let n=0;for(let i=1;i<=10000;i++){let R=.1+i/100,rr=(R+baseMin)/Math.sqrt(f)-R;if(Math.abs(((R+baseMin)/(R+rr))**2-f)>1e-12)throw Error("inverse");n++}out.push("PASS "+n+" algebra checks; no membrane or HEC tested.");return out.join("\n")+"\n";}
console.log(main().trimEnd());
