'use strict';
const e=1.602176634e-19,hbar=6.62607015e-34/(2*Math.PI),mHe=6.64647699e-27;
const input={gap_meV:.7418,k0_Ainv:1.918,mass_ratio:.141,fit_halfwidth_Ainv:.1};
let checks=0;
function check(ok,reason){if(!ok)throw Error(reason);checks++}
const close=(x,y,rt=2e-11,at=1e-40)=>Math.abs(x-y)<=at+rt*Math.max(Math.abs(x),Math.abs(y));
function params(gap,k0,mass){const d=gap*1e-3*e,p0=hbar*k0*1e10,mu=mass*mHe;return {d,p0,mu,A:p0/mu}}
const p=params(input.gap_meV,input.k0_Ainv,input.mass_ratio);
function limits(p,g){
 const {A}=p;
 const Uminus=g*g/(2*A-g+2*Math.sqrt(A*(A-g)));
 const Uplus=g*g/(4*A+2*g);
 return {Uminus,Uplus};
}
function mode(p,g,U,branch){
 const {p0,mu,d,A}=p,minus=branch===-1;
 // Dimensionless velocity discriminant, evaluated with positive separation from the endpoint.
 let D=minus?(g+U)**2-4*U*A:(g-U)**2-4*U*A;
 if(D<0&&D>-1e-8)D=0;
 if(D<0)return null;
 const gf=minus?U+Math.sqrt(D):Math.sqrt(D)-U;
 if(gf<0)return null;
 const pi=p0+branch*mu*g,pf=p0+branch*mu*gf,Ei=d+.5*mu*g*g,Ef=d+.5*mu*gf*gf;
 const work=U*(pi+pf),flow=minus?gf-U:gf+U;
 return {U,gf,pi,pf,Ei,Ef,work,eta:work/Ei,relative_escape:flow,impulse_magnitude_Ns:pi+pf};
}
const rows=[];
for(const offset of [.01,.025,.05,.1]){
 const g=hbar*offset*1e10/p.mu;
 const {Uminus,Uplus}=limits(p,g),Ei=p.d+.5*p.mu*g*g,pm=p.p0-p.mu*g,pp=p.p0+p.mu*g;
 // R- minus endpoint has gf=U and no relative escape, a supremum.
 const etaMinus=(.5*p.mu*(g*g-Uminus*Uminus))/Ei,etaPlus=(Ei-p.d)/Ei;
 check(close((g+Uminus)**2,4*p.A*Uminus,1e-10,1e-9),'minus threshold');
 check(close(g*g,(4*p.A+2*g)*Uplus,1e-10,1e-9),'plus threshold');
 check(Uminus>Uplus&&Uminus<g,'minus limit');
 check(etaMinus<etaPlus&&etaPlus<1,'rest gap');
 let lastMinus=-1,lastPlus=-1;
 for(let i=0;i<=999;i++){
  const f=i/1000;
  const a=mode(p,g,f*Uminus,-1),b=mode(p,g,f*Uplus,1);
  for(const [r,br] of [[a,-1],[b,1]]){
   check(r!==null,'kinematically allowed');
   check(r.gf>=0&&r.gf<=g+1e-10,'outgoing fit interval');
   check(r.relative_escape>0,'outgoing relative escape');
   check(close(r.Ei-r.Ef,r.work,1e-9,1e-36),'lab work balance');
   check(r.eta>=-1e-13&&r.eta<1,'bounded efficiency');
   const vin=br===-1?-r.pi:r.pi,vout=br===-1?r.pf:-r.pf,V=br===-1?-r.U:r.U;
   check(close(r.Ei-V*vin,r.Ef-V*vout,1e-10,1e-37),'wall frame invariant');
   check(close(V*(vin-vout),r.work,1e-10,1e-37),'signed work');
   // Independent bisection on outgoing root of epsilon_f + U p_f = epsilon_i - U p_i.
   const lo0=br===-1?r.U:0;
   let lo=lo0,hi=g;
   for(let j=0;j<55;j++){
    const m=(lo+hi)/2;
    const delta=.5*p.mu*(m*m-g*g)+r.U*(2*p.p0+br*p.mu*(g+m));
    if(delta>0)hi=m;else lo=m;
   }
   check(close(r.gf,(lo+hi)/2,2e-9,1e-9),'independent root');
  }
  check(a.eta>=lastMinus-1e-12&&b.eta>=lastPlus-1e-12,'monotone work');
  lastMinus=a.eta;lastPlus=b.eta;
 }
 check(mode(p,g,1.00001*Uminus,-1)===null,'R- above cutoff');
 check(mode(p,g,1.00001*Uplus,1)===null,'R+ above cutoff');
 // Flux-normalized elastic static two-mode reflection, equal incident populations.
 for(let i=0;i<=1000;i++){
  const r=i/1000;
  const deltaMinus=-2*pm*r+(pp-pm)*(1-r);
  const deltaPlus=2*pp*r+(pp-pm)*(1-r);
  check(close(deltaMinus+deltaPlus,2*(pp-pm),1e-10,1e-36),'balanced reflection impulse');
  check((deltaMinus<0)===(r>(pp-pm)/(pp+pm)),'static pull threshold');
 }
 const exemplar=mode(p,g,.9*Uminus,-1);
 rows.push({offset_Ainv:offset,group_m_s:g,incident_meV:Ei/(1e-3*e),pure_static_pull_N_per_W:2*pm/Ei,pure_static_push_N_per_W:2*pp/Ei,static_same_branch_probability_threshold:(pp-pm)/(pp+pm),cutoff_pull_m_s:Uminus,cutoff_push_m_s:Uplus,reflect_pull_efficiency_supremum:etaMinus,reflect_push_efficiency_supremum:etaPlus,ratio_pull_push_efficiency:etaMinus/etaPlus,at_90pct_cutoff:{U_m_s:exemplar.U,outgoing_group_m_s:exemplar.gf,relative_escape_m_s:exemplar.relative_escape,work_fraction:exemplar.eta,impulse_Ns:exemplar.impulse_magnitude_Ns}});
}
// Independent parameter-corner sensitivity, not independent uncertainties or CI.
const corners=[];
for(const d of [.7408,.7428])for(const k of [1.916,1.920])for(const m of [.139,.143]){
 const q=params(d,k,m),g=hbar*.05*1e10/q.mu,lim=limits(q,g),Ei=q.d+.5*q.mu*g*g;
 corners.push({cutoff:lim.Uminus,eta:.5*q.mu*(g*g-lim.Uminus*lim.Uminus)/Ei});
}
const extrema=key=>({min:Math.min(...corners.map(r=>r[key])),max:Math.max(...corners.map(r=>r[key]))});
console.log(JSON.stringify({scope:'ideal narrow-band normal-incidence roton reflection; source and fluid reaction paid; no measured moving load',reference:input,derived:{p0_Ns:p.p0,mu_kg:p.mu,gap_J:p.d,characteristic_p0_over_mu_m_s:p.A},checks,rows,corner_sensitivity_at_offset_0_05:{cutoff_m_s:extrema('cutoff'),eta:extrema('eta')}},null,2));
