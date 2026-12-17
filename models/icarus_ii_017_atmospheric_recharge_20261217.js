"use strict";
const check=b=>{if(!b)throw Error("check")};
function near(a,b,t=1e-10){check(Math.abs(a-b)<=t*Math.max(1e-15,Math.abs(b)))}
const L=1e9;
function infer(d,t){
  const R=L*(t/d-1),C=t/R;
  near(C*R,t);near(C/(1/R+1/L),d);
  return {d,t,R_Gohm:R/1e9,C_nF:C*1e9,loaded_fraction:d/t};
}
const table=[[150,1.45,12],[300,1.99,15.2],[430,2.78,21.7],[550,3.89,29.5]]
 .map(([m,d,t])=>({m,...infer(d,t)}));
const fig=infer(3.6,25.5), R=fig.R_Gohm*1e9,C=fig.C_nF*1e-9;
const U=20000/fig.loaded_fraction, match=v=>v*v/(4*R);
near(match(0),0); near((U/2)**2/R,match(U));
const ratio=y=>2*y*y/(-Math.log1p(-y));
let a=.5,b=.999999;
for(let i=0;i<65;i++){
  const m=(a+b)/2;
  if(-2*(1-m)*Math.log1p(-m)>m)a=m;else b=m;
}
const y=(a+b)/2;
let best=0;
for(let j=1;j<100000;j++)best=Math.max(best,ratio(j/100000));
near(best,ratio(y),1e-7);
const T=-fig.t*Math.log1p(-y), E=C*(U*y)**2/2;
const supplied=C*U*U*y, dissipated=C*U**2*(1-Math.exp(-2*T/fig.t))/2;
near(supplied,E+dissipated);near(E/T,ratio(y)*match(U));check(ratio(y)<1);
console.log(JSON.stringify({table,fig,conditional_U_V:U,steady_W:match(U),
  peak170kV_prediction_loaded_V:170000*fig.loaded_fraction,
  full_dump:{y,T_s:T,delivered_J:E,supplied_J:supplied,dissipated_J:dissipated,
  mean_W:E/T,relative_to_matched:ratio(y),grid:best},
  required_R_at_170kV_for_100W_ohm:170000**2/400},null,2));
