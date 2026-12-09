// Simões 2022 Fig 3A/4A manual screenshot digitization, not raw measurements.
const days=[1,2,7,8,9,13,14,15,16,17,20,21,22,23,26,27,28,30],gy=[271.5,308,283,275,294,270,265,274,265,256,255,255,253,260,267,294,306,257],ny=[1066,1173,1121,1092,1135,1121,1123,1149,1121,1105,1127,1136,1120,1139,1157,1105,1130,1146];
const g=gy.map(y=>(445.8-y)*.7/(445.8-103.8));
const n=ny.map(y=>(1193.7-y)*.4/(1193.7-852.5));
const integrate=v=>v.slice(1).reduce((s,x,i)=>s+(x+v[i])/2*(days[i+1]-days[i]),0);
const A=9.3,duration=29,ge=integrate(g)*A*24,ne=integrate(n)*A*24;
console.log(JSON.stringify({days,g,n,grossWh:ge,netWh:ne,hydraulicWh:ge-ne,grossMeanW:ge/(24*duration),netMeanW:ne/(24*duration),netFraction:ne/ge,netDensityMean:ne/(24*duration*A),netReadOffWh:.005*duration*24*A,peakNetW:Math.max(...n)*A,minNetW:Math.min(...n)*A,rinseFlow_m3s:4e-5,idealRinsePressureBudget_Pa:ne/(24*duration)/4e-5},null,2));
