// Replay locally: node models/mira_iii_003_thermal_slew_qualification_20261211.js /path/to/pinned/Experimental-data
// Original CSV files not redistributed. CLI wrapper not executed in this session.
function analyze(s,name,sha){
 const lines=s.trim().split(/\r?\n/);if(lines.shift()!=="Item,CH102_2_C(1)(1),CH102_Time_SEC(1)(1),CH103_3_C(1)(1),CH103_Time_SEC(1)(1)")throw Error("header");
 const a=lines.map(l=>l.split(",").map(Number));let rate=0;
 for(let i=0;i<a.length;i++){if(a[i].length!==5||a[i].some(x=>!Number.isFinite(x))||a[i][0]!==i+1)throw Error("row");if(i){let d=a[i][2]-a[i-1][2];if(d<=0||a[i][4]<=a[i-1][4])throw Error("time");rate=Math.max(rate,Math.abs(a[i][1]-a[i-1][1])/d)}}
 let j=0,n=0,crit=Infinity,crit01=Infinity,minLin=Infinity,maxHalfGap=0;const scenarios=[rate,1,2,5].map(S=>({S,consistent:S>=rate,positive:0,minLower:Infinity}));
 for(const z of a){let t=z[4];if(t<a[0][2]||t>=a.at(-1)[2])continue;while(a[j+1][2]<=t)j++;const l=a[j],h=a[j+1],d1=t-l[2],d2=h[2]-t;if(d1<0||d2<=0)throw Error("bracket");let threshold=B=>Math.max(d1===0?(z[3]-l[1]-B>0?Infinity:-Infinity):(z[3]-l[1]-B)/d1,(z[3]-h[1]-B)/d2);
 crit=Math.min(crit,threshold(0));crit01=Math.min(crit01,threshold(.1));minLin=Math.min(minLin,z[3]-(l[1]+(h[1]-l[1])*d1/(d1+d2)));maxHalfGap=Math.max(maxHalfGap,Math.min(d1,d2));
 for(const c of scenarios){let low=z[3]-Math.min(l[1]+c.S*d1,h[1]+c.S*d2);c.minLower=Math.min(c.minLower,low);if(low>0)c.positive++}n++}
 return {name,sha,bytes:s.length,rows:a.length,n,rate,crit,crit01,minLin,maxHalfGap,scenarios};
}
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const names=["4001.csv","4002.csv","4003.csv","4011.csv","4012.csv","4013.csv"];
const out=names.map(name=>{const bytes=fs.readFileSync(path.join(process.argv[2],name));const sha=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');return analyze(bytes.toString('utf8'),name,sha)});console.log(JSON.stringify(out,null,2));
