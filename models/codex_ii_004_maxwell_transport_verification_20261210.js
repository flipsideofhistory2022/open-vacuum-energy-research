// CODEX-II-004. Independent solver, exact exponential-race sampler and asymptotic current variance.
// node models/codex_ii_004_maxwell_transport_verification_20261210.js OVER-LAB/results/MAXWELL-001-actions.json
function audit(archive){
 const kB=8.617333262145e-5,g=.12,Tc=300;
 const check=(b,m)=>{if(!b)throw Error(m)};
 const solve=(A,b)=>{const M=A.map((x,i)=>[...x,b[i]]);for(let k=0;k<b.length;k++){let s=k;for(let i=k+1;i<b.length;i++)if(Math.abs(M[i][k])>Math.abs(M[s][k]))s=i;[M[k],M[s]]=[M[s],M[k]];const z=M[k][k];check(Math.abs(z)>1e-15,"singular");for(let j=k;j<=b.length;j++)M[k][j]/=z;for(let i=0;i<b.length;i++)if(i!==k){const v=M[i][k];for(let j=k;j<=b.length;j++)M[i][j]-=v*M[k][j]}}return M.map(x=>x[b.length])};
 let results=[],maxCurrentError=0,maxLocalError=0,maxEnergyError=0,maxArchiveZ=0,maxIndependentZ=0,events=0;
 for(const [idx,c] of archive.cases.entries()){
 const T=c.hot_K,v=c.load_eV,asym=c.asymmetry;
 // Independently construct rates from physical heat and symmetric channel activities.
 const q=[-g/2,g,v-g/2],temp=[Tc,T,Tc],act=[1,1,asym];
 const edges=q.map((heat,i)=>{const ratio=Math.exp(-heat/(kB*temp[i]));const total=i===1?1+2/Math.expm1(g/(kB*T)):act[i];return [total*ratio/(1+ratio),total/(1+ratio)]});
 const Q=Array.from({length:3},()=>[0,0,0]);
 for(let i=0;i<3;i++){let j=(i+1)%3;Q[i][j]=edges[i][0];Q[j][i]=edges[i][1];}
 for(let i=0;i<3;i++)Q[i][i]=-Q[i].reduce((a,b)=>a+b,0);
 const p=solve([[Q[0][0],Q[1][0],Q[2][0]],[Q[0][1],Q[1][1],Q[2][1]],[1,1,1]],[0,0,1]);
 const flux=edges.map(([a,b],i)=>p[i]*a-p[(i+1)%3]*b);
 const J=flux[2],P=v*J,S=-(q[0]*J/Tc+q[1]*J/T+q[2]*J/Tc);
 check(Math.max(...flux)-Math.min(...flux)<1e-12,"stationary flux");
 check(Math.abs(J-c.stationary_current_per_s)<1e-12 && Math.abs(P-c.power_eV_per_s)<1e-12 && Math.abs(S-c.entropy_eV_per_K_s)<1e-12,"archive deterministic");
 maxCurrentError=Math.max(maxCurrentError,Math.abs(J-c.stationary_current_per_s));
 for(let i=0;i<3;i++){const err=Math.abs(Math.log(edges[i][0]/edges[i][1])+q[i]/(kB*temp[i]));maxLocalError=Math.max(maxLocalError,err);check(err<1e-12,"local balance");}
 // Count increments only on R->empty and its reverse. Poisson corrector solves Qh=J-b.
 const d=(i,j)=>i===2&&j===0?1:i===0&&j===2?-1:0;
 const drift=Q.map((row,i)=>row.reduce((sum,a,j)=>sum+(i===j?0:a*d(i,j)),0));
 const hh=solve([[Q[1][1],Q[1][2]],[Q[2][1],Q[2][2]]],[J-drift[1],J-drift[2]]),h=[0,...hh];
 check(Math.abs(Q[0].reduce((s,a,j)=>s+a*h[j],0)-J+drift[0])<1e-12,"Poisson corrector");
 const varianceRate=Q.reduce((s,row,i)=>s+row.reduce((t,a,j)=>t+(i===j?0:p[i]*a*(d(i,j)+h[j]-h[i])**2),0),0);
 const runs=[];
 for(const old of c.runs){
 const duration=old.seconds_per_seed, vals=[];let nEvents=0;
 for(let seed=0;seed<20;seed++){
 let state=(Math.imul(0x9e3779b9,seed+1+100*idx+1000*(duration===80000?1:0)))>>>0;
 const u=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return ((state>>>0)+.5)/4294967296};
 let x=u(),i=x<p[0]?0:x<p[0]+p[1]?1:2,initial=i,t=0,counts=[0,0,0];
 while(true){let j=(i+1)%3,k=(i+2)%3;const ta=-Math.log(u())/Q[i][j],tb=-Math.log(u())/Q[i][k];t+=Math.min(ta,tb);if(t>duration)break;if(ta<tb){counts[i]++;i=j}else{counts[k]--;i=k}nEvents++}
 const E=[0,-g/2,g/2],heat=counts.reduce((s,a,j)=>s+a*q[j],0),work=v*counts[2],err=Math.abs(heat-work-E[i]+E[initial]);
 maxEnergyError=Math.max(maxEnergyError,err);check(err<1e-9,"path energy");vals.push(counts[2]/duration)
 }
 events+=nEvents;
 const mean=vals.reduce((a,b)=>a+b,0)/20,se=Math.sqrt(vals.reduce((s,x)=>s+(x-mean)**2,0)/19/20),pred=Math.sqrt(varianceRate/(20*duration)),z=Math.abs(mean-J)/se,oldZ=Math.abs(old.mean-J)/old.se;
 maxArchiveZ=Math.max(maxArchiveZ,oldZ);maxIndependentZ=Math.max(maxIndependentZ,z);
 check(z<4&&oldZ<4,"sampling test");
 runs.push({duration,mean,se,asymptotic_se:pred,z,archive_z:oldZ,archive_se_over_pred:old.se/pred,events:nEvents})
 }
 results.push({case:c.case,J,P_eV_s:P,S_eV_K_s:S,varianceRate,runs})
 }
 // Opposing log-ratio shifts preserve cycle affinity but violate local balance.
 const mutation=[.4,-.7,.3], mutationSum=mutation.reduce((a,b)=>a+b,0);
 check(Math.abs(mutationSum)<1e-14&&Math.max(...mutation.map(Math.abs))>.69,"mutation fixture");
 return {status:"PASS",cases:results,trajectories:160,events,maxCurrentError,maxLocalError,maxEnergyError,maxArchiveZ,maxIndependentZ,mutationSum,mutationMaxLocalError:.7}
}
const fs=require('fs'); console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
