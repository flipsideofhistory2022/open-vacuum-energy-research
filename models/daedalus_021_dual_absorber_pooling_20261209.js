/* DAEDALUS-021: node models/daedalus_021_dual_absorber_pooling_20261209.js */
function run(){
 const out=[],log=(...a)=>out.push(a.join(" ")),f=x=>x.toPrecision(9),k=.08617333262,Tc=300,Th=350;
 function model(E,V,ex,leak,pair,hot=Th){
  const n=pair?4:2,edges=[],energy=pair?[0,E[0],E[1],E[0]+E[1]]:[0,E[0]];
  function add(i,j,b,pref,work=0){if(!pref)return;let d=energy[j]-energy[i],T=b==="H"?hot:Tc,a,c;
    if(b==="X"){let z=(d+work)/(k*T);a=1/(1+Math.exp(z));c=1-a;}else{let nb=1/Math.expm1(Math.abs(d)/(k*T));a=d>0?nb:1+nb;c=d>0?1+nb:nb;}
    edges.push({i,j,b,d,work,a:pref*a,c:pref*c});}
  for(let [i,j] of pair?[[0,1],[0,2],[1,3],[2,3]]:[[0,1]]){add(i,j,"H",1);add(i,j,"C",leak);}
  add(n-1,0,"X",ex,V);
  let M=Array.from({length:n},()=>Array(n+1).fill(0));for(let z of edges){M[z.i][z.i]-=z.a;M[z.j][z.i]+=z.a;M[z.i][z.j]+=z.c;M[z.j][z.j]-=z.c;}M[n-1]=Array(n+1).fill(1);
  for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];let v=M[i][i];for(let j=i;j<=n;j++)M[i][j]/=v;for(let j=0;j<n;j++)if(j!==i){let b=M[j][i];for(let m=i;m<=n;m++)M[j][m]-=b*M[i][m];}}
  let p=M.map(x=>x[n]),I=0,Qh=0,Qc=0,S=0;for(let z of edges){let a=p[z.i]*z.a,b=p[z.j]*z.c,J=a-b;if(z.b==="X")I+=J;if(z.b==="H")Qh+=J*z.d;else Qc+=J*(z.d+z.work);S+=J*Math.log(a/b);}
  let W=V*I;return {I,W,Qh,Qc,S,p,eta:Qh>0?W/Qh:0,err:Math.max(Math.abs(Qh+Qc-W),Math.abs(S+Qh/(k*hot)+Qc/(k*Tc)))};
 }
 function best(E,ex,l,pair){let total=E.reduce((a,b)=>a+b,0),Vmax=total*(1-Tc/Th),b={W:-Infinity};for(let i=0;i<=1000;i++){let v=Vmax*i/1000,z=model(E,v,ex,l,pair);if(z.W>b.W)b={v,...z};}return b;}
 for(let E of [10,25,50,100,150])for(let l of [0,.01,.1]){let a=best([E,E],1,l,true),b=best([E],.5,l,false);log("donor_meV",E,"cold_leak",l,"pair_best_mV",f(a.v),"pair_W_meV_k0",f(a.W),"pair_eta_pct",f(100*a.eta),"series_W_meV_k0",f(2*b.W),"series_best_mV",f(2*b.v),"pair_to_series_power",f(a.W/(2*b.W)));}
 for(let a of [10,20,30,40,50]){let z=best([a,100-a],1,.01,true);log("fixed_sum_100meV_donor1",a,"donor2",100-a,"W_meV_k0",f(z.W),"eta_pct",f(100*z.eta));}
 let seed=64,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;for(let i=0;i<10000;i++){let z=model([5+150*rand(),5+150*rand()],50*rand()-10,.01+3*rand(),rand(),true,300+150*rand());err=Math.max(err,z.err);if(z.S< -1e-9||z.p.some(x=>x<0))throw Error("ledger");}
 let eq=model([50,50],0,1,.1,true,Tc);log("random_ledger_checks",10000,"max_residual",f(err),"equal_T_I",f(eq.I),"equal_T_Qh",f(eq.Qh));return out.join("\n")+"\n";
}
process.stdout.write(run());
