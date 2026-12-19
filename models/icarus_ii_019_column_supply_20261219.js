"use strict";
const A=4.075505925332827e6,old=56.71322942802636;
function check(x){if(!x)throw Error("check failed")}
const near=(x,y)=>check(Math.abs(x-y)<=1e-8*Math.max(1e-18,Math.abs(y)));
function limit(S,Z){return A*S*S/(4*Z)}
near(limit(0,92.9e15),0);
function test(kV,upper){
  const S=kV*1000,Z=upper*1e15,R=Z/A;
  const W=limit(S,Z),P0=limit(S,137e15);
  const I=S/(R+R),loss=R*I*I;
  near(S*I,loss+W); near(loss,W);
  let grid=0;
  for(let j=0;j<=100001;j++){
    const i=(S/R)*j/100001;
    grid=Math.max(grid,i*(S-R*i));
  }
  near(grid,W);check(W<1);
  const area=power=>4*Z*power/S**2/1e6;
  const maxZ=power=>A*S*S/(4*power)/1e15;
  near(limit(S,maxZ(old)*1e15),old);
  return {kV,upper_Pohm_m2:upper,R_Gohm:R/1e9,short_pA_m2:1e12*S/Z,
    matched_uA:1e6*I,source_W:S*I,heat_W:loss,upper_W:W,grid_W:grid,
    net_W:W-1,series_reference_W:P0,increment_ceiling_W:W-P0,
    area_1W_km2:area(1),area_old_km2:area(old),area_100W_km2:area(100),
    maxZ_1W_Pohm_m2:maxZ(1),maxZ_old_Pohm_m2:maxZ(old)};
}
const rows=[test(217,92.9),test(213,110.9),test(221,74.9),test(250,74.9)];
check(Math.abs(rows[0].short_pA_m2-2.4)<.1);
check(Math.abs(217e3/(137e15)*1e12-1.58)<.01);
console.log(JSON.stringify(rows,null,2));
