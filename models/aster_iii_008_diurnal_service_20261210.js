function main(){
 const f=x=>x.toFixed(6),R=100,T=86400,days=16,tegArea=4*4*4,finArea=14*14,peak=.0013,oldPeak=.0009,g=1.8,p=340e-6,eta=.283,E=1.46,Cusable=.686,evt=.055,idle=21e-9;
 const lines=["ASTER-III-008: published diurnal thermal harvesting summaries; derived boundaries only, no new physical measurements.",
 `2018 peak face density ${f(peak*1e6/tegArea)} uW/cm2; heat-fin plan area density ${f(peak*1e6/finArea)} uW/cm2; 16d total peak-as-ceiling ${f(peak*days*24)} Wh if 1.3mW true upper envelope (approximate not certified).`,
 `100ohm resistor at 350mV: ${f(.35**2/R*1000)} mW vs reported approx 1.3; 230mV: ${f(.23**2/R*1000)} mW vs reported approx .9. Voltages required for reported powers ${f(Math.sqrt(peak*R)*1000)} and ${f(Math.sqrt(oldPeak*R)*1000)} mV. Need raw peak identities/calibration; not corrected time series.`,
 `2018 reported integrated composite/plain gross ratio ${f(g)}; predicted effusivity ratio 2.6, observed/predicted ratio ${f(g/2.6)}. Composite wins with equal extra costs only if energy-weighted eta_composite/eta_plain > ${f(1/g)}; for assumed equal .283 capture, differential overhead allowance ${f((g-1)*eta)} J per J plain resistor energy if source energy unchanged.`,
 `2022 constant 340uW and .283 for 24h implies ${f(p*eta*T)} J, reported estimated daily storable energy ${E} J; ratio ${f(E/(p*eta*T))}. Equivalent active time at those two numbers ${f(E/(p*eta)/3600)} h/day; not measured duty.`,
 `1.46J/day equivalent average ${f(E/T*1e6)} uW; if .283 were same-cycle conversion efficiency, required generator energy ${f(E/eta)} J/day (${f(E/eta/T*1e6)} uW).`,
 `usable single store .686J is ${f(100*Cusable/E)}% of 1.46J/day estimate, not an independently metered loss or daily delivered service.`,
 `Earlier illustrative service .055J/day +21nW continuous = ${f(evt+idle*T)} J/day, ratio of estimated 1.46J ${f(E/(evt+idle*T))}; energy-only upper count ${Math.floor((E-idle*T)/evt)} events/day, single usable .686J at most ${Math.floor(Cusable/evt)} events before recharge (no idle).`,
 `If daily estimated energy recurred 365d: ${f(E*365/3600)} Wh/yr, scenario not measured annual yield. One .055J event/day +21nW needs ${f((evt+idle*T)*365/3600)} Wh/yr delivered; no physical battery/solar ranking.`,
 `2019 reported time-averaged areal density 3.1uW/cm2 converts to ${f(3.1*1e-2)} W/m2, ${f(3.1*1e-2*24)} Wh/m2/day using the study's area convention; full paper unavailable, denominator not verified.`
 ];
 let n=0;const ck=(a,b)=>{if(Math.abs(a-b)>1e-10*Math.max(1,Math.abs(b)))throw Error("identity");n++};
 ck(.35**2/R,.35*(.35/R));ck(Math.sqrt(peak*R)**2/R,peak);ck(Math.sqrt(oldPeak*R)**2/R,oldPeak);ck(g*(1/g),1);ck((E/(p*eta))*p*eta,E);ck(E/eta/T*eta*T,E);ck((evt+idle*T)-evt,idle*T);ck(E/3600*3600,E);
 lines.push(`PASS ${n} arithmetic/ledger identities.`);return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
