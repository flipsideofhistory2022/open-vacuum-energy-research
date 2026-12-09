/* DAEDALUS-015: node models/daedalus_015_hydration_shuttle_20261209.js */
function run(){
 const o=[],log=(...a)=>o.push(a.join(" ")),f=x=>x.toPrecision(9),kBT=1.380649e-23*298.15,e=1.602176634e-19,A=8*Math.log(.8/.3),v0=A/2,s=(A-v0)/4,E=[0,-s,-2*s,v0+s];
 function model(v,l,drive=A){
  // each oriented channel carries signed particle count into system.
  const edges=[];
  function add(i,j,b,delta,mu,pref){if(pref===0)return;const af=delta*mu-(E[j]-E[i]);edges.push({i,j,b,delta,fw:pref*Math.exp(af/2),bw:pref*Math.exp(-af/2)});}
  // packet water chemical potential: high=0, low=-drive; ions L=0,R=v.
  add(0,1,"H",1,0,1);add(0,1,"D",1,-drive,l);
  add(1,2,"L",1,0,1);add(1,2,"R",1,v,l);
  add(2,3,"D",-1,-drive,1);add(2,3,"H",-1,0,l);
  add(3,0,"R",-1,v,1);add(3,0,"L",-1,0,l);
  const M=Array.from({length:4},()=>Array(5).fill(0));
  for(const z of edges){M[z.i][z.i]-=z.fw;M[z.i][z.j]+=z.bw;M[z.j][z.i]+=z.fw;M[z.j][z.j]-=z.bw;}
  M[3]=[1,1,1,1,1];
  for(let i=0;i<4;i++){let p=i;for(let j=i+1;j<4;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];let a=M[i][i];for(let j=i;j<=4;j++)M[i][j]/=a;for(let j=0;j<4;j++)if(j!==i){let b=M[j][i];for(let k=i;k<=4;k++)M[j][k]-=b*M[i][k];}}
  const p=M.map(x=>x[4]),J={H:0,D:0,L:0,R:0};let S=0;
  for(const z of edges){const a=p[z.i]*z.fw,b=p[z.j]*z.bw,j=a-b;J[z.b]+=z.delta*j;S+=j*Math.log(a/b);}
  const input=drive*J.H,power=-v*J.R;
  return {J,p,S,input,power,eff:input>0?power/input:0,err:Math.max(Math.abs(J.H+J.D),Math.abs(J.L+J.R),Math.abs(input-power-S))};
 }
 log("water_packet_molecules",8,"RH_high",.8,"RH_low",.3,"A_kBT",f(A),"ideal_stall_V",f(A*kBT/e),"state_energies_kBT",E.map(f).join(","));
 for(const l of [0,.00001,.0001,.001,.003,.01,.03,.1,.3,1]){
  let best={power:-Infinity},stall=0;for(let i=0;i<=2000;i++){let v=A*i/2000,z=model(v,l);if(z.power>best.power)best={v,...z};if(z.J.R<0)stall=v;}
  log("leak_prefactor_ratio",l,"stall_grid_V",f(stall*kBT/e),"best_V",f(best.v*kBT/e),"net_ion_per_k0",f(-best.J.R),"water_packet_per_k0",f(best.J.H),"best_power_kBT_k0",f(best.power),"eff_pct",f(100*best.eff),"power_per_site_at_k0_1000_W",f(best.power*kBT*1000),"sites_per_m2_for_1W",best.power>0?f(1/(best.power*kBT*1000)):"infinite");
 }
 let seed=91,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),max=0;
 for(let i=0;i<10000;i++){const l=10**(-6+6*rand()),v=2*A*rand(),a=A*rand(),z=model(v,l,a);max=Math.max(max,z.err);if(z.S< -1e-10||z.input-z.power< -1e-10||z.p.some(x=>x<0))throw Error("thermo");}
 for(const l of [0,.001,.1,1]){const z=model(0,l,0);if(Math.abs(z.J.R)>1e-10||Math.abs(z.J.H)>1e-10)throw Error("equilibrium");log("equilibrium_leak",l,"ion_flux",f(-z.J.R),"water_flux",f(z.J.H));}
 log("random_thermo_checks",10000,"max_dimensionless_ledger_residual",f(max));
 return o.join("\n")+"\n";
}
process.stdout.write(run());
