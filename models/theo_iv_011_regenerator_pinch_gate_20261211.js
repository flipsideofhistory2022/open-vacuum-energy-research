// Replay: node models/theo_iv_011_regenerator_pinch_gate_20261211.js cp_table_Specimen1.txt results/aster_iv_007_data_driven_magnetic_regeneration_20261211.json
function run(s,j){
const arr=s.trim().split(/\r?\n/).map(l=>l.trim().split(/\s+/).map(Number)),T=arr[0].slice(1),L=j.Tc,U=j.Th,hot=arr.find(x=>x[0]===0).slice(1),cold=arr.find(x=>x[0]===1).slice(1),base=j.fixed.find(x=>x.rec===0),ref=j.reference.ref;
const ck=(b,m)=>{if(!b)throw Error(m)};
ck(JSON.stringify(T)===JSON.stringify(j.T)&&T.every((t,i)=>i===0||t>T[i-1])&&[...hot,...cold].every(x=>x>0),"schema");
const at=(y,t)=>{let k=T.findIndex(x=>x>=t);if(k<0)throw Error("temperature");if(k===0||T[k]===t)return y[k];return y[k-1]+(y[k]-y[k-1])*(t-T[k-1])/(T[k]-T[k-1]);};
const integ=(y,x,z)=>{x=Math.max(L,x);z=Math.min(U,z);if(z<=x)return 0;const p=[x,...T.filter(t=>t>x&&t<z),z];return p.slice(1).reduce((s,t,i)=>s+(t-p[i])*(at(y,t)+at(y,p[i]))/2,0)};
function minimize(hot,cold,d){const cuts=[...new Set([L-d,U,L,U-d,...T.filter(t=>t>L&&t<U),...T.filter(t=>t>L&&t<U).map(t=>t-d)])].sort((a,b)=>a-b);const F=t=>integ(hot,t+d,U)+integ(cold,L,t);let pts=cuts.slice();for(let k=1;k<cuts.length;k++){let l=cuts[k-1],h=cuts[k];if(h-l<1e-10)continue;let x=(2*l+h)/3,y=(l+2*h)/3;const deriv=t=>(t>L&&t<U?at(cold,t):0)-(t+d>L&&t+d<U?at(hot,t+d):0);let fx=deriv(x),fy=deriv(y);if(Math.abs(fy-fx)>1e-12){let z=x-fx*(y-x)/(fy-fx);if(z>l&&z<h)pts.push(z)}}let t=pts.reduce((u,v)=>F(v)<F(u)?v:u);return {Q:F(t),t,F};}
function bound(d){let {Q,t}=minimize(hot,cold,d);let qh=base.qh0-Q,qc=base.qc0-Q,active=Math.min(1,j.cap/qh),net=base.net*active;ck(Q>=-1e-9&&Q<=Math.min(integ(hot,L,U),integ(cold,L,U))+1e-8&&Math.abs(qh-qc-base.W)<1e-8,"ledger");let entropy=(qc+base.loss)/L-qh/U;ck(entropy>=-1e-9,"entropy");return {d,Q,cutK:t,r:Q/base.H,externalHeat:qh,active,netUpper:net,margin:net-ref,entropy}}
let rows=[0,1,2,3,4,5,6,8,10,15,20].map(bound);let reqs={recovery08:.8*base.H,fullActive:base.qh0-j.cap,beatTEG:base.qh0-base.net*j.cap/ref};let limits={};for(let [k,q] of Object.entries(reqs)){let l=0,h=U-L;for(let i=0;i<60;i++){let m=(l+h)/2;if(bound(m).Q>=q)l=m;else h=m}limits[k]={requiredHeat:q,maxApproach:l};}
for(let i=1;i<rows.length;i++)ck(rows[i].Q<=rows[i-1].Q+1e-9,"monotone");
let denseChecks=0,maxDenseGap=0;for(let row of rows){let z=minimize(hot,cold,row.d),v=Infinity;for(let i=0;i<=20000;i++){v=Math.min(v,z.F(L-row.d+(U-L+row.d)*i/20000));denseChecks++;}ck(v+1e-8>=z.Q&&v-z.Q<2,"dense independent grid d="+row.d+" gap="+(v-z.Q));maxDenseGap=Math.max(maxDenseGap,v-z.Q);}
let constantCases=0;for(let d of [0,1,2,5,10,20]){let y=T.map(()=>500);ck(Math.abs(minimize(y,y,d).Q-500*(U-L-d))<1e-8,"equal cp analytic");constantCases++;}
const Hdiff=integ(cold,L,U)-integ(hot,L,U);ck(Math.abs(Hdiff-(base.qh0-base.hotS-base.qc0+base.coldS))<1e-8,"archive capacity reconciliation");ck(Math.abs(rows[0].Q-base.H)<1e-8,"zero approach archive check");
return {status:"PASS",base:{H:base.H,work:base.W,net:base.net,qh0:base.qh0,qc0:base.qc0,ref,cap:j.cap},rows,limits,denseChecks,maxDenseGap,constantCases,Hdiff};
}
const fs=require("node:fs");console.log(JSON.stringify(run(fs.readFileSync(process.argv[2],"utf8"),JSON.parse(fs.readFileSync(process.argv[3],"utf8"))),null,2));
