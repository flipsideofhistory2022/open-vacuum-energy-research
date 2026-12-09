// Manual read-off of blue open/filled square centers in Kaufmann et al. preprint Fig 13b.
// m in kg/s, y in screenshot pixels, heat in kW; constant water cp approximation.
const m=[0.5,1,1.5],yt=[305,320,323],yh=[323,423,457];
function calc(){return m.map((flow,i)=>{const eta=(525-yt[i])/248*.06,h=(525-yh[i])/248*.60,available=flow*4.18*(130-40),absorbed=available*h,power=absorbed*eta;const lo=(eta-.001)*(h-.01)*available,hi=(eta+.001)*(h+.01)*available;return {flow,thermalPct:eta*100,heatUtilPct:h*100,systemPct:eta*h*100,availableKW:available,absorbedKW:absorbed,netKW:power,illustrativeReadOffKW:[lo,hi],tenMinuteKWh:power/6}})}
console.log(JSON.stringify(calc(),null,2));
