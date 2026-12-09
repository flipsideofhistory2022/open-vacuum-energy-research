function main(){
const R=36,P=17.5e-6,peak=348e-6;
const out=["VULCAN-017 | fixed-load passive affine source comparison; not measured electrode performance","Outdoor 36 ohm; reported mean and peak load power imply rms and peak sampled voltage "+Math.sqrt(P*R).toFixed(8)+" | "+Math.sqrt(peak*R).toFixed(8)+" V","Ag-MOF experiment: endpoint retention vs same-study controls","Ag-MOF / AgNC "+(.9693/.7692).toFixed(6),"Ag-MOF / bulk Ag "+(.9693/.4026).toFixed(6),"Ag-MOF cycle-100 capacity / retention implies cycle-1 capacity mg chloride/g "+(95.41/.9693).toFixed(6),"Allowable added total series resistance in ohms | retained power fraction target | original internal R=0 | 5 | 36"];
for(const a of [.99,.95,.9,.8,.5])out.push([a,...[0,5,36].map(r=>(R+r)*(1/Math.sqrt(a)-1))].map(x=>x.toFixed(6)).join(" | "));
out.push("Additional series resistance budget at 90% retained power, same EMF, Rint>=0: "+(R*(1/Math.sqrt(.9)-1)).toFixed(6)+" ohm sufficient in model");
out.push("With 5% reduced EMF and 90% power target, same worst-case series budget "+(R*(.95/Math.sqrt(.9)-1)).toFixed(6)+" ohm");
out.push("Maximum voltage loss at constant current model, as fraction of original load voltage for 90% retained power "+(1-Math.sqrt(.9)).toFixed(8));
out.push("At reported rms and peak load voltage, corresponding voltage change mV "+[P,peak].map(p=>1000*Math.sqrt(p*R)*(1-Math.sqrt(.9))).join(" | ")+" (voltage difference at fixed R, NOT electrode overpotential)");
out.push("Reported historical material cost JPY: 36980; approximate LICGC share "+(36980*.98).toFixed(2)+"; remaining "+(36980*.02).toFixed(2));
let n=0;for(let i=1;i<=10000;i++){let a=.01+.98*i/10000,r=i/100,d=(R+r)*(1/Math.sqrt(a)-1);if(Math.abs(((R+r)/(R+r+d))**2-a)>1e-12)throw Error("inverse");n++}out.push("PASS "+n+" algebra checks; no lifetime fit or material validation.");return out.join("\n")+"\n";}
console.log(main().trimEnd());
