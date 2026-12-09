function main(){
 const p=[6.3,8.1,23.5],area=[.0018,.0018,.0009],P=p.map((v,i)=>v*area[i]*1000),T=36000,fmt=x=>x.toFixed(6),lines=["ASTER-III-002: published sediment MFC averages; resource-normalized reconstruction, not new measurements."];
 for(let i=0;i<3;i++)lines.push(["continuous","intermittent (if wall average)","alternating"][i]+` | ${fmt(P[i])} uW | ${fmt(P[i]*1e-6*T)} J/10h | ${fmt(P[i]/P[0])} ratio to continuous`);
 const gain=P[2]-P[0],g=P[2]/P[0],yen=.102462859/469090*1e9,eta=.6,clock=21,required=.055/86400*1e9+clock;
 lines.push(`published active-area ratio ${fmt(p[2]/p[0])}; equal-installed-area ratio ${fmt(g)}; relative gain % ${fmt((g-1)*100)}`);
 lines.push(`IEH alternative interpretation (on-time average): ${fmt(P[1]/2)} uW wall mean; alternation ratios ${fmt(P[2]/P[1])} or ${fmt(2*P[2]/P[1])}`);
 lines.push(`gross incremental laboratory power ${fmt(gain)} uW; equal 60% hypothetical bus capture allows incremental overhead strictly below ${fmt(.6*gain)} uW`);
 lines.push(`Walter burst-only comparison: necessary duty > ${fmt(280/500)} if 500uW upper envelope during on-time, zero rest output; 50% gives <=250uW, less than 280uW continuous. Actual burst summary not a certified upper envelope.`);
 lines.push(`Yen same-area transfer illustration only: gross ${fmt(yen*g)} nW; 60% bus ${fmt(eta*yen*g)} nW; incremental switching budget ${fmt(eta*yen*(g-1))} nW; event interval zero new overhead ${fmt(.055/((eta*yen*g-clock)*1e-9)/86400)} d`);
 lines.push(`daily service ${fmt(required)} nW; required multiplier vs Yen at 60% ${fmt(required/(eta*yen))}; at ideal 100% ${fmt(required/yen)}`);
 lines.push(`30min switching: incremental 60%-capture Yen budget per switch ${fmt(eta*yen*(g-1)*1800/1000)} uJ before added standby; lab budget ${fmt(.6*gain*1800/1000)} mJ`);
 let n=0;const check=(a,b)=>{if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(b)))throw Error("identity");n++};
 check(P[0],11.34);check(P[2],21.15);check(g,p[2]/p[0]/2);check(P[2]/P[1],p[2]/p[1]/2);check(P[2]*T-P[0]*T,gain*T);check(eta*yen*g-eta*yen,eta*yen*(g-1));check(required-clock,.055/86400*1e9);
 lines.push(`PASS ${n} area, energy, incremental overhead and service identities.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
