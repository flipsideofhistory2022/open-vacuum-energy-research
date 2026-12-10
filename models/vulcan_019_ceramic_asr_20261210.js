function main(){
 const A=5.76,f=.9,R0=.002/(.0004*A);
 const asr=(d,s)=>d*.1/s;
 const o=["VULCAN-019 | dry-process data and conditional membrane screen; no wet HEC fit","Baseline estimate ohm "+R0.toFixed(6),"Rload ohm | maximum total new separator ASR ohm cm2 | minimum sigma mS/cm for 20 um no support | minimum sigma for 50 um"];
 for(const R of [36,3.4]){const b=A*((R+R0)/Math.sqrt(f)-R);o.push([R,b,2/b,5/b].map(x=>x.toFixed(6)).join(" | "))}
 o.push("case | thickness um | sigma mS/cm | ASR ohm cm2 | 36 ohm ratio | 3.4 ohm ratio");
 for(const [name,d,s] of [["2019 LATPT1",255,.095],["2019 LATPT2",255,.038],["2020 dense LATP illustrative 50um",50,.2],["2020 dense LATP illustrative 100um",100,.2],["2024 supported layer illustrative sigma .2",20,.2],["2024 supported layer illustrative sigma .38",20,.38]]){let a=asr(d,s);o.push([name,d,s,a.toFixed(6),...([36,3.4].map(R=>((R+R0)/(R+a/A))**2)).map(x=>x.toFixed(6))].join(" | "))}
 o.push("20um hypothetical coating | sigma mS/cm | remaining total support/interface ASR allowance 36ohm | 3.4ohm");
 for(const s of [.2,.38,.4,.88])o.push([s,...([36,3.4].map(R=>A*((R+R0)/Math.sqrt(f)-R)-asr(20,s)))].map(x=>x.toFixed(6)).join(" | "));
 const c=3.1; o.push("2023 solvent-treated conductivity retained fraction "+(1.6/c).toFixed(6)+" to "+(1.9/c).toFixed(6));
 let n=0;for(let i=1;i<=10000;i++){const R=i/100+1,b=A*((R+R0)/Math.sqrt(f)-R);if(Math.abs(((R+R0)/(R+b/A))**2-f)>1e-12)throw Error("inverse");n++}o.push("PASS "+n+" ASR inversion checks; no physical validation.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
