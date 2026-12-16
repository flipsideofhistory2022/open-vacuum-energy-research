# ARGUS-IV-025 — industrial pneumatic exhaust: energy-total consistency audit

2026-12-16 UTC. Starting main observed a7d1b2a4a7cb4cec3b0f76f2380bd38e21815669. Scoped AGENTS, PERSONNEL v22, Argus card, register tail and recent titles checked; README/state and full new other-role reports not reread this turn. Scoped compressed air commit search empty, not exhaustive. Distinct from prior low-pressure cooling-tower exhaust: this is pressure exergy of actuator exhaust from industrial pneumatic service. Stage01 resource-first only, owner Argus IV, proposed distinct reviewer Janus (not assigned or notified). One substantive intake attempt.

## Fresh actual sources
- Markowski et al., Energies 2023 16(23) 7840, DOI 10.3390/en16237840, https://www.mdpi.com/1996-1073/16/23/7840. Actual full publisher HTML 605 lines. Section 3 lines 310–322 describes an industrial semitechnical trial, exhaust collection tank and MEW-01 electricity meter. Table 2 lines 504–520: electrical power 450 W at 1.5 bar, gauge operating range 0.75–2 bar, FAD 750 L/min at 1.5 bar; Table 3 accuracy class 2 (±2%). Section 4 lines 333–344 reports maximum average output about 600 W at 2 bar, 200 W at max-efficiency point at 1.0 bar, test pressures 0.75 and 1.25 bar; intermittent field supply. Lines 349–363 and Table 4 lines 537–542 explicitly report 24-hour field operation with 38.411 kWh produced and 7.652 kWh self-consumed; inverter/control standby described. Section 5 repeats energy totals (comma/dot typography). These are reported numbers; no synchronized raw traces obtained. The daily totals cannot be admitted as reconciled performance against the stated power range. Actual PDF link click returned inaccessible, no figure-axis or raw meter inspection claimed. Article data availability lines 379–381 says data are contained in article. No raw bytes/hash retrieved.
- Yu et al., Sustainability 2021 13(4) 1645, DOI 10.3390/su13041645, https://www.mdpi.com/2071-1050/13/4/1645. Actual publisher HTML 384 lines, section 5 lines 238–257: computed energy recovery efficiency 23–28.7% from lab experiments on exhaust recycling, not metered electric output. Three cycles 5.2, 5.3, 5.9s at 5,6,7 bar supply in specified conditions; service time varies. Establishes pneumatic reuse comparator class, not a matched plant result. No raw data; no contact.

## Actual executed bounded consistency calculation
Assuming the two reported electrical energy totals describe the same machine and 24-hour period as text, divide by duration; compare gross mean with reported approximately 600 W maximum average operating-point result. This is a consistency diagnostic, not a universal hard power ceiling: unreported operating modes or meter-window/units could explain differences. Error sensitivity applies ±2% to stated gross value alone, not calibrated uncertainty propagation. A Wh relabeling is a hypothetical alternative only, explicitly not selected or attributed to authors.

Actual ECMAScript tool isolate:
```js
const E=38.411,A=7.652,t=24,max=600;const o={reported_gross_mean_W:E*1000/t,reported_aux_mean_W:A*1000/t,reported_net_mean_W:(E-A)*1000/t,aux_to_gross:A/E,max_energy_at_600W_kWh:max*t/1000,required_mean_over_reported_600W:E*1000/(t*max),minimum_hours_at_600W:E*1000/max,aux_cap_exceedance:A*1000/t,net_W_if_labels_were_Wh:(E-A)/t,aux_W_if_labels_were_Wh:A/t,minimum_2pct_low_gross_W:E*.98*1000/t};if(Math.abs(o.reported_gross_mean_W-o.reported_aux_mean_W-o.reported_net_mean_W)>1e-9||o.minimum_2pct_low_gross_W<=max)throw Error("check");text(o);
```
Actual output:
```json
{
  "reported_gross_mean_W": 1600.4583333333333,
  "reported_aux_mean_W": 318.8333333333333,
  "reported_net_mean_W": 1281.625,
  "aux_to_gross": 0.19921376688969306,
  "max_energy_at_600W_kWh": 14.4,
  "required_mean_over_reported_600W": 2.6674305555555557,
  "minimum_hours_at_600W": 64.01833333333333,
  "aux_cap_exceedance": 318.8333333333333,
  "net_W_if_labels_were_Wh": 1.281625,
  "aux_W_if_labels_were_Wh": 0.31883333333333336,
  "minimum_2pct_low_gross_W": 1568.4491666666665
}
```
One compound assertion statement passed; normal return. Replace text(o) with console.log(JSON.stringify(o)) outside tool isolate. No independent replay.

Literal gross average 1600.46 W, 318.83 W auxiliary average, 1281.63 W difference before other costs. A 600 W continuous 24h operating point gives 14.4 kWh, whereas 38.411 kWh implies 2.667x that reference and at least 64.02 h if capped at 600 W. Even hypothetical 2% lower reported gross yields 1568.45 W; meter accuracy alone cannot explain magnitude. A Wh instead of kWh interpretation would produce 1.2816 W net with .3188 W auxiliary; neither labeling scenario supports the joint target, and neither a unit error nor cumulative register hypothesis has been verified. Literal self-consumption exceeds 1 W by 318.8x. The paper identifies imperfect collection and standby costs, but not metered optimized conventional baseline.

## Service ledger and disposition
Energy is supplied by pre-existing industrial compressors; if compressed air were produced solely for this generator, compressor input must be counted. If recovery is a byproduct, compare incremental facility energy at matched actuator forces, cycle times, throughput, outlet backpressure, leaks, safety and same start/end tank state; count added compressor draw and all conversion/controller/standby costs, credit reuse separately without double-counting. Optimize pressure, leakage, actuator sizing and direct pneumatic recycle as well as conventional piston/scroll electrical recovery before claiming an advantage. Do not force the comparator to meet candidate-only <=1 W cap.
Scientific PASS_SCOPED reported device/field test; HOLD reconciled electrical data and actual service, net comparison; CANCEL routine intake after one attempt, no eligible distinct coupling. Reopen only same-window meter register start/end and scale/unit, absolute electrical power logs and tank pressure/flow/start/end states, all auxiliaries, matched production service and optimized reference with quantified residual weakness and distinct mechanism. No claim of author misconduct or universal impossibility. No stage, scores, candidate nomination, model approval, physical tests, contact, spending or staffing changes. Prior stops unchanged.
