/* DAEDALUS-018: node models/daedalus_018_redox_reciprocity_20261209.js */
function run(){
 const out=[],log=(...a)=>out.push(a.join(" ")),f=x=>x.toPrecision(9),T=298.15,kB=1.380649e-23,e=1.602176634e-19,F=96485.33212,R=8.314462618,M=18.01528,vt=kB*T/e,n=8,L=Math.log(.8/.3),s=L;
 function stats(q,x,K,n=8,redox=6*s){
  let z=0,m=0,c=1,offset=5*s*q;
  for(let j=0;j<=n;j++){
   if(j)c*=((n-j+1)/j);
   let E=offset-(s+redox*q)*j/n+K*j*(n-j)/n,w=c*Math.exp(j*x-E);
   z+=w;m+=j*w;
  }
  return {phi:-Math.log(z),N:m/z};
 }
 function calc(K,n=8,redox=6*s,span=L){
  let N=2000,dx=span/N,integ=0;
  for(let j=0;j<=N;j++){let x=-span+j*dx,d=stats(1,x,K,n,redox).N-stats(0,x,K,n,redox).N;integ+=(j===0||j===N?1:j%2?4:2)*d*dx/3;}
  const a=stats(1,-span,K,n,redox),b=stats(0,-span,K,n,redox),c=stats(1,0,K,n,redox),d=stats(0,0,K,n,redox),swing=a.phi-b.phi-c.phi+d.phi;
  return{integ,swing,Nlow:a.N-b.N,Nhigh:c.N-d.N,err:Math.abs(integ-swing)};
 }
 log("T_K",T,"RH_high",.8,"RH_low",.3,"single_water_mV",f(1000*vt*L),"water_only_8_ceiling_mV",f(1000*vt*8*L));
 for(let K of [0,1,2.43,4,8]){let z=calc(K);log("K",K,"delta_N_dry",f(z.Nlow),"delta_N_wet",f(z.Nhigh),"mean_delta_N",f(z.integ/L),"relaxed_redox_swing_mV",f(1000*vt*z.swing),"identity_error",f(z.err));}
 for(let V of [.025,.05,.1,.15,.2016]){
  let water=V/(vt*L);log("target_voltage_mV",V*1000,"required_mean_differential_water_per_electron",f(water),"water_mass_ug_per_mC",f(water*M/F*1000),"water_mass_ng_for_10uC",f(water*M/F*10000));
 }
 // Unit check: M g/mol / F C/mol * 1e3 = ug/mC; for 10uC multiply by 1e4 ng.
 for(let num of [1,2.2,3.9,8])log("hypothetical_constant_water_per_e",num,"redox_swing_mV",f(num*vt*L*1000),"water_mass_slope_ug_per_mC",f(num*M/F*1000));
 let seed=122,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
 for(let j=0;j<1000;j++){let K=8*rand(),n=2+Math.floor(15*rand()),d=12*rand()-6,span=.1+2*rand(),z=calc(K,n,d,span);err=Math.max(err,z.err);if(Math.abs(z.swing)>n*span+1e-10||z.err>1e-8)throw Error("reciprocity");}
 log("random_reciprocity_checks",1000,"max_error_dimensionless",f(err));
 return out.join("\n")+"\n";
}
process.stdout.write(run());
