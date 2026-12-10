// VULCAN-035: use the original author CSV, not redistributed.
// git -C On-Site-Environmental-Electrical-Measurements-PV cat-file blob 2d8db4ff56f4ca842a290ff04cce834eebbde856 > med.csv
// node models/vulcan_035_pv_temperature_association_20261210.js med.csv
function analyze(raw){
 const lines=raw.trim().split(/\r?\n/),header=lines.shift().split(",").map(s=>s.trim()),rows=lines.map(l=>l.split(",").map(Number));
 if(header.join(",")!=="luxes,temp,hum,curr,volt,power,dd,hh,mm"||rows.length!==4065||rows.some(r=>r.length!==9||r.some(v=>!Number.isFinite(v))))throw Error("source shape");
 const avg=a=>a.reduce((s,v)=>s+v,0)/a.length;
 function slope(a){if(a.length<2)return null;const t=avg(a.map(r=>r[1])),p=avg(a.map(r=>r[5]));let xx=0,xy=0;for(const r of a){xx+=(r[1]-t)**2;xy+=(r[1]-t)*(r[5]-p)}return {n:a.length,tempMin:Math.min(...a.map(r=>r[1])),tempMax:Math.max(...a.map(r=>r[1])),meanPowerW:p,tempSlopeWperK:xx?xy/xx:null,xx,xy}}
 const day=rows.filter(r=>r[0]>=10000&&r[0]<80000);
 const bands=[[10000,20000],[20000,30000],[30000,40000],[40000,50000],[50000,60000],[60000,70000],[70000,80000]].map(([lo,hi])=>({lo,hi,...slope(day.filter(r=>r[0]>=lo&&r[0]<hi))}));
 function within(width,byDay){const map=new Map();for(const r of day){const key=(byDay?r[6]+":":"")+Math.floor(r[0]/width);if(!map.has(key))map.set(key,[]);map.get(key).push(r)}const g=[...map.values()].map(slope).filter(v=>v&&v.xx>0);const xx=g.reduce((a,b)=>a+b.xx,0),xy=g.reduce((a,b)=>a+b.xy,0);return {width,byDay,groups:g.length,rows:g.reduce((a,b)=>a+b.n,0),slopeWperK:xy/xx}}
 return {rawRows:rows.length,raw:slope(rows),daylightSubset:slope(day),bands,within:[10000,5000,2000].flatMap(w=>[within(w,false),within(w,true)]),limits:"Structure temperature; lux not irradiance; observational conditional associations; serially correlated rows; no uncertainty or causal coefficient."}
}
const fs=require('node:fs'),crypto=require('node:crypto');const b=fs.readFileSync(process.argv[2]);if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!=='2d8db4ff56f4ca842a290ff04cce834eebbde856')throw Error('blob mismatch');console.log(JSON.stringify(analyze(b.toString('utf8')),null,2));
