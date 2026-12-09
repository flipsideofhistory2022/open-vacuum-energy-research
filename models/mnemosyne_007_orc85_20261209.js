// V. Minea, SIELMEN 2015, printed pp561-562, Table 1 and Fig4b.
// Transcribed tabulated T_in C, approximate gross W kW, thermal efficiency %, published exergy %.
const inputs=[[85,22.3,6.62,3.95],[90,26.4,6.98,4.11],[95,31,7.2,4.29],[100,35,7.38,4.38],[105,39.9,7.57,4.43]];
function analyze(rows){return rows.map(([temp,power,eta,reportedEx])=>{const C=11.6*4.18,Tin=temp+273.15,T0=293.15,Q=power/(eta/100),Tout=Tin-Q/C,B=C*((Tin-Tout)-T0*Math.log(Tin/Tout)),eq7=100*power/(Q*(1-T0/Tin)),finite=100*power/B;return {temp,power,eta,reportedEx,Q_kW:Q,Tout_C:Tout-273.15,B_kW:B,eq7Pct:eq7,finiteExPct:finite,ratioEq7ToReported:eq7/reportedEx,perM3_kWh:power/(11.6*3.6)}})}
function ad14(){return {residualKW:526.8+.96-39.9-482.8,feedPumpPct:.96/39.9*100,heatInHours:5616/526.8,powerHours:426/39.9,condenserHours:5147/482.8,pumpHours:10.23/.96,afterInternalPumpKW:39.9-.96}}
console.log(JSON.stringify({table:analyze(inputs),AD14:ad14()},null,2));
