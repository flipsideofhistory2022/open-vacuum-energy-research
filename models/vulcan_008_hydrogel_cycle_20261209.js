function main(){
 const hot=1700,cold=1580,secs=7200,etaC=1-283.15/333.15;
 const o=["VULCAN-008 | Li et al. corrected published summary values; not raw traces","hot/cold 2h leg average W/m2: "+(hot/secs).toFixed(8)+" | "+(cold/secs).toFixed(8),"conditional paired energy J/m2: "+(hot+cold),"conditional 4h mean W/m2: "+((hot+cold)/(2*secs)).toFixed(8),"conditional one pair/day Wh/m2: "+((hot+cold)/3600).toFixed(8),"conditional one pair/day W/m2: "+((hot+cold)/86400).toFixed(8),"Carnot percent at 10/60 C: "+(etaC*100).toFixed(8),"recuperation | relative Carnot % | absolute calculated efficiency %"];
 for(const [r,v] of [[0,3.93],[.5,6.33],[.7,8.36]])o.push([r,v,v*etaC].map(x=>x.toFixed(8)).join(" | "));
 o.push("1% oxygen charge-equivalent comparison for initial conditioning Q=6.76 C: "+(6.76*.01/(4*96485.33212)*1e9).toFixed(6)+" nmol (NOT a cycling budget)");
 let n=0;for(let i=1;i<=10000;i++){let wait=i*10,p=(hot+cold)/(2*secs+wait);if(p>(hot+cold)/(2*secs)||Math.abs(p*(2*secs+wait)-(hot+cold))>1e-9)throw Error("time ledger");n++}
 o.push("PASS "+n+" elapsed-time arithmetic checks. No raw-data acquisition or experiment.");
 return o.join("\n")+"\n";
}
console.log(main().trimEnd());
