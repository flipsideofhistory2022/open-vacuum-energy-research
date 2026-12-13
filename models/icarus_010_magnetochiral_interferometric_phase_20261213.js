function calc(){
 const hbar=1.054571817e-34,e=1.602176634e-19,alpha=7.2973525643e-3,u=1.66053906660e-27,me=9.1093837139e-31,eps0=8.8541878128e-12;
 const mass=130.2*u,lambda=480e-9,n=1.43,rho=820,N=rho/mass,rot=-15.46*.82*10*Math.PI/180,lch=rot*lambda**2/(8*Math.PI**2*(n-1)),pol=2*eps0*(n-1)/N,beta=eps0*rot*lambda**2/(4*Math.PI**2*N);
 const coefficient=-(2*alpha/(9*Math.PI))*lch*(Math.log(12*u/me)+1)*e,p10=Math.abs(coefficient)*10;
 const pRef=1.4e-34,kappa=pRef/10;let checks=0;function ck(b){if(!b)throw Error("check "+checks);checks++}
 const s=x=>x<=0?0:x>=1?1:x*x*(3-2*x),ds=x=>x<=0||x>=1?0:6*x*(1-x);
 const d=t=>s(t/.25)-s((t-.5)/.25),dd=t=>ds(t/.25)/.25-ds((t-.5)/.25)/.25;
 function run(on,off){let a=0,b=0,net=0;let pts=[...new Set([0,.25,.5,.75,1,...on,...off])].sort((a,b)=>a-b);
 for(let i=1;i<pts.length;i++){let lo=pts[i-1],hi=pts[i];for(const [z,w] of [[-Math.sqrt(3/5),5/9],[0,8/9],[Math.sqrt(3/5),5/9]]){let t=(lo+hi)/2+z*(hi-lo)/2,W=w*(hi-lo)/2,B=s((t-on[0])/(on[1]-on[0]))-s((t-off[0])/(off[1]-off[0])),Bd=ds((t-on[0])/(on[1]-on[0]))/(on[1]-on[0])-ds((t-off[0])/(off[1]-off[0]))/(off[1]-off[0]);a+=W*B*dd(t);b-=W*Bd*d(t);net+=W*Bd}}ck(Math.abs(a-b)<1e-12);ck(Math.abs(net)<1e-12);return {action_integral:a,force_integral:b,net_field_change:net}}
 const timings=[["separated ramps",[.3,.4],[.8,.9],-1],["equal separation",[.3,.4],[.4,.5],0],["early ramps",[0,.05],[.05,.1],null],["both after recombination",[.8,.85],[.9,.95],0]].map(([label,on,off,expected])=>{let b=run(on,off);if(expected!==null)ck(Math.abs(b.action_integral-expected)<1e-12);ck(Math.abs(b.action_integral)<=1+1e-12);return {label,on,off,...b}});
 const scenarios=[.1,1,10].flatMap(B=>[1e-5,1e-4,1e-3].map(L=>{let phi=kappa*B*L/hbar;return {B_T:B,L_m:L,phase_rad:phi,ideal_independent_events_SNR1:Math.ceil(1/phi**2)}}));
 let phi=pRef*.001/hbar,signals=[];for(const chi of [-1,1])for(const b of [-1,1])signals.push({chi,b,value:.3+.04*chi+.07*b+chi*b*phi});let contrast=signals.reduce((s,x)=>s+x.chi*x.b*x.value,0)/4;ck(Math.abs(contrast-phi)<1e-15);ck(Math.abs(lch-beta/pol)<1e-28);
 return {source_reported:{p10_kg_m_s:pRef,B_T:10,mass_u:130.2,lambda_m:lambda,index:n,density_kg_m3:rho,specific_rotation_deg_per_dm_per_g_cm3:-15.46},reconstructed:{mass_kg:mass,number_density_m3:N,rotation_rad_per_m:rot,chiral_length_m:lch,alphaE_SI:pol,beta_SI:beta,p10_kg_m_s:p10,velocity_m_s:pRef/mass,kinetic_energy_J:pRef*pRef/(2*mass)},timings,scenarios,contrast_rad:contrast,checks}
}
console.log(JSON.stringify(calc(),null,2));
