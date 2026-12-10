// TALOS-005: pinned no-load trace, all-sample OLS vs endpoint ABBA.
function main(raw){
 const ck=(b,m)=>{if(!b)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0);
 // SHA1 for ASCII Git blob, dependency-free.
 function sha1(s){let a=Array.from(s,c=>c.charCodeAt(0));ck(a.every(x=>x<128),"ASCII");let bits=a.length*8;a.push(128);while(a.length%64!==56)a.push(0);for(let j=7;j>=0;j--)a.push(Math.floor(bits/2**(8*j))%256);let h=[0x67452301,0xefcdab89,0x98badcfe,0x10325476,0xc3d2e1f0];const rot=(x,n)=>(x<<n)|(x>>>(32-n));for(let i=0;i<a.length;i+=64){let w=[];for(let j=0;j<16;j++)w[j]=(a[i+4*j]<<24)|(a[i+4*j+1]<<16)|(a[i+4*j+2]<<8)|a[i+4*j+3];for(let j=16;j<80;j++)w[j]=rot(w[j-3]^w[j-8]^w[j-14]^w[j-16],1);let [A,B,C,D,E]=h;for(let j=0;j<80;j++){let f,k;if(j<20){f=(B&C)|(~B&D);k=0x5a827999}else if(j<40){f=B^C^D;k=0x6ed9eba1}else if(j<60){f=(B&C)|(B&D)|(C&D);k=0x8f1bbcdc}else{f=B^C^D;k=0xca62c1d6}let z=(rot(A,5)+f+E+k+w[j])|0;E=D;D=C;C=rot(B,30);B=A;A=z}h=h.map((x,j)=>(x+[A,B,C,D,E][j])|0)}return h.map(x=>(x>>>0).toString(16).padStart(8,"0")).join("")}
 ck(sha1("abc")==="a9993e364706816aba3e25717850c26c9cd0d89d","hash control");
 let hash=sha1("blob "+raw.length+"\0"+raw);ck(hash==="c2ea34ca95407bdccb7e82f55b192f68094d4adb","pinned hash "+hash);
 let lines=raw.split(/\r?\n/);ck(lines.pop()==="674920","partial trailing line");let data=lines.map(l=>{ck(/^\d+,\d+,\d+$/.test(l),"row");return l.split(",").map(Number)});ck(data.length===27927&&data.every((x,i)=>x[1]===1&&(!i||x[0]>data[i-1][0])),"coverage");
 const E=n=>.005*(5*n/4095)**2*1e9, code=e=>4095/5*Math.sqrt(e/5e6),en=data.map(r=>E(r[2])),time=data.map(r=>(r[0]-data[0][0])/1e9);
 function weights(start,D,method,order){let w=Array(4*D+1).fill(0);for(let j=0;j<4;j++){let a=start+j*D,b=a+D,sign=order[j]==="A"?.5:-.5;if(method==="endpoint"){let k=sign/(time[b]-time[a]);w[j*D]+=k;w[(j+1)*D]-=k;}else{let t=time.slice(a,b+1).map(x=>x-time[a]),mean=sum(t)/t.length,ss=sum(t.map(x=>(x-mean)**2));for(let i=0;i<t.length;i++)w[j*D+i]-=sign*(t[i]-mean)/ss;}}return w}
 function calc(w,values){let center=values[0];return sum(w.map((x,i)=>x*(values[i]-center)))}
 function summary(a){let s=a.map(Math.abs).sort((x,y)=>x-y),n=s.length;return {count:n,medianAbs:n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,maxAbs:s[n-1],above21:s.filter(x=>x>21).length}}
 let cases=[],maxInjectionError=0,maxLinearError=0,maxQuantError=0;
 for(let D of [300,900,1800])for(let order of ["AABB","ABBA"])for(let method of ["endpoint","OLS"]){
  let groups=[];
  for(let start=0;start<data.length-4*D;start+=4*D){
   let w=weights(start,D,method,order),t=time.slice(start,start+4*D+1).map(x=>x-time[start]),values=en.slice(start,start+4*D+1),ref=calc(w,values);
   // Inject +21 nW on fictitious A intervals, then optionally requantize.
   let loss=t.map((v,i)=>{let s=0;for(let j=0;j<4;j++)if(order[j]==="A")s+=21*Math.max(0,Math.min(v,t[(j+1)*D])-t[j*D]);return s});
   let injected=values.map((x,i)=>x-loss[i]),quantized=injected.map(x=>E(Math.round(code(x))));
   let exact=calc(w,injected)-ref,quant=calc(w,quantized)-ref;
   // Coefficients on shared samples combined; arbitrary bounded rounding, not iid noise.
   let qBound=sum(w.map((x,i)=>{let n=data[start+i][2];return Math.abs(x)*Math.max(E(n+.5)-E(n),E(n)-E(n-.5))}));
   let qInjected=sum(w.map((x,i)=>Math.abs(x)*Math.abs(quantized[i]-injected[i])));
   maxInjectionError=Math.max(maxInjectionError,Math.abs(exact-21));maxQuantError=Math.max(maxQuantError,Math.abs(quant-exact));maxLinearError=Math.max(maxLinearError,Math.abs(calc(w,t.map(x=>-200*x))));
   ck(Math.abs(exact-21)<1e-7&&Math.abs(quant-exact)<=qInjected+1e-7,"positive control or quant bound");
   groups.push({start,contrast:ref,quantizationBound:qBound,injectedExact:exact,injectedRequantized:quant,quantizationActualBound:qInjected});
  }
  cases.push({D,order,method,...summary(groups.map(x=>x.contrast)),maxQuantizationBound:Math.max(...groups.map(x=>x.quantizationBound)),groups});
 }
 return {status:"PASS",startingCommit:"e27fea9b4c39570bc1364ed4cf11633da99f8d0b",blob:hash,bytes:raw.length,records:data.length,nominalC:.01,nominalADCfullScale:5,cases,maxInjectionError,maxLinearError,maxQuantError,runtime:"ECMAScript isolate; version unavailable"};
}
if(typeof require!=="undefined"&&typeof process!=="undefined"){const fs=require("fs");console.log(JSON.stringify(main(fs.readFileSync(process.argv[2],"utf8")),null,2));}
