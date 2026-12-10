function main(){
const B=57,P=.005,T=450*24,Psrc=[.01,.02],bits=1000,rate=600,tx=2,e=bits/rate*tx,Wh_tx=e*450/3600,Wh_base=P*T,f=x=>x.toFixed(6),slots=90*24;
const lines=["ASTER-III-014: marine field report summaries and conditional comparator; no new physical measurements.",
`Nominal battery-only capacity at constant 5mW: ${f(B/P/24)} days; 450d continuous base demand ${f(Wh_base)} Wh, ${f(100*Wh_base/B)}% of nominal capacity. No usable energy, calendar or pulse qualification.`,
`At 450d nominal battery energy divided by duration = ${f(B/T*1000)}mW; residual mean headroom ${f((B/T-P)*1000)}mW before all other loads/losses.`,
`Illustrative daily 1000-bit payload at 600bit/s and 2W = ${f(e)}J; 450 transmissions ${f(Wh_tx)}Wh. Base+payload-only ${f(Wh_base+Wh_tx)}Wh, remaining nominal ${f(B-Wh_base-Wh_tx)}Wh; required usable fraction ${f(100*(Wh_base+Wh_tx)/B)}%. Excludes modem startup/handshake/retries/listen, storage losses and receiver/vessel costs; actual transmissions infrequent, not daily.`,
`Conditional 10–20mW source over 450d = ${Psrc.map(x=>f(x*T)).join("–")}Wh gross; base plus hypothetical daily payload needs effective capture >= ${Psrc.map(x=>f(100*(P+e/86400)/x)).join(" / ")}% respectively if source unchanged. Reported capability is not a time-integrated field record.`,
`57Wh stored reserve can sustain 5mW for 475d ideally, so duration ALONE does not prove an energy-neutral MFC. Repeated maintained state and actual signed harvest are separate evidence. Nominal 100F at 2V stores ${f(.5*100*2**2)}J total, not usable voltage-window energy.`,
`90d nominal hourly slots ${slots}; 2031 temperature observations => ${f(100*2031/slots)}% count ratio, ${slots-2031} absent from count; 2033 conductivity/oxygen => ${f(100*2033/slots)}%, ${slots-2033} absent. No receiver deadlines, duplicates or acquisition-failure attribution from aggregates.`,
`Temperature means BeOb1 minus cabled comparator ${f(4.9719-5.0295)}C; BeOb2 minus comparator ${f(4.9674-5.0295)}C. Conductivity mean difference ${f(3.2661-3.2963)}S/m. Different locations and sample coverage, not calibrated instrument bias.`,
`Nominal source power divided by footprint ${Psrc.map(x=>f(x/.28*1000)).join("–")}mW/m2; not normalized to active anode area, fuel inventory or transferable terrestrial yield.`,
];
let n=0;const ck=(x,y)=>{if(Math.abs(x-y)>1e-10*Math.max(1,Math.abs(y)))throw Error("identity");n++};
ck(B/P/24*24*P,B);ck(Wh_base/T,P);ck(e*rate/bits,tx);ck(Wh_tx*3600/450,e);ck((Wh_base+Wh_tx)/T,P+e/86400);ck((B-Wh_base-Wh_tx)+Wh_base+Wh_tx,B);ck((slots-2031)+2031,slots);ck((slots-2033)+2033,slots);ck((4.9719-5.0295)+5.0295,4.9719);lines.push(`PASS ${n} arithmetic identities. No device qualification implied.`);return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
