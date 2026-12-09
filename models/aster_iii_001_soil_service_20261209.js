function main(){
const E=.055,T=469090,clock=21e-9,gross=.102462859/T,fmt=x=>x.toFixed(6),out=[];
const row=(label,p,q=0)=>{const net=p-q;return `${label} | ${fmt(p*1e9)} nW | ${fmt(q*1e9)} nW | ${fmt(net*1e9)} nW | ${net>0?fmt(E/net/86400):"infeasible"} days/event | ${Math.max(0,net*T/E).toFixed(6)} event-equivalents per 469090 s`};
out.push("ASTER-III-001: reported source summaries; conditional service arithmetic, not measured deployment of event load.");
out.push(`80 mJ/h = ${fmt(.080/3600*1e6)} uW; published approximate 20 uW; storage-to-resistor ratios ${fmt(20/100)} and ${fmt((.080/3600)/100e-6)} (not conversion efficiency)`);
out.push(`55 mJ event: daily minimum ${fmt(E/86400*1e9)} nW, plus illustrative 21 nW clock ${fmt((E/86400+clock)*1e9)} nW`);
out.push(`450 mJ / 55 mJ = ${fmt(.450/E)} arithmetic event equivalents; paper says four events; do not infer usable storage without voltage/ESR/control data`);
out.push(row("2022 lab approximate net charging",20e-6));
out.push(row("2022 farm low, ideal capture",.5e-6,clock),row("2022 farm high, ideal capture",2e-6,clock));
out.push(row("2022 farm low, conditional 20% proxy",.1e-6,clock),row("2022 farm high, conditional 20% proxy",.4e-6,clock));
out.push(row("Yen trace, ideal resistor-energy proxy",gross,clock),row("Yen trace, assumed 60% no threshold",gross*.6,clock),row("Yen trace, 20mV gate prior result",99.359587e-9,clock),row("Yen trace, 50mV gate prior result",18.497030e-9,clock));
out.push(`Matched ideal battery budget for daily event plus clock: ${fmt((E/86400+clock)*365*86400/3600*1000)} mWh/year; 1 Wh usable inventory would last ${fmt(3600/(E/86400+clock)/86400/365)} years ignoring shelf life, pulse limits and losses.`);
out.push(`Matched solar energy needed at downstream bus for same service: ${fmt((E+clock*86400)/3600*1000)} mWh/day, before dark-period reserve and upstream losses. No irradiance or panel measured.`);
out.push(`Teh/Mok startup 21mV at 5.8uW: ratio to Yen mean ${fmt(5.8e-6/gross)}; effective V^2/P ${fmt(.021**2/5.8e-6)} ohm. 35mV at 1.3uW: ratio ${fmt(1.3e-6/gross)}; effective V^2/P ${fmt(.035**2/1.3e-6)} ohm. Different measured conditions; no efficiency transfer.`);
let tests=0;const check=x=>{if(!x)throw Error("check failed");tests++};
check(Math.abs(gross*T-.102462859)<1e-14);check(Math.abs((gross*.6-clock)*T-(.102462859*.6-clock*T))<1e-14);
check((gross*.6-clock)*T<E);check(gross*.6*T>E);check(18.497030e-9<clock);
check(Math.abs((E/86400+clock)*86400-E-clock*86400)<1e-14);
check(Math.abs(.389**2/2200*1e6-68.7)<.1);check(Math.abs(.666**2/2200*1e6-202)<.5);
out.push(`PASS ${tests} energy-ledger, threshold, service and published stack power arithmetic checks.`);
return out.join("\n")+"\n";
}
console.log(main().trimEnd());
