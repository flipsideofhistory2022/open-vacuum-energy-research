function calc(){
const c=299792458,h=6.62607015e-34,k=1.380649e-23,T=.01,F=900,eps=.1;let checks=0;
function ck(x){if(!x)throw Error("check "+checks);checks++}
const fmin=k*T/h*Math.log1p(1/eps),mmin=Math.ceil(2*fmin/F),q=2*Math.PI*F*.1/c;
function B(b){return Math.acosh(1/b)-Math.sqrt(1-b*b)}
function logBound(m,b){return -2*m*B(b)/Math.LN10}
function logJ(m,z){let t=1,s=1,lf=0;for(let j=1;j<=m;j++)lf+=Math.log(j);for(let j=1;j<=200;j++){t*=-z*z/(4*j*(m+j));s+=t;if(Math.abs(t)<1e-16*Math.abs(s))break}return m*Math.log(z/2)-lf+Math.log(Math.abs(s))}
for(let m=1;m<=30;m++)for(const b of [.00001,.001,.01,.05,.1,.2]){const lp=2*logJ(m,m*b)/Math.LN10;ck(lp<=logBound(m,b)+1e-10);ck(logBound(m,b)<0)}
const rows=[q,.001,.01,.1,.5,.9].map(beta=>({beta,log10_relative_power_upper_m2:logBound(2,beta),log10_relative_power_upper_at_mmin:logBound(mmin,beta),log10_vector_component_power_upper_at_mmin:logBound(mmin-1,mmin*beta/(mmin-1))}));
for(let i=1;i<rows.length;i++)ck(rows[i].log10_relative_power_upper_at_mmin>rows[i-1].log10_relative_power_upper_at_mmin);
ck((mmin-1)*F<2*fmin&&mmin*F>=2*fmin);
const f=mmin*F/2,n=1/Math.expm1(h*f/(k*T));ck(n<=eps);
const gap=Math.expm1(1/mmin);ck(Math.abs(mmin*Math.log1p(gap)-1)<1e-12);
return {constants:{c,h,k},T_K:T,F_Hz:F,occupancy_limit:eps,fmin_Hz:fmin,mmin,balanced_frequency_Hz:f,balanced_occupation:n,illustrative_R_m:.1,beta_R_point1:q,rows,near_field:{amplitude_e_fold_gap_over_R:gap,amplitude_e_fold_gap_m_at_R_point1:.1*gap,light_cylinder_radius_m:c/(2*Math.PI*F)},checks};
}
console.log(JSON.stringify(calc(),null,2));
