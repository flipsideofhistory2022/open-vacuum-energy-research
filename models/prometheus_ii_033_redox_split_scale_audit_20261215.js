// PROMETHEUS-II-033 — redox-split thermogalvanic cell boundary audit
// Inputs are rounded values reported in Hosseini et al., J. Mater. Chem. A (2026),
// DOI 10.1039/D5TA09239F. All extrapolations are conditional, not scale predictions.
const V=0.45, I=0.9e-3, R=500, days=8, A=1e-4;
const peakDensity=8, etaReported=0.015, k=0.23, deltaT=75, L=0.035;
const S=6.44e-3, coldK=313, relativeCarnot=0.085;
const duration=days*24*3600;
const loadPower=V*I;
const energy=loadPower*duration;
const loadDensity=loadPower/A;
const peakPower=peakDensity*A;
const areaPeak=100/peakDensity;
const areaLoad=100/loadDensity;
const cellsPeak=areaPeak/A;
const cellsLoad=areaLoad/A;
const qFourier=k*A*deltaT/L; // conditional: 35 mm assumed heat path
const etaPeak=peakPower/qFourier;
const etaLoad=loadPower/qFourier;
const vSeebeck=S*deltaT;
const carnot=deltaT/(coldK+deltaT);
const etaFromCarnot=relativeCarnot*carnot;
const heat100=100/etaReported;
const checks=[
  Math.abs(V/R-I)<1e-12,
  Math.abs(loadPower-0.000405)<1e-12,
  Math.abs(energy-279.936)<1e-9,
  Math.abs(loadDensity-4.05)<1e-12,
  Math.abs(peakPower-0.0008)<1e-12,
  Math.abs(areaPeak-12.5)<1e-12,
  Math.abs(areaLoad-24.691358024691358)<1e-10,
  Math.abs(qFourier-0.04928571428571429)<1e-12,
  Math.abs(etaPeak-0.016231884057971015)<1e-12,
  Math.abs(vSeebeck-0.483)<1e-12,
  Math.abs(etaFromCarnot-0.01643041237113402)<1e-12
];
if(checks.some(x=>!x)) throw new Error("one or more consistency checks failed");
const result={
  inputs:{loaded_voltage_V:V,loaded_current_A:I,load_ohm:R,reported_load_duration_days:days,
    active_area_m2:A,reported_peak_power_density_W_m2:peakDensity,reported_cell_efficiency:etaReported,
    thermal_conductivity_W_mK:k,assumed_thermal_path_m:L,deltaT_K:deltaT,Seebeck_V_K:S,
    cold_temperature_K:coldK,relative_Carnot_efficiency:relativeCarnot},
  derived:{loaded_power_W:loadPower,conditional_8day_energy_J:energy,conditional_8day_energy_Wh:energy/3600,
    loaded_power_density_W_m2:loadDensity,peak_power_per_1cm2_W:peakPower,
    active_area_for_100W_at_peak_m2:areaPeak,active_area_for_100W_at_500ohm_density_m2:areaLoad,
    one_cm2_cells_for_100W_at_peak:cellsPeak,one_cm2_cells_for_100W_at_500ohm_density:cellsLoad,
    heat_input_for_100W_at_1_5pct_W:heat100,conditional_Fourier_heat_flow_per_cell_W:qFourier,
    conditional_peak_efficiency:etaPeak,conditional_500ohm_efficiency:etaLoad,
    Seebeck_voltage_at_75K_V:vSeebeck,Carnot_efficiency:carnot,
    absolute_efficiency_from_8_5pct_Carnot:etaFromCarnot},
  checks_passed:checks.length,checks,
  qualification:"Arithmetic and conditional Fourier sanity check only; no raw trace, calorimetry or system-level simulation."
};
text(result);
