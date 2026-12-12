// Conditional Cassie-Baxter geometry check, not a wet-state model.
// Square lattice, circular flat tops, intrinsic Young angle assumed equal to reported untreated apparent angle.
const d=7.73,p=19.76,theta0=100,theta=151;
const rad=x=>x*Math.PI/180;
const f=Math.PI*d*d/(4*p*p);
const predicted=Math.acos(f*(1+Math.cos(rad(theta0)))-1)*180/Math.PI;
const inferred=(1+Math.cos(rad(theta)))/(1+Math.cos(rad(theta0)));
const result={diameter_um:d,pitch_um:p,assumed_intrinsic_angle_deg:theta0,reported_apparent_angle_deg:theta,top_area_fraction:f,ideal_apparent_angle_deg:predicted,apparent_Cassie_fraction:inferred,delta_deg:predicted-theta,checks:[]};
for(const x of [0,f,1]) {const c=x*(1+Math.cos(rad(theta0)))-1;const angle=Math.acos(c)*180/Math.PI;const ok=x===0?Math.abs(angle-180)<1e-9:x===1?Math.abs(angle-theta0)<1e-9:angle>theta0&&angle<180;if(!ok)throw Error("limit");result.checks.push({fraction:x,pass:ok});}
console.log(JSON.stringify(result,null,2));