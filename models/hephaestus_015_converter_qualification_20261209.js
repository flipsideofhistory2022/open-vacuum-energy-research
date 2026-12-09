function run(log){const mean=.218428999,peak=3.528,conv=.6,gate20=.099360,service=.021;log(`Recorded mean ${mean} uW, peak ${peak} uW, hypothetical converted mean ${(mean*conv).toFixed(9)} uW`);
log(`TI typical cold-start power / recorded mean ${(15/mean).toFixed(6)}, / recorded peak ${(15/peak).toFixed(6)}`);
log(`TI 330 nA at 2.2 V (specified UV shutdown state) ${(.330*2.2).toFixed(6)} uW, ratio to optimistic converted mean ${(.330*2.2/(mean*conv)).toFixed(6)}`);
log(`21 nW service after hypothetical 20 mV gate: residual average ${((gate20-service)*1000).toFixed(6)} nW; equivalent all-overhead current at 2.5 V ${((gate20-service)*1000/2.5).toFixed(6)} nA`);
const r0=2000,v0=Math.sqrt(peak*r0)*.001,rs=2000,E=v0*(1+rs/r0);log(`Illustrative peak measured-load voltage ${(v0*1000).toFixed(6)} mV; assumed Rs=2000 ohm (NOT measured), equivalent open circuit ${(E*1000).toFixed(6)} mV`);
for(const rl of [2,10]){const vin=E*rl/(rs+rl),pin=vin*vin/rl;log(`Illustrative fixed ${rl} ohm input: voltage ${(vin*1000).toFixed(6)} mV, power ${(pin*1e9).toFixed(6)} nW; max Rs for 20mV under this constant Thevenin family ${(rl*(v0-.02)/(.02-v0*rl/r0)).toFixed(6)} ohm`);if(Math.abs(E*vin/rl-pin-(vin/rl)**2*rs)>1e-14)throw Error("energy balance");}log("Two conditional resistive-port energy balance checks passed; not a converter or MFC model fit.");}
run(console.log);
