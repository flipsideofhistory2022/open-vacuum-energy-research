/* DAEDALUS-011: node models/daedalus_011_co2_residual_mix_20261209.js */
function run(){
 const o=[],log=(...a)=>o.push(a.join(" ")),f=x=>x.toPrecision(9),R=8.314462618,T=298.15,p=101325,y=.00042,fan=.5,highV=.001,nh=p*highV/(R*T);
 const D=(a,b)=>a*Math.log(a/b)+(1-a)*Math.log((1-a)/(1-b));
 function mix(x,r){const z=y+(x-y)/(1+r);return D(x,z)+r*D(y,z);}
 function opt(x,e,dp,dpH){
  const cost=dp/(p*fan),costH=dpH/(p*fan);
  if(e*D(y,x)<=cost)return {r:0,gross:0,net:-costH,air:0};
  let l=y,h=x;for(let i=0;i<100;i++){let z=(l+h)/2;if(e*D(y,z)>cost)h=z;else l=z;}
  const z=(l+h)/2,r=(x-z)/(z-y),gross=e*mix(x,r);return{r,gross,net:gross-cost*r-costH,air:cost*r,z};
 }
 log("feed_L_s",highV*1000,"T_K",T,"pressure_Pa",p,"ambient_CO2",y,"feed_mol_s",f(nh));
 for(const cap of [0,.5,.9,.99]){
 const nrel=1-.1*cap,x=.1*(1-cap)/nrel,B=p*highV*nrel;
 log("capture_fraction",cap,"residual_CO2",f(x),"residual_L_s",f(highV*1000*nrel),"infinite_air_reversible_W",f(B*D(x,y)));
 for(const e of [.01,.05,.2])for(const dp of [1,10,50,100]){
  const z=opt(x,e,dp,10);log("capture",cap,"conversion_fraction",e,"air_dp_Pa",dp,"air_feed_ratio",f(z.r),"gross_W",f(B*z.gross),"air_fan_W",f(B*z.air),"high_fan_W",f(B*10/(p*fan)),"net_W",f(B*z.net),"bypass_selected_W",f(Math.max(0,B*z.net)));
 }
 }
 let seed=329,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),checks=0,err=0;
 for(let i=0;i<1000;i++){
  const x=y+.2*rand(),e=.001+.8*rand(),dp=.1+100*rand(),dpH=20*rand(),z=opt(x,e,dp,dpH);
  for(let j=0;j<=100;j++){const r=z.r>0?z.r*j/50:j/10;let net=e*mix(x,r)-dp*r/(p*fan)-dpH/(p*fan);if(net>z.net+1e-11)throw Error("optimum");checks++;}
  const r=.01+100*rand(),m=y+(x-y)/(1+r);
  const S=a=>-a*Math.log(a)-(1-a)*Math.log(1-a),v=(1+r)*S(m)-S(x)-r*S(y);
  err=Math.max(err,Math.abs(v-mix(x,r)));
  if(mix(x,r)<-1e-12||mix(x,r)>D(x,y)+1e-10)throw Error("exergy");
 }
 log("random_optimization_grid_checks",checks,"max_dimensionless_entropy_identity_residual",f(err));
 return o.join("\n")+"\n";
}
process.stdout.write(run());
