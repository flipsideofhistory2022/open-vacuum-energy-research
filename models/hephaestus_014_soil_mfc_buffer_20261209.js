function run(csv,log){
 const rows=csv.trim().split(/\r?\n/).slice(1).map(l=>{const x=l.split(",");return{t:Number(x[0]),v:x[1].trim()===""?NaN:Number(x[1])}});
 const start=rows[0].t+172800,end=rows.at(-1).t,R=2000;
 const seg=[];let dur=0,gross=0,maxgap=0;
 for(let i=1;i<rows.length;i++){let a=rows[i-1],b=rows[i];if(b.t<=a.t)throw Error("nonincreasing timestamps");let l=Math.max(a.t,start),h=Math.min(b.t,end);if(h<=l)continue;let dt=b.t-a.t;maxgap=Math.max(maxgap,dt);if(dt>300||!Number.isFinite(a.v)||!Number.isFinite(b.v)||a.v<0||b.v<0)continue;let v=a.v+(b.v-a.v)*(l-a.t)/dt,w=a.v+(b.v-a.v)*(h-a.t)/dt;seg.push({t:l-start,d:h-l,v,w});dur+=h-l;gross+=(h-l)*(v*v+v*w+w*w)/3/R*1e-6;}
 if(dur!==end-start)throw Error("missing coverage: do not impute");
 log(`source rows=${rows.length}; day2+ duration_h=${(dur/3600).toFixed(6)}; maxgap_s=${maxgap}; gross interpolated energy_J=${gross.toFixed(9)}; mean_nW=${(gross/dur*1e9).toFixed(6)}`);
 function calc(eta,p){let c=0,mx=0,mn=0,def=0,peakTime=0,worstStart=0,worstEnd=0;
 for(let {t,d,v,w} of seg){let f=w-v,critical=[0,1];let crossing=(Math.sqrt(p*R*1e6/eta)-v)/f;if(crossing>0&&crossing<1)critical.splice(1,0,crossing);const inc=x=>eta*d/R*1e-6*(v*v*x+v*f*x*x+f*f*x*x*x/3)-p*d*x;
 for(let x of critical){let value=c+inc(x),time=t+d*x;if(value>mx){mx=value;peakTime=time;}if(value<mn)mn=value;if(mx-value>def){def=mx-value;worstStart=peakTime;worstEnd=time;}}
 c+=inc(1);
 }if(Math.abs(c-(eta*gross-p*dur))>1e-10)throw Error("energy identity");
 return{net:c,initial:Math.max(0,-mn),capacity:def,worstStart,worstEnd};
 }
 for(let eta of [.6,1])for(let nW of [21,50,100,150,781]){let p=nW*1e-9,x=calc(eta,p);log(`eta=${eta}, demand_nW=${nW}, net_mJ=${(x.net*1000).toFixed(6)}, min_initial_unbounded_mJ=${(x.initial*1000).toFixed(6)}, full_initial_min_usable_buffer_mJ=${(x.capacity*1000).toFixed(6)}, worst_deficit_h=${((x.worstEnd-x.worstStart)/3600).toFixed(6)}, ideal_C_mF_2_to_3V=${(x.capacity/2.5*1000).toFixed(6)}`);}
 log("All 10 case energy identities passed. Exact continuous extrema only for piecewise-linear voltage; no actual storage/converter tested.");
}
const fs=require('fs'), crypto=require('crypto');
const bytes=fs.readFileSync(process.argv[2]);
const sha=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
if(sha!=='3684dab812971ca729490e76dc8d6bc630a9b070')throw Error('Source blob mismatch');
run(bytes.toString('utf8'),console.log);
