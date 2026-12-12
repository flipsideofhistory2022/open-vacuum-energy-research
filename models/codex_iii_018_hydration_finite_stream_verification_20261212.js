function audit(a){
let checks=0,maxerr=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)},near=(x,y)=>{const e=Math.abs(x-y)/Math.max(1e-20,Math.abs(y));maxerr=Math.max(e,maxerr);ck(e<1e-10,"archive mismatch "+x+" "+y)};
const R=8.314462618,T=a.T,MW=.01801528,F=96485.33212,p=a.pSat,H=a.hi,L=a.lo,P=101325,eta=.6;
const rho=p*MW/(R*T),Y=.0093*.6,dm=rho*(H-L),mass=100/Y,flow=mass/3600/dm,B=p*(H*Math.log(H/L)-H+L);
for(const [x,y] of [[rho,a.rhoSat],[Y,a.sample.conditional_Whkg],[mass,a.sample.water_kg_h],[.0093*3600*MW/F,a.sample.electron_mol_per_water_mol],[B,a.sample.finite_air_J_m3],[B/(3600*dm),a.sample.finite_air_Whkg],[flow,a.sample.conditional_airflow_m3_s],[eta/flow,a.sample.conditional_dp_Pa],[eta*B/100,a.sample.finite_ideal_dp_cap_Pa]])near(x,y);
const rH=p*H/(P-p*H),rL=p*L/(P-p*L),nH=(P-p*H)/(R*T),f=x=>x*Math.log(x)-(1+x)*Math.log1p(x);
const mu=x=>Math.log(x/(1+x)),activity=x=>P*x/(1+x)/p;
function pair(b){
const eq=(rH+b*rL)/(1+b),transfer=rH-eq,volRatio=b*(1+rL)/(1+rH),massPerHigh=nH*MW*transfer;
const ex=R*T*nH*(f(rH)+b*f(rL)-(1+b)*f(eq)); // reversible upper bound per high inlet m3
// Independent integration of chemical potential difference along mass-transfer path.
let sum=0,N=2000;for(let i=0;i<=N;i++){const x=transfer*i/N;sum+=(i===0||i===N?1:i%2?4:2)*(mu(rH-x)-mu(rL+x/b));}
near(ex,R*T*nH*transfer*sum/(3*N));
const all=1+volRatio,highFlow=100/Y/3600/massPerHigh;ck(ex>0&&massPerHigh>0,"positive resource");
return {dry_molar_flow_ratio:b,exit_RH:activity(eq),water_kg_per_high_inlet_m3:massPerHigh,reversible_J_per_high_inlet_m3:ex,reversible_J_per_combined_inlet_m3:ex/all,reversible_Wh_per_kg:ex/massPerHigh/3600,ideal_100W_combined_airflow_m3_s:100*all/ex,ideal_common_added_head_Pa_at_1W_cap:eta*ex/(100*all),conditional_combined_airflow_m3_s:highFlow*all,conditional_common_added_head_Pa_at_1W_cap:eta/(highFlow*all)};
}
const rows=[.25,.5,1,2,4,10].map(pair);const l=rows[2];ck(l.reversible_J_per_combined_inlet_m3<B,"finite pair debit");ck(l.conditional_common_added_head_Pa_at_1W_cap<a.sample.conditional_dp_Pa,"conditional fan debit");
const peak=a.li.peak_W_m2;near(peak,.16);near(Math.sqrt(peak*a.li.device_area_m2*a.li.load_ohm),a.li.conditional_loaded_V);near(100/peak,625);
return {status:"PASS_SCOPED",checks,max_relative_error:maxerr,prior_fixed_sink:{B_J_m3:B,conditional_Whkg:Y,conditional_water_kg_h:mass,conditional_high_airflow_m3_s:flow,conditional_head_Pa:eta/flow},finite_pair:{T_K:T,total_pressure_Pa:P,saturation_pressure_Pa:p,high_RH:H,low_RH:L,rows},source_correction:"Li abstract/figure captions identify 57-day short-circuit current record, not sustained peak loaded power; Yan primary direct access failed; charge yield inherited conditional",physical_status:"HOLD"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2))}
