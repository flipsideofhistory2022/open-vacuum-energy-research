function experiment(){
 const mu=398600441800000,r=6371000,l=1,eta=.1,T=1,c=299792458;
 const z=(l/r)**2, A=5*mu/r**2*z*z*eta**2/4;
 const gr=mu*l**3*.1*.1/(c*c*r**4),smax=z*(.5+eta*Math.sqrt(.75));
 let checks=0;const check=(x,m)=>{checks++;if(!x)throw Error(m)};
 function bin(n,k){let b=1;for(let j=1;j<=k;j++)b*= (n-j+1)/j;return b}
 function oddNormalized(t){
  const v=Math.sin(2*Math.PI*t)**3;
  let s=0;
  // Difference of paired moments, averaged over opposite gaits, relative to leading A.
  for(let n=2;n<=8;n++){
   for(let j=2;j<=n;j+=2){
    const k=j/2;let dv=0;
    for(let m=1;m<=k;m+=2)dv+=bin(k,m)*.5**(k-m)*(.25*v)**m;
    s+=(2*n+1)/5*z**(n-2)*bin(n,j)*.5**(n-j)*eta**(j-2)*4*dv;
   }
  }
  return s;
 }
 function integrate(N){let dx=0,dv=0;for(let i=0;i<N;i++){const t=(i+.5)/N,a=oddNormalized(t);dx+=(1-t)*a/N;dv+=a/N;}return {dimensionless_displacement:dx,dimensionless_impulse:dv,displacement_m:A*T*T*dx,velocity_m_s:A*T*dv};}
 for(let i=0;i<=100;i++){const t=i/100,v=Math.sin(2*Math.PI*t)**3,u=Math.sqrt(.5+.25*v),aa=.5+eta*u,bb=.5-eta*u;check(aa>0&&bb>0&&aa<=1&&bb<=1,"positions");check(Math.abs((aa+bb)/2-.5)<1e-15,"Q2");check(Math.abs((aa*aa+bb*bb)/2-(.25+eta*eta*(.5+.25*v)))<1e-15,"Q4");check(Math.abs(oddNormalized(t)+oddNormalized(1-t))<1e-12,"reversal")}
 const lo=integrate(10000),hi=integrate(20000),analytic=A*T*T/(3*Math.PI);
 check(Math.abs(hi.dimensionless_impulse)<1e-13,"impulse");check(Math.abs(hi.displacement_m/analytic-1)<1e-10,"leading");check(Math.abs(lo.displacement_m/hi.displacement_m-1)<1e-10,"refine");
 // omitted terms n>=9, each normalized moment half-difference <= smax^n.
 const tail_accel_bound=mu/r**2*smax**9*(19/(1-smax)+2*smax/(1-smax)**2);
 return {mu,r,l,eta,T,c,A,gr_unit_coefficient_m:gr,analytic_displacement_m:analytic,ratio_to_gr_scale:analytic/gr,lo,hi,tail_accel_bound,checks,scope:"four equal positive point masses at +/-a,+/-b; fixed radius, Newtonian inward gravity, constant second moment, endpoint-rest gait; not a covariant trajectory"};
}
console.log(JSON.stringify(experiment(),null,2));
