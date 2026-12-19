"use strict";
const check=b=>{if(!b)throw Error("test failed")};
const near=(x,y)=>check(Math.abs(x-y)<1e-11);
const cap=1-Math.exp(-1);
function work(p,c){
  const det=p*(1-p)-c*c;
  check(det>=-1e-12);
  const passive=(1-Math.sqrt(1-4*det))/2;
  return p-passive;
}
function single(eta){
  const p=eta*Math.sin(Math.PI/2)**2,W=work(p,0);
  near(W,Math.max(0,2*eta-1));
  const residual=p-W,loss=1-p;
  near(W+residual+loss,1);
  return {eta,W,residual,loss,margin:W-cap,net:W-1};
}
// Coherent state of mean one, resonant swap time, no channel loss.
function coherent(N){
  let a=Math.exp(-.5),p=0,c=0,field=0,norm=0;
  const angle=n=>Math.sqrt(n)*Math.PI/2;
  for(let n=0;n<=N;n++){
    const g=a*Math.cos(angle(n)),s=a*Math.sin(angle(n));
    norm+=g*g+s*s;p+=s*s;field+=n*g*g+(n-1)*s*s;
    a/=Math.sqrt(n+1);
    if(n<N)c+=g*a*Math.sin(angle(n+1));
  }
  near(norm,1);near(field+p,1);
  const W=work(p,c);
  check(W<=p && p<=cap && W>0);
  return {p,c,W,field};
}
const a=coherent(20),b=coherent(40);
for(const k of Object.keys(b))near(a[k],b[k]);
const rows=[0,.5,.873,.881,.889,1].map(single);
const threshold=(1+cap)/2;
near(single(threshold).margin,0);
check(rows[2].margin>0 && rows.every(r=>r.net<=0));
const overhead=-Math.log(1-rows[3].W)-1;
near(1-Math.exp(-1-overhead),rows[3].W);
console.log(JSON.stringify({cap,threshold,rows,coherent:b,
 extraClassicalEnergyToEraseCertificate:overhead,
 harmonicSameLoss:.881},null,2));
