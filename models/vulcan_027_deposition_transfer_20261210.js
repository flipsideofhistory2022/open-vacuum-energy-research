function main(){
 const c=Math.cos(39.3*Math.PI/180);
 const o=["VULCAN-027 | geometric bookkeeping only, no actual monitor or film calibration","angle from normal deg: 39.3; ideal projection "+c.toFixed(9),"metal | source nominal nm | reported final nm | ideal single cosine nm | reported/ideal (not measured tooling factor) | hypothetical double cosine nm"];
 for(const [name,t,d] of [["Ni",50,38],["Pd",11,8.3]])o.push([name,t,d,(t*c).toFixed(6),(d/(t*c)).toFixed(6),(t*c*c).toFixed(6)].join(" | "));
 o.push("If an already wafer-normal calibrated readout is multiplied by cosine again: relative undercount % "+(100*(1-c)).toFixed(6));
 o.push("If a beam-normal reading is incorrectly taken as wafer-normal: relative overestimate % "+(100*(1/c-1)).toFixed(6));
 if(Math.abs(c*c+Math.sin(39.3*Math.PI/180)**2-1)>1e-14)throw Error("projection");
 o.push("PASS trigonometric identity check. No empirical validation.");return o.join("\n")+"\n";
}
console.log(main().trimEnd());
