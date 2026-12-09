/* DAEDALUS-016: node models/daedalus_016_redox_shuttle_20261209.js */
function run(){
 const o=[],log=(...a)=>o.push(a.join(" ")),f=x=>x.toPrecision(8);
 const T=298.15,kBT=1.380649e-23*T,e=1.602176634e-19,A=8*Math.log(.8/.3),s=A/8,E=[0,-s,-2*s,5*s],beta=8.5; // nm^-1 rate decay, related SAM only
 function m(v,lw,le,g=0,h=0,drive=A){
  const edges=[];
  function add(i,j,b,d,mu,c){if(!c)return;let a=d*mu-E[j]+E[i];edges.push({i,j,b,d,kf:c*Math.exp(a/2),kb:c*Math.exp(-a/2)});}
  add(0,1,"H",1,0,1);add(0,1,"D",1,-drive,lw);
  add(1,2,"L",1,0,1);add(1,2,"R",1,v,le);
  add(2,3,"D",-1,-drive,1);add(2,3,"H",-1,0,lw);
  add(3,0,"R",-1,v,1);add(3,0,"L",-1,0,le);
  let M=Array.from({length:4},()=>Array(5).fill(0));
  for(let z of edges){M[z.i][z.i]-=z.kf;M[z.j][z.i]+=z.kf;M[z.j][z.j]-=z.kb;M[z.i][z.j]+=z.kb;}
  M[3]=[1,1,1,1,1];
  for(let i=0;i<4;i++){let p=i;for(let j=i+1;j<4;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[p],M[i]]=[M[i],M[p]];let a=M[i][i];for(let j=i;j<5;j++)M[i][j]/=a;for(let j=0;j<4;j++)if(i!==j){let b=M[j][i];for(let k=i;k<5;k++)M[j][k]-=b*M[i][k];}}
  let p=M.map(x=>x[4]),J={H:0,D:0,L:0,R:0},S=0;
  for(let z of edges){let a=p[z.i]*z.kf,b=p[z.j]*z.kb,j=a-b;J[z.b]+=z.d*j;S+=j*Math.log(a/b);}
  let I=-J.R-g*v,W=v*I,Q=drive*(J.H+h*drive),ent=S+g*v*v+h*drive*drive;
  return{I,W,Q,eff:Q>0?W/Q:0,shuttle:-J.R,water:J.H,err:Math.max(Math.abs(Q-W-ent),Math.abs(J.H+J.D),Math.abs(J.L+J.R)),ent,p};
 }
 function best(lw,le,g=0,h=0){let z={W:-Infinity};for(let i=0;i<=1500;i++){let v=A*i/1500,b=m(v,lw,le,g,h);if(b.W>z.W)z={v,...b};}return z;}
 log("redox_energy_shift_eV",f(6*s*kBT/e),"beta_per_nm",beta,"distance_for_1pct_nm",f(Math.log(100)/beta),"water_barrier_for_1pct_eV",f(Math.log(100)*kBT/e));
 for(let d of [.2,.4,.6,.8,1])for(let lw of [.001,.01,.1]){
  let le=Math.exp(-beta*d),b=best(lw,le);
  log("distance_nm",d,"water_gate_ratio",lw,"electron_gate_ratio",f(le),"best_voltage_V",f(b.v*kBT/e),"power_kBT_k0",f(b.W),"eff_pct",f(100*b.eff));
 }
 let le=Math.exp(-beta*.6),lw=.01,z=best(lw,le),gc=z.shuttle/z.v;
 log("candidate_no_bypass",JSON.stringify({v:z.v*kBT/e,W:z.W,eff:z.eff,water:z.water,electrons:z.shuttle,gcritical:gc,shunt_half_power:gc/2}));
 for(let g of [0,.01,.03,.06,.1])for(let h of [0,.01,.03]){
  let b=best(lw,le,g,h);log("g",g,"h",h,"optimized_voltage_V",f(b.v*kBT/e),"load_power_kBT_k0",f(b.W),"eff_pct",f(100*b.eff));
 }
 let seed=71,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
 for(let i=0;i<10000;i++){let z=m(2*A*rand(),10**(-5+5*rand()),10**(-5+5*rand()),rand(),rand(),A*rand());err=Math.max(err,z.err);if(z.ent < -1e-10||z.p.some(x=>x<0))throw Error("ledger");}
 let eq=m(0,.01,le,.03,.01,0);if(Math.abs(eq.I)>1e-12||Math.abs(eq.Q)>1e-12)throw Error("equilibrium");
 let old=best(.01,.01);log("015_crosscheck_power",f(old.W),"eff_pct",f(100*old.eff));
 log("random_thermo_checks",10000,"max_residual",f(err),"equilibrium_current",f(eq.I));
 return o.join("\n")+"\n";
}
process.stdout.write(run());
