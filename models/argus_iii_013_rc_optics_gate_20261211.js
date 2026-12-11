// ARGUS-III-013 — Table 9, DOI 10.3390/app16021015.
// Incremental voltage moment bounds, not measured loaded power.
const f={m:12,l:8,h:16,cooling:3.9},c={m:10.7,l:4,h:16,cooling:5.7};
const v=x=>(x.h-x.m)*(x.m-x.l),qlo=x=>x.m*x.m,qhi=x=>qlo(x)+v(x);
const out={mean_voltage_change_ratio:c.m/f.m,additional_surface_cooling_K:c.cooling-f.cooling,voltage_change_difference_mV:c.m-f.m,apparent_voltage_change_per_relative_surface_K_mV_K:[f.m/f.cooling,c.m/c.cooling],increment_mean_square_ranges_mV2:[[qlo(f),qhi(f)],[qlo(c),qhi(c)]],conditional_difference_constant_baseline_mV2:{intercept_lower:qlo(c)-qhi(f),intercept_upper:qhi(c)-qlo(f),slope_per_mV:2*(c.m-f.m),baseline_above_which_upper_negative_mV:(qhi(c)-qlo(f))/(2*(f.m-c.m))}};
const checks=[...([f,c].map(x=>{let p=(x.m-x.l)/(x.h-x.l);return Math.abs((1-p)*x.l*x.l+p*x.h*x.h-qhi(x))<1e-10})),Math.abs(out.conditional_difference_constant_baseline_mV2.intercept_upper+out.conditional_difference_constant_baseline_mV2.slope_per_mV*out.conditional_difference_constant_baseline_mV2.baseline_above_which_upper_negative_mV)<1e-10];
if(!checks.every(Boolean))throw Error("check");
console.log(JSON.stringify({...out,checks},null,2));