function experiment(){
const t=Date.now(),kb=1.380649e-23,h=6.62607015e-34,dT=.105;
let checks=0,res=0;const ck=(b,m)=>{checks++;if(!b)throw Error(m)},eq=(a,b)=>{let d=Math.abs(a-b)/Math.max(Math.abs(a),Math.abs(b),1e-300);res=Math.max(res,d);ck(d<1e-10,"identity")};
const rows=[["YSR",0,154e-6,1.36e-4],["Kondo",60,45e-6,.27e-4]].map(([state,B,S,pfQuantum])=>{const PF=pfQuantum*kb*kb/h,G=PF/(S*S),R=1/G,Voc=S*dT,Isc=G*Voc,P=PF*dT*dT/4;eq(Voc*Isc/4,P);eq(Voc*Voc/(4*R),P);return {state,B_mT:B,reported_S0_V_K:S,reported_PF_kB2_h:pfQuantum,PF_W_K2:PF,conditional_G_S:G,conditional_R_ohm:R,conditional_Voc_V:Voc,conditional_Isc_A:Isc,linear_matched_power_W:P,linear_matched_power_aW:P*1e18}});
const [a,b]=rows,r=a.PF_W_K2/b.PF_W_K2;
eq(r,(a.reported_S0_V_K/b.reported_S0_V_K)**2*(a.conditional_G_S/b.conditional_G_S));eq(r,a.linear_matched_power_W/b.linear_matched_power_W);
function nonlinear(c){let v=1/(1+Math.sqrt(1+3*c)),i=1-v-c*v*v,f=4*v*i;eq(2*v+3*c*v*v,1);ck(i>0&&v>0&&f<=1+1e-12,"valid peak");return {curvature:c,normalized_peak_voltage:v,normalized_peak_current:i,retention_of_linear_proxy:f,actual_model_ratio_to_linear_Kondo:r*f}}
const tieRetention=1/r,vTie=(.75*tieRetention)/(1+Math.sqrt(1-.75*tieRetention)),cTie=(1-2*vTie)/(3*vTie*vTie);
const cases=[0,1,10,cTie,100].map(nonlinear);eq(cases[3].actual_model_ratio_to_linear_Kondo,1);ck(cases[4].actual_model_ratio_to_linear_Kondo<1,"reversal");
for(const dt of [.09,.105,.12]){const fixedI=a.conditional_Isc_A, G=a.conditional_G_S, Sest=fixedI/(G*dt),PFest=Sest*Sest*G;eq(PFest*dt*dt/4,a.linear_matched_power_W)}
const Rcommon=b.conditional_R_ohm,loadPower=(z,R)=>z.conditional_Voc_V**2*R/(R+z.conditional_R_ohm)**2;
const loadCases=[Rcommon,a.conditional_R_ohm].map(R=>({common_load_ohm:R,YSR_W:loadPower(a,R),Kondo_W:loadPower(b,R),ratio:loadPower(a,R)/loadPower(b,R)}));
return {status:"PASS",runtime_ms:Date.now()-t,environment:"ECMAScript isolate",checks,max_relative_identity_residual:res,source:"Volosheniuk et al. 2025 DOI 10.1038/s41467-025-58645-1 indexed primary results/Fig3 caption, rounded values",assumed_deltaT_K:dT,rows,ratio_PF:r,conditional_G_ratio:a.conditional_G_S/b.conditional_G_S,conditional_Voc_ratio:a.conditional_Voc_V/b.conditional_Voc_V,conditional_Isc_ratio:a.conditional_Isc_A/b.conditional_Isc_A,common_load_cases:loadCases,curvature_counterexample:{model:"i(v)=1-v-c*v^2 for v>=0 up to first zero; local tangent identical",tie_retention:tieRetention,tie_curvature:cTie,cases},physical_status:"HOLD: no raw IV, co-located operating points, complete thermal/auxiliary ledger or matched comparator"};
}
console.log(JSON.stringify(experiment(),null,2));
