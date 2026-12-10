// Independent RK4 audit of MAXWELL-002. Node standard library.
// node models/codex_ii_005_maxwell_transient_verification_20261210.js OVER-LAB/results/MAXWELL-002-actions.json
function audit(archive){
 const kb=8.617333262145e-5, E=[0,-.06,.06], check=(ok,msg)=>{if(!ok)throw Error(msg)};
 const entropy=p=>-p.reduce((s,x)=>s+(x>0?x*Math.log(x):0),0);
 function construct(hot,load,asym,mut=false){
  return [-.06,.12,load-.06].map((q,i)=>{
   const T=i===1?hot:300, ratio=Math.exp(-q/(kb*T)), activity=i===0?1:i===1?1+2/Math.expm1(.12/(kb*T)):asym, d=mut?[.4,-.7,.3][i]:0;
   return {i,j:(i+1)%3,q,T,w:i===2?load:0,a:activity*ratio/(1+ratio)*Math.exp(d/2),b:activity/(1+ratio)*Math.exp(-d/2)};
  });
 }
 function integrate(es,p0,t,step){
  const n=Math.ceil(t/step),dt=t/n;let x=[...p0,0,0,0,0,0], minRate=Infinity;
  function f(x){
   const dx=Array(8).fill(0);
   for(const e of es){
    const {i,j,a,b,q,T}=e, flux=x[i]*a-x[j]*b;
    dx[i]-=flux;dx[j]+=flux;dx[3+i]=flux;
    const logp=Math.log(x[i]/x[j]);
    dx[6]+=flux*(logp-q/(kb*T));
    dx[7]+=flux*(logp+Math.log(a/b));
   }
   return dx;
  }
  const add=(x,k,s)=>x.map((v,i)=>v+s*k[i]);
  for(let k=0;k<n;k++){
   const a=f(x),b=f(add(x,a,dt/2)),c=f(add(x,b,dt/2)),d=f(add(x,c,dt));
   minRate=Math.min(minRate,a[7],b[7],c[7],d[7]);
   x=x.map((v,i)=>v+dt*(a[i]+2*b[i]+2*c[i]+d[i])/6);
  }
  const p=x.slice(0,3),net=x.slice(3,6),du=p.reduce((s,v,i)=>s+(v-p0[i])*E[i],0),heat=es.reduce((s,e,i)=>s+e.q*net[i],0),work=es.reduce((s,e,i)=>s+e.w*net[i],0);
  const ds=entropy(p)-entropy(p0),phys=ds-es.reduce((s,e,i)=>s+net[i]*e.q/(kb*e.T),0),rate=ds+es.reduce((s,e,i)=>s+net[i]*Math.log(e.a/e.b),0);
  return {p,net,du,heat,work,phys,rate,integratedPhysical:x[6],integratedRate:x[7],minRate,energyResidual:heat-work-du,n};
 }
 const max={archiveNet:0,archiveEnergy:0,archiveEntropy:0,stepNet:0,stepEntropy:0,entropyIntegral:0,energyClosure:0,localBalance:0};let minRate=Infinity,minEntropy=Infinity,steps=0;
 const rows=[];
 for(const c of archive.cases){
  const hot=c.case==="equilibrium"?300:600,load={equilibrium:0,engine:.03,stall:.06,reverse:.09}[c.case], es=construct(hot,load,c.asym);
  for(const e of es){max.localBalance=Math.max(max.localBalance,Math.abs(Math.log(e.a/e.b)+e.q/(kb*e.T)));check(Math.abs(e.q-e.w-(E[e.j]-E[e.i]))<1e-12,"edge energy")}
  const a=integrate(es,[.2,.5,.3],c.t_s,.01), b=integrate(es,[.2,.5,.3],c.t_s,.005);steps+=a.n+b.n;
  const netError=Math.max(...b.net.map((v,i)=>Math.abs(v-c.net_edges[i]))), energyError=Math.max(Math.abs(b.du-c.delta_energy_eV),Math.abs(b.heat-c.heat_eV),Math.abs(b.work-c.work_eV)),entropyError=Math.max(Math.abs(b.phys-c.physical_entropy_kB),Math.abs(b.rate-c.rate_entropy_kB));
  max.archiveNet=Math.max(max.archiveNet,netError);max.archiveEnergy=Math.max(max.archiveEnergy,energyError);max.archiveEntropy=Math.max(max.archiveEntropy,entropyError);
  max.stepNet=Math.max(max.stepNet,...b.net.map((v,i)=>Math.abs(v-a.net[i])));max.stepEntropy=Math.max(max.stepEntropy,Math.abs(b.integratedPhysical-a.integratedPhysical),Math.abs(b.integratedRate-a.integratedRate));
  max.entropyIntegral=Math.max(max.entropyIntegral,Math.abs(b.integratedPhysical-b.phys),Math.abs(b.integratedRate-b.rate));max.energyClosure=Math.max(max.energyClosure,Math.abs(b.energyResidual));minRate=Math.min(minRate,b.minRate);minEntropy=Math.min(minEntropy,b.phys);
  check(Math.abs(b.p.reduce((s,v)=>s+v,0)-1)<1e-10&&Math.min(...b.p)>0,"probability");check(netError<1e-8&&energyError<1e-9&&entropyError<1e-8,"archive");
  rows.push({case:c.case,asym:c.asym,t_s:c.t_s,net_error:netError,energy_error:energyError,entropy_error:entropyError,entropy_kB:b.phys,integrated_rate_entropy_kB:b.integratedRate})
 }
 check(max.localBalance<1e-12&&max.stepNet<1e-8&&max.stepEntropy<1e-7&&max.entropyIntegral<1e-8&&max.energyClosure<1e-9&&minRate>=-1e-14&&minEntropy>=0,"global");
 const p0=[1,Math.exp(.06/(kb*300)),1];const norm=p0.reduce((s,v)=>s+v,0);for(let i=0;i<3;i++)p0[i]/=norm;
 const es=construct(600,.06,.2,true), m=integrate(es,p0,100,.005);steps+=m.n;
 const kl=m.p.reduce((s,v,i)=>s+v*Math.log(v/p0[i]),0),maxDefect=Math.max(...es.map(e=>Math.abs(Math.log(e.a/e.b)+e.q/(kb*e.T))));
 check(Math.abs(m.phys+kl)<1e-9&&m.phys<0&&m.rate>0&&maxDefect>.69&&Math.abs(m.energyResidual)<1e-9,"mutation");
 check(Math.abs(m.phys-archive.mutation.physical_entropy_kB)<1e-8&&Math.abs(m.rate-archive.mutation.rate_entropy_kB)<1e-8,"mutation archive");
 const missing=construct(600,.06,.2)[2], missingWorkDefect=Math.abs(missing.q-(E[missing.j]-E[missing.i]));check(missingWorkDefect>.05,"missing work");
 return {status:"PASS",case_count:rows.length,rk4_steps:steps,maxima:max,min_physical_entropy_kB:minEntropy,min_rate_entropy_derivative_kB_per_s:minRate,mutation:{physical_entropy_kB:m.phys,rate_entropy_kB:m.rate,integrated_physical_kB:m.integratedPhysical,integrated_rate_kB:m.integratedRate,relative_entropy:kl,energy_residual_eV:m.energyResidual,local_defect:maxDefect,missing_work_defect_eV:missingWorkDefect},cases:rows};
}
const fs=require('fs');console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
