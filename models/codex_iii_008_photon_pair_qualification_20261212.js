function audit(arc){
 let checks=0,maxError=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)},near=(x,y)=>{maxError=Math.max(maxError,Math.abs(x-y));ck(Math.abs(x-y)<1e-12,"archive equality")};
 const rows=arc.rows.map(z=>{const mu=z.mean_count,lo=Math.max(0,mu-1),hi=mu/2;
 for(const [x,y] of [[lo,z.pair_fraction_min],[hi,z.pair_fraction_max],[2*lo/mu**2,z.conditional_factorial_g2_min],[2*hi/mu**2,z.conditional_factorial_g2_max]])near(x,y);
 for(const p2 of [lo,hi]){const p1=mu-2*p2,p0=1-p1-p2;ck(Math.min(p0,p1,p2)>=-1e-14,"endpoint feasible");near(p0+p1+p2,1);near(p1+2*p2,mu);}
 return {mean_count:mu,pair_probability_lower:lo,pair_probability_upper:hi,ordered_factorial_moment_lower:2*lo,ordered_factorial_moment_upper:2*hi};
 });
 // A Poisson primary-event cluster with one or two emitted photons. Two distinct
 // detectors receive each emitted photon independently, mutually exclusively.
 // q is lower fraction of detected cross-pair delays retained within window.
 const mu=1.7,p2=.7,d1=.2,d2=.1,lambda=1000,q=.8,b1=60,b2=30,T=10;
 const I1=lambda*mu*d1+b1,I2=lambda*mu*d2+b2;
 const crossPairProbability=2*d1*d2;
 const excessRate=lambda*p2*crossPairProbability*q;
 const area=excessRate/(I1*I2);
 const fullIdealArea=2*p2/(lambda*mu**2);
 const independentFormula=fullIdealArea*q*(lambda*mu*d1/I1)*(lambda*mu*d2/I2);
 near(area,independentFormula);near(area*I1*I2*T,excessRate*T);
 // Identical detector marginals do not determine joint coincidence efficiency.
 // Routing each entire cluster to channel 1 with prob d1, 2 with prob d2,
 // or neither preserves per-photon marginals but yields no cross pair.
 const sharedRoutingCrossProbability=0;
 const independent={d1,d2,joint:crossPairProbability},shared={d1,d2,joint:sharedRoutingCrossProbability};
 ck(independent.joint>shared.joint,"joint routing counterexample");
 // Finite window can miss every true pair if the delay lies outside it.
 const zeroRetentionArea=fullIdealArea*0;near(zeroRetentionArea,0);
 // Illustrative actual paired lower 0.70; given calibrated lambda and joint pair
 // detection floor, a nonnegative integrated covariance limit can exclude model
 // only with other cross correlations bounded below.
 const upperMeasuredArea=.0001;
 const allowedNegativeCovarianceRate=excessRate-upperMeasuredArea*I1*I2;
 ck(allowedNegativeCovarianceRate>0,"example exclusion margin");
 // Independent pair calibration through raw excess counts, not normalized g2.
 const lowerMean=1.7,lowerLambda=1000,lowerJoint=.04,lowerCapture=.8;
 const lowerExcessRate=lowerLambda*(lowerMean-1)*lowerJoint*lowerCapture;
 near(lowerExcessRate,excessRate);
 return {status:"PASS_SCOPED",checks,max_archive_or_identity_error:maxError,rows,illustrative:{lambda_absorbed_per_s:lambda,mean_photons:mu,pair_probability:p2,detector1_probability:d1,detector2_probability:d2,background_rates_per_s:[b1,b2],observed_rates_per_s:[I1,I2],window_capture_fraction:q,acquisition_s:T,independent_cross_pair_probability:crossPairProbability,expected_excess_pairs_per_s:excessRate,expected_excess_pairs:excessRate*T,integrated_cross_g2_excess_s:area,ideal_full_area_s:fullIdealArea,shared_routing_cross_pair_probability:0,zero_capture_area_s:zeroRetentionArea,illustrative_upper_measured_area_s:upperMeasuredArea,negative_covariance_rate_needed_to_mask_lower_bound_per_s:allowedNegativeCovarianceRate},physical_status:"HOLD",scope:"conditional independent Poisson cluster model, synthetic detector example; no original photon histogram or calibration"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2))}
