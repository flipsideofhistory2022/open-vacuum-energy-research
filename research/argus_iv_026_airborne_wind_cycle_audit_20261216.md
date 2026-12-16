# ARGUS-IV-026 — airborne wind field pumping cycles: restoration budget

Date 2026-12-16 UTC. Observed main start c04c5ca0b2e283133ba19ea8459ed13818572649. Scoped AGENTS, PERSONNEL v22, Argus card, register tail, recent titles; no full other-role reports/README/state reread this turn. Scoped commit search airborne wind empty, not exhaustive. Stage01 resource-first; owner Argus IV, Janus suggested independent reviewer only, no actual assignment or notification. One attempt.

## Actual evidence receipts
- van der Vlugt et al., Renewable Energy 131 (2019) 83–99 DOI 10.1016/j.renene.2018.07.023. Actual TU Delft repository PDF text opened and searched: https://repository.tudelft.nl/file/File_707eb75e-a912-4ea8-b21c-57f7baa69f5d?preview=1#page=17 (924 extracted lines). Eq25 lines306–310 defines tether traction power as force times reeling velocity; section discussion lines 780–806 and 836–837 describes ground reference wind at 6m extrapolated to kite height, not measured multialtitude profile. Fig24 and Tables 2–3 lines 844–873 give experimental strong wind retraction −3.64 kW 67s, transition 8.50 kW 9s, traction 19.12 kW 52s, cycle 6.48 kW 128s; moderate −2.60 kW 43s, 3.44 kW 12s, 6.23 kW 66s, cycle 2.79 kW 122s. Mechanical power, not bus electricity; durations rounded, moderate phase sum 121s not 122. No full raw data or PDF bytes retained.
- Actual PDF text find Salma et al., Improving reliability and safety of airborne wind energy systems, https://airbornewindeurope.org/wp-content/uploads/2023/04/Wind-Energy-2019-Salma-Improving-reliability-and-safety-of-airborne-wind-energy-systems.pdf#page=4 (735 extracted lines), lines69,92–98 confirms electrical retract energy buffered by battery and regenerative winch plus controller/power electronics/sensors. Related technology, not independent source for numeric cycle inputs or synchronized electrical costs.
- Actual GitHub connector fetched only README and root directory metadata for https://github.com/awegroup/Flightdata05062024. README blob b6611f557373e367f943292cd3a1e707e1c1b61a describing separate test with 145 cycles, measured winch mechanical power and energy, not clear electrical bus ledger. Dataset archive listed size30687304 bytes, blob7f5833a0578962230caf9be4eccf596e7cc6400f. No archive acquired, no raw data used. README notes conservative test not state of art, CC BY-NC and requests preprint correspondence; no dataset use beyond metadata and no contact. Older TU Delft research portal dataset direct open returned inaccessible. This is metadata only, not claimed raw data access or field reproduction.

## Actual bounded arithmetic
Power in kW × time in seconds yields kJ. Sum signed phase energies, divide by reported total cycle duration. Electrical reel-in lower bound assumes the entire mechanical retraction energy is supplied via electric motor at ideal 100% conversion, as documented architecture; no recovery device outside this assumption. Battery-supplied retraction still counts as operating electrical input for TGT100, whether internally sourced or externally imported. Do not double subtract it when calculating net useful electricity.

Actual ECMAScript tool isolate invocation:
```js
const data=[["strong",3.64,67,8.5,9,19.12,52,128,6.48],["moderate",2.6,43,3.44,12,6.23,66,122,2.79]];const r=data.map(([name,pin,tin,ptr,ttr,pout,tout,t,reported])=>{const neg=pin*tin,pos=ptr*ttr+pout*tout,net=pos-neg;return {name,negative_kJ:neg,positive_kJ:pos,net_kJ:net,phase_sum_s:tin+ttr+tout,reported_cycle_s:t,calculated_net_kW:net/t,reported_net_kW:reported,ideal_electrical_retraction_mean_W:1000*neg/t,ideal_retraction_W_at_100W_net_scaling:100*neg/net,max_electric_fraction_of_retraction_for_1W:1/(1000*neg/t)};});if(r.some(x=>Math.abs(x.positive_kJ-x.negative_kJ-x.net_kJ)>1e-9||Math.abs(x.calculated_net_kW-x.reported_net_kW)>.03))throw Error("phase balance");text(r);
```
Actual output:
```json
[
  {
    "name": "strong",
    "negative_kJ": 243.88,
    "positive_kJ": 1070.74,
    "net_kJ": 826.86,
    "phase_sum_s": 128,
    "reported_cycle_s": 128,
    "calculated_net_kW": 6.45984375,
    "reported_net_kW": 6.48,
    "ideal_electrical_retraction_mean_W": 1905.3125,
    "ideal_retraction_W_at_100W_net_scaling": 29.494714945698185,
    "max_electric_fraction_of_retraction_for_1W": 0.0005248482860423159
  },
  {
    "name": "moderate",
    "negative_kJ": 111.8,
    "positive_kJ": 452.46000000000004,
    "net_kJ": 340.66,
    "phase_sum_s": 121,
    "reported_cycle_s": 122,
    "calculated_net_kW": 2.792295081967213,
    "reported_net_kW": 2.79,
    "ideal_electrical_retraction_mean_W": 916.3934426229508,
    "ideal_retraction_W_at_100W_net_scaling": 32.81864615745905,
    "max_electric_fraction_of_retraction_for_1W": 0.0010912343470483004
  }
]
```

One compound assertion statement passed, normal return. Replace text(r) with console.log(JSON.stringify(r)) outside isolate. Net arithmetic agrees with tabulated full-cycle average to .03 kW despite rounded phase inputs. Strong 826.86 kJ net per cycle, moderate 340.66 kJ. If electric retraction, lower-bound average input 1905.31 W and 916.39 W respectively, before loss, control, landing, standby and restart. Conditional proportional scaling to 100 W mechanical net still requires 29.49 W and 32.82 W ideal average electric retraction. Not a validated scaling law; actual measurements not downscaled. A mechanical energy-buffered retraction could avoid electric motor operation but would still require restored mechanical work, and no such distinct verified system is admitted. No empirical bus-power claim, independent reproduction or universal exclusion.

## Disposition
PASS_SCOPED positive measured wind-to-mechanical cycle energy from existing airborne wind technology; HOLD terminal useful power/all costs and optimized matched conventional advantage. CANCEL routine intake after single attempt, NO ELIGIBLE. Conventional benchmark must compare optimized ground wind turbine and existing airborne wind solutions under representative actual site wind profile, land/airspace and energy duty, same useful output service and safety/launch/landing/restoration requirements; wing area alone is not matched capture footprint or resource. No distinct qualified coupling found. Exact reopen: synchronized load, all electrical input, mechanical cycle/restored storage, flight control/launch/landing duty, measured resource and specific loss relative to strongest feasible conventional reference with distinct mechanism addressing it. No new model approval, stage, lead, score, staffing, physical work, contact or spending. Preserve prior stops.
