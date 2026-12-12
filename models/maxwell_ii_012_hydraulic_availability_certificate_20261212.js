function experiment(){
 const T=8760,E=847301.47,Eref=545335.26,mu=1000*E/T,ref=1000*Eref/T;
 // A bounded nonnegative resource P with known mean mu and ceiling C:
 // fraction of time P>= threshold is at least max(0,(mu-threshold)/(C-threshold)).
 function lower(mean,cap,threshold){if(!(threshold>=0&&cap>threshold&&mean>=0&&mean<=cap))throw Error("invalid bounds");return Math.max(0,(mean-threshold)/(cap-threshold))}
 const target=100,requiredAvailability=.99;
 const capFor99=target+(ref-target)/requiredAvailability;
 // Counterexamples for the same annual conventional estimate, not actual operating profiles.
 const constant={on_fraction:1,on_W:ref,off_W:0};
 const pulsed={on_fraction:.5,on_W:2*ref,off_W:0};
 const mean=p=>p.on_fraction*p.on_W+(1-p.on_fraction)*p.off_W;
 let checks=0;function check(x){checks++;if(!x)throw Error("assertion")}
 check(Math.abs(mean(constant)-ref)<1e-9);check(Math.abs(mean(pulsed)-ref)<1e-9);
 check(Math.abs(lower(ref,capFor99,target)-requiredAvailability)<1e-12);
 check(lower(ref,2*ref,target)<.5);check(lower(ref,ref,target)===1);
 // Sharpness approached by keeping the below-threshold state just under target.
 const off=target-1e-3,cap=2*ref,f=(ref-off)/(cap-off);
 check(Math.abs(f*cap+(1-f)*off-ref)<1e-9);
 check(f>=lower(ref,cap,target)&&f-lower(ref,cap,target)<1e-7);
 // Joint service eligibility cannot be inferred from marginal availability.
 const resourceAvailability=.99,serviceAvailability=.99;
 const jointLower=Math.max(0,resourceAvailability+serviceAvailability-1);
 check(Math.abs(jointLower-.98)<1e-12);
 return {status:"PASS_SCOPED",input:{annual_hydraulic_kWh:E,annual_conventional_estimate_kWh:Eref,reference_hours:T},hydraulic_mean_W:mu,conventional_estimated_mean_W:ref,target_W:target,illustrative_required_availability:requiredAvailability,conditional_cap_for_99pct_W:capFor99,profiles_same_mean:[constant,pulsed],conditional_sharpness:{cap_W:cap,below_threshold_W:off,on_fraction:f,lower_bound:lower(ref,cap,target)},joint_example:{resourceAvailability,serviceAvailability,jointLower},checks,actual_site_availability:null,actual_site_cap:null,decision:"HOLD; annual estimates do not identify continuous or service-qualified output"};
}
console.log(JSON.stringify(experiment(),null,2));
