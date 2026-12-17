"use strict";
const length=120000, area=100e-6, sigma=58e6, density=8960;
const R=length/(area*sigma), mass=length*area*density;
const peak=(V,r)=>V*V/(4*r);
function near(x,y){
  if(!(Math.abs(x-y)<=1e-10*Math.max(1e-16,Math.abs(y))))throw Error("check");
}
near(peak(0,R),0);near(peak(1,1),.25);
function run(field_uT,C,H){
  const gain=field_uT*C/H; // microtesla times sverdrup
  const mean_V=gain*32.3, rms_V=gain*Math.hypot(32.3,3.1);
  const W=peak(rms_V,R), I=rms_V/(2*R);
  let delivered=0,source=0,loss=0,split=0;
  for(const q of [32.3-3.1,32.3+3.1]){
    const v=q*gain,i=v/(R+R);
    delivered+=.5*R*i*i; source+=.5*i*v; loss+=.5*R*i*i;
    for(let j=0;j<100;j++)split+=.5*peak(v/100,R/100);
  }
  near(source,loss+delivered); near(delivered,W); near(split,W);
  near(W,sigma*mass/density*(rms_V/length)**2/4);
  const maxR=rms_V**2/400;
  near(peak(rms_V,maxR),100);
  return {field_uT,C,H,mean_V,rms_V,I_rms_A:I,W,source_W:source,
    split_W:split,fluctuationGain_pct:100*(W/peak(mean_V,R)-1),
    maxR_100W_ohm:maxR,minCopper_100W_t:mass/1000*100/W,
    area_100W_m2:length/(sigma*maxR),required_rms_V:Math.sqrt(400*R)};
}
const delta_V=1.06*(39.6-36)*32/1050;
if(Math.abs(delta_V-.12)>.005)throw Error("source check");
console.log(JSON.stringify({R,mass_kg:mass,delta_V,reference:run(36,1.06,1050),
  favorable:run(39.6,1.08,1020)},null,2));
