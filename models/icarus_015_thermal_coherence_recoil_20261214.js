function calc(){
 const h=6.62607015e-34,kB=1.380649e-23,c=299792458;let checks=0;
 function ck(x){if(!x)throw Error("check "+checks);checks++}
 function row(g,j,nh=1,nc=0){const A=1+g,B=1,R=4*j*j/(A+B),dn=g*(nh-nc)*B/(A*B+4*j*j),x=dn*(1+R/B),y=dn*R/B,z=-2*j*dn/(A+B),plus=(x+y-2*z)/2,minus=(x+y+2*z)/2,Q=x+y,D=plus-minus;
 ck(Math.abs(g*(nh-nc-x)-Q)<1e-10*Math.max(1,Math.abs(Q)));ck(Math.abs(-A*x+g*(nh-nc)+2*j*z)<1e-10*Math.max(1,Math.abs(Q)));ck(Math.abs(-B*y-2*j*z)<1e-10*Math.max(1,Math.abs(Q)));ck(Math.abs(-.5*(A+B)*z+j*(y-x))<1e-10*Math.max(1,Math.abs(Q)));
 if(nh>=nc){ck(plus>=-1e-12&&minus>=-1e-12);ck(D<=Q+1e-12);ck(x*y>=z*z-1e-12)}
 return {gamma_over_kappa:g,J_over_kappa:j,delta_na:x,delta_nb:y,imag_coherence:z,positive_port:plus,negative_port:minus,net_heat_flux_photons_per_kappa:Q,directed_flux_photons_per_kappa:D,directionality:Q===0?null:D/Q}
 }
 function integral(g,j,N){let P=0,M=0;for(let i=0;i<N;i++){let t=Math.PI*((i+.5)/N-.5),w=Math.tan(t),a=1+g,b=1,re=a*b/4+j*j-w*w,im=-w*(a+b)/2,den=re*re+im*im,weight=(1+w*w)/(2*N);P+=g/2*((b/2+j)**2+w*w)/den*weight;M+=g/2*((b/2-j)**2+w*w)/den*weight}return {plus:P,minus:M}}
 const opt=[.1,1,4,10].map(g=>{let d=row(g,Math.sqrt((2+g)/8)),f=row(g,Math.sqrt(1+g)/2);for(let i=0;i<=160;i++){let j=Math.exp(-5+i/16),r=row(g,j);ck(r.directionality<=d.directionality+1e-12);ck(r.directed_flux_photons_per_kappa<=f.directed_flux_photons_per_kappa+1e-12)}let integ=integral(g,f.J_over_kappa,16000),integ2=integral(g,f.J_over_kappa,32000);ck(Math.abs(integ2.plus-f.positive_port)<1e-10);ck(Math.abs(integ2.minus-f.negative_port)<1e-10);ck(Math.abs(integ.plus-integ2.plus)<1e-10);return {g,max_directionality:d,max_recoil:f,spectral_integral:integ2}});
 let equ=row(1,.5,2,2),rev=row(1,.5,0,1);ck(equ.net_heat_flux_photons_per_kappa===0&&equ.directed_flux_photons_per_kappa===0);ck(Math.abs(rev.directed_flux_photons_per_kappa+row(1,.5).directed_flux_photons_per_kappa)<1e-12);
 let freq=5e9,kappa=1e6,Th=.3,Tc=.03,nh=1/Math.expm1(h*freq/(kB*Th)),nc=1/Math.expm1(h*freq/(kB*Tc)),ex=row(1,Math.sqrt(2)/2,nh,nc),heat=h*freq*kappa*ex.net_heat_flux_photons_per_kappa,force=h*freq*kappa*ex.directed_flux_photons_per_kappa/c;
 return {model:"passive near-degenerate two-mode thermal input-output, opposing cold channels",opt,equilibrium:equ,reverse_gradient:rev,example:{freq_Hz:freq,kappa_per_s:kappa,Th_K:Th,Tc_K:Tc,nh,nc,...ex,heat_W:heat,recoil_N:force,ideal_directed_recoil_at_matched_heat_N:heat/c},checks}
}
console.log(JSON.stringify(calc(),null,2));
