function main(){
const C=3,Vhi=2.2,Vlo=1.6,t0=49.5*3600,tr=23*3600,I=.0002,V=.658,E0=.5*C*Vhi**2,Er=.5*C*(Vhi**2-Vlo**2),Q0=I*t0,Qr=I*tr,Emcu=5.2*.0219*5,Psoil=218.428999275641e-9,F=96485.33212,M=82.0343,feed=.015*.823,Qfeed=feed/M*8*F,Qres=.59/1000*6.5*3600,Eres=.59**2/1000*6.5*3600,f=x=>x.toFixed(6);
let n=0;const ck=(x,y)=>{if(Math.abs(x-y)>1e-9*Math.max(1,Math.abs(y)))throw Error("check");n++};
const out=["ASTER-III-010: reported wastewater-MFC summaries, conditional reconstruction; no raw input trace.",
`Initial capacitor stored increment ${f(E0)} J; stored charge ${f(C*Vhi)} C; reported input charge ${f(Q0)} C; charge ratio ${f(100*C*Vhi/Q0)}%.`,
`Initial energy ratio = ${f(E0/Q0)} V / charge-weighted source voltage. At assumed .658V same-window weighted mean, input ${f(Q0*V)} J, storage ratio ${f(100*E0/(Q0*V))}%; with assumed 85–90% downstream stage ${f(100*.85*E0/(Q0*V))}–${f(100*.9*E0/(Q0*V))}%. Not measured system efficiency.`,
`Charge ratio would equal energy ratio ONLY at weighted input voltage ${f(Vhi/2)} V (constant ideal C from zero), not reported .658V separate trace.`,
`Recharge window 1.6->2.2V: ${f(Er)} J, ${f(Er/tr*1e6)} uW mean stored increase, ${f(C*(Vhi-Vlo))} C. If .2mA and .658V apply to entire refill, input ${f(Qr*V)} J, conditional storage ratio ${f(100*Er/(Qr*V))}%.`,
`MCU-only 5s episode at 5.2V,21.9mA = ${f(Emcu)} J, ${f(Emcu/tr*1e6)} uW over 23h. Fraction of nominal store decline ${f(100*Emcu/Er)}%; unallocated ${f(Er-Emcu)} J, not measured converter loss. 30 received points in one burst, not 30 evenly spaced successful deadlines.`,
`30 points /23h gives arithmetic average ${f(23*60/30)} min/point; not demonstrated periodic service. For one event per refill, MCU-only energy per 365d at assumed recurrence ${f(Emcu*365*24/23/3600)} Wh; no annual measured yield.`,
`Atlas006 same-source field trace mean ${f(Psoil*1e9)} nW (reported by Atlas, not re-integrated here). At ideal lossless conversion and no other loads, MCU-only 23h burst requires ${f(Emcu/tr/Psoil)} times this mean. At 23h this trace-mean proxy provides ${f(Psoil*tr*1000)} mJ; no source-state transfer or actual field interval claim.`,
`Conditional fresh acetate dose ${f(feed*1000)} mg (15mL at .823g/L); ideal full 8-electron oxidation charge ${f(Qfeed)} C, nominal 6.5h resistor charge ${f(Qres)} C, energy ${f(Eres)} J, ratio ${f(100*Qres/Qfeed)}%. Not Coulombic efficiency because input/output substrate concentration and carryover unmeasured.`,
`Illustrative 27mL ferricyanide capacity upper nominal fill at 16.46g/L and molar mass 329.244g/mol = ${f(.027*16.46/329.244*F)} C; actual filling, reoxidation and material ledger unavailable.`,
`At 15mL per 6.5h static-test cycle, nominal gross electrical yield ${f(Eres/.015/3600)} Wh/L of fresh liquid, not net waste treatment yield. No pump/chemical treatment cost deducted.`,
];
ck(E0,.5*C*Vhi**2);ck(Er,E0-.5*C*Vlo**2);ck(E0/Q0,(C*Vhi/Q0)*(Vhi/2));ck(E0/(Q0*V),E0/Q0/V);ck(Er/tr*tr,Er);ck(Emcu,5.2*.0219*5);ck(Emcu+(Er-Emcu),Er);ck(Psoil*tr*(Emcu/tr/Psoil),Emcu);ck(Qfeed*M/(8*F),feed);ck(Qres*.59,Eres);out.push(`PASS ${n} energy, charge and unit identities.`);return out.join("\n")+"\n";
}
console.log(main().trimEnd());
