"use strict";
function run(data){
 const {R,Th,Tc,s,amax}=data,C=R*(Th+Tc),nu=.4999974206207789;
 const upper=(m,n,l)=> (1-l)*C*m*m*n*amax*amax/16;
 const ref=(a,tau)=>{let t=Math.tanh(a/2),g=2*nu,D=t*Math.tanh(g*tau/2),d=C*(amax-a),heat=R*Th*(s-a)*D/(2*tau),activity=g*(1-t*t)/2+t*D/tau;return {a,tau,D,activity,heat,power:d*D/(2*tau)}};
 const witness=ref(amax/2,.001),losslessCeiling=upper(1,nu,0),lossCeiling=upper(1,nu,.01);
 let checks=0,maxViolation=0;
 for(let m of [1,2,5,10])for(let n of [.01,.1,.5,1,10])for(let ell of [0,.01,.1,.5])for(let tau of [.001,.1,1,100])for(let j=0;j<=100;j++){
   let a=amax*j/100,D=Math.min(1,m*n*tau*Math.tanh(m*a/2)),d=C*(amax-a),P=Math.max(0,d*(D-ell)/(2*tau)),u=upper(m,n,ell);
   maxViolation=Math.max(maxViolation,P-u);if(P>u+1e-10)throw Error("activity envelope");checks++;
 }
 if(witness.activity>nu+1e-12||witness.heat>100||witness.power>losslessCeiling+1e-12||witness.power/losslessCeiling<.9999)throw Error("witness");
 const active=data.rows.filter(x=>x.N===100&&x.loss===.01&&x.net>0).map(x=>({gamma:x.g,archivedNet:x.net,minNuForPower:x.net/upper(1,1,.01),ratioToCeiling:x.net/lossCeiling,pointNu:x.D/(x.tau||2/2)/Math.tanh(x.a/2)}));
 return {status:"PASS",checks,R,Th,Tc,s,amax,nu,losslessCeiling,lossCeiling,witness,witnessFraction:witness.power/losslessCeiling,active,maxViolation};
}
const fs=require("node:fs");
console.log(JSON.stringify(run(JSON.parse(fs.readFileSync(process.argv[2]||"results/aster_iv_004_collective_phase_kinetics_20261211.json","utf8"))),null,2));
