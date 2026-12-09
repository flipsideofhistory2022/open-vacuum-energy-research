const fs=require('node:fs');
function analyze(csv) {
 const lines=csv.trim().split(/\r?\n/),cols=lines.shift().split(","),rows=lines.map(s=>s.split(",").map(Number));
 if(rows.some(x=>x.length!==14||x.some(y=>!Number.isFinite(y))))throw Error("invalid row");
 const classes=[0,1,2,3,4],groups=classes.map(k=>rows.filter(r=>r[13]===k));
 if(groups.some(g=>g.length!==150)||rows.length!==750||new Set(rows.map(r=>r[0])).size!==750)throw Error("unexpected dataset");
 const means=groups.map(g=>cols.slice(1,13).map((_,j)=>g.reduce((s,r)=>s+r[j+1],0)/g.length));
 const result=cols.slice(1,13).map((name,j)=>{let m=means.map(x=>x[j]);let winner=m.indexOf(Math.max(...m));return {name,means:m.map(x=>+x.toFixed(4)),best:2**(winner+1),ratio32to2:+(m[4]/m[0]).toFixed(4),maxTo2:+(m[winner]/m[0]).toFixed(4),unique:new Set(rows.map(r=>r[j+1])).size}});
 return {rows:rows.length,uniqueIds:new Set(rows.map(x=>x[0])).size,counts:groups.map(x=>x.length),classRanges:groups.map(g=>[Math.min(...g.map(x=>x[0])),Math.max(...g.map(x=>x[0]))]),result};
}
if(require.main===module)console.log(JSON.stringify(analyze(fs.readFileSync(process.argv[2],'utf8')),null,2));
module.exports=analyze;
