function calc(){
 const h=6.62607015e-34,c=299792458,hbar=h/(2*Math.PI),a=1e6,b0=1e6,fa=1e9,fb=4e9,v=100,d=1e-8;
 let checks=0;const ck=(ok)=>{if(!ok)throw Error("assert "+checks);checks++};
 function row(g,l){const b=b0+l,t=4*g*g/a;if(b<=t)throw Error("unstable");const J=4*g*g*b/((a+b)*(b-t)),na=J/a,nb=J/b,m=J/(2*g),R=J*l/b,P=h*fb*R,W=h*(fa+fb)*J;
 ck(Math.abs(2*g*m-a*na)<1e-8*Math.max(J,1));ck(Math.abs(2*g*m-b*nb)<1e-8*Math.max(J,1));ck(Math.abs(g*(1+na+nb)-(a+b)*m/2)<1e-8*Math.max(g,1));ck(Math.abs(W-(h*fa*J+h*fb*b0*nb+P))<1e-12*W);ck(P<=W+1e-30);return {load_per_s:l,pair_rate_per_s:J,mean_n_a:na,mean_n_b:nb,anomalous_m:m,exported_excitation_W:P,mechanical_input_W:W,local_energy_fraction:P/W,drag_N:W/v,stability_ratio:t/b}}
 const rows=[.05,.2,.4,.49].map(r=>{const g=r*a,t=4*g*g/a,l=Math.sqrt((a+b0)*(b0-t)),best=row(g,l);for(let j=0;j<=200;j++)ck(row(g,l*Math.exp((j-100)/20)).exported_excitation_W<=best.exported_excitation_W*(1+1e-12));return {g_over_a:r,optimal:best}});
 const kx=2*Math.PI*(fa+fb)/v;const geom=[10,100,1000].map(v=>({speed_m_s:v,minimum_kx_per_m:2*Math.PI*(fa+fb)/v,kx_d:2*Math.PI*(fa+fb)*d/v,amplitude_factor:Math.exp(-2*Math.PI*(fa+fb)*d/v),squared_factor:Math.exp(-4*Math.PI*(fa+fb)*d/v)}));
 return {model:"resonant two-mode pair creation, Markov vacuum baths; synthetic",a,b0,fa,fb,v,d,kx,rows,geom,checks}
}
console.log(JSON.stringify(calc(),null,2));
