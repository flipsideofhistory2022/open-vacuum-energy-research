/* DAEDALUS-019: node models/daedalus_019_spin_heat_shuttle_20261209.js */
function run(){
 const o=[],log=(...x)=>o.push(x.join(" ")),f=x=>x.toPrecision(9),k=.08617333262,Tc=300,Th=350,E=[0,100,70,40],g=[1,5,4,2],N=[0,0,1,1],Vrev=100*(1-Tc/Th);
 function calc(v,lth,lel,hot=Th,flip=false){
 let edges=[];
 function add(i,j,b,pref){if(!pref)return;let d=E[j]-E[i],dn=N[j]-N[i],T=b==="H"?hot:Tc,mu=b==="R"?v:0,ratio=Math.sqrt(g[j]/g[i]),z=(d-mu*dn)/(k*T),a,c;
 if(dn===0){let n=1/Math.expm1(Math.abs(z));a=z>0?n:1+n;c=z>0?1+n:n;}else{a=1/(1+Math.exp(z));c=1-a;}
 edges.push({i,j,b,d,dn,mu,a:pref*a*ratio,c:pref*c/ratio});
 }
 add(0,1,"H",flip?lth:1);add(0,1,"C",flip?1:lth);
 add(1,2,"L",1);add(1,2,"R",lel);
 add(2,3,"C",flip?lth:1);add(2,3,"H",flip?1:lth);
 add(3,0,"R",1);add(3,0,"L",lel);
 let M=Array.from({length:4},()=>Array(5).fill(0));
 for(let z of edges){M[z.i][z.i]-=z.a;M[z.j][z.i]+=z.a;M[z.i][z.j]+=z.c;M[z.j][z.j]-=z.c;}
 M[3]=[1,1,1,1,1];
 for(let i=0;i<4;i++){let p=i;for(let j=i+1;j<4;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];let a=M[i][i];for(let j=i;j<5;j++)M[i][j]/=a;for(let j=0;j<4;j++)if(j!==i){let b=M[j][i];for(let m=i;m<5;m++)M[j][m]-=b*M[i][m];}}
 let p=M.map(x=>x[4]),I=0,Q={H:0,C:0,L:0,R:0},S=0;
 for(let z of edges){let a=p[z.i]*z.a,b=p[z.j]*z.c,J=a-b;Q[z.b]+=(z.d-z.mu*z.dn)*J;if(z.b==="R")I-=J*z.dn;S+=J*Math.log(a/b);}
 let W=v*I,Qcold=Q.C+Q.L+Q.R;
 return{I,W,Qh:Q.H,Qcold,S,eta:Q.H>0?W/Q.H:0,err:Math.max(Math.abs(Q.H+Qcold-W),Math.abs(S+Q.H/(k*hot)+Qcold/(k*Tc))),p};
 }
 function best(lth,lel){let b={W:-Infinity};for(let i=0;i<=1000;i++){let v=Vrev*i/1000,z=calc(v,lth,lel);if(z.W>b.W)b={v,...z};}return b;}
 log("hypothetical_energies_meV",E.join(","),"multiplicities",g.join(","),"ideal_stall_mV",f(Vrev),"Carnot_pct",f(100*(1-Tc/Th)));
 let ideal=best(0,0);log("ideal_max",JSON.stringify(ideal));
 for(let w of [2,5,10,20,35,70,140]){let l=1/(1+(70/w)**2);for(let el of [0,.01,.1]){let b=best(l,el);log("spectral_HWHM_meV",w,"thermal_leak_prefactor",f(l),"electrical_leak_prefactor",el,"best_load_mV",f(b.v),"power_meV_per_rate",f(b.W),"power_ratio",f(b.W/ideal.W),"heat_meV_per_rate",f(b.Qh),"eta_pct",f(100*b.eta));}}
 let sham=best(1,1),rev=calc(0,.01,.01,Th,true),good=calc(0,.01,.01);log("symmetric_sham",JSON.stringify(sham),"reversed_thermal_routing_I",f(rev.I),"preferred_routing_I",f(good.I));
 let seed=101,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;for(let i=0;i<10000;i++){let T=Tc+100*rand(),v=40*rand()-10,z=calc(v,rand(),rand(),T);err=Math.max(err,z.err);if(z.S< -1e-10||z.p.some(x=>x<0)||z.W>z.Qh*(1-Tc/T)+1e-9)throw Error("ledger");}
 let eq=calc(0,.1,.1,Tc);log("random_ledger_checks",10000,"max_mixed_units_numeric_residual",f(err),"equal_T_current",f(eq.I),"equal_T_heat",f(eq.Qh));return o.join("\n")+"\n";
}
process.stdout.write(run());
