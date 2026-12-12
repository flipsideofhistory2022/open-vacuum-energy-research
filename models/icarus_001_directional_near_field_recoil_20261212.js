function calculate(){
 const c=299792458;let checks=0;
 function check(v){if(!v)throw Error("check "+checks);checks++}
 function gain(q,d,eta=1,D=1){return eta*D*Math.hypot(1,q)*Math.exp(-4*Math.PI*d*q)}
 function optimum(d,eta=1,D=1){const a=4*Math.PI*d;const candidates=[0];if(a>0&&a<=.5)candidates.push((1+Math.sqrt(1-4*a*a))/(2*a));return candidates.reduce((b,x)=>gain(x,d,eta,D)>gain(b,d,eta,D)?x:b,0)}
 const rows=[.001,.01,.025,.05,.1].map(d=>{const q=optimum(d),g=gain(q,d),f=Math.exp(-4*Math.PI*d*q);for(let i=0;i<=20000;i++){let x=i/20000*Math.max(10,2/(4*Math.PI*d));check(g+1e-10>=gain(x,d))}check(Math.abs(g-Math.hypot(1,q)*f)<1e-12);check(gain(q,d,.5,0)===0);check(Math.abs(gain(q,d,.5,-1)+.5*g)<1e-12);return {d_over_lambda:d,q,mode_fraction:f,ideal_gain:g,half_efficiency_gain:g/2,ideal_force_N_at_100W:100*g/c,ideal_acceleration_m_s2_at_100kg:g/c}});
 check(Math.abs(gain(0,.1)-1)<1e-12);check(gain(20,1)<1e-90);let lo=.025,hi=.05;for(let i=0;i<70;i++){let m=(lo+hi)/2;if(gain(optimum(m),m)>1+1e-14)lo=m;else hi=m}return {model:"assumed fixed drive budget, exponential overlap and directional single-mode recoil; not material data",c,photon_N_per_W:1/c,rows,ideal_superphoton_gap_threshold_over_lambda:(lo+hi)/2,checks};
}
console.log(JSON.stringify(calculate(), null, 2));
