"use strict";
function run(raw,old){
 const rho=6980,mu=4*Math.PI*1e-7,tab=raw.trim().split(/\r?\n/).map(x=>x.trim().split(/\s+/).map(Number)),T=tab[0].slice(1),b=tab.slice(1).map(x=>x[0]),M=T.map((_,j)=>tab.slice(1).map(x=>x[j+1])),i=T.indexOf(270),j=T.indexOf(290),R=old.reference.ref;
 let checks=0,maxErr=0;
 if(tab.length!==22||T.length!==11||M.some(row=>row.some((x,k)=>!Number.isFinite(x)||x<0||(k&&x<row[k-1]))))throw Error("table");
 function evalAt(N,Bmax,i,j){
  const a=M.map(row=>b.map((x,k)=>x+mu*N*row[k]));
  const low=Math.max(...a.slice(i,j+1).map(x=>x[0])),hi=Math.min(Bmax,...a.slice(i,j+1).map(x=>x[x.length-1]));
  if(hi<=low)return {N,Bmax,low,hi,W:0,valid:false};
  function at(k,x,extend=false){const xs=a[k],ys=M[k];if(x<xs[0]-1e-12){if(!extend||N<=0||x<0)throw Error("unsupported");return {M:x/(mu*N),b:0}}
   let q=xs.findIndex((v,l)=>l>0&&v>=x-1e-12);if(q<1)q=xs.length-1;let f=(x-xs[q-1])/(xs[q]-xs[q-1]);if(f< -1e-9||f>1+1e-9)throw Error("outside");return {M:ys[q-1]+f*(ys[q]-ys[q-1]),b:b[q-1]+f*(b[q]-b[q-1])}}
  function integral(k,L,extend){const cuts=[L,...a[k].filter(x=>x>L&&x<hi),hi],u=cuts.map(x=>at(k,x,extend));let A=0,I=0;
   for(let n=1;n<cuts.length;n++){A+=(cuts[n]-cuts[n-1])*(u[n].M+u[n-1].M)/(2*rho);I+=(u[n].b-u[n-1].b)*(u[n].M+u[n-1].M)/(2*rho);}
   const demag=mu*N*(u.at(-1).M**2-u[0].M**2)/(2*rho);maxErr=Math.max(maxErr,Math.abs(A-I-demag));if(Math.abs(A-I-demag)>1e-9)throw Error("area identity");checks++;return {A,I,demag,internal:[u[0].b,u.at(-1).b],M:[u[0].M,u.at(-1).M]};}
  const cold=integral(i,low,false),hot=integral(j,low,false),coldFull=integral(i,0,true),hotFull=integral(j,0,true);const W=cold.A-hot.A,loss=.01*(cold.A+hot.A),Wfull=coldFull.A-hotFull.A,lossFull=.01*(coldFull.A+hotFull.A);
  const grid=[0,low,hi,...a[i].filter(x=>x>0&&x<hi),...a[j].filter(x=>x>0&&x<hi)];
  for(const x of grid){if(at(i,x,true).M<at(j,x,true).M-1e-6)throw Error("mag contrast");checks++}
  if(Wfull<W-1e-9)throw Error("extension");checks++;
  return {N,Bmax,low,hi,W,loss,netProxy:W-loss,marginGross:W-R,marginProxy:W-loss-R,cold,hot,Wfull,lossFull,netFull:Wfull-lossFull,marginFull:Wfull-R,coldFull,hotFull,valid:true};
 }
 const rows=[0,.14,.24,.27,1/3,.5,1].map(N=>evalAt(N,1,i,j));
 function crossing(key){let l=0,h=1;for(let k=0;k<60;k++){let m=(l+h)/2;if(evalAt(m,1,i,j)[key]>R)l=m;else h=m;}return(l+h)/2}
 const global=[];for(const N of [.14,.24,.27,1/3]){let best={W:0};for(let k=i;k<j;k++)for(let q=k+1;q<=j;q++){const v=evalAt(N,1,k,q);if(v.W>best.W)best={...v,Tc:T[k],Th:T[q]}}global.push(best)}
 const thresholds={supportedGross:crossing("W"),supportedProxy:crossing("netProxy"),domainGross:crossing("Wfull"),domainProxy:crossing("netFull")};
 const x=evalAt(0,1,i,j);if(Math.abs(x.W-old.controls.fineWork)>1e-9||Math.abs(x.Wfull-x.W)>1e-9)throw Error("original");
 // prove monotonicity gross by analytic moving low-end derivative; test dense deterministic intervals.
 let last=Infinity,lastFull=Infinity;for(let k=0;k<=1000;k++){let z=evalAt(k/1000,1,i,j);if(z.W>last+1e-9||z.Wfull>lastFull+1e-9)throw Error("monotone");last=z.W;lastFull=z.Wfull;checks+=2}
 return {rho,mu,Tc:270,Th:290,R,rows,thresholds,global,checks,maxErr,original:x.W};
}
const fs=require("node:fs");
console.log(JSON.stringify(run(fs.readFileSync(process.argv[2],"utf8"),JSON.parse(fs.readFileSync(process.argv[3],"utf8"))),null,2));
