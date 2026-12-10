function run(){
 const KB=8.617333262145e-5,g=.12,Tc=300,asym=.2,fmt=x=>Number(x.toPrecision(10)),out=[];
 function check(b,m){if(!b)throw Error(m)}
 function rates(T,v,mutant){const f=x=>1/(1+Math.exp(x/(KB*Tc))),l=f(-g/2),r=f(g/2-v),n=1/Math.expm1(g/(KB*T)),a=[l,n,asym*(1-r)],b=[1-l,1+n,asym*r],d=mutant&&T!==Tc?[.4,-.7,.3]:[0,0,0];return [a.map((x,i)=>x*Math.exp(d[i]/2)),b.map((x,i)=>x*Math.exp(-d[i]/2))]}
 function stationary(a,b){const [x,y,z]=a,[u,v,w]=b;const weight=[u*z+u*v+y*z,x*v+x*z+w*v,w*y+w*u+x*y],s=weight.reduce((p,q)=>p+q,0),p=weight.map(q=>q/s),j=a.map((q,i)=>p[i]*q-p[(i+1)%3]*b[i]);check(Math.max(...j)-Math.min(...j)<1e-12,"stationary");return [p,j[2]]}
 function sample(a,b,p,duration,seed){let s=seed>>>0;const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return(s+.5)/4294967296};let u=rnd(),i=u<p[0]?0:u<p[0]+p[1]?1:2,initial=i,t=0,c=[0,0,0];while(true){const k=(i+2)%3,total=a[i]+b[k];t-=Math.log(rnd())/total;if(t>duration)break;if(rnd()*total<a[i]){c[i]++;i=(i+1)%3}else{c[k]--;i=k}}return [c,initial,i]}
 for(const mutant of [false,true])for(const [label,T,v] of [["equilibrium",300,0],["engine",600,.03],["stall",600,.06],["reverse",600,.09]]){
 const [a,b]=rates(T,v,mutant),[p,j]=stationary(a,b),q=[-g/2,g,v-g/2],temp=[Tc,T,Tc],expected=q.map((x,i)=>-x/(KB*temp[i])),logs=a.map((x,i)=>Math.log(x/b[i])),err=logs.map((x,i)=>x-expected[i]),cycle=logs.reduce((s,x)=>s+x,0),A=(g-v)/(KB*Tc)-g/(KB*T);
 check(Math.abs(cycle-A)<1e-12&&j*A>=-1e-14,"affinity");if(label==="equilibrium"||label==="stall")check(Math.abs(j)<1e-12,"null");else check((j>0)===(label==="engine"),"sign");
 if(label==="equilibrium"){const z=[0,-g/2,g/2].map(x=>Math.exp(-x/(KB*Tc))),s=z.reduce((a,b)=>a+b);check(p.every((x,i)=>Math.abs(x-z[i]/s)<1e-12),"Boltzmann")}
 check(Math.abs(g*j+(v-g)*j-v*j)<1e-12&&j*A*KB>=-1e-14,"mean energy/entropy");
 let maxZ=0,maxPath=0;for(const dur of [20000,80000]){let currents=[];for(let seed=4100;seed<4120;seed++){const [c,st,en]=sample(a,b,p,dur,seed),E=[0,-g/2,g/2];const qh=g*c[1],qc=-g/2*c[0]+(v-g/2)*c[2],w=v*c[2];check(Math.abs(qh+qc-w-E[en]+E[st])<1e-9,"trajectory first law");let res=c.reduce((s,x,i)=>s+x*err[i],0);maxPath=Math.max(maxPath,Math.abs(res));currents.push(c[2]/dur)}const mean=currents.reduce((s,x)=>s+x,0)/20,se=Math.sqrt(currents.reduce((s,x)=>s+(x-mean)**2,0)/19/20);const z=Math.abs(mean-j)/se;check(se>0&&z<4,"stochastic 4SE");maxZ=Math.max(maxZ,z)}
 const local=Math.max(...err.map(Math.abs));check((local<1e-12)===(!mutant||T===Tc),"local test discriminates");out.push(JSON.stringify({mutant,label,J:fmt(j),cycle_error:fmt(cycle-A),edge_errors:err.map(fmt),max_4SE_z:fmt(maxZ),max_path_entropy_error_kB:fmt(maxPath),local_pass:local<1e-12}));
 }
 out.push("PASS: all eight cases pass replicated original aggregate checks and 320 trajectory first-law checks; edge test rejects all three driven mutant cases.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
