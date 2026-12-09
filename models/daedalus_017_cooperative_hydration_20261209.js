/* DAEDALUS-017: node models/daedalus_017_cooperative_hydration_20261209.js */
function run(){
 const out=[],log=(...a)=>out.push(a.join(" ")),fmt=x=>x.toPrecision(9),n=8,A=n*Math.log(.8/.3),s=A/8,v=A/2;
 function model(K,r=1,load=v,drive=A){
  const F=[],B=[];
  function add(aff,forwardMultiplicity=1,backMultiplicity=1,rate=1){F.push(rate*forwardMultiplicity*Math.exp(aff/2));B.push(rate*backMultiplicity*Math.exp(-aff/2));}
  const E=(q,j)=>q*5*s-(q?7*s:s)*j/n+K*j*(n-j)/n;
  for(let j=0;j<n;j++)add(E(0,j)-E(0,j+1),n-j,j+1);
  add(E(0,n)-E(1,n),1,1,r);
  for(let j=n;j>0;j--)add(drive/n+E(1,j)-E(1,j-1),j,n-j+1);
  add(-load+E(1,0)-E(0,0),1,1,r);
  let N=F.length,weights=[],prod=1;for(let i=0;i<N;i++)prod*=B[i]/F[i];
  for(let i=0;i<N;i++){let a=1,w=0;for(let j=0;j<N;j++){let k=(i+j)%N;w+=a/F[k];a*=B[k]/F[k];}weights.push(w);}
  let Z=weights.reduce((a,b)=>a+b,0),p=weights.map(x=>x/Z),J=(1-prod)/Z,entropy=0,err=0;
  for(let i=0;i<N;i++){let a=p[i]*F[i],b=p[(i+1)%N]*B[i];entropy+=(a-b)*Math.log(a/b);err=Math.max(err,Math.abs(a-b-J));}
  return{J,P:load*J,entropy,err:Math.max(err,Math.abs(entropy-(drive-load)*J)),p};
 }
 function endpoint(K){let w=1,sum=1;for(let j=1;j<=n;j++){w*=(n-j+1)/j*Math.exp(s/n-K*((j*(n-j)-(j-1)*(n-j+1))/n));sum+=w;}return w/sum;}
 log("n",n,"A",fmt(A),"fixed_load_V",fmt(v*1.380649e-23*298.15/1.602176634e-19),"endpoint_independent",fmt(endpoint(0)),"endpoint_two_state_limit",fmt(1/(1+Math.exp(-s))));
 for(let K of [0,1,2,3,4,5,6,8,10]){let m=model(K);log("K",K,"desired_endpoint_conditional_equilibrium_probability",fmt(endpoint(K)),"current_per_water_attempt",fmt(m.J),"power_kBT_kw",fmt(m.P),"actual_wet_oxidized_probability",fmt(m.p[n]));}
 for(let r of [.01,.1,1,10,100]){
 let best={J:-Infinity};for(let i=0;i<=1000;i++){let K=i*.01,m=model(K,r);if(m.J>best.J)best={K,...m};}log("electron_to_water_attempt",r,"sampled_best_K",best.K,"best_current_per_kw",fmt(best.J),"independent_current",fmt(model(0,r).J),"gain",fmt(best.J/model(0,r).J),"endpoint_at_best",fmt(endpoint(best.K)));
 }
 let seed=42,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
 for(let i=0;i<10000;i++){let K=8*rand(),r=10**(-2+4*rand()),d=A*rand(),l=2*A*rand(),m=model(K,r,l,d);err=Math.max(err,m.err);if(m.entropy< -1e-9||m.p.some(x=>x<0)||Math.sign(m.J)!==Math.sign(d-l))throw Error("thermo");}
 const eq=model(2,1,0,0),stall=model(2,1,A,A);log("random_ledger_checks",10000,"max_residual",fmt(err),"equilibrium_J",fmt(eq.J),"stall_J",fmt(stall.J));
 return out.join("\n")+"\n";
}
process.stdout.write(run());
