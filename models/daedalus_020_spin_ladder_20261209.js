/* DAEDALUS-020: node models/daedalus_020_spin_ladder_20261209.js */
function run(){
 const o=[],log=(...a)=>o.push(a.join(" ")),f=x=>x.toPrecision(9),k=.08617333262,Tc=300,Th=350,rev=100*(1-Tc/Th);
 function solve(v,w,le,li,alpha=0,seq=true,hot=Th){
  const E=seq?[0,50,100,70,40]:[0,100,70,40],g=seq?[1,3,5,4,2]:[1,5,4,2],N=seq?[0,0,0,1,1]:[0,0,1,1],n=E.length,hi=n-3,red=n-2,lo=n-1,edges=[];
  function add(i,j,b,pref){if(!pref)return;const d=E[j]-E[i],dn=N[j]-N[i],T=b==="H"?hot:Tc,mu=b==="R"?v:0,z=(d-mu*dn)/(k*T),r=Math.sqrt(g[j]/g[i]);let a,c;if(dn===0){let x=1/Math.expm1(Math.abs(z));a=z>0?x:1+x;c=z>0?1+x:x;}else{a=1/(1+Math.exp(z));c=1-a;}edges.push({i,j,b,d,dn,mu,a:pref*a*r,c:pref*c/r});}
  const L=(d)=>w===0?(d===0?1:0):1/(1+(d/w)**2);
  const hc=seq?50:100;
  function thermal(i,j,pref){let d=Math.abs(E[j]-E[i]);add(i,j,"H",pref*L(d-hc));add(i,j,"C",pref*L(d-30));}
  if(seq){thermal(0,1,1);thermal(1,hi,1);thermal(0,hi,alpha);}
  else thermal(0,hi,alpha);
  thermal(red,lo,1);
  add(hi,red,"L",1);add(hi,red,"R",le);add(lo,0,"R",1);add(lo,0,"L",le);
  if(seq){for(let j of [red,lo])for(let b of ["L","R"])add(1,j,b,li);}
  let M=Array.from({length:n},()=>Array(n+1).fill(0));for(let z of edges){M[z.i][z.i]-=z.a;M[z.j][z.i]+=z.a;M[z.i][z.j]+=z.c;M[z.j][z.j]-=z.c;}M[n-1]=Array(n+1).fill(1);
  for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];let x=M[i][i];for(let j=i;j<=n;j++)M[i][j]/=x;for(let j=0;j<n;j++)if(j!==i){let x=M[j][i];for(let m=i;m<=n;m++)M[j][m]-=x*M[i][m];}}
  let p=M.map(x=>x[n]),I=0,Q={H:0,C:0,L:0,R:0},S=0;for(let z of edges){let a=p[z.i]*z.a,b=p[z.j]*z.c,J=a-b;Q[z.b]+=(z.d-z.mu*z.dn)*J;if(z.b==="R")I-=z.dn*J;S+=J*Math.log(a/b);}
  let W=v*I,cold=Q.C+Q.L+Q.R;return{I,W,Qh:Q.H,eta:Q.H>0?W/Q.H:0,S,err:Math.max(Math.abs(Q.H+cold-W),Math.abs(S+Q.H/(k*hot)+cold/(k*Tc))),p};
 }
 function best(w,le,li,alpha=0,seq=true){let b={W:-Infinity};for(let i=0;i<=1000;i++){let v=rev*i/1000,z=solve(v,w,le,li,alpha,seq);if(z.W>b.W)b={v,...z};}return b;}
 log("ideal_stall_mV",f(rev),"hypothetical_neutral_split_meV",50,"cold_gap_meV",30);
 for(let w of [0,2,5,10,20]){let b=best(w,.01,0,1,false);log("direct_full_strength_width_meV",w,"power_meV_k0",f(b.W),"eta_pct",f(100*b.eta));for(let li of [0,.001,.01,.1]){let q=best(w,.01,li);log("sequential_width_meV",w,"intermediate_lead_prefactor",li,"best_mV",f(q.v),"power_meV_k0",f(q.W),"eta_pct",f(100*q.eta),"Qh_meV_k0",f(q.Qh),"ratio_to_full_direct",f(q.W/b.W));}}
 for(let alpha of [.001,.01,.03,.1,.3,1]){let b=best(5,.01,0,alpha,false);log("direct_5meV_width_alpha",alpha,"W",f(b.W),"eta_pct",f(100*b.eta));}
 let q=best(5,.01,.001);log("candidate_5meV_width_li_0.001_max_extra_heat_for_2pct_meV_k0",f(q.W/.02-q.Qh),"max_extra_heat_for_1pct_meV_k0",f(q.W/.01-q.Qh));
 let seed=201,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;for(let i=0;i<10000;i++){let T=Tc+100*rand(),v=40*rand()-10,z=solve(v,.1+40*rand(),rand(),rand(),rand(),true,T);err=Math.max(err,z.err);if(z.S< -1e-10||z.p.some(x=>x<0)||z.W>z.Qh*(1-Tc/T)+1e-9)throw Error("ledger");}
 let eq=solve(0,5,.01,.01,0,true,Tc),stall=solve(rev,0,0,0);log("random_ledger_checks",10000,"max_numeric_residual",f(err),"equilibrium_I",f(eq.I),"equilibrium_Qh",f(eq.Qh),"ideal_stall_I",f(stall.I));return o.join("\n")+"\n";
}
process.stdout.write(run());
