function calc(){const c=299792458,G=6.67430e-11,mu=3.986004418e14,R=6371000,E=1e6,M=100,m=E/c**2;let checks=0;function chk(b){if(!b)throw Error("check "+checks);checks++}
function A(s){return s*s*(3-s*s)/(1-s*s)**2}function B(s){return s*s/(1-s*s)}
const rows=[1,10,100,1000].map(L=>{let s=L/R;return {L_m:L,relative_gradient_gain:A(s),delta_force_N:mu/R**2*m*A(s),delta_accel_m_s2:mu/R**2*m*A(s)/M,ordinary_1kg_delta_force_N:mu/R**2*A(s),delta_potential_J:-mu*m/R*B(s)}})
for(const s of [.0001,.001,.01,.1,.5,.9]){const ref=.5/(1-s)**2+.5/(1+s)**2-1;chk(Math.abs(A(s)-ref)<1e-12*Math.max(1,ref));for(let i=0;i<=1000;i++){let x=-s+2*s*i/1000;let f=1/(1+x)**2,upper=(s-x)/(2*s)/(1-s)**2+(x+s)/(2*s)/(1+s)**2;chk(f<=upper+1e-12*Math.max(1,upper));chk(f>=1-2*x-1e-12)}}
const ra=R+400000,rb=R+1000000,L=10;const deltaU=r=>-mu*m/r*B(L/r);const work=deltaU(rb)-deltaU(ra);chk(work>0);chk(A(0)===0);return {c,G,mu,R,E,M,m_kg:m,monopole_added_weight_N:mu/R**2*m,source_accel_at_1m:G*m,energy_J_for_1m_s2_at_1m:c*c/G,rows,cycle:{ra,rb,L,deltaUa_J:deltaU(ra),deltaUb_J:deltaU(rb),actuator_net_work_J:-work,orbital_work_J:-work,reverse_orbital_work_J:work},checks}}
console.log(JSON.stringify(calc(),null,2));
