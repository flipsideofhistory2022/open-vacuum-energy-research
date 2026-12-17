"use strict";
const V=.0994,r=150.9e-6,R=4.13e-6,b=33e-6,L=10,I=330;
const lo=I*.998,hi=I*1.002, K=22, lead=33*K, speed=1500*2*Math.PI/60;
const duty=i=>R*i/(V-r*i);
const on=L/(r+R)*Math.log((V-(r+R)*lo)/(V-(r+R)*hi));
const off=L/R*Math.log(hi/lo);
function check(ok){if(!ok)throw Error("test failed")}
function close(x,y,t=1e-8){check(Math.abs(x-y)<=t*Math.abs(y))}
function cycle(n){
  let a=0,z=0,load=0,terminal=0,heat=0,shaft=0;
  const di=(hi-lo)/n;
  for(let j=0;j<n;j++){
    const i=lo+(j+.5)*di,dt=L*di/(V-(r+R)*i),dz=L*di/(R*i);
    a+=dt; z+=dz;
    terminal+=dt*i*(V-r*i);
    heat+=dt*(V*V/b+r*i*i);
    shaft+=dt*V*(V/b+i);
    load+=(dt+dz)*R*i*i;
  }
  close(a,on); close(z,off); close(terminal,load,1e-7);
  close(shaft-heat,load,1e-7);
  const T=a+z;
  return {on_s:a,off_s:z,duty:a/T,terminal_W:terminal/T,joint_W:load/T,
          heat_W:heat/T,shaft_W:shaft/T,cycle_J:shaft,terminal_J:terminal};
}
const coarse=cycle(256),c=cycle(1024);
for(const k in c)close(coarse[k],c[k]);
const max=V**2/(4*r), stationaryTerminal=0*I;
check(stationaryTerminal===0 && -R*I/L<0);
close((V-r*(V/(2*r)))*V/(2*r),max);
check(duty(lo)<=c.duty && c.duty<=duty(hi));
const cooling=K*c.heat_W,margin=lead+c.joint_W-cooling-c.shaft_W;
const boundHeat=duty(hi)*(V*V/b+r*hi**2);
console.log(JSON.stringify({cycle:c,dutyBounds:[duty(lo),duty(hi)],
 short_A:V/r,loadedAsymptote_A:V/(r+R),matched_W:max,
 ratedOn_W:I*(V-r*I),ratedOnTorque_Nm:V*(V/b+I)/speed,
 ratedOnEfficiency:I*(V-r*I)/(V*(V/b+I)),swing_J:L*(hi**2-lo**2)/2,
 cooling_W:cooling,margin_W:margin,extraPerCycle_J:margin*(on+off),
 marginLower_W:lead-(K+1)*boundHeat,leadThresholdCold_W:(K+1)*c.heat_W/K,
 reversibleCooling_W:c.heat_W*(300/77-1)},null,2));
