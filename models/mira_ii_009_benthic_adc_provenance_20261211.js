function audit(){
 const k=1.07527,nom=3300/1024,actual=3*k,rows=[],f32=Math.fround;
 let maxFloatDifference=0,maxNomError=0,maxNomErrorCode=0,maxIfFloat=0,zero=0,negative=0,monotone=true,prev=-1;
 for(let n=0;n<1024;n++){const y=Math.trunc(3*n*k),avr=Math.trunc(f32(f32(3*n)*f32(k))),nominal=n*nom,floatWithSameK=Math.trunc(n*nom*k);maxFloatDifference=Math.max(maxFloatDifference,Math.abs(y-avr));const e=Math.abs(y-nominal);if(e>maxNomError){maxNomError=e;maxNomErrorCode=n}maxIfFloat=Math.max(maxIfFloat,Math.abs(floatWithSameK-y));zero+=y===0;negative+=y<0;monotone&&=y>=prev;prev=y;if([0,1,10,100,200,256,512,1023].includes(n))rows.push({code:n,logged_mV:y,nominal_mV:nominal,naive_float_same_cal_mV:floatWithSameK});}
 const checks=[Math.trunc(3300/1024)===3,negative===0,zero===1,monotone,maxFloatDifference<=1,Math.abs(actual/nom-1)<.001,rows.at(-1).logged_mV===3300];
 if(!checks.every(Boolean))throw Error("failed check");
 return {nominal_mV_per_code:nom,actual_before_truncation_mV_per_code:actual,relative_gain_percent:100*(actual/nom-1),maxNomError_mV:maxNomError,maxNomErrorCode,maxFloatDifference_mV:maxFloatDifference,maxChangeIfFloatAndRetainK_mV:maxIfFloat,negative,zero,monotone,rows,checks:checks.map(Boolean)};
}
console.log(JSON.stringify(audit(),null,2));
