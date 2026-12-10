// Volpe et al. 2026 DOI 10.1016/j.seppur.2025.135857 Tables A2 B1 B2 C2, Fig8.
// Calculations on published rounded summaries and separate driven rinse tests, not raw data.
function calc(){
 const area=.8;
 const rows=[[1,.5,1.48,.46,.98],[1,1,1.56,.48,.98],[1,2,1.60,.49,.78],[2.5,.5,1.40,.35,1.70],[2.5,1,1.66,.37,1.63],[2.5,2,1.85,.37,1.42],[5,.5,1.38,.27,2.11],[5,1,1.67,.28,2.48],[5,2,1.87,.29,2.73]].map(([c,v,E,R,reported])=>({c,v,E,R,reportedCorrectedNet_W:reported,affineTerminalPeak_W:E**2/(4*R),difference_W:reported-E**2/(4*R),gapRobustToHalfLastDigit:reported-.005-(E+.005)**2/(4*(R-.005))>0}));
 const c2=[.020,.039,.059,.075,.088,.100,.111,.122,.132,.141];
 function interpolate(d){const index=d*10-1;const j=Math.floor(index+1e-12),f=index-j;return c2[j]+f*(c2[j+1]-c2[j]);}
 const comparisons=[[1,.5,1.52,.96,19.2],[5,2,2.02,1.61,42.5]].map(([c,v,hi,lo,j])=>{const d=hi-lo,I=interpolate(d);return {c,v,deltaOCV_V:d,interpolatedDrivenCurrent_A:I,drivenTestElectricalPowerScale_W:d*I,segmentExternalCurrentScale_A:j*.04,fractionOfReportedSegmentCurrent:I/(j*.04)}});
 return {area,nominalTwoMembraneArea:2*area,rows,numberReportedNetAboveAffineGross:rows.filter(x=>x.difference_W>0).length,numberRobustToRounding:rows.filter(x=>x.gapRobustToHalfLastDigit).length,correctedPartialPower_W:[3.4,4.1,3.8].map(x=>x*area),gainTwoCircuit_W:(4.1-3.4)*area,gainFourCircuit_W:(3.8-3.4)*area,lowerSalinity2_5MIncrement_W:.2*area,proxyRelativeRetentionThreshold:3.4/4.1,comparisons};
}
console.log(JSON.stringify(calc(),null,2));
