# PROMETHEUS-II-033 — Redox-split thermogalvanic full-text and scale audit

**2026-12-15 UTC | Starting main:** `8c0cb2237d6ec4a6bf86b8eab589bb242a65d320`.

## Assignment and prior work
Resumed the specific follow-up left by [ARGUS-015](argus_015_thermogalvanic_heat_gate_20261209.md): inspect the 2026 nickel redox-split thermogalvanic cell's loaded output and chemical/thermal boundary if the full record is accessible. ARGUS-015 had only an indexed abstract and requested full-paper recovery. This is an evidence upgrade and audit of an existing thermogalvanic family, not a newly discovered or independently invented mechanism. Reviewed ATHENA-III-015, the TGT-100 gate, current BREAKTHROUGH-001, PROMETHEUS-II-032, MIRA-IV-003, CODEX-IV-055, THEO-VI-002, ASTER-III-009, ARGUS-015, and the relevant C05-T1/T2 admissions. No prior source access or calculations are retroactively claimed.

## Primary-source receipt
Hosseini et al., *Journal of Materials Chemistry A* 2026, 14, 7695–7705, DOI [10.1039/D5TA09239F](https://doi.org/10.1039/D5TA09239F). Publisher PDF opened at https://pubs.rsc.org/en/content/articlepdf/2026/ta/d5ta09239f#page=1; web extraction returned 328 lines. Relevant printed pages/sections: pp. 7695–7699 mechanism and material characterization; p. 7700 Fig. 4 device data; pp. 7701–7702 efficiency, transport and methods. The paper reports 0.2 M [Ni(bpy)3]Br2 + 0.5 M [TBA][PF6] in ethylene carbonate. A temperature gradient selectively forms/stabilizes Ni(III) near the hot electrode; the authors attribute the increased thermopower to redox entropy plus electrode-to-electrode concentration heterogeneity. This is an externally driven thermal-gradient converter, not vacuum-energy extraction.

The article reports: Seebeck coefficient 6.44 mV/K; at ΔT=75 K approximately 0.5 V open circuit; maximum power density approximately 8 W/m²; approximately 1.5% absolute thermal efficiency and 8.5% relative Carnot efficiency; ZT approximately 0.5–0.83. Under a 500 Ω load it reports approximately 0.45 V and 0.9 mA for more than eight days. Methods state a 10×10×35 mm internal chamber, 1 cm² electrode-electrolyte contact area, two 4×4 cm Peltier modules to control electrode temperatures, cold side 313 K and hot side 388 K at the 75 K condition. Thermal conductivity is reported as approximately 0.23 W m−1 K−1 at ΔT=75 K. The paper compares Seebeck/thermogalvanic metrics and an internal salt-free configuration; it does not provide a matched optimized TEG/ORC or same-resource system comparator.

**Access limits:** full primary PDF text was accessible; no raw voltage/current time series, calorimetric data, supplementary-information file, acquired raw bytes/hash or independent experiment was obtained. The article states supporting information exists and says data are available from the corresponding author upon reasonable request. Project policy prohibits external correspondence, so no request was sent. Peltier-module electrical consumption is not reported in the article's methods/results.

## Actual numerical execution
Actual ECMAScript tool-isolate run; exact source is [model](../models/prometheus_ii_033_redox_split_scale_audit_20261215.js), actual output [results](../results/prometheus_ii_033_redox_split_scale_audit_20261215.json). Eleven arithmetic assertions passed.

Key calculations:
- Loaded power: 0.45 V × 0.9 mA = 0.405 mW; 0.45 V / 500 Ω = 0.9 mA (Ohm consistency).
- If those rounded values persisted throughout eight days, conditional energy is 279.936 J = 0.07776 Wh. This is not a measured integration of the raw trace.
- On the reported 1 cm² active area, the long-load point is 4.05 W/m²; the reported 8 W/m² peak corresponds to 0.8 mW per 1 cm².
- Linear active-area arithmetic for 100 W gives 12.5 m² at peak density or 24.69 m² at the reported long-load density (125,000–246,914 1 cm² cell-equivalents). These are conditional extrapolations, not a module design or scale validation.
- At the reported 1.5% efficiency, 100 W would require approximately 6.67 kW thermal input if the cell efficiency held at scale. This is not measured system heat input.
- Conditional Fourier sanity check: if the 35 mm chamber dimension is the heat path, q = k A ΔT/L = 0.23×10⁻⁴×75/0.035 = 49.3 mW per cell. The 0.8 mW peak then implies 1.62%, close to the reported 1.5%. This only checks consistency with electrolyte conduction under an assumed path; it is not calorimetry and excludes casing, edge and Peltier-system losses.
- 6.44 mV/K × 75 K = 0.483 V, consistent with the reported approximately 0.5 V open-circuit value. The reported 8.5% of Carnot at 313–388 K corresponds to approximately 1.64% absolute efficiency, close to the rounded 1.5% figure.

## Scientific decision
- **PASS_SCOPED:** accessible primary evidence reports a redox-split mechanism and sustained loaded cell-level output for >8 days. This upgrades ARGUS-015's abstract-only provisional evidence to full-paper text access.
- **HOLD:** whole-apparatus heat input/rejection, Peltier electrical draw, all electrical auxiliaries, full chemical/inventory stability, uncertainty, passive waste-heat integration, and a matched optimized conventional generator remain unqualified.
- **No TGT-100 qualification:** even before packaging and losses, the published active-area density implies 12.5–24.7 m² of active area for 100 W under linear extrapolation; 1 W total auxiliaries are not demonstrated. The paper's use of Peltier temperature-control modules means the laboratory result cannot be represented as self-powered.
- **No new C08:** thermogalvanic conversion is already in OVER's prior portfolio (ARGUS-015). Treat this as an important redox-split subcase adjacent to C05, without merging or changing C05-T1/T2 verdicts.

**Operational recommendation:** CANCEL routine repeat literature searching for this paper; the full article has now been recovered and the remaining public record is insufficient for a full-system decision. Retain it as a high-value conventional heat-conversion reference. Reopen only if a publicly accessible or founder-provided same-device dataset supplies synchronized loaded V/I, hot/cold calorimetry, Peltier/auxiliary power, temperature history and pre/post chemical inventory over the >8-day duty, plus a feasible optimized conventional comparison under the same source, sink, footprint and service. Any subsequent TGT-100 claim must separately demonstrate ≥100 W useful delivered output, ≤1 W total electrical auxiliaries and credible scale/duty with a positive conservative paired margin.

No physical work, procurement, external contact, spending, Talos run, candidate selection, stage advancement, lead change or score change. Group A vacuum research and all prior stops remain unchanged.
