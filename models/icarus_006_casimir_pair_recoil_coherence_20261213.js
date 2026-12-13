function calc(){
 const c=299792458;let checks=0;function ck(b){if(!b)throw Error("check "+checks);checks++}
 function moments(q,n){let a=.5*2*Math.sin(q/2)**2,b=.5*2*Math.cos(q/2)**2,N=.5*Math.sin(q);for(let i=0;i<=n;i++){let y=-1+2*i/n,w=.375*(1-y*y)*(i===0||i===n?1:i%2?4:2)*2/(3*n);a+=w*2*Math.sin(q*y/2)**2;b+=w*2*Math.cos(q*y/2)**2;N+=w*y*Math.sin(q*y)}return {a,b,M:(b-a)/2,N}}
 function row(q,v,n=20000){let {a,b,M,N}=moments(q,n),lo=(1-v)+v*a,hi=(1-v)+v*b,den=lo*hi;let phase=Math.acos(Math.max(-1,Math.min(1,-v*M))),D=den>0?v*N/Math.sqrt(den):null;return {q,spacing_over_pump_wavelength:q/(2*Math.PI),visibility:v,M,N,phase_rad:phase,optimal_directionality:D,relative_pair_rate_at_optimum:den,relative_signed_momentum_rate_at_optimum:v*N*Math.sqrt(den),max_abs_signed_momentum_rate_at_fixed_modulation:v*Math.abs(N)}}
 const rows=[.001,.01,.1,.5,Math.PI/2,Math.PI,2*Math.PI].flatMap(q=>[1,.9999,.99].map(v=>{let a=row(q,v),b=row(q,v,10000);ck(Math.abs(a.optimal_directionality-b.optimal_directionality)<1e-8);ck(Math.abs(a.optimal_directionality)<=1+1e-12);ck(a.relative_pair_rate_at_optimum>=0);for(let i=0;i<=1000;i++){let p=2*Math.PI*i/1000,z=v*a.N*Math.sin(p)/(1+v*a.M*Math.cos(p));ck(Math.abs(z)<=Math.abs(a.optimal_directionality)+1e-8)}return a}));
 let near=rows[0];ck(Math.abs(near.optimal_directionality-Math.sqrt(.6))<1e-6);ck(Math.abs(near.relative_pair_rate_at_optimum/(near.q**2)-.6)<1e-6);ck(Math.abs(moments(0,10000).N)<1e-15);const ex=rows.find(x=>x.q===Math.PI/2&&x.visibility===1);
 return {model:"weak two-point quadratic modulation, ideal massless scalar line, no absolute emission or driver model",c,rows,quarter_pump_wavelength:ex,example_100W_radiated_force_N:100*Math.abs(ex.optimal_directionality)/c,checks};
}
console.log(JSON.stringify(calc(),null,2));
