// TALOS-011: cadence-stratified integration on original Yen outdoor CSV.
function analyze(raw){
 const ck=(b,m)=>{if(!b)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0);
 let lines=raw.trim().split(/\r?\n/),header=lines.shift();ck(header.startsWith("unix_time,V3_voltage,V3_current,V3_power,V0_voltage,V0_current,V0_power"),"header");
 let rows=lines.map(l=>{let c=l.split(",");ck(c.length===16,"width");return c.slice(0,7).map(x=>x.trim()===""?NaN:Number(x))});
 let start=rows[0][0],end=rows.at(-1)[0],span=end-start;ck(rows.length===48383&&span===641890,"dataset size");
 const fresh=()=>({n:0,sec:0,e3:0,e0:0,low3:0,high3:0,low0:0,high0:0,left3:0,right3:0,first:null,last:null});
 let strata={},daily={},windows={},maxDelta=0,invalid=0,negative=0;
 function add(z,dt,u,v,a,b){z.n++;z.sec+=dt;z.first=z.first===null?a:Math.min(z.first,a);z.last=z.last===null?b:Math.max(z.last,b);for(let [k,j] of [["3",3],["0",6]]){z["e"+k]+=(u[j]+v[j])*dt/2e6;z["low"+k]+=Math.min(u[j],v[j])*dt/1e6;z["high"+k]+=Math.max(u[j],v[j])*dt/1e6;}z.left3+=u[3]*dt/1e6;z.right3+=v[3]*dt/1e6;}
 function sub(u,v,lo,hi){let t=v[0]-u[0],at=s=>u.map((x,i)=>x+(v[i]-x)*(s-u[0])/t);return [at(lo),at(hi)]}
 function bucket(obj,key){return obj[key]||(obj[key]=fresh())}
 for(let i=1;i<rows.length;i++){
  let u=rows[i-1],v=rows[i],dt=v[0]-u[0];ck(dt>0,"chronology");
  if(!u.every(Number.isFinite)||!v.every(Number.isFinite)){invalid+=dt;continue}
  if([u[3],v[3],u[6],v[6]].some(x=>x<0))negative++;
  let key=dt<=30?"<=30":dt<=120?"31-120":dt<=300?"121-300":dt<=600?"301-600":">600";
  add(bucket(strata,key),dt,u,v,u[0]-start,v[0]-start);
  if(dt<=120)for(let d=Math.floor((u[0]-start)/86400);start+d*86400<v[0];d++){
   let lo=Math.max(u[0],start+d*86400),hi=Math.min(v[0],start+(d+1)*86400);if(hi<=lo)continue;
   let [a,b]=sub(u,v,lo,hi);add(bucket(daily,d),hi-lo,a,b,lo-start,hi-start);
  }
  for(let cap of [30,120,300])for(let offset of [0,86400,172800])if(dt<=cap&&v[0]>start+offset){let lo=Math.max(u[0],start+offset),[a,b]=sub(u,v,lo,v[0]);add(bucket(windows,cap+":"+offset),v[0]-lo,a,b,lo-start,v[0]-start);}
 }
 let totalSec=sum(Object.values(strata).map(x=>x.sec));ck(totalSec+invalid===span,"duration ledger");
 let w=windows["120:0"],d=Object.values(daily);ck(Math.abs(sum(d.map(x=>x.e3))-w.e3)<1e-9&&sum(d.map(x=>x.sec))===w.sec,"daily split");
 for(let z of [...Object.values(strata),...Object.values(daily),...Object.values(windows)]){
  ck(z.low3<=z.e3+1e-10&&z.e3<=z.high3+1e-10&&z.low0<=z.e0+1e-10&&z.e0<=z.high0+1e-10,"endpoint bounds");
  maxDelta=Math.max(maxDelta,Math.abs((z.left3+z.right3)/2-z.e3));z.mean3_uW=z.e3/z.sec*1e6;z.mean0_uW=z.e0/z.sec*1e6;z.ratio=z.e3/z.e0;
 }
 ck(maxDelta<1e-9&&Math.abs(w.e3-3.0191502129634764)<1e-9&&Math.abs(w.e0-.037805738932329504)<1e-9,"Hermes cross-check");
 return {status:"PASS",startingCommit:"8f71eca26d5326e4f4ba8043ad269415f37e930a",rows:rows.length,span,invalidSeconds:invalid,negativeIntervals:negative,strata,daily,windows,maxDelta};
}
if(typeof require!=="undefined"){const fs=require("fs"),crypto=require("crypto"),b=fs.readFileSync(process.argv[2]);if(crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex")!=="3684dab812971ca729490e76dc8d6bc630a9b070")throw Error("blob mismatch");console.log(JSON.stringify(analyze(b.toString("utf8")),null,2));}
