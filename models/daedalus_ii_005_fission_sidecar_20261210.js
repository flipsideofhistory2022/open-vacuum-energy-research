function run(){
 const T=298.15,Vt=8.617333262145e-5*T,Vref=.6,J=400,a=.25,Y=1.38,A=.5,loss=.03,Ehi=2.5,Elo=1.5;
 const vref=Vref/Vt,s=(1+vref)*Math.exp(vref)-1,J0=J/s,Pin=J*(a*Ehi+(1-a)*Elo);
 function mpp(I,D){if(I===0)return {V:0,P:0,current:0};const voc=Math.log1p(I/D);let l=0,h=voc;for(let j=0;j<80;j++){const v=(l+h)/2;if(v+Math.log1p(v)>voc)h=v;else l=v;}const v=(l+h)/2,current=I-D*Math.expm1(v);return {V:v*Vt,P:v*Vt*current,current};}
 const baseline=mpp(J,J0),g=(1-loss)*(1+A*(Y-1));
 function calc(g,d,a){const high=mpp(a*J*g,a*J0*d),low=mpp((1-a)*J,(1-a)*J0),common=mpp(J*(1+a*(g-1)),J0*(1+a*(d-1))),split=high.P+low.P;return {d,g,high,low,common,split_W_m2:split,split_gain_W_m2:split-baseline.P,common_gain_W_m2:common.P-baseline.P,max_extra_converter_loss_W_m2:split-Math.max(common.P,baseline.P),remaining_optical_energy_W_m2:Pin-split};}
 function threshold(g,a,split){if(g<=1)return 1;let l=0,h=100;for(let j=0;j<100;j++){let mid=(l+h)/2,q=calc(g,Math.exp(mid),a);if((split?q.split_gain_W_m2:q.common_gain_W_m2)>0)l=mid;else h=mid;}return Math.exp((l+h)/2);}
 const cases=[1,2,5,10,20,50,100].map(d=>calc(g,d,a));
 let seed=712,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),maxGridExcess=0,maxCommonExcess=0,maxDerivative=0,maxThresholdError=0;
 for(let i=0;i<1000;i++){let f=.05+.9*rand(),gg=1+.4*rand(),d=Math.exp(8*rand()),q=calc(gg,d,f);maxCommonExcess=Math.max(maxCommonExcess,q.common.P-q.split_W_m2);const I=J*(1+f*(gg-1)),D=J0*(1+f*(d-1)),voc=Vt*Math.log1p(I/D);for(let j=0;j<=500;j++){let V=voc*j/500;maxGridExcess=Math.max(maxGridExcess,V*(I-D*Math.expm1(V/Vt))-q.common.P);}const v=q.common.V/Vt;maxDerivative=Math.max(maxDerivative,Math.abs((I+D-D*Math.exp(v)*(1+v))/I));let dd=threshold(gg,f,true);maxThresholdError=Math.max(maxThresholdError,Math.abs(calc(gg,dd,f).split_gain_W_m2));}
 if(Math.max(maxGridExcess,maxCommonExcess,maxDerivative,maxThresholdError)>1e-8)throw Error("validation");
 return {inputs:{T_K:T,baseline_photocurrent_A_m2:J,baseline_MPP_V:Vref,high_photon_fraction_and_area:a,peak_absorbed_yield:Y,assumed_absorbed_fraction:A,extra_high_channel_loss:loss,high_photon_eV:Ehi,low_photon_eV:Elo,incident_two_band_power_W_m2:Pin},baseline,baseline_dark_current_A_m2:J0,high_current_multiplier:g,split_dark_multiplier_break_even:threshold(g,a,true),common_dark_multiplier_break_even:threshold(g,a,false),cases,dark_control:mpp(0,J0),checks:{cases:1000,grid_points:501000,max_grid_excess_W_m2:maxGridExcess,max_common_excess_W_m2:maxCommonExcess,max_relative_MPP_derivative:maxDerivative,max_split_threshold_error_W_m2:maxThresholdError,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
