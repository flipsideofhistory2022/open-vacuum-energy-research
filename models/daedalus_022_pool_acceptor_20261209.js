/* DAEDALUS-022: node models/daedalus_022_pool_acceptor_20261209.js */
function run(){
 const o=[],log=(...a)=>o.push(a.join(" ")),f=x=>x.toPrecision(9),k=.08617333262,Tc=300,Th=350;
 function calc(E,v,a,loss,mode,hot=Th){
  const n=mode==="mediator"?8:mode==="pair"?4:2,ener=Array.from({length:n},(_,i)=>E*((i&1)+((i>>1)&1)+2*((i>>2)&1))),edges=[];
  function add(i,j,b,u,d,work=0){if(u===0&&d===0)return;edges.push({i,j,b,u,d,work,de:ener[j]-ener[i]});}
  function therm(i,j,b,pref,T){let n=1/Math.expm1((ener[j]-ener[i])/(k*T));add(i,j,b,pref*n,pref*(1+n));}
  function extract(i,j,c){let x=1/(1+Math.exp((ener[j]-ener[i]+v)/(k*Tc)));add(i,j,"X",c*x,c*(1-x),v);}
  let donors=mode==="single"?1:2;
  for(let i=0;i<n;i++)for(let bit=0;bit<donors;bit++)if(!(i&(1<<bit))){let j=i|(1<<bit);therm(i,j,"H",1,hot);therm(i,j,"C",.01,Tc);}
  if(mode==="mediator"){
   add(3,4,"P",a,a);
   for(let i=0;i<4;i++){extract(i+4,i,1);therm(i,i+4,"C",loss,Tc);}
  }else extract(n-1,0,mode==="single"?.5:1);
  const M=Array.from({length:n},()=>Array(n+1).fill(0));for(const z of edges){M[z.i][z.i]-=z.u;M[z.j][z.i]+=z.u;M[z.j][z.j]-=z.d;M[z.i][z.j]+=z.d;}M[n-1]=Array(n+1).fill(1);
  for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];let d=M[i][i];for(let j=i;j<=n;j++)M[i][j]/=d;for(let j=0;j<n;j++)if(j!==i){let z=M[j][i];for(let m=i;m<=n;m++)M[j][m]-=z*M[i][m];}}
  let p=M.map(x=>x[n]),I=0,Qh=0,Qc=0,S=0;for(let z of edges){let A=p[z.i]*z.u,B=p[z.j]*z.d,J=A-B;if(z.b==="X")I+=J;if(z.b==="H")Qh+=J*z.de;else Qc+=J*(z.de+z.work);S+=J*Math.log(A/B);}
  let W=v*I;return{W,I,Qh,Qc,eta:Qh>0?W/Qh:0,S,p,err:Math.max(Math.abs(Qh+Qc-W),Math.abs(S+Qh/(k*hot)+Qc/(k*Tc)))};
 }
 function best(E,a,l,mode){let b={W:-Infinity};for(let i=0;i<=600;i++){let v=(mode==="single"?E:2*E)*(1-Tc/Th)*i/600,z=calc(E,v,a,l,mode);if(z.W>b.W)b={v,...z};}return b;}
 for(let E of [10,25,50]){
 let base=2*best(E,1,0,"single").W,pair=best(E,1,0,"pair");log("donor_meV",E,"series_W",f(base),"ideal_pair_W",f(pair.W));
 for(let a of [.1,1,10,100,10000])for(let l of [0,.01,.1]){let q=best(E,a,l,"mediator");log("pool_rate_ratio",a,"acceptor_loss_ratio",l,"W_meV_k0",f(q.W),"relative_series",f(q.W/base),"V_mV",f(q.v),"eta_pct",f(100*q.eta));}
 }
 let seed=23,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;for(let i=0;i<10000;i++){let E=5+95*rand(),v=40*rand()-10,T=300+100*rand(),z=calc(E,v,10**(-2+4*rand()),rand(),"mediator",T);err=Math.max(err,z.err);if(z.S< -1e-9||z.p.some(x=>x<0)||z.W>z.Qh*(1-Tc/T)+1e-9)throw Error("thermo");}
 let z=calc(10,0,1,.1,"mediator",Tc);log("random_ledger_checks",10000,"max_residual",f(err),"equilibrium_I",f(z.I),"equilibrium_Qh",f(z.Qh));
 return o.join("\n")+"\n";
}
process.stdout.write(run());
