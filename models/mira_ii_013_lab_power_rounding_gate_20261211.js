function audit(s){
 const lines=s.trim().split(/\r?\n/),header=lines[0].split(","),a=lines.slice(1).map(l=>{const c=l.split(",");if(c.length!==30||c.some(x=>x.trim()===""))throw Error("unexpected row");return c.map(Number)});
 const g=Array.from({length:13},(_,i)=>({ch:i,n:0,neg:0,positiveOutside:0,negativeOutside:0,maxAbove:0,maxBelow:0,firstOutside:null,lastOutside:null,maxExample:null,nonGridV:0,nonGridP:0}));
 if(header.length!==30||!g.every(x=>header[1+x.ch]==="v"+x.ch&&header[14+x.ch]==="p"+x.ch))throw Error("header");
 for(let j=0;j<a.length;j++){let row=a[j];if(!row.slice(0,27).every(Number.isFinite))throw Error("nonfinite");for(let i=0;i<13;i++){const x=g[i],v=row[1+i],p=row[14+i],lo=Math.max(0,Math.abs(v)-.005)**2/2000-.005,hi=(Math.abs(v)+.005)**2/2000+.005;x.n++;x.neg+=p<0;x.nonGridV+=Math.abs(v*100-Math.round(v*100))>1e-7;x.nonGridP+=Math.abs(p*100-Math.round(p*100))>1e-7;const d=p>hi+1e-9?p-hi:p<lo-1e-9?p-lo:0;if(d){x.positiveOutside+=d>0;x.negativeOutside+=d<0;x.firstOutside??=j+2;x.lastOutside=j+2;if(Math.abs(d)>Math.max(x.maxAbove,x.maxBelow))x.maxExample={row:j+2,t:row[0],v,p,lo,hi,d};x.maxAbove=Math.max(x.maxAbove,d);x.maxBelow=Math.max(x.maxBelow,-d)}}}
 const total=g.reduce((s,x)=>s+x.positiveOutside+x.negativeOutside,0),neg=g.reduce((s,x)=>s+x.neg,0);
 const tests=[a.length===103002,g.every(x=>x.n===a.length),g.every(x=>!x.nonGridV&&!x.nonGridP),g.slice(0,2).every(x=>!x.positiveOutside&&!x.negativeOutside),g.slice(2,8).every(x=>x.positiveOutside+x.negativeOutside>0),g.slice(8).every(x=>!x.positiveOutside&&!x.negativeOutside),total===16242,neg===3464];
 if(!tests.every(Boolean))throw Error("assertion "+JSON.stringify({total,neg,tests}));
 return {rows:a.length,pairs:a.length*13,outside:total,negativePower:neg,channels:g,checks:tests.length};
}
const fs=require("fs"),crypto=require("crypto");const b=fs.readFileSync(process.argv[2]);if(crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex")!=="cbdf3dd031e86980b6e802f00a7990e5210688d9")throw Error("unexpected Git blob");console.log(JSON.stringify(audit(b.toString("utf8")),null,2));
