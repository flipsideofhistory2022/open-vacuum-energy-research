// Transcribed Araiz et al. 2021 Tables 3 and 4, doi:10.3390/en14185815, CC BY 4.0
const cases=[
  {
    "table": 3,
    "flow": 70,
    "fan": 4,
    "passive": 9.6,
    "gross": 5.7,
    "aux": 0.48,
    "reportedNet": 5.3
  },
  {
    "table": 3,
    "flow": 70,
    "fan": 8,
    "passive": 9.5,
    "gross": 7.9,
    "aux": 2.16,
    "reportedNet": 5.8
  },
  {
    "table": 3,
    "flow": 70,
    "fan": 12,
    "passive": 9.1,
    "gross": 8.4,
    "aux": 5.4,
    "reportedNet": 3
  },
  {
    "table": 4,
    "flow": 70,
    "fan": 8,
    "passive": 9.4,
    "gross": 8.2,
    "aux": 2.16,
    "reportedNet": 6
  },
  {
    "table": 4,
    "flow": 130,
    "fan": 8,
    "passive": 10.6,
    "gross": 9.1,
    "aux": 2.16,
    "reportedNet": 6.9
  }
];
function calc(rows){return rows.map(c=>{const net=c.gross-c.aux,rho=101325/(287.05*(405+273.15)),Q=c.flow/3600/rho;return {...c,net,advantagePercent:100*(c.passive/net-1),reportedAdvantagePercent:100*(c.passive/c.reportedNet-1),auxFraction:c.aux/c.gross,airDensity:rho,gasVolumeFlow_m3s:Q,passiveBreakEvenPressureAt50pct_Pa:.5*c.passive/Q,activeBreakEvenPressureAt50pct_Pa:.5*net/Q,extraPassivePressureBudgetAt50pct_Pa:.5*(c.passive-net)/Q}})}
console.log(JSON.stringify(calc(cases),null,2));
