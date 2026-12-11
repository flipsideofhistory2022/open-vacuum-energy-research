function audit(){
 let checks=0;const eq=(a,b)=>{if(Math.abs(a-b)>1e-10)throw Error("identity");checks++};
 const delta=2.2,c1=.052,c2=-.025,VA=20,VB=VA-delta;
 const d12=(VA+c1)-(VB+c2),d21=(VA+c2)-(VB+c1);
 eq((d12+d21)/2,delta);eq((d12-d21)/2,c1-c2);
 // A device-correlated offset is not removed by swapping.
 const z=.4;eq(((d12+z)+(d21+z))/2,delta+z);
 // Four distinct error terms; exact worst-case bound on contrast of 2 assignments.
 const E=.05;eq(((E-(-E))+(E-(-E)))/2,2*E);
 // A shared channel differential changes between the two assignments.
 const c1b=c1+.04,c2b=c2-.02;const d21b=(VA+c2b)-(VB+c1b);
 eq((d12+d21b)/2-delta,((c1-c2)-(c1b-c2b))/2);
 return {checks,illustrative_uV:{trueContrast:delta,first:d12,swapped:d21,crossed:(d12+d21)/2,interactionBias:z,driftingCrossed:(d12+d21b)/2},conditional_scale:{single_path_nV:50,relative_to_2uV_percent:2.5,two_path_worst_case_nV:100,relative_to_2uV_percent:5},scope:"illustrative algebra only; 50 nV from distinct NIST configuration is NOT a bound for OVER"};
}
console.log(JSON.stringify(audit(),null,2));
