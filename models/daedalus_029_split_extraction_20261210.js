/* DAEDALUS-029: node models/daedalus_029_split_extraction_20261210.js */
function run(){
const o=[],log=(...x)=>o.push(x.join(" ")),f=x=>x.toPrecision(9),k=.08617333262,Th=5800,Tc=300,EB=2000,delta=1265*.1239841984,ED=EB-delta,hotFrac=.01;
function model(v,leak,relax,xb,direct=false,hot=Th){
 const E=direct?[0,EB]:[0,EB,ED],n=E.length,edges=[];
 function add(i,j,b,a,c,w=0){if(a===0&&c===0)return;edges.push({i,j,b,a,c,w,d:E[j]-E[i]});}
 function bos(i,j,b,pref,T){if(!pref)return;let d=E[j]-E[i],z=1/Math.expm1(Math.abs(d)/(k*T));add(i,j,b,pref*(d>0?z:1+z),pref*(d>0?1+z:z));}
 function ext(i,p){if(!p)return;let z=(v-E[i])/(k*Tc),a=1/(1+Math.exp(z)),c=1/(1+Math.exp(-z));add(i,0,"X",p*a,p*c,v);}
 for(let i=1;i<n;i++){let s=direct?2:i===1?2*(1-leak):2*leak;bos(0,i,"H",hotFrac*s,hot);bos(0,i,"C",(1-hotFrac)*s,Tc);}
 if(!direct)bos(1,2,"C",relax,Tc);
 ext(1,direct?1:xb);if(!direct)ext(2,1-xb);
 let M=Array.from({length:n},()=>Array(n+1).fill(0));for(let z of edges){M[z.i][z.i]-=z.a;M[z.j][z.i]+=z.a;M[z.j][z.j]-=z.c;M[z.i][z.j]+=z.c;}M[n-1]=Array(n+1).fill(1);
 for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];let d=M[i][i];for(let j=i;j<=n;j++)M[i][j]/=d;for(let j=0;j<n;j++)if(j!==i){let z=M[j][i];for(let m=i;m<=n;m++)M[j][m]-=z*M[i][m];}}
 let p=M.map(x=>x[n]),I=0,Qh=0,Qc=0,S=0;for(let z of edges){let a=p[z.i]*z.a,b=p[z.j]*z.c,J=a-b;if(z.b==="X")I+=J;if(z.b==="H")Qh+=J*z.d;else Qc+=J*(z.d+z.w);if(a>0&&b>0)S+=J*Math.log(a/b);}
 let W=v*I;return{W,I,Qh,Qc,S,p,eta:Qh>0?W/Qh:0,err:Math.max(Math.abs(Qh+Qc-W),Math.abs(S+Qh/(k*hot)+Qc/(k*Tc)))};
}
function best(leak,relax,xb,direct=false){let b={W:-Infinity};for(let i=0;i<=800;i++){let v=EB*(1-Tc/Th)*i/800,z=model(v,leak,relax,xb,direct);if(z.W>b.W)b={v,...z};}return b;}
let base=best(0,0,1,true);log("assumed_bright_gap_meV",EB,"empirical_split_cm_inverse",1265,"split_meV",f(delta),"dark_gap_meV",f(ED),"hot_K",Th,"cold_K",Tc,"hot_solid_angle_fraction_assumed",hotFrac,"direct_max",JSON.stringify(base));
for(let r of [.1,1,10])for(let l of [0,.01,.05,.15,.3,.5]){
 let d=best(l,r,0),b=best(l,r,1),q={W:-Infinity};
 for(let i=0;i<=20;i++){let x=i/20,z=best(l,r,x);if(z.W>q.W)q={x,...z};}
 log("relax_prefactor",r,"dark_oscillator_fraction",l,"dark_only_ratio",f(d.W/base.W),"bright_only_ratio",f(b.W/base.W),"best_bright_extraction_fraction",q.x,"best_ratio",f(q.W/base.W),"best_voltage_mV",f(q.v),"eta_pct",f(100*q.eta));
}
let seed=31,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;for(let i=0;i<10000;i++){let hot=300+5500*rand(),z=model(1900*rand(),.001+.498*rand(),.01+10*rand(),.001+.998*rand(),false,hot);err=Math.max(err,z.err);if(z.S< -1e-8||z.p.some(x=>x< -1e-15)||z.W>z.Qh*(1-Tc/hot)+1e-7)throw Error("ledger");}
let eq=model(0,.05,1,.5,false,Tc);log("random_checks",10000,"max_ledger_residual",f(err),"equal_T_I",f(eq.I),"equal_T_heat",f(eq.Qh));return o.join("\n")+"\n";
}
process.stdout.write(run());
