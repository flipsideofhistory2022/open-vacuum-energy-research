// MAXWELL-011: constant load resistance feasibility, original CSV not redistributed.
function analyze(raw){
 const check=(b,m)=>{if(!b)throw Error(m)},lines=raw.trim().split(/\r?\n/);check(lines.shift().startsWith("unix_time,V3_voltage,V3_current,V3_power"),"header");
 const rows=lines.map((l,i)=>{let a=l.split(",");check(a.length===16,"width");return {row:i+2,t:Number(a[0]),v:Number(a[1]),i:Number(a[2]),p:Number(a[3])}});check(rows.length===48383,"count");
 const valid=rows.filter(r=>[r.v,r.i,r.p].every(Number.isFinite)),bad=valid.filter(r=>Math.abs(r.i-r.v/2)>.011);
 check(bad.length===649&&bad[0].row===6360&&bad.at(-1).row===7092,"Mira window");
 const w=valid.filter(r=>r.row>=6360&&r.row<=7092);
 const dv=5.011,di=1.011;
 const ints=w.map(r=>{check(r.v>dv&&r.i>di,"positive intervals");return {...r,lo:(r.v-dv)/(r.i+di),hi:(r.v+dv)/(r.i-di)}});
 let low=ints.reduce((a,b)=>b.lo>a.lo?b:a),high=ints.reduce((a,b)=>b.hi<a.hi?b:a);
 const fits=(R,s=0)=>w.filter(r=>Math.abs(r.i-r.v/R)<=di+dv/R+s+1e-12).length;
 const nominal=fits(2),candidates=[...new Set(ints.flatMap(r=>[r.lo,r.hi]))].sort((a,b)=>a-b);
 let best={n:0,R:null};for(const R of candidates){let n=fits(R);if(n>best.n)best={n,R};}
 const slack=G=>{let plus=-Infinity,minus=-Infinity;for(const r of w){plus=Math.max(plus,r.i-di-G*(r.v+dv));minus=Math.max(minus,G*(r.v-dv)-r.i-di);}return {plus,minus,max:Math.max(0,plus,minus)}};
 let l=0,h=2;check(slack(l).plus>slack(l).minus&&slack(h).plus<slack(h).minus,"bracket");
 for(let k=0;k<90;k++){let m=(l+h)/2;if(slack(m).plus>slack(m).minus)l=m;else h=m;}
 let G=(l+h)/2,s=slack(G);
 const p=w.reduce((a,b)=>b.i-di-G*(b.v+dv)>a.i-di-G*(a.v+dv)?b:a),m=w.reduce((a,b)=>G*(b.v-dv)-b.i-di>G*(a.v-dv)-a.i-di?b:a);
 check(Math.abs(s.plus-s.minus)<1e-10&&fits(1/G,s.max)===w.length,"slack fit");
 check(low.lo>high.hi&&nominal===690,"nominal and empty");
 const Gpair=(p.i+m.i)/(p.v+m.v),spair=p.i-di-Gpair*(p.v+dv);
 check(Math.abs(Gpair-G)<1e-12&&Math.abs(spair-s.max)<1e-10,"active pair bound");
 return {status:"PASS",row_count:rows.length,window_count:w.length,anomaly_count:bad.length,rounding_half_widths:{mV:dv,uA:di},nominal_compatible:nominal,intersection:{lower_kohm:low.lo,upper_kohm:high.hi,lower_witness:low,upper_witness:high},best_consensus:best,min_additional_current_slack:{uA:s.max,R_kohm:1/G,positive_witness:p,negative_witness:m,nominal_slack_uA:slack(.5).max},controls:{exact_R_2_accepts_boundary:Math.abs(40-80/2)<=di+dv/2,disjoint_pair:low.lo>high.hi}};
}
const fs=require('node:fs'),crypto=require('node:crypto');
const raw=fs.readFileSync(process.argv[2]);
const blob=crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');if(blob!=='3684dab812971ca729490e76dc8d6bc630a9b070')throw Error('Input blob mismatch');
console.log(JSON.stringify({experiment:'MAXWELL-011',source_blob:blob,node:process.version,...analyze(raw.toString('utf8'))},null,2));
