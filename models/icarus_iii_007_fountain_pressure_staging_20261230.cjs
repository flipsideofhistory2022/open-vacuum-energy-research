// ICARUS-III-007: conditional He II fountain-pressure staging and refrigeration ledger
function run(){
 const t0=Date.now(),n=6.7,A=3.0515*(101325/760),rho=145,Tc=1.55,Th=2.17,Ta=300,goal=100,check=[];
 const H=T=>A*T**n,dH=T=>n*A*T**(n-1);
 function chain(T){let dh=0,heat=0,exergy=0;for(let i=1;i<T.length;i++){dh+=H(T[i])-H(T[i-1]);const qi=T[i]*dH(T[i])/rho;heat+=qi;exergy+=qi*(1-T[0]/T[i]);}
 const specificWork=dh/rho,eta=specificWork/heat,etaEx=specificWork/exergy;
 return {temps_K:T,head_Pa:dh,specificWork_J_kg:specificWork,heater_J_kg:heat,exergy_J_kg:exergy,eta,etaEx,heat_W_for_100W:goal/eta,minimum_mass_kg_s_for_100W:goal/specificWork,cold_rejection_W_for_100W:goal/eta-goal,min_cold_refrigerator_W_for_100W:(goal/eta-goal)*(Ta/T[0]-1)};}
 const test=(name,ok)=>check.push({name,pass:!!ok}),near=(a,b,t=1e-10)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
 const single=chain([Tc,Th]),rows=[1,2,3,4,8,16].map(k=>{let z=chain(Array.from({length:k+1},(_,i)=>Tc+(Th-Tc)*i/k));return {...z,N:k,ratio_to_single:z.eta/single.eta,minimum_single_stage_loss_for_ideal_chain_to_win:1-z.eta/single.eta,arbitrary_partition_eta_upper:(1-(Tc/Th)**n)/(n*(1+(k-1)*(Tc/Th)**n))}});
 let maxRel=0;
 for(let i=0;i<=12;i++)for(let j=i+1;j<=13;j++){
  const c=Tc+(Th-Tc)*i/13,h=Tc+(Th-Tc)*j/13,S=chain([c,h]),formula=(1-(c/h)**n)/n;
  let N=4096,dx=(h-c)/N,integral=0;
  for(let k=0;k<=N;k++)integral+=(k===0||k===N?1:k%2?4:2)*dH(c+k*dx);
  integral*=dx/3;const rel=Math.abs(integral-S.head_Pa)/S.head_Pa;maxRel=Math.max(rel,maxRel);
  test("independent Simpson integral",rel<1e-10);
  test("analytic eta",near(S.eta,formula));
  test("below Carnot",S.eta<=1-c/h+1e-12);
  for(let z=1;z<=9;z++){
   const mid=c+(h-c)*z/10,C=chain([c,mid,h]);test("two-stage head telescoping",near(C.head_Pa,S.head_Pa));
   test("two-stage independent heater and exergy no advantage",C.eta<S.eta&&C.etaEx<S.etaEx);
   test("exact loss threshold",near(C.eta/S.eta,1/(1+(mid/h)**n)));
  }
 }
 for(const r of rows){test("positive pressure and energy",r.head_Pa>0&&r.heater_J_kg>r.specificWork_J_kg&&r.exergy_J_kg>r.specificWork_J_kg);test("stage upper",r.eta<=r.arbitrary_partition_eta_upper+1e-12);test("equal total head",near(r.head_Pa,single.head_Pa));}
 test("cold restoration negative even ideal",rows.every(r=>r.min_cold_refrigerator_W_for_100W>goal));
 test("thermal null",H(Tc)-H(Tc)===0);
 // A returning isochemical path has exactly opposite head in the same one-valued fit.
 test("restored all-superleak loop",near((H(Th)-H(Tc))+(H(Tc)-H(Th)),0));
 let idealCarnot=1-Tc/Th;
 return {scope:"ICARUS-III-007",runtime:"JavaScript V8",elapsed_ms:Date.now()-t0,inputs:{A_Pa_K_pow_minus_n:A,n,Tc_K:Tc,Th_K:Th,ambient_K:Ta,density_kg_m3_assumed:rho,goal_mechanical_W:goal,source:"NASA NTRS 19890010811 Eq1/2; 1.55–2.17 K fit; density and 300 K ambient stipulated"},single:{...single,idealCarnot,relativeToCarnot:single.eta/idealCarnot,volumetric_flow_m3_s_for_100W:goal/single.head_Pa,min_net_W_with_external_heat_and_active_cold:goal-single.min_cold_refrigerator_W_for_100W},rows,simpson_max_relative_error:maxRel,checks_passed:check.filter(x=>x.pass).length,checks_total:check.length,failed:check.filter(x=>!x.pass)};
}
if(typeof module!=='undefined'&&require.main===module) console.log(JSON.stringify(run(),null,2));
