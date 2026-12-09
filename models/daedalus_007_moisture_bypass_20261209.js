/* DAEDALUS-007: node models/daedalus_007_moisture_bypass_20261209.js */
function run(){
 const Vw=.88,Vd=.41,Id=1.5e-6,Pw=51.5e-6,R=9000,I=Math.sqrt(Pw/R),V=I*R;
 const out=[],log=(...a)=>out.push(a.join(" ")),f=x=>x.toPrecision(9);
 const bound=(n,k)=>k===0?n*Pw:Id*(n*Vw+k*Vd);
 const bypass=(n,k,vf)=>I*(n*V-k*vf);
 log("peak_I_A",f(I),"peak_V_V",f(V),"single_dry_upper_W",f(Vd*Id));
 for(const [n,k] of [[1,1],[3,1],[3,3],[9,1],[10,10],[19,1]]){
   const b=bound(n,k);for(const vf of [.05,.15,.3,.6]){
    const p=bypass(n,k,vf);
    log("wet",n,"dry",k,"Vf",vf,"safe_series_upper_uW",f(b*1e6),"bypass_lower_uW",f(p*1e6),"improvement_lower",f(p/b),"extra_aux_cap_uW",f(Math.max(0,p-b)*1e6),"independent_wet_uW",f(n*Pw*1e6));
   }
   log("wet",n,"dry",k,"max_Vf_for_improvement",f((n*V-b/I)/k));
 }
 // For random piecewise linear monotone IV curves passing through nominal wet MPP and dry endpoints,
 // test bounds and an ideal clamp bypass with no additional reverse energy source.
 let seed=839,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),checks=0,err=0;
 for(let j=0;j<1000;j++){
  const n=1+Math.floor(rand()*10),k=1+Math.floor(rand()*10),vf=.6*rand();
  const dw=.2e-6+2e-6*rand(); // arbitrary dry reverse differential conductance in A/V
  // voltage as function of positive output current in A
  const dry=x=>x<=Id?Vd*(1-x/Id):-(x-Id)/dw;
  const wet=x=>x<=I?Vw+(V-Vw)*x/I:V*Math.max(0,(306e-6-x)/(306e-6-I));
  for(let t=0;t<=100;t++){const x=Id*t/100,p=x*(n*wet(x)+k*dry(x));if(p>bound(n,k)+1e-15)throw Error("safe bound");checks++;}
  const vd=Math.max(dry(I),-vf),p=I*(n*wet(I)+k*vd),lower=bypass(n,k,vf);
  if(p<lower-1e-15)throw Error("bypass");
  const diodeI=vd===-vf?Math.max(0,I-(Id+dw*vf)):0,cellI=I-diodeI;
  const workCell=n*I*V+k*cellI*vd,diodeHeat=k*diodeI*(-vd);
  err=Math.max(err,Math.abs(workCell-diodeHeat-p));
 }
 log("random_piecewise_models",1000,"safe_series_grid_checks",checks,"max_electrical_ledger_residual_W",f(err));
 return out.join("\n")+"\n";
}
process.stdout.write(run());
