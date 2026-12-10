function main(){
 const P=218.428999275641e-9,T=469090,E=P*T,ion=5.5e-9,load=3.9e-9,eta=.705,tx=2.4e-9,fs=10,evt=8e-6,interval=600,clock=21e-9,temp=60e-9,conv=.55e-9,f=x=>x.toFixed(6);
 const sums=(.406+.780+2.4+.140+.140)*1e-9;
 const out=["ASTER-III-011: conditional node-side service requirements; no new source trace or hardware measurement.",
 `Wang 2018 indexed abstract: 5.5nW reported total at 10S/s, average energy/sample ${f(ion/fs*1e9)} nJ, radio average energy/sample ${f(tx/fs*1e9)} nJ; 10bits per sample implies ${f(tx/(fs*10)*1e12)} pJ/bit, NOT packet-level data/receiver guarantee.`,
 `Sum individually rounded regulated load figures ${f(sums*1e9)} nW vs 3.9nW rounded; .705 conversion implies ${f(load/eta*1e9)} nW at upstream rail (includes converter losses, do not add .485nW twice). 5.5nW is BATTERY-side demand, not a low-voltage harvesting start-up qualification.`,
 `Atlas006 reported field mean ${f(P*1e9)}nW, stored/restored ideal available over 469090s ${f(E)}J (prior report, not re-integration). Necessary mean source-to-battery-rail fraction for 5.5nW alone ${f(100*ion/P)}%; for 60nW sensing block alone ${f(100*temp/P)}%. Different loads and resources; not demonstrated compatibility.`,
 `Wang nominal 1.8V supply would draw ${f(ion/1.8*1e9)}nA average. 5.5nW x365d ${f(ion*8760*1000)}mWh; ideal 10-year same constant load ${f(ion*87600*1000)}mWh, not battery lifetime (calendar, voltage, pulse, package leakage excluded).`,
 `At illustrative .6 capture of recorded resistor mean, budget ${f(.6*P*1e9)}nW; after 5.5nW battery-side node ${f((.6*P-ion)*1e9)}nW for unaccounted demands. This assumes unchanged source output; no measured conversion at nW.`,
 `NTT 2012 abstract 8uJ stored capacitor energy per reported 36-bit ID event at 3m: ${f(evt/36*1e9)}nJ per transmitted bit on charged-energy basis (not actual integrated discharge or TX-only metric). 36 all-one symbols x10nJ=${f(36*10e-9*1e6)}uJ, cannot replace event budget.`,
 `If 8uJ allocated to each event every 600s, event-energy mean ${f(evt/interval*1e9)}nW; plus illustrative independent 21nW clock and .7nW sensing block gives ${f((evt/interval+clock+.7e-9)*1e9)}nW. Necessary capture fraction ${f(100*(evt/interval+clock+.7e-9)/P)}%; not the demonstrated event-driven architecture or actual periodic sensor.`,
 `Arkansas sensor 60nW x9.2ms = ${f(temp*.0092*1e9)}nJ close to reported .55nJ/conversion; assuming 1 read/600s, conversion energy mean ${f(conv/interval*1e12)}pW, excludes wake, idle and entire RF-powered node.`,
 `Prior Janus031 reported 135uJ MCU sequence/600s = ${f(135e-6/600*1e9)}nW before idle, higher than field gross ${f(P*1e9)}nW; no claim of equivalent payload, accuracy or link.`
 ];
 let n=0;const ck=(a,b)=>{if(Math.abs(a-b)>1e-11*Math.max(1,Math.abs(b)))throw Error("identity");n++};
 ck(P*T,E);ck(ion/fs*fs,ion);ck(load/eta*eta,load);ck(ion/P*P,ion);ck(temp/P*P,temp);ck(ion/1.8*1.8,ion);ck(evt/interval*interval,evt);ck(conv/interval*interval,conv);ck(ion+(.6*P-ion),.6*P);out.push(`PASS ${n} identities.`);return out.join("\n")+"\n";
}
console.log(main().trimEnd());
