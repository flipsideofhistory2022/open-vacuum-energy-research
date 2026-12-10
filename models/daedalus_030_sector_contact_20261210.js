/* DAEDALUS-030: node models/daedalus_030_sector_contact_20261210.js */
function run(){
 const o=[],log=(...a)=>o.push(a.join(" ")),f=x=>x.toPrecision(9);
 function solve(v,t,l,mode,x=1){
 const nH=1/Math.expm1(x/t),nC=1/Math.expm1(x),uX=1/(1+Math.exp(x-v)),dX=1-uX,edges=[];
 function add(i,j,b,s,u,d){if(s)edges.push({i,j,b,u:s*u,d:s*d});}
 for(const [i,j,side] of [[0,1,0],[1,3,0],[0,2,1],[2,3,1]]){
 let w=mode==="independent"?1:side?0:2,c=mode==="selective"?side?2*l:0:l;
 add(i,j,"H",w,nH,1+nH);add(i,j,"X",w,uX,dX);add(i,j,"C",c,nC,1+nC);
 }
 let M=Array.from({length:4},()=>Array(5).fill(0));for(let e of edges){M[e.i][e.i]-=e.u;M[e.j][e.i]+=e.u;M[e.i][e.j]+=e.d;M[e.j][e.j]-=e.d;}M[3]=[1,1,1,1,1];for(let i=0;i<4;i++){let p=i;for(let j=i+1;j<4;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[p],M[i]]=[M[i],M[p]];let d=M[i][i];for(let k=i;k<5;k++)M[i][k]/=d;for(let j=0;j<4;j++)if(j!==i){let d=M[j][i];for(let k=i;k<5;k++)M[j][k]-=d*M[i][k];}}
 let p=M.map(a=>a[4]),I=0,Qh=0,Qc=0,S=0;for(let e of edges){let a=p[e.i]*e.u,b=p[e.j]*e.d,J=a-b;if(e.b==="H")Qh+=x*J;else if(e.b==="X"){I-=J;Qc+=(x-v)*J;}else Qc+=x*J;S+=J*Math.log(a/b);}
 let W=v*I;return{W,Qh,Qc,I,S,p,err:Math.max(Math.abs(Qh+Qc-W),Math.abs(S+Qh/t+Qc))};
 }
 function best(t,l,mode,x=1){let b={W:-Infinity};for(let i=0;i<=1000;i++){let v=x*(1-1/t)*i/1000,q=solve(v,t,l,mode,x);if(q.W>b.W)b={v,...q};}return b;}
 for(let t of [350/300,2])for(let l of [1e-6,.001,.01,.1,1]){
 let a=best(t,l,"independent"),b=best(t,l,"local"),c=best(t,l,"selective");log("Th_over_Tc",f(t),"cold_rate",l,"independent_W",f(a.W),"local_collective_ratio",f(b.W/a.W),"selective_collective_ratio",f(c.W/a.W),"selective_vs_local",f(c.W/b.W),"selective_v",f(c.v),"selective_dark_population",f(c.p[2]),"selective_efficiency",f(c.W/c.Qh));}
 let seed=83,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;for(let i=0;i<10000;i++){let t=1+4*rand(),x=.1+5*rand(),v=x*rand(),l=10**(-4+5*rand()),q=solve(v,t,l,["selective","local","independent"][i%3],x);err=Math.max(err,q.err);if(q.S< -1e-9||q.W>q.Qh*(1-1/t)+1e-9||q.p.some(x=>x<0))throw Error("ledger");}
 let eq=solve(0,1,.1,"selective");log("random_checks",10000,"max_ledger_residual",f(err),"equal_T_I",f(eq.I));return o.join("\n")+"\n";
}
process.stdout.write(run());
