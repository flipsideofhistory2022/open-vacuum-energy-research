// ICARUS-III-005 — loaded B1 diffusiophoretic sphere; conditional Stokes model
function run(){
 const a=0.5e-6,mu=1e-3,U0=1e-6,B1=1.5*U0,zeta=6*Math.PI*mu*a,scale=zeta*U0**2;
 const xBest=3-Math.sqrt(6),etaBest=5-2*Math.sqrt(6);
 function exact(x){
  const U=x*U0,F=zeta*(U0-U),Pload=F*U,Pslip=scale*(3-x),D=Pslip-Pload;
  return {x,U_m_s:U,F_N:F,Pload_W:Pload,Pslip_W:Pslip,D_W:D,eta:Pload/Pslip,Pdirect_W:Pload+zeta*U**2};
 }
 function integrate(x,n){
  const U=x*U0,A=a*(1.5*U-B1),B=a**3*(B1-.5*U);
  let force=0,slip=0,work=0;
  for(let j=0;j<n;j++){
   const t=-1+(j+.5)*2/n,s=Math.sqrt(1-t*t);
   const rr=mu*(-3*A/a**2-6*B/a**4)*t,rt=-3*mu*B/a**4*s;
   const dA=4*Math.PI*a*a/n;
   force+=(rr*t-rt*s)*dA;
   slip-=B1*s*rt*dA;
   work-=(U*t*rr+(-U+B1)*s*rt)*dA;
  }
  return {F_N:force,Pslip_W:slip,D_W:work};
 }
 const rows=[0,.25,.5,xBest,.75,1].map(x=>exact(x));
 const quadrature=rows.map(r=>({x:r.x,n:8192,...integrate(r.x,8192)}));
 let checks=[];function test(name,pass){checks.push({name,pass:!!pass});}
 function near(x,y,s){return Math.abs(x-y)/s<2e-7;}
 for(let i=0;i<rows.length;i++){
  const r=rows[i],q=quadrature[i];
  test(`surface force x=${r.x}`,near(r.F_N,q.F_N,zeta*U0));
  test(`surface slip work x=${r.x}`,near(r.Pslip_W,q.Pslip_W,scale));
  test(`surface dissipation x=${r.x}`,near(r.D_W,q.D_W,scale));
 }
 test("grid maximum power",Array.from({length:10001},(_,i)=>exact(i/10000).Pload_W).every(p=>p<=exact(.5).Pload_W+1e-35));
 test("grid maximum efficiency",Array.from({length:10001},(_,i)=>exact(i/10000).eta).every(p=>p<=etaBest+1e-14));
 test("efficiency stationary expression",Math.abs(exact(xBest).eta-etaBest)<1e-14);
 test("stall and unloaded zero useful work",exact(0).Pload_W===0&&exact(1).Pload_W===0);
 test("Lighthill proxy one half",Math.abs(scale/exact(1).Pslip_W-.5)<1e-14);
 test("load operating-point efficiency one tenth",Math.abs(exact(.5).eta-.1)<1e-14);
 test("direct-force comparison at max power",Math.abs(exact(.5).Pslip_W/exact(.5).Pdirect_W-5)<1e-14);
 test("all energy ledgers positive",rows.every(r=>r.D_W>0&&r.Pload_W>=0));
 return {scope:"ICARUS-III-005",execution:"JavaScript V8 executed; no chemistry or physical experiment",reference_fixture:{a_m:a,mu_Pa_s:mu,U0_m_s:U0,B1_m_s:B1,zeta_N_s_m:zeta,stall_force_N:zeta*U0,reference_drag_power_W:scale,source:"Williams et al. Phys Rev Fluids 9,014201 (2024), 1 µm diameter and order 1 µm/s; viscosity and exact speed stipulated, not fitted"},max_power:exact(.5),max_efficiency:exact(xBest),ideal_100W_independent_particles:100/exact(.5).Pload_W,rows,quadrature,checks,total:checks.length,passed:checks.filter(r=>r.pass).length};
}
if(typeof module!=='undefined' && require.main===module) console.log(JSON.stringify(run(),null,2));
