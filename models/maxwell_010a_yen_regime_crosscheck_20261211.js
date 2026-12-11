// Supplemental MAXWELL-010A: separate implementation, same physical dataset.
function crosscheck(raw,baseline){
 const ck=(v,m)=>{if(!v)throw Error(m)}, lines=raw.trim().split(/\r?\n/);
 ck(lines.shift().startsWith("unix_time,V3_voltage,V3_current,V3_power,V0_voltage,V0_current,V0_power"),"header");
 const rows=lines.map((l,i)=>{let c=l.split(",");ck(c.length===16,"width");return {row:i+2,x:c.slice(0,7).map(v=>v.trim()===""?NaN:Number(v))}});
 ck(rows.length===48383&&rows.at(-1).x[0]-rows[0].x[0]===641890,"dataset");
 const anomalies=rows.filter(r=>r.x.slice(1,4).every(Number.isFinite)&&Math.abs(r.x[2]-r.x[1]/2)>.011);
 const lo=anomalies[0].row,hi=anomalies.at(-1).row;
 ck(anomalies.length===649&&lo===6360&&hi===7092,"Mira window");
 const keys=["recorded3_J","recorded0_J","nominal3_J","nominal0_J","abs_endpoint_delta3_J","abs_endpoint_delta0_J"];
 const fresh=()=>({intervals:0,seconds:0,...Object.fromEntries(keys.map(k=>[k,0]))});
 const start=rows[0].x[0],windows={};let maxDifference=0;
 const vec=r=>[r.x[3],r.x[6],r.x[1]**2/2000,r.x[4]**2/2000,Math.abs(r.x[3]-r.x[1]**2/2000),Math.abs(r.x[6]-r.x[4]**2/2000)];
 for(const cap of [30,120,300])for(const offset of [0,172800]){
  const w={outside:fresh(),inside:fresh(),cross:fresh(),all:fresh(),excluded:fresh()};
  for(let i=1;i<rows.length;i++){
   const a=rows[i-1],b=rows[i],dt=b.x[0]-a.x[0];
   ck(dt>0,"chronology");
   if(dt>cap||!a.x.every(Number.isFinite)||!b.x.every(Number.isFinite)||b.x[0]<=start+offset)continue;
   const ia=a.row>=lo&&a.row<=hi,ib=b.row>=lo&&b.row<=hi;
   const t0=Math.max(a.x[0],start+offset),len=b.x[0]-t0,f=(t0-a.x[0])/dt,u=vec(a),v=vec(b);
   const vals=u.map((x,j)=>(x+(v[j]-x)*f+v[j])*len/2e6);
   for(const name of ["all",ia&&ib?"inside":ia||ib?"cross":"outside",...(ia||ib?["excluded"]:[])]){
    const z=w[name];z.intervals++;z.seconds+=len;keys.forEach((k,j)=>z[k]+=vals[j]);
   }
  }
  for(const k of ["intervals","seconds",...keys]){
   ck(Math.abs(w.all[k]-w.outside[k]-w.inside[k]-w.cross[k])<1e-8,"partition");
   ck(Math.abs(w.excluded[k]-w.inside[k]-w.cross[k])<1e-8,"excluded partition");
  }
  for(const z of Object.values(w))for(const cell of ["3","0"])ck(Math.abs(z["recorded"+cell+"_J"]-z["nominal"+cell+"_J"])<=z["abs_endpoint_delta"+cell+"_J"]+1e-10,"triangle");
  if(offset===0){
   const r=baseline.cases.find(x=>x.cap_s===cap);
   for(const g of Object.keys(w))for(const k of ["intervals","seconds",...keys]){
    let delta=Math.abs(w[g][k]-r[g][k]);maxDifference=Math.max(maxDifference,delta);ck(delta<1e-9,"canonical comparison");
   }
  }else ck(w.excluded.seconds===0,"late disjoint");
  w.mean3_uW=w.all.recorded3_J*1e6/w.all.seconds;
  w.excluded_energy_fraction=w.excluded.recorded3_J/w.all.recorded3_J;
  windows[cap+":"+offset]=w;
 }
 const z=windows["120:172800"];
 ck(z.all.seconds===468612&&Math.abs(z.all.recorded3_J-.10279005613110369)<1e-9,"Talos late");
 return {status:"PASS",rows:rows.length,anomalies:anomalies.length,window:[lo,hi],max_canonical_field_difference:maxDifference,windows};
}
const fs=require('node:fs'),crypto=require('node:crypto');
const check=(bytes,pin)=>{const blob=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(blob!==pin)throw Error('input blob mismatch: '+blob);};
const raw=fs.readFileSync(process.argv[2]),base=fs.readFileSync(process.argv[3]||'OVER-LAB/results/MAXWELL-010-local.json');check(raw,'3684dab812971ca729490e76dc8d6bc630a9b070');check(base,'f6a38cfda29dcd3e4ef0da918bb85f3040a5f4c1');console.log(JSON.stringify(crosscheck(raw.toString('utf8'),JSON.parse(base)),null,2));
