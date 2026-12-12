// DAEDALUS-III-011; node models/daedalus_iii_011_cold_photon_gate_elimination_20261212.js
function run(){
 const q=1.602176634e-22,k=.08617333262,F=x=>1/(1+Math.exp(x)),check=(ok,m)=>{if(!ok)throw Error(m)};
 function cell(E,D,W,Th,Tc,Tg,H,C,G){
  const a=H*F(E/(k*Th)),b=H-a,f=C*F((E+D-W)/(k*Tc)),e=C-f,c=G*F(D/(k*Tg)),d=G-c;
  const weights=[b*d+b*e+c*e,a*d+a*e+f*d,a*c+b*f+c*f],Z=weights.reduce((x,y)=>x+y,0),[p0,pL,pR]=weights.map(x=>x/Z);
  const J=a*p0-b*pL,u=c*e/(d+e),v=f*d/(d+e),J2=(a*u-b*v)/(a+b+u+v),Jdirect=(H+C+G)/4*(F(E/(k*Th))-F((E-W)/(k*Tc)));
  const A=(E+D-W)/(k*Tc)-E/(k*Th)-D/(k*Tg),entropy=J*A;
  const P=J*W*q,Qh=J*E*q,Qg=J*D*q,Qc=J*(E+D-W)*q;
  return{E_meV:E,D_meV:D,W_meV:W,Th,Tc,Tg,H,C,G,p0,pL,pR,J,J2,Jdirect,eff_cold_rate:u+v,eff_cold_logratio:Math.log(u/v),A,entropy_kB_s:entropy,P,Qh,Qg,Qc,elastic_effective_W:J2*W*q,elastic_budget_optimal_W:Jdirect*W*q,gate_heat_to_output_ratio:D===0?null:W/Math.abs(D),ledger_error:Qh+Qg-Qc-P,stationarity_error:Math.max(Math.abs(J-(c*pL-d*pR)),Math.abs(J-(e*pR-f*p0)))};
 }
 const cases=[-10,-1,-.01,0,.01,1,10].map(D=>cell(50,D,3,330,300,300,1e9/3,1e9/3,1e9/3));
 let seed=11913,checks=0,maxClosure=0,maxStationary=0,maxRatio=0,minMargin=Infinity;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296};
 for(let j=0;j<4000;j++){let Tc=100+250*rand(),Th=Tc+10+150*rand(),E=5+100*rand(),W=E*(1-Tc/Th)*rand(),D=100*(rand()-.5),H=.01+rand(),C=.01+rand(),G=.01+rand(),o=cell(E,D,W,Th,Tc,Tc,H,C,G);
  check(o.J>=-1e-12&&o.J<=o.J2+1e-12&&o.J2<=o.Jdirect+1e-12,"dominance");
  check(o.eff_cold_rate<=Math.max(C,G)+1e-12,"budget");check(o.entropy_kB_s>=-1e-12,"entropy");
  maxRatio=Math.max(maxRatio,Math.abs(o.eff_cold_logratio-(E-W)/(k*Tc)));maxClosure=Math.max(maxClosure,Math.abs(o.ledger_error));maxStationary=Math.max(maxStationary,o.stationarity_error);minMargin=Math.min(minMargin,o.Jdirect-o.J);checks++;
 }
 const off=cell(50,1,3,300,300,300,1,1,1),stall=cell(50,1,50*(1-300/330),330,300,300,1,1,1);
 check(off.J<0&&Math.abs(stall.J)<1e-12,"equilibrium/stall");
 return{cases,example:cases.find(x=>x.D_meV===1),source:{reported_W:.13e-15,ideal_units_for_100W:100/.13e-15,base_K:.075,delta_K:.067},checks:{cases:checks,maxClosure,maxStationary,maxRatio,minMargin,seed_initial:11913},controls:{equal_temperature_positive_load_J:off.J,stall_J:stall.J}};
}
console.log(JSON.stringify(run(),null,2));
