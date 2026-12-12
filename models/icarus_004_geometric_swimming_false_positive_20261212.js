function calc(){
 const c=299792458,mu=3.986004418e14,r=6371000,l=1,dl=.1,da=.1,alpha=Math.PI/4,eta=.1;let checks=0;
 function check(x){if(!x)throw Error("check "+checks);checks++}
 const k=mu/c**2/r**3,geom=-mu/c**2/r**4*l**3*Math.sin(2*alpha)*dl*da,A=3*mu/r**4*eta*l*l;
 function integrate(T,N){let z=0,v=0;for(let i=0;i<N;i++){let t=(i+.5)/N*T,dt=T/N,a=A*Math.sin(2*Math.PI*t/T);z+=(T-t)*a*dt;v+=a*dt}return {z,v}}
 const rows=[.01,.1,1,10].map(T=>{const f=integrate(T,20000),g=integrate(T,40000),exact=A*T*T/(2*Math.PI);check(Math.abs(g.z/exact-1)<1e-7);check(Math.abs(g.v)<A*T*1e-12);check(Math.abs(f.z/g.z-1)<1e-7);return {T_s:T,newtonian_odd_displacement_m:g.z,analytic_m:exact,terminal_delta_v_m_s:g.v,unit_coefficient_GR_displacement_m:geom,ratio_newtonian_to_abs_GR:Math.abs(g.z/geom)}});
 const sites=[["Earth",mu,r],["Sun",1.32712440018e20,6.957e8],["illustrative white dwarf",.6*1.32712440018e20,7e6]].map(([name,mu,r])=>({name,compactness:mu/(c*c*r),curvature_scale_m_minus2:mu/(c*c*r**3),radial_tripod_unit_coefficient_m:-mu/(c*c*r**4)*l**3*dl*da,less_suppressed_scale_m:mu/(c*c*r**3)*l*l*dl*da}));
 check(Math.abs(rows[2].analytic_m/rows[1].analytic_m-100)<1e-10);check(geom<0);return {c,mu,r,l,dl,da,alpha,eta,A_m_s2:A,curvature:k,geom_unit_coefficient_m:geom,sites,rows,checks,notes:"GR coefficient f unknown, values scale only. Newtonian leading frozen-radius odd acceleration, not complete GR trajectory."}
}
console.log(JSON.stringify(calc(),null,2));
