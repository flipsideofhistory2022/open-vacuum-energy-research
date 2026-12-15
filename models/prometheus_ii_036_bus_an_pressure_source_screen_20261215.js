// PROMETHEUS-II-036 — Busan Valve 2401 pressure-source screen
// Public paper inputs are rounded and partly hybrid: SCADA flow/outlet pressure,
// digital-twin inlet pressure. Converter efficiencies are transferred assumptions.
const Qday=8733;
const Qin=Qday/86400;
const rho=1000;
const g=9.81;
const H=78-43;
const Ph=rho*g*Qin*H;
const Ppat=24300;
const etaPat=Ppat/Ph;
const etaMem=0.035;
const etaHigh=0.044;
const etaTransformer=0.98;
const Pmem=Ph*etaMem*etaTransformer;
const PmemHigh=Ph*etaHigh*etaTransformer;
const etaBreakEven=Ppat/(Ph*etaTransformer);
const scaleFactor=Ph/3000;
const daedalusScaled=102.9*scaleFactor;
const result={
  inputs:{SCADA_mean_flow_m3_day:Qday,flow_m3_s:Qin,DT_inlet_head_m:78,
    SCADA_outlet_head_m:43,derived_head_drop_m:H,density_kg_m3:rho,g_m_s2:g,
    SCADA_based_microturbine_estimated_power_W:Ppat,membrane_efficiency_assumption:etaMem,
    upper_sensitivity_efficiency:etaHigh,transformer_efficiency_assumption:etaTransformer,
    Daedalus_illustrative_source_W:3000,Daedalus_illustrative_gross_W:102.9},
  derived:{hydraulic_input_W:Ph,estimated_PAT_efficiency:etaPat,
    membrane_candidate_W_at_3_5pct:Pmem,membrane_candidate_W_at_4_4pct:PmemHigh,
    membrane_efficiency_needed_to_equal_PAT:etaBreakEven,
    break_even_efficiency_percent:etaBreakEven*100,
    PAT_to_candidate_ratio:Ppat/Pmem,scaled_Daedalus_model_output_W:daedalusScaled,
    membrane_efficiency_needed_for_100W:100/(Ph*etaTransformer)},
  checks:{flow_identity:Math.abs(Qin*86400-Qday)<1e-12,head_identity:H===35,
    hydraulic_power_identity:Math.abs(Ph-rho*g*Qin*H)<1e-9,
    efficiency_identity:Math.abs(Ppat/Ph-etaPat)<1e-12,
    model_scale_identity:Math.abs(daedalusScaled-102.9*Ph/3000)<1e-9},
  qualification:"Conditional screening only. Busan paper reports SCADA flow/outlet pressure, but inlet pressure is borrowed from digital-twin model; 24.3 kW is estimated turbine recovery, not metered electrical output. No raw time series or installed PAT measurement. Membrane and transformer efficiencies are transferred/assumed, not validated at this site."
};
if(Object.values(result.checks).some(x=>!x)) throw new Error("assertion failure");
text(result);
