// Replay: node models/hermes_iii_008_teg_channel_alignment_20261211.js /path/to/pinned/Experimental-data
// Source tanhaohan/Experimental-data ref 65d21211a4dfa730cb3bb44bbcbdbb6daa89ea0e.
// No treatment mapping, electrical power, or sensor accuracy inference.
const fs=require('node:fs'),path=require('node:path');
const names=['4001.csv','4002.csv','4003.csv','4011.csv','4012.csv','4013.csv'];
function analyze(name,s){
 const lines=s.trim().split(/\r?\n/),header=lines.shift();
 if(header!=='Item,CH102_2_C(1)(1),CH102_Time_SEC(1)(1),CH103_3_C(1)(1),CH103_Time_SEC(1)(1)')throw Error('header');
 const a=lines.map(l=>l.split(',').map(Number));
 if(a.some((z,i)=>z.length!==5||z.some(v=>!Number.isFinite(v))||z[0]!==i+1))throw Error('row');
 let mn=Infinity,mx=-Infinity,maxGap=0;
 for(let i=0;i<a.length;i++){const z=a[i];mn=Math.min(mn,z[4]-z[2]);mx=Math.max(mx,z[4]-z[2]);if(i){const b=a[i-1];if(z[2]<=b[2]||z[4]<=b[4])throw Error('time order');maxGap=Math.max(maxGap,z[2]-b[2],z[4]-b[4]);}}
 let j=0,n=0,sum=0,raw=0,max=0,sq=0;
 for(const z of a){const t=z[4];if(t<a[0][2]||t>a.at(-1)[2])continue;while(j+1<a.length&&a[j+1][2]<t)j++;const l=a[j],h=a[j+1];if(!h||h[2]<t)throw Error('bracket');const interp=l[1]+(h[1]-l[1])*(t-l[2])/(h[2]-l[2]);const d=z[3]-z[1],x=z[3]-interp;sum+=x;raw+=d;sq+=(x-d)**2;max=Math.max(max,Math.abs(x-d));n++;}
 return {file:name,bytes:Buffer.byteLength(s),rows:a.length,span_s:a.at(-1)[4]-a[0][2],skew_min_s:mn,skew_max_s:mx,max_gap_s:maxGap,aligned_rows:n,mean_naive_K:raw/n,mean_interp_K:sum/n,max_abs_change_K:max,rms_change_K:Math.sqrt(sq/n)};
}
const out=names.map(n=>analyze(n,fs.readFileSync(path.join(process.argv[2],n),'utf8')));
const A=out.slice(0,3).reduce((s,x)=>s+x.mean_interp_K,0)/3,B=out.slice(3).reduce((s,x)=>s+x.mean_interp_K,0)/3;
console.log(JSON.stringify({out,groupA_K:A,groupB_K:B,ratio:B/A},null,2));