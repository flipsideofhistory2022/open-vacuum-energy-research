function run(){
const q=10, gross=[4.6,5.8,10.3],a=1,c=40*1.02;
let checks=0;function assert(x){if(!x)throw Error("check "+checks);checks++}
const rows=gross.map(g=>{const p=g-2*a;return {gross_kWh_per_pair:g,net_kWh_per_pair:p,replacement_kWh_per_pair:c,full_break_even_reuse_fraction:p/c,full_net_kW:q*p,rows:[0,.1,.2,.25,.5,1].map(f=>({f,full_vs_reuse_baseline_kW:q*(p-c*f),hybrid_vs_reuse_baseline_kW:q*(1-f)*p,hybrid_minus_full_kW:q*f*(c-p)}))}});
for(const row of rows)for(const z of row.rows){assert(Math.abs(z.hybrid_vs_reuse_baseline_kW-z.full_vs_reuse_baseline_kW-z.hybrid_minus_full_kW)<1e-10);assert(z.hybrid_minus_full_kW>=0)}
let seed=421;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
for(let j=0;j<1000;j++){let A=rand()*100,B=rand()*100,ra=rand()*A,rb=rand()*B,p=rand()*20,k=rand()*50;let H=Math.min(A,B),h=Math.min(A-ra,B-rb),z=H-h;assert(z>=-1e-12&&h>=0);assert(z<=Math.max(ra,rb)+1e-12);assert(Math.abs((p*H-k)-(p*h)-(p*z-k))<1e-10);}
return {q,a,c,checks,rows};}
console.log(JSON.stringify(run(),null,2));
