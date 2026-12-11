// MAXWELL-010: observed acquisition regime influence; no raw redistribution.
function analyze(raw){
const ck=(x,m)=>{if(!x)throw Error(m)},lines=raw.trim().split(/\r?\n/),header=lines.shift();ck(header.startsWith("unix_time,V3_voltage,V3_current,V3_power,V0_voltage,V0_current,V0_power"),"header");
const rows=lines.map(l=>{let a=l.split(",");ck(a.length===16,"columns");return a.slice(0,7).map(x=>x.trim()===""?NaN:Number(x))});ck(rows.length===48383&&rows.at(-1)[0]-rows[0][0]===641890,"source dimensions");
const anomaly=rows.map((x,i)=>({x,i})).filter(({x})=>Number.isFinite(x[2])&&Math.abs(x[2]-x[1]/2)>.011);ck(anomaly.length===649,"Mira count");
const lo=anomaly[0].x[0],hi=anomaly.at(-1).x[0];ck(hi-lo===9566,"Mira span");
const fresh=()=>({intervals:0,seconds:0,recorded3_J:0,recorded0_J:0,vi3_J:0,vi0_J:0,nominal3_J:0,nominal0_J:0,abs_endpoint_delta3_J:0,abs_endpoint_delta0_J:0});
function add(o,u,v,dt){o.intervals++;o.seconds+=dt;for(let [k,j] of [["3",1],["0",4]]){let pr=x=>x[j+2],vi=x=>x[j]*x[j+1]/1000,nom=x=>x[j]**2/2000;for(let [name,f] of [["recorded",pr],["vi",vi],["nominal",nom]])o[name+k+"_J"]+=dt*(f(u)+f(v))/2e6;o["abs_endpoint_delta"+k+"_J"]+=dt*(Math.abs(pr(u)-nom(u))+Math.abs(pr(v)-nom(v)))/2e6;}}
let cases=[];for(let cap of [30,120,300]){const all=fresh(),inside=fresh(),cross=fresh(),outside=fresh(),excluded=fresh();for(let i=1;i<rows.length;i++){let u=rows[i-1],v=rows[i],dt=v[0]-u[0];ck(dt>0,"chronology");if(dt>cap||!u.every(Number.isFinite)||!v.every(Number.isFinite))continue;add(all,u,v,dt);let inU=u[0]>=lo&&u[0]<=hi,inV=v[0]>=lo&&v[0]<=hi;if(inU&&inV)add(inside,u,v,dt);else if(inU||inV||u[0]<lo&&v[0]>hi)add(cross,u,v,dt);else add(outside,u,v,dt);if(inU||inV||u[0]<lo&&v[0]>hi)add(excluded,u,v,dt);}
for(let k of Object.keys(all))ck(Math.abs(all[k]-inside[k]-cross[k]-outside[k])<1e-8,"partition "+k);
for(let k of Object.keys(all))ck(Math.abs(excluded[k]-inside[k]-cross[k])<1e-8,"exclusion "+k);
for(let v of [all,inside,cross,outside,excluded]){for(let k of ["3","0"])ck(Math.abs(v["recorded"+k+"_J"]-v["nominal"+k+"_J"])<=v["abs_endpoint_delta"+k+"_J"]+1e-10,"triangle");v.ratio=v.recorded0_J>0?v.recorded3_J/v.recorded0_J:null;v.mean3_uW=v.seconds>0?v.recorded3_J*1e6/v.seconds:null;}
cases.push({cap_s:cap,all,inside,cross,outside,excluded,excluded_time_fraction:excluded.seconds/all.seconds,excluded_energy_fraction:excluded.recorded3_J/all.recorded3_J,nominal_difference_fraction:(all.nominal3_J-all.recorded3_J)/all.recorded3_J});}
ck(Math.abs(cases[1].all.recorded3_J-3.0191502129634764)<1e-9&&Math.abs(cases[1].all.recorded0_J-.037805738932329504)<1e-9,"Talos baseline");
return {experiment:"MAXWELL-010",status:"PASS",source_blob:"3684dab812971ca729490e76dc8d6bc630a9b070",rows:rows.length,anomaly_count:anomaly.length,window_start_unix:lo,window_end_unix:hi,cases};
}
const fs=require('node:fs'),crypto=require('node:crypto');
const bytes=fs.readFileSync(process.argv[2]);
if(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!=='3684dab812971ca729490e76dc8d6bc630a9b070')throw Error('input blob mismatch');
console.log(JSON.stringify(analyze(bytes.toString('utf8')),null,2));
