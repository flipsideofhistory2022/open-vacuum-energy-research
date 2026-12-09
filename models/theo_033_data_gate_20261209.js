// Node.js, dependency-free.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)},mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
 // nA / um² is numerically 1000 A/m². nA*uV /1000 is pW.
 const small=[70/.026,85/.014],large=[48/10000,56/10000];
 const lines=["Theo 033 — published-figure reading brackets (subjective, not confidence intervals) and synthetic aggregation check.","33 nm GSM Fig 4a approximate current density nA/um²: "+small.join(" .. "),"Fig 6b 10000 um² photolithographic sample approximate current density nA/um²: "+large.join(" .. "),"ratio of apparent densities: "+[small[0]/large[1],small[1]/large[0]].join(" .. "),"central illustrative ratio: "+(77/.02/(52/10000))];
 // G in mS, u in uV. I_sc=G*u in nA. P in pW.
 function calc(g,u){let G=mean(g),I=mean(g.map((x,j)=>x*u[j])),U=I/G,P=mean(g.map((x,j)=>x*u[j]**2))/4000,Q=I*U/4000,V=mean(g.map((x,j)=>x*(u[j]-U)**2))/4000;ck(Math.abs(P-Q-V)<1e-10&&Q<=P+1e-10,"variance identity");return {G,I,U,averageIndividualPeak_pW:P,peakAverageCurve_pW:Q,difference_pW:V,productSeparateMeans_pW:I*mean(u)/4000}}
 const a=calc([1,1],[0,100]),b=calc([1,1],[50,50]),c=calc([.5,1.5],[100,0]);ck(a.I===b.I&&a.G===b.G&&a.averageIndividualPeak_pW===2*b.averageIndividualPeak_pW,"same curve different individual peaks");
 lines.push("synthetic heterogeneous "+JSON.stringify(a),"synthetic homogeneous "+JSON.stringify(b),"synthetic correlated slopes "+JSON.stringify(c));
 let n=0;for(let g1 of [.1,.5,1,2,10])for(let g2 of [.1,.5,1,2,10])for(let u1 of [-100,-10,0,10,100])for(let u2 of [-100,-10,0,10,100]){calc([g1,g2],[u1,u2]);n++}
 lines.push(`PASS ${n} synthetic aggregation cases. No raw-device fit, no experimental power measurement.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
