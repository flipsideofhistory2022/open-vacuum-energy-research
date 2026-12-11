function run(){
const G=1/280,b=300,A=.001,N=65536;
let checks=0;const assert=(v,m)=>{if(!v)throw Error(m);checks++};
const rows=[];
for(const R of [680,2200]){
for(let mask=0;mask<8;mask++)for(const phi of [0,Math.PI/2,Math.PI]){
const n=[2,3,5],ph=[0,0,phi],k=n.filter((_,j)=>mask&(1<<j)).length;
const m2=k*A*A/2,m3=mask===7?1.5*A**3*Math.cos(phi):0;
const K=G+1/R+3*b*m2;
let lo=-.004,hi=.004;for(let j=0;j<80;j++){let d=(lo+hi)/2;if(b*d**3+K*d+b*m3>0)hi=d;else lo=d}
const d=(lo+hi)/2;let q2=0,q3=0,I=0,heat=0,ac=0;
for(let j=0;j<N;j++){const t=2*Math.PI*(j+.5)/N;let u=0;for(let a=0;a<3;a++)if(mask&(1<<a))u+=A*Math.cos(n[a]*t+ph[a]);const v=d+u,i=G*v+b*v**3;q2+=u*u/N;q3+=u**3/N;I+=i/N;heat+=v*i/N;ac+=u*i/N;}
const P=d*d/R,lower=Math.max(d-2e-6,0)**2/(1.001*R);
assert(Math.abs(q2-m2)<1e-17,"m2");assert(Math.abs(q3-m3)<1e-19,"m3");assert(Math.abs(I+d/R)<1e-16,"KCL");assert(Math.abs(ac-heat-P)<1e-18,"energy");assert(heat>=0,"passivity");
if(mask!==7)assert(Math.abs(d)<1e-15,"subset null");
if(mask===7&&phi===Math.PI){assert(lower>=.5e-12,"directional pass");assert(ac>P,"external input");}
if(mask===7&&phi===Math.PI/2)assert(Math.abs(d)<1e-15,"quadrature null");
rows.push({R,mask,phase_deg:phi*180/Math.PI,d_uV:d*1e6,P_pW:P*1e12,lower_pW:lower*1e12,ac_nW:ac*1e9,heat_nW:heat*1e9,m3_V3:m3});
}}
return {G,b,A,N,checks,rows};}
console.log(JSON.stringify(run(),null,2));
