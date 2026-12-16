// JANUS-III-015: theoretical uniform-threshold countermodel; not a material fit.
function run() {
  const dv=46e-6, ds=383, m=dv/ds, Tc=320, pc=50e6, N=200000, G=1000000;
  const check=(ok,name)=>{if(!ok)throw Error(name);checks.push(name)};
  const checks=[];
  function frac(D,y,w){return w===0?(D>=y?1:0):Math.max(0,Math.min(1,(D-y)/w))}
  function optimum(span,w,h){
    const D=Math.max(0,span-h);
    if(D===0) return {y:0,f:0,W:0};
    const y=w===0?D:D<=2*w?D/2:D-w;
    const f=frac(D,y,w);
    return {y,f,W:ds*y*f};
  }
  function simulate(span,w,h){
    const {y,f,W}=optimum(span,w,h), Th=Tc+span, D=span-h;
    let count=0,Qh=0,Qc=0,Wh=0,Wc=0;
    for(let i=0;i<N;i++){
      const theta=Tc+h/2+(i+0.5)*w/N;
      const up=Th>=theta+y+h/2, down=Tc<=theta-h/2;
      if(D>0 && up && down){
        count++;
        Qh+=(theta+y)*ds/N;
        Qc+=theta*ds/N;
        Wh+=(pc+y/m)*dv/N;
        Wc+=pc*dv/N;
      }
    }
    const Wdisc=Wh-Wc, residual=Qh-Qc-Wdisc, S=Qc/Tc-Qh/Th;
    let grid=0;
    for(let i=0;i<=G;i++){const z=Math.max(0,D)*i/G;grid=Math.max(grid,ds*z*frac(Math.max(0,D),z,w));}
    const id=`span=${span},w=${w},h=${h}`;
    check(Math.abs(grid-W)<=1e-6*Math.max(1,W),`${id}: grid optimum`);
    check(Math.abs(Wdisc-W)<=2e-5*Math.max(1,ds*span),`${id}: discrete work`);
    check(Math.abs(residual)<1e-6,`${id}: energy closure`);
    check(S>=-1e-9,`${id}: reservoir entropy`);
    check(Wdisc<=Qh*(1-Tc/Th)+1e-6,`${id}: Carnot`);
    return {span_K:span,width_K:w,margin_K:h,delta_pressure_MPa:y/m/1e6,active_fraction:f,domain_count:count,ideal_finite_work_J_kg:W,full_stroke_work_J_kg:ds*span,ratio_to_full:span?W/(ds*span):null,grid_max_J_kg:grid,discrete_work_J_kg:Wdisc,hot_heat_J_kg:Qh,cold_heat_J_kg:Qc,energy_residual_J_kg:residual,reservoir_entropy_J_kg_K:S};
  }
  const rows=[0,1,3,5,25].flatMap(span=>[0,2].map(h=>simulate(span,10,h)));
  check(rows[0].ideal_finite_work_J_kg===0,"zero-span null");
  check(optimum(5,10,5).W===0,"margin >= span null");
  check(optimum(5,0,0).W===ds*5,"sharp reversible limit");
  check(optimum(20,10,0).W===ds*10,"continuous at 2w");
  return {input:{dv_m3_kg:dv,ds_J_kg_K:ds,m_K_GPa:m*1e9,Tc_K:Tc,pc_MPa:pc/1e6,domain_count:N,grid_intervals:G},rows:rows.map((r)=>({...r,pressure_scope:r.span_K<=5?"illustrative below 0.1 GPa":"formal branch control only; beyond material source regime"})),checks:checks.length,check_names:checks,status:"PASS_SCOPED_COUNTERMODEL"};
}
console.log(JSON.stringify(run(),null,2));
