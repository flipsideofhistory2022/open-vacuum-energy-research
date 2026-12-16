// JANUS-III-021, synthetic ideal mechanical-port analysis, not experiment
// node <this file> ; the JS function was executed in the tool isolate
function run(){
const P0=3.4e-22,g0=480,m=40*1.66053906660e-27,w=2*Math.PI*81000,A0=Math.sqrt(P0/(g0*m*w*w)),E0=P0/(2*g0),F=2*m*g0*w*A0;
const fs=[0,.1,.25,.4,.5,.6,.75,.9,1],checks=[];
function avg(f,x,n){let sum=[0,0,0];for(let i=0;i<n;i++){let t=2*Math.PI*(i+.5)/n,v=Math.cos(t)/x;sum[0]+=2*Math.cos(t)*v/n;sum[1]+=2*(x-f)*v*v/n;sum[2]+=2*f*v*v/n;}return sum;}
let rows=fs.map(f=>{
const x=Math.max(1,2*f),l=x-f,ratio=l/(x*x),keep=f===1?ratio:.25,checkGrid=(()=>{let max=-1;for(let j=0;j<=90000;j++){let u=1+j*.0001;max=Math.max(max,(u-f)/(u*u));}return max})();let p=avg(f,x,64),p2=avg(f,x,128);
checks.push(Math.abs(checkGrid-ratio)<1e-6,Math.abs(p[0]-p[1]-p[2])<1e-10,Math.abs(p[1]-ratio)<1e-10,Math.max(...p.map((a,i)=>Math.abs(a-p2[i])))<1e-10,1/x<=1);
return {nonreplaceable_fraction:f,opt_total_damping_ratio:x,opt_load_damping_ratio:l,amplitude_ratio:1/x,mechanical_power_ratio:ratio,useful_mechanical_power_W:ratio*P0,relative_to_retained_loss_quarter:4*ratio,drive_ratio:p[0],useful_ratio_quadrature:p[1],intrinsic_ratio:p[2],grid_max:checkGrid,cap_preserving_replacement_ratio:1-f};
});
function decay(f,x,N){let a=g0*x/w,k=Math.sqrt(1-a*a),T=1000,d=T/N;
function state(t){const envelope=Math.exp(-a*t);return [envelope*(Math.cos(k*t)+a/k*Math.sin(k*t)),-envelope*Math.sin(k*t)/k];}
let sum=0;for(let i=0;i<=N;i++){let v=state(i*d)[1];sum+=(i===0||i===N?1:i%2?4:2)*4*a*v*v;}
let loss=sum*d/3, [y,v]=state(T),end=y*y+v*v,load=(x-f)/x*loss,intr=f/x*loss;return {normalized_time:T,initial_energy:1,final_energy:end,load_energy:load,intrinsic_energy:intr,residual:1-end-load-intr};}
const controls=[{f:0,x:1},{f:.5,x:1},{f:1,x:1},{f:1,x:2}].map(({f,x})=>{let a=decay(f,x,20000),b=decay(f,x,40000);let delta=Math.max(...["load_energy","intrinsic_energy","final_energy"].map(k=>Math.abs(a[k]-b[k])));checks.push(Math.abs(a.residual)<1e-8,delta<1e-8,a.load_energy<=1,a.final_energy>0);return {f,x,...a,refinement_max_delta:delta};});
checks.push(rows[0].mechanical_power_ratio===1,rows.at(-1).mechanical_power_ratio===.25,rows.every(row=>row.cap_preserving_replacement_ratio<=row.mechanical_power_ratio+1e-12),avg(1,1,64)[1]===0,controls[2].load_energy===0);
return {P0_W:P0,nominal_amplitude_um:A0*1e6,mechanical_store_J:E0,force_amplitude_N:F,rows,controls,passed:checks.filter(Boolean).length,checks:checks.length,pass:checks.every(Boolean)};
}
console.log(JSON.stringify(run(), null, 2));
