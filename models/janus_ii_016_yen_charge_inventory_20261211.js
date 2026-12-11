function run(raw){
 const lines=raw.trimEnd().split(/\r?\n/),header=lines.shift(),F=96485.33212,Vstart=.610;
 if(!header.startsWith("unix_time,V3_voltage,V3_current,V3_power,V0_voltage,V0_current,V0_power")||lines.length!==48383)throw Error("input");
 const rows=lines.map(s=>s.split(",").slice(0,7).map(v=>v.trim()===""?NaN:Number(v)));const t0=rows[0][0];
 const windows=[{label:"first24h",a:0,b:86400},{label:"24to48h",a:86400,b:172800},{label:"post48h",a:172800,b:Infinity},{label:"all",a:0,b:Infinity}];
 const output=[];
 for(const cap of [30,120,300,600]){
 const sums=windows.map(w=>({...w,seconds:0,chargeC:0,nominalChargeC:0,workJ:0,controlChargeC:0,controlWorkJ:0,intervals:0}));
 let maxRise={mV:0},maxPostRise={mV:0},rises20=0,post20=0,neg=0;
 for(let j=1;j<rows.length;j++){const a=rows[j-1],b=rows[j],dt=b[0]-a[0];if(dt<=0)throw Error("clock");if(dt>cap||!a.every(Number.isFinite)||!b.every(Number.isFinite))continue;
 const ta=a[0]-t0,tb=b[0]-t0;
 if(a[2]<0||b[2]<0)neg++;
 const d=b[1]-a[1];if(d>=20)rises20++;if(d>maxRise.mV)maxRise={mV:d,from:a[1],to:b[1],dt,relativeHour:ta/3600,sourceRows:[j,j+1]};
 if(ta>=172800){if(d>=20)post20++;if(d>maxPostRise.mV)maxPostRise={mV:d,from:a[1],to:b[1],dt,relativeHour:ta/3600,sourceRows:[j,j+1]};}
 for(const s of sums){const l=Math.max(ta,s.a),h=Math.min(tb,s.b);if(h<=l)continue;const t=(h-l),v=k=>a[k]+(b[k]-a[k])*(l-ta)/dt,w=k=>a[k]+(b[k]-a[k])*(h-ta)/dt,integ=k=>t*(v(k)+w(k))*.5;
 s.seconds+=t;s.chargeC+=integ(2)*1e-6;s.nominalChargeC+=integ(1)*.5e-6;s.workJ+=integ(3)*1e-6;s.controlChargeC+=integ(5)*1e-6;s.controlWorkJ+=integ(6)*1e-6;s.intervals++;
 }}
 const total=sums[3];for(const k of ["seconds","chargeC","nominalChargeC","workJ","controlChargeC","controlWorkJ"]){if(Math.abs(sums.slice(0,3).reduce((a,b)=>a+b[k],0)-total[k])>1e-7)throw Error("partition "+k);}
 output.push({cap,windows:sums.map(({a,b,...s})=>({...s,meanCurrent_uA:s.chargeC/s.seconds*1e6,chargeWeightedVoltage_V:s.workJ/s.chargeC,electronEquivalent_umol:s.chargeC/F*1e6,oxygenEquivalent_mg:s.chargeC/F*8*1000,capacitanceForCharge_F:s.chargeC/Vstart,capacitanceForWork_F:2*s.workJ/Vstart**2})),maxRise,maxPostRise,rises20,post20,negativeEndpointIntervals:neg});
 }
 if(Math.abs(output[1].windows[3].workJ-3.0191502129634764)>1e-8)throw Error("reference crosscheck");
 return JSON.stringify({datasetRows:rows.length,initialVoltage_V:Vstart,windows:output,checks:"PASS partition closure, time order, header/count and prior 120s recorded-work cross-check; inventory values conditional on interpolation and model."},null,2)+"\n";
}
const fs=require("node:fs"),crypto=require("node:crypto");const b=fs.readFileSync(process.argv[2]);const hash=crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");if(hash!=="3684dab812971ca729490e76dc8d6bc630a9b070")throw Error("Git blob hash mismatch");process.stdout.write(run(b.toString("utf8")));
