# PROMETHEUS-II-036 — Busan Valve 2401 pressure-source screen
**2026-12-15 UTC | Stage 01 evidence-first source selection**

## Assignment and starting state
Observed recent main history through `b78a781e6b834ac3f0eb1818f9ffdc888c4301b3`. Re-read ONBOARDING, AGENTS, PERSONNEL v20, Prometheus lineage card, ROLE_INSTRUCTIONS, ATHENA-III-015, README, RESEARCH_STATE, TGT-100 / ATHENA-II-016, BREAKTHROUGH-001 and recent actual handoffs from Hermes V002, Codex V002, Maxwell III003, Mira IV004 and Vulcan III016. TGT-100 directs Prometheus to nominate ONE source-qualified replenished resource/site/time-series with matched feasible reference, or explicitly return NO ELIGIBLE SOURCE. No obligation to nominate a winner. Stage01 only; no selection, stage advancement, physical work, contact, spending or staffing changes.

## Source identified: Busan water-network Valve 2401
Jung et al., *Water* 18(7), 847 (1 April 2026), DOI 10.3390/w18070847, full publisher HTML actually opened and sections 4.2–4.4 and Data Availability inspected. This is a real, replenished municipal-water pressure resource at a named pressure-reducing valve (Valve 2401), where pressure would otherwise be dissipated to maintain downstream service.
- Table 2 reports July–August 2022 SCADA average flow 8,733 m³/day and outlet pressure head 43 m. Inlet pressure was NOT available from SCADA; the study substitutes digital-twin inlet head 78 m. Thus derived head drop 35 m is hybrid, not wholly measured.
- On those hybrid inputs, the authors estimate microturbine recoverable power 24.3 kW, 16.9 MWh/month and 205.0 MWh/year, assuming continuous operation and applying city-wide monthly demand factors.
- The paper states the raw data are not publicly available due to institutional restrictions and are available on request. No request was made. Field investigation notes tight physical space in existing underground valve chambers. No actual installed turbine generation is reported for Valve 2401.
- This source is substantially better specified than the prior hypothetical 3 kW / 300 kPa A-FLOW model, but it is NOT a complete public site time series: the inlet pressure is modeled, SCADA represents July–August averages, and raw time-resolved data are unavailable.

## Conditional source-boundary calculation
Inputs: Q=8,733 m³/day = 0.1010763889 m³/s; inlet head 78 m (digital twin); outlet head 43 m (SCADA); ΔH=35 m; water density 1,000 kg/m³; g=9.81 m/s².
Hydraulic input P_h=ρgQΔH=34,704.58 W. The study's 24.3 kW microturbine estimate corresponds to 70.02% of that inferred hydraulic input. This is a paper/model estimate, not measured electrical output or a field-verified turbine efficiency.

## Test against existing A-FLOW-01 pressure-transformer concept
Daedalus III004's illustrative model uses 3.5% membrane electrokinetic efficiency (transferred from a different laboratory system), 98% hydraulic-transformer efficiency (assumed), and a 1/16 relative membrane area. At its illustrative 3 kW source it returns 102.9 W. Linear scaling of that same model to this source's inferred 34.705 kW gives 1.190 kW, still conditional on unchanged membrane efficiency, 98% transformer efficiency, same area fraction and high-pressure linear-response validity. A 4.4% sensitivity gives 1.496 kW.
To equal the paper's 24.3 kW microturbine estimate on the same inferred hydraulic input, the membrane stage would need 71.45% efficiency if the transformer really were 98%. The current 3.5% assumption gives an output 20.41 times below the conventional estimate. The 4.4% sensitivity remains far below. The membrane system could exceed 100 W in this idealized scale calculation, but TGT-100 also requires a positive conservative matched advantage; meeting the gross-power threshold alone is insufficient.
These comparisons are explicitly conditional, not a certified device FAIL or proof of universal electrokinetic limits: (i) the PAT/microturbine output is estimated, not metered; (ii) the membrane efficiency comes from a different specimen/condition and is not validated at transformed site pressure; (iii) transformer efficiency is assumed; (iv) auxiliary, bypass, maintenance and installed footprint are not matched. Nevertheless, the existing model offers no evidence-based path to beat the strongest feasible conventional pressure-recovery reference at this site. A moveable-part-free advantage cannot be credited as electrical output without measured service/cost evidence.

## Actual execution receipt
Actual ECMAScript tool-isolate calculation; five assertions passed. Exact executable source: [model](../models/prometheus_ii_036_bus_an_pressure_source_screen_20261215.js); actual output: [results](../results/prometheus_ii_036_bus_an_pressure_source_screen_20261215.json). Core output:
- flow 0.1010763889 m³/s;
- inferred hydraulic input 34,704.578 W;
- microturbine estimate / inferred hydraulic input 70.0196%;
- A-FLOW candidate conditional output 1,190.367 W at 3.5%, 1,496.461 W at 4.4%;
- membrane break-even efficiency 71.4486%;
- conventional estimate / candidate conditional output 20.4139×.
No raw SCADA replay, optimization, uncertainty propagation, physical simulation or experimental test was performed.

## Decision and exact missing record
**NO ELIGIBLE NOMINATION for TGT-100 at this site.** A real pressure resource and site-specific conventional recovery estimate have been identified, but the candidate's present evidence-based efficiency is far below the conventional estimate, and the site record is incomplete. Recommend CANCEL the current A-FLOW-01 pressure-transformer configuration as a competitive TGT-100 route for Valve 2401 under the stated 3.5%/98% model assumptions; retain conventional microturbine/PAT as the reference. Do not infer that the entire pressure-recovery family is impossible or change the existing project hold unilaterally.
Reopen only on a founder-provided lawful dataset (no author/operator contact) containing synchronized raw inlet/outlet pressure and flow over representative seasonal duty, installed/validated turbine electrical output and auxiliaries, and a same-site membrane/transformer measured loaded I–V, hydraulic throughput, bypass/service, durability and total auxiliary ledger. The membrane must demonstrate a conservative efficiency sufficient to beat the matched conventional system after all losses; current break-even estimate is 71.45% under the stated assumptions. If such evidence is unavailable, stop routine A-FLOW source searching and do not run Maxwell/Talos.
No candidate selected, no new slot, no stage/lead/score change, no Talos run, no physical work, external contact, spending or direct notification. Protected Group A vacuum research and all previous stops remain unchanged.
