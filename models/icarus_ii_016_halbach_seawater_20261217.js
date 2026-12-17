"use strict";
const Br=1.30,rhoM=7500,rho=1025,s=6,u=3,L=20,V=100;
function check(b){if(!b)throw Error("check")}
function near(a,b,t=1e-12){check(Math.abs(a-b)<=t*Math.max(1e-16,Math.abs(b)))}
const K=s*u*u/4;
const watts=(x,v)=>s*v*v/4*(Br*x)**2*V*Math.exp(-2*x);
let lo=.5,hi=1;
for(let j=0;j<60;j++){
  const t=(lo+hi)/2;
  if(1-Math.exp(-2*t)>t)lo=t;else hi=t;
}
const x=(lo+hi)/2;
near(1-Math.exp(-2*x),x);
const efficiency=x*x/Math.expm1(2*x);
const A=V*Math.exp(-2)/L,r=Math.sqrt(A/Math.PI),P=watts(1,u);
const Q=A*u,dp=2*P/Q,flux=rho*Q*u*u/2;
function chords(n){
  let load=0,heat=0,work=0;
  for(let j=0;j<n;j++){
    const dy=2*r/n,y=(j+.5)*dy-r,w=2*Math.sqrt(r*r-y*y);
    const R=w/(s*L*dy),E=u*Br*w,I=E/(2*R);
    load+=I*(E-I*R);heat+=I*I*R;work+=I*E;
  }
  near(work,heat+load);near(load,P,2e-5);
  return load;
}
const a=chords(1024),b=chords(4096);
check(Math.abs(b-P)<Math.abs(a-P));
near(watts(0,u),0);near(watts(1,0),0);
check(P>100&&P<flux*16/27&&efficiency<.25);
// Conditional extension: electrically isolated flow strips with paired contacts.
function cutoff(n){
  let l=0,h=2*r*Br*u;
  for(let k=0;k<48;k++){
    const d=(l+h)/2;
    let p=0;
    for(let j=0;j<n;j++){
      const dy=2*r/n,y=(j+.5)*dy-r,w=2*Math.sqrt(r*r-y*y);
      p+=s*L*dy*Math.max(0,u*Br*w-d)**2/(4*w);
    }
    if(p>100)l=d;else h=d;
  }
  return (l+h)/2;
}
const drop_V=[cutoff(1024),cutoff(4096)];
near(drop_V[0],drop_V[1],2e-5);
console.log(JSON.stringify({drop_V,P_W:P,chords_W:[a,b],bore_m2:A,diameter_m:2*r,
 magnet_t:(V-A*L)*rhoM/1000,flow_m3_s:Q,braking_Pa:dp,work_W:2*P,
 flux_W:flux,disk_W:flux*16/27,breakEven_net_fraction:P/flux,
 speedFor100_m_s:u*Math.sqrt(100/P),massOptimal_x:x,efficiency,
 minHalbach_t:100*rhoM/(K*Br*Br*efficiency)/1000,
 minAnyShape_t:100*rhoM/(K*Br*Br*.25)/1000},null,2));
