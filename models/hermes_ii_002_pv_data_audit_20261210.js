// HERMES-II-002. Original datasets are not redistributed.
// Node replay: git clone https://github.com/gmarxcc/On-Site-Environmental-Electrical-Measurements-PV.git
// git -C On-Site-Environmental-Electrical-Measurements-PV cat-file blob 2d8db4ff56f4ca842a290ff04cce834eebbde856 > med.csv
// git -C On-Site-Environmental-Electrical-Measurements-PV cat-file blob fb32287ee2ba94aca97440d263ece7d9bf96d7c5 > med_discri.csv
// node models/hermes_ii_002_pv_data_audit_20261210.js med.csv med_discri.csv
const fs=require('node:fs'),crypto=require('node:crypto');
function audit(raw,filtered){
 const parse=s=>{let lines=s.trim().split(/\r?\n/);let header=lines.shift().split(",").map(x=>x.trim());let rows=lines.map(l=>l.split(",").map(x=>x.trim()===""?NaN:Number(x)));if(rows.some(r=>r.length!==9||r.some(x=>!Number.isFinite(x))))throw Error("invalid row");return {header,rows}};
 const A=parse(raw),B=parse(filtered),sum=a=>a.reduce((x,y)=>x+y,0),mean=a=>sum(a)/a.length;
 let transitions=[],gaps={},valid=[],broken=[],pErr=A.rows.map(r=>r[5]-r[3]*r[4]); 
 for(let k=1;k<A.rows.length;k++){let a=A.rows[k-1],b=A.rows[k];let d=a[6]===b[6]?0:a[6]===b[6]+1||a[6]===1&&b[6]>=28?1:null;if(a[6]!==b[6])transitions.push([a[6],b[6]]);let dt=d===null?null:1440*d+60*(a[7]-b[7])+a[8]-b[8];gaps[String(dt)]=(gaps[String(dt)]||0)+1;if(dt===5)valid.push([a,b]);else broken.push({row:k+2,dt});}
 let key=r=>r.join(","), set=new Set(B.rows.map(key)), rawset=new Set(A.rows.map(key)), kept=A.rows.filter(r=>set.has(key(r))),dropped=A.rows.filter(r=>!set.has(key(r)));
 let result={rawRows:A.rows.length,filteredRows:B.rows.length,rawHeader:A.header,filteredHeader:B.header,uniqueRaw:rawset.size,uniqueFiltered:set.size,filteredNotExactRaw:B.rows.filter(r=>!rawset.has(key(r))).length,exactKept:kept.length,dropped:dropped.length,dayTransitions:transitions,intervalCounts:gaps,non5min:broken.slice(0,20),validCoverageHours:valid.length/12,validIntervalWh:sum(valid.map(([a,b])=>(a[5]+b[5])/24)),validIntervalProductWh:sum(valid.map(([a,b])=>(a[3]*a[4]+b[3]*b[4])/24)),meanRawReportedW:mean(A.rows.map(r=>r[5])),meanFilteredReportedW:mean(B.rows.map(r=>r[5])),meanDroppedW:dropped.length?mean(dropped.map(r=>r[5])):null,rawZeroPower:A.rows.filter(r=>r[5]===0).length,rawNegativePower:A.rows.filter(r=>r[5]<0).length,filteredZeroPower:B.rows.filter(r=>r[5]===0).length,rawMeanVI:mean(A.rows.map(r=>r[3]*r[4])),rawProductMeans:mean(A.rows.map(r=>r[3]))*mean(A.rows.map(r=>r[4])),maxAbsPowerResidual:Math.max(...pErr.map(Math.abs)),meanAbsPowerResidual:mean(pErr.map(Math.abs)),peakW:Math.max(...A.rows.map(r=>r[5]))};
 result.filteredIncreasePct=100*(result.meanFilteredReportedW/result.meanRawReportedW-1);
 result.separateMeansUnderestimatePct=100*(1-result.rawProductMeans/result.rawMeanVI);
 result.covarianceW=result.rawMeanVI-result.rawProductMeans;
 return result;
}
const expected=["2d8db4ff56f4ca842a290ff04cce834eebbde856","fb32287ee2ba94aca97440d263ece7d9bf96d7c5"];
const files=process.argv.slice(2).map(p=>fs.readFileSync(p));
if(files.length!==2)throw Error('Provide raw and filtered CSV');
const digest=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
if(files.some((b,i)=>digest(b)!==expected[i]))throw Error('Source blob mismatch');
const result=audit(...files.map(b=>b.toString('utf8')));
if(result.rawRows!==4065||result.filteredRows!==1590||result.filteredNotExactRaw!==0||result.intervalCounts["5"]!==4063||Math.abs(result.validIntervalWh-822.3325)>1e-8)throw Error('unexpected audit');
console.log(JSON.stringify(result,null,2));
