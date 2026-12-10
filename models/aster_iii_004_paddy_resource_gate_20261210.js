function main(){
const pga=.0585,pitch=.30,length=1,land=pitch*length,days=72,h=24*days,eta=.6,pumpEta=.5,rho=1000,g=9.81,service=.055+21e-9*86400,fmt=x=>x.toFixed(6),lines=["ASTER-III-004: Sudirjo et al. published 72-day energy range; conditional downstream service and marginal water pumping, no new measurement."];
let checks=0;const check=(x,y)=>{if(Math.abs(x-y)>1e-10*Math.max(1,Math.abs(y)))throw Error("identity");checks++};
for(const d of [9.5,15]){
const E=d*pga,P=E/h,landE=E/land,serviceWh=service*days/3600;
lines.push(`PGA energy ${d} Wh/m2 | per tube ${fmt(E)} Wh | mean ${fmt(P*1000)} mW | pitch allocation ${fmt(landE)} Wh/m2 | 72d daily service ${fmt(serviceWh)} Wh | minimum ideal capture ${fmt(100*serviceWh/E)} %`);
lines.push(`single observed wet-period contribution averaged over 365d (zero remainder) ${fmt(E/(365*24)*1e6)} uW per tube; hypothetical 60% captured ${fmt(E*eta)} Wh; annual matched daily service ${fmt(service*365/3600)} Wh`);
for(const H of [1,10]){const waterMm=landE*3600*pumpEta/(rho*g*H)*1000,waterAfterServiceMm=(E*eta-serviceWh)/land*3600*pumpEta/(rho*g*H)*1000;
lines.push(`pump head ${H} m, 50% pump: break-even incremental water depth gross ${fmt(waterMm)} mm, 60% capture after 72d service ${fmt(waterAfterServiceMm)} mm`);
check(waterMm/1000*land*rho*g*H/pumpEta/3600,E);check(waterAfterServiceMm/1000*land*rho*g*H/pumpEta/3600+serviceWh,E*eta);}
check(P*h,E);check(landE*land,E);}
lines.push(`reported 0.4mW central value gives ${fmt(.0004*h)} Wh/tube over 72d; peak daily 9.6mW/m2 PGA gives ${fmt(9.6*pga)} mW/tube; 44mW/m2 polarization gives ${fmt(44*pga)} mW/tube, not sustainable.`);
lines.push(`100Wp gateway PV nameplate / 3 x .4mW central MFC electrical output = ${fmt(100/(3*.0004))}; incomparable nameplate/mean, no actual gateway demand inferred.`);
lines.push(`PASS ${checks} energy, area and pumping closure identities.`);return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
