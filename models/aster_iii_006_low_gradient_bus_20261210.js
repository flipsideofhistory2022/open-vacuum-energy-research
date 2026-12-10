function main(){
const rows=[[136,5380,20.7,3.4,99.5,.85,1.24,.21],[169,5448,26.1,3.9,155.6,1.32,2.50,.34],[194,5512,31.7,4.5,207.5,1.76,4.47,.48],[226,5560,37.7,5.1,284,2.41,7.34,.66],[254,5622,43.7,5.7,362.7,3.08,11.2,.84]];
const f=x=>x.toFixed(6),area=2*.04**2,evt=.16,lines=["ASTER-III-006: Table 6 reported electrical powers; conditional energy/service and incremental resistance budgets.","I_A | deltaT_K | TEG_mW | converter_mW | conversion_pct | converter_difference_mW | J_per_hour | event_equiv_per_hour | whole_events_per_hour | max_incremental_R_nOhm | face_density_W_m2 | fraction_gradient_pct"];
let n=0;const ck=(x,y,t=1e-9)=>{if(Math.abs(x-y)>t)throw Error(`check ${x} vs ${y}`);n++};
for(const [i,r,da,dt,joule,local,p,b] of rows){
const fraction=b/p,loss=p-b,J=b*3.6,R=b*1e-3/i**2,events=J/evt;
lines.push([i,dt,p,b,f(100*fraction),f(loss),f(J),f(events),Math.floor(events),f(R*1e9),f(b*1e-3/area),f(100*dt/da)].join(" | "));
ck(b+loss,p);ck(R*i*i,b*1e-3);ck(i*i*r*1e-6,joule,.11);ck(Math.floor(events)*evt+J-Math.floor(events)*evt,J);
}
const a=.008014,b=.7995,c=-.1176,im=b/(2*a),pm=-a*im*im+b*im+c;
lines.push(`Table4 V/I at MPP ${f(.4/.05039)} ohm vs printed 6 ohm; Voc/Isc ${f(.79/.09956)} ohm; reported product ${f(.4*.05039*1000)} mW; quadratic vertex I ${f(im)} mA P ${f(pm)} mW, versus table 50.39mA/20.25mW`);
lines.push(`at highest row, local area proxy 3.08W, computed system percentage ${f(.00084/3.08*100)}%; one-metre conductor heat ratio ${f(.00084/362.7*1e6)} ppm; neither measured module efficiency nor incremental grid saving.`);
lines.push(`at highest row, constant output 1h ${f(.84*3.6)} J; minimum .16J event period ${f(.16/.00084)} s, no other overhead; additional 100uW continuous demand => ${f((.00084-.0001)*3600/.16)} event-equivalents/hour.`);
lines.push(`idealized fixed terminal source .79V, resistance .79/.09956 ohm, max power ${f(.79*.09956/4*1000)} mW; distinct 9.9K experiment, not comparable to 5.7K loaded converter row.`);
ck(.4/.05039*.05039,.4);ck(.79/.09956*.09956,.79);ck(-2*a*im+b,0);ck(.84/.0032*.001,.2625);
lines.push(`PASS ${n} arithmetic and ledger identities; no raw instrument data or calibrated uncertainty.`);
return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
