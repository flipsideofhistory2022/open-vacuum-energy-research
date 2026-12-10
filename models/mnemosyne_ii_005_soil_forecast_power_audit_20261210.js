function calculate(){
 const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;
 function bin(name,V,I){const direct=mean(V.map((v,i)=>v*I[i])),product=mean(V)*mean(I);return {name,mean_instantaneous_uW:direct*1e6,product_of_means_uW:product*1e6,covariance_uW:(direct-product)*1e6,relative_error:(product-direct)/direct};}
 const examples=[bin("fixed 2 kohm, two equal dwell states",[.1,.3],[.1/2000,.3/2000]),bin("anticorrelated voltage/current, two equal dwell states",[.1,.3],[150e-6,50e-6])];
 const row={time:"2021-06-21 17:17:22",I_counts:-724790,V_counts:-1658645,logged_power_W:1.202169e-7};const I_A=row.I_counts*1e-11,V_V=row.V_counts*1e-8;
 const signed=[50,-20],window_hours=(Date.parse("2021-11-22T01:00:00Z")-Date.parse("2021-11-11T00:00:00Z"))/3600000;
 const out={cached_notebook_row:{...row,I_A,V_V,product_W:I_A*V_V,relative_difference_from_printed:(I_A*V_V-row.logged_power_W)/row.logged_power_W},examples,sign_fixture:{signed_nW:signed,signed_mean_nW:mean(signed),absolute_mean_nW:mean(signed.map(Math.abs))},explicit_excluded_window_hours:window_hours};
 if(Math.abs(examples[0].relative_error+.2)>1e-12||Math.abs(examples[1].relative_error-1/3)>1e-12||Math.abs(out.cached_notebook_row.relative_difference_from_printed)>1e-6||window_hours!==265)throw Error("check failed");return out;
}
console.log(JSON.stringify(calculate(),null,2));
