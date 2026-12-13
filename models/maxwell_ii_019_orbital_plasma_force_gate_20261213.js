function experiment(ref){
 const V=ref.speed_km_s*1000, U=30000, n=ref.density_cm3*1e6, A=1e6, mp=1.67262192369e-27, eta=.5,C=1;
 const w=Math.hypot(V,U),m=mp*n*w*A,K=.5*m*w*w,h=C/(eta*K),Jr=m*V,Jt=-m*U,R=m*w*Math.sqrt(1-h);
 const cross0=R>=Jr?Math.sqrt(R*R-Jr*Jr):null, h0=U*U/(w*w), C0=eta*.5*m*U*U;
 const radialMinimum=Jr-Math.sqrt(R*R-Jt*Jt),Ftmax=Jt+R,FrAtMax=Jr;
 let checks=0;const check=(x,msg)=>{checks++;if(!x)throw Error(msg)};
 const maxP=U*Ftmax;
 function state(Fx,Fy){
  const ox=V-Fx/m,oy=-U-Fy/m;
  const kout=.5*m*(ox*ox+oy*oy),outLab=.5*m*(ox*ox+(oy+U)**2),inLab=.5*m*V*V;
  const harvest=K-kout, mechanical=U*Fy;
  check(Math.abs(inLab-outLab-harvest-mechanical)<1e-10,"Galilean ledger");
  check(harvest>=-1e-10,"nonnegative harvest");
  return {radial_N:Fx,prograde_N:Fy,relative_particle_out_W:kout,heliocentric_particle_out_W:outLab,removed_relative_kinetic_W:harvest,mechanical_W:mechanical,net_electric_W:eta*harvest-C};
 }
 const boundary=[];
 for(let i=0;i<360;i++){const t=i*Math.PI/180;const s=state(Jr+R*Math.cos(t),Jt+R*Math.sin(t));check(Math.abs(s.removed_relative_kinetic_W-C/eta)<1e-10,"disk boundary");check(s.prograde_N<=Ftmax+1e-14,"prograde optimum");if(s.prograde_N>=0)check(s.radial_N>=radialMinimum-1e-14,"radial minimum");}
 const max=state(FrAtMax,Ftmax),min=state(radialMinimum,0),controlOffR=m*w;
 check(Math.abs((Jr*Jr+Jt*Jt)-controlOffR**2)<1e-18,"no harvest origin");
 check(C>C0&&cross0===null,"zero radial infeasible");
 check(radialMinimum>0&&Ftmax>0,"outward prograde condition");
 check(Math.abs(max.mechanical_W-maxP)<1e-12,"max mechanical");
 return {inputs:{V,U,n,A,mp,eta,C},relative_speed_m_s:w,mass_flux_kg_s:m,K_W:K,h,Jr_N:Jr,Jt_N:Jt,R_N:R,zero_radial_any_force_possible:cross0!==null,zero_radial_max_control_W:C0,zero_radial_h_max:h0,minimum_radial_N_for_nonnegative_prograde:radialMinimum,max_prograde_N:Ftmax,at_max_prograde:max,at_min_radial_nonnegative_prograde:min,checks,scope:"cold proton beam, instantaneous circular-orbit velocity example, external solar wind, no other momentum or energy ports; kinematic not device or trajectory"};
}
const ref = {"speed_km_s":420,"density_cm3":5};
console.log(JSON.stringify(experiment(ref),null,2));
