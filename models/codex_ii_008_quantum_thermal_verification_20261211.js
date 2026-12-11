// CODEX-II-008: independent affine qubit evolution, numerical Choi, full-cycle free energy.
function audit(A){
 const assert=(ok,m)=>{if(!ok)throw Error(m)},eq=T=>T===0?0:1/(1+Math.exp(1/T)),eig=(p,c)=>{let R=Math.hypot(1-2*p,2*c);return [(1-R)/2,(1+R)/2]},entropy=(p,c)=>-eig(p,c).reduce((s,x)=>s+(x>0?x*Math.log(x):0),0);
 // Independently use Pauli-coordinate affine map. Rotation phase is irrelevant to spectra.
 function jacobi(M){M=M.map(x=>x.slice());for(let k=0;k<100;k++){let a=0,b=1,max=0;for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++)if(Math.abs(M[i][j])>max){max=Math.abs(M[i][j]);a=i;b=j}if(max<1e-15)break;let angle=.5*Math.atan2(2*M[a][b],M[b][b]-M[a][a]),c=Math.cos(angle),s=Math.sin(angle),u=M[a][a],v=M[b][b],w=M[a][b];for(let j=0;j<M.length;j++)if(j!==a&&j!==b){let x=M[a][j],y=M[b][j];M[a][j]=M[j][a]=c*x-s*y;M[b][j]=M[j][b]=s*x+c*y}M[a][a]=c*c*u-2*c*s*w+s*s*v;M[b][b]=s*s*u+2*c*s*w+c*c*v;M[a][b]=M[b][a]=0}return M.map((x,i)=>x[i]).sort((a,b)=>a-b)}
 function choi(p,z,f){const b=p*(1-z),c=(1-p)*(1-z);return jacobi([[1-b,0,0,f],[0,b,0,0],[0,0,c,0],[f,0,0,1-c]].map(row=>row.map(x=>x/2)))[0]}
 // Real and imaginary coherence components advanced with RK stability polynomial, not matrix RHS.
 const cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
 function factor(t,h){const N=Math.ceil(t/h),dt=t/N,lambda=[-.33*dt,dt];let x=[1,0],sum=[1,0];for(let k=1;k<=4;k++){x=cmul(x,lambda).map(v=>v/k);sum=sum.map((v,i)=>v+x[i])}let q=[1,0];for(let i=0;i<N;i++)q=cmul(q,sum);let d=-.4*dt,z=(1+d+d*d/2+d**3/6+d**4/24)**N;return {z,f:Math.hypot(...q),complex:q}}
 let max={pop:0,coherence:0,heat:0,entropy:0,choi:0,numericalMap:0,cycle:0,cycleClosure:0,freeEnergyIdentity:0};let minExact=1,minRK4=1,minDensity=1,minSigma=Infinity,rows=[],cycles=[];
 for(let a of A.cases){let T=a.temp_kBT_over_gap,t=a.t,p=eq(T),z=Math.exp(-.4*t),f=Math.exp(-.33*t),p1=p+(a.initial_excited-p)*z,c1=a.initial_coherence*f,Q=p1-a.initial_excited,cho=choi(p,z,f),sig=T?entropy(p1,c1)-entropy(a.initial_excited,a.initial_coherence)-Q/T:null;
 max.pop=Math.max(max.pop,Math.abs(p1-a.final_excited));max.coherence=Math.max(max.coherence,Math.abs(c1-a.final_coherence));max.heat=Math.max(max.heat,Math.abs(Q-a.heat_into_system_over_gap));max.choi=Math.max(max.choi,Math.abs(cho-a.choi_min));
 if(T){max.entropy=Math.max(max.entropy,Math.abs(sig-a.entropy_production_over_kB));minSigma=Math.min(minSigma,sig)}
 minExact=Math.min(minExact,cho);minDensity=Math.min(minDensity,eig(p1,c1)[0]);
 for(const dt of [.025,.0125]){let rf=factor(t,dt);minRK4=Math.min(minRK4,choi(p,rf.z,rf.f));if(dt===.0125){max.numericalMap=Math.max(max.numericalMap,Math.abs(p+(a.initial_excited-p)*rf.z-a.final_excited),Math.abs(a.initial_coherence*rf.f-a.final_coherence))}}
 rows.push({T,t,p1,c1,choi:cho,sigma:sig});
 }
 let minNet=0,maxRecovery=0,minCycleEntropy=Infinity;
 for(let a of A.cycles){let T=a.temp_kBT_over_gap,t=a.thermal_time,theta=a.theta_rad,p=eq(T),r=1-2*p,z0=r*Math.cos(theta),x0=r*Math.sin(theta),z=r+(z0-r)*Math.exp(-.4*t),x=x0*Math.exp(-.33*t),p0=(1-z0)/2,p1=(1-z)/2,c=Math.abs(x)/2,passive=(1-Math.hypot(z,x))/2,win=p0-p,wout=p1-passive,q1=p1-p0,qr=p-passive,net=wout-win,sigma=-(q1+qr)/T;
 let expect=[win,wout,q1,qr,net,sigma,wout/win],old=[a.drive_work_over_gap,a.recovered_work_over_gap,a.thermal_heat_over_gap,a.reset_heat_over_gap,a.net_work_out_over_gap,a.cycle_entropy_over_kB,a.recovery_fraction];max.cycle=Math.max(max.cycle,...expect.map((v,i)=>Math.abs(v-old[i])));
 max.cycleClosure=Math.max(max.cycleClosure,Math.abs(win+q1-wout+qr));
 // At finite temperature, input free energy and output ergotropy decomposition.
 let F=p1-T*entropy(p1,c)-(p-T*entropy(p,0)),Fpass=passive-T*entropy(passive,0)-(p-T*entropy(p,0)),Sstroke=entropy(p1,c)-entropy(p,0)-q1/T;
 max.freeEnergyIdentity=Math.max(max.freeEnergyIdentity,Math.abs(win-F-T*Sstroke),Math.abs(F-wout-Fpass),Math.abs(win-wout-T*sigma));
 assert(Fpass>=-1e-12&&Sstroke>=-1e-12&&net<=1e-12&&wout>=-1e-12&&sigma>=-1e-12,"cycle");
 minNet=Math.min(minNet,net);maxRecovery=Math.max(maxRecovery,wout/win);minCycleEntropy=Math.min(minCycleEntropy,sigma);cycles.push({T,t,theta,win,wout,net,sigma,passive_free_energy:Fpass});
 }
 const t=1,z=Math.exp(-.4),f=Math.exp(-.1),eps=.001,threshold=(f*f-z)/(f*f-z*z),fault=choi(0,z,f),good=choi(0,z,Math.exp(-.2)),witness=eig(eps*z,Math.sqrt(eps*(1-eps))*f)[0],plus=eig(.5*z,.5*f)[0];
 assert(fault<-.001&&witness<0&&plus>0&&eps<threshold&&.5>threshold,"fault");
 const errFault=Math.max(Math.abs(fault-A.fault.bad_choi_min),Math.abs(good-A.fault.valid_choi_min),Math.abs(witness-A.fault.witness_min_density_eigenvalue),Math.abs(plus-A.fault.plus_state_min_eigenvalue));
 assert(max.pop<2e-8&&max.coherence<2e-8&&max.entropy<2e-8&&max.choi<1e-12&&max.numericalMap<1e-12&&minExact>=-1e-13&&minRK4>=-1e-13&&minDensity>=-1e-13&&minSigma>=-1e-10&&max.cycle<1e-12&&max.freeEnergyIdentity<1e-12&&errFault<1e-12,"verification");
 return {status:"PASS_SCOPED",transient_cases:rows.length,cycle_cases:cycles.length,maxima:max,minExactChoi:minExact,minNumericalChoi:minRK4,minDensity,minSigma,minNet,maxRecovery,minCycleEntropy,fault:{choi:fault,validChoi:good,witness,plus,critical_excited_population:threshold,archive_error:errFault},rows,cycles};
}
const fs=require('fs');console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
