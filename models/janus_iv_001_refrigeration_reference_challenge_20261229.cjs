// JANUS-IV-001: Independent reviewer arithmetic and restored-duty exergy controls.
// SI mean watts, kelvin. Synthetic controls are not measured plant states.
function review() {
  const off=61700, on=53900, G=100, A=1, D=off-on;
  const T0=300, Tc=270;
  const near=(a,b,t=1e-8)=>Math.abs(a-b)<=t;
  let checks=0;
  function check(c,label){if(!c) throw Error(label);checks++}
  function margin(f,b,u){return G-A-f*D-b-u}
  const cases=[
    [0,0,0],[0,99,0],[0,100,0],[.01,0,0],
    [.01,20,0],[.01,21,0],[.01,10,12],[.05,0,0],[1,0,0]
  ].map(([f,b,u])=>({f,additional_reference_saving_W:b,paired_error_upper_W:u,lower_margin_W:margin(f,b,u)}));
  check(near(D,7800),"reported power gap");
  check(near(margin(0,0,0),99),"owner no-loss control");
  check(near(margin(99/D,0,0),0),"owner break-even control");
  check(near(margin(1,0,0),-7701),"owner full-loss control");
  check(near(margin(0,99,0),0),"optimized reference break-even");
  check(near(margin(0,100,0),-1),"stronger conventional control");
  check(near(margin(.01,0,0),21),"one-percent loss control");
  check(near(margin(.01,10,12),-1),"joint adverse uncertainty control");
  // Single cold reservoir, heat rejected to ambient, closed working-fluid inventory.
  // B_serv=Q_c*(T0/Tc-1); D_ex=P_net-B_serv >= 0.
  // Also compute Q_h=Q_c+P_net and S_gen=Q_h/T0-Q_c/Tc.
  function ledger(P,Q){
    const B=Q*(T0/Tc-1), H=Q+P, sigma=H/T0-Q/Tc, destruction=P-B;
    check(sigma>=0 && destruction>=0,"nonnegative entropy/exergy destruction");
    check(near(T0*sigma,destruction),"Gouy-Stodola");
    check(near(H-Q-P,0),"first law");
    return {P_net_W:P,Q_c_W:Q,Q_h_W:H,B_service_W:B,S_gen_W_K:sigma,exergy_destruction_W:destruction,COP:Q/P};
  }
  const equalService={off:ledger(off,150000),on:ledger(on,150000),
    hypothetical_candidate:ledger(on+A-G,150000),stronger_conventional:ledger(on-100,150000)};
  check(near(equalService.on.exergy_destruction_W-equalService.hypothetical_candidate.exergy_destruction_W,99),"input saving equals destruction reduction");
  check(near(equalService.stronger_conventional.P_net_W-equalService.hypothetical_candidate.P_net_W,-1),"optimized reference defeats candidate");
  const sameEfficiency={off:ledger(off,3*off),on:ledger(on,3*on)};
  check(near(sameEfficiency.off.COP,sameEfficiency.on.COP),"unmatched service can reproduce power gap with unchanged COP");
  check(near(sameEfficiency.off.P_net_W-sameEfficiency.on.P_net_W,D),"unmatched service reproduces reported gap");
  return {inputs:{off_W:off,on_W:on,G_assumed_W:G,A_assumed_W:A,D_W:D,T0_K:T0,Tc_K:Tc},thresholds:{max_joint_penalty_at_f0_W:99,max_joint_penalty_at_f1pct_W:21,reference_improvement_break_even_pct_on:100*99/on,owner_fraction_break_even:99/D},cases,equalService,sameEfficiency,checks_passed:checks};
}
if (typeof module !== "undefined" && require.main===module) console.log(JSON.stringify(review(),null,2));