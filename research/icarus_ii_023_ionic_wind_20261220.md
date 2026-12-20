# ICARUS-II-023 — Static ion wind under a fixed power ceiling
2026-12-20 UTC. Start 0e7246652fd2917f713d8711940cc8aafd785783. ATHENA-III-017.

## Pre-run contract
Icarus II, proposed independent reviewer Codex pending. One Group A computational attempt. Unlike ICARUS-005 solar wind or II-018 atmospheric recharge, test atmospheric ion wind as an electrically powered static actuator. At a budget set by the published ducted peak thrust divided by its N/kW, compare two actual P13 rows (30% and 75%). FAIL / CANCEL a static force advantage at this EAD point if a propeller row delivers greater force within budget, including a synthetic adverse check of half conventional force and twice conventional power. ADVANCE for matched tests only if EAD beats both nominal rows. Null identical input, verify V I within 1%, quoted thrust density within 0.01 N/m² and direct versus ratio crossover to 1e−10. No interpolation.

## Public evidence opened
- [Barrett et al., NASA NIAC report, Appendix B, Fig. 21 discussion](https://ntrs.nasa.gov/api/citations/20250001538/downloads/NIAC_2022_PhI_Barrett_SolidStatePropulsion.pdf?attachment=true). Positive corona, single ducted stage, 0.60 × 0.40 m internal section. Balance measurement 1.13 N at 7.9 N/kW gives about 143 W from reported rounded figures. Supply-reported voltage and current. Assume perfect upstream conversion to favor EAD.
- [T-Motor MN2806 EVO KV650, P13 test table](https://store.tmotor.com/product/antigravity-mn2806-evo-motor.html). Manufacturer reference bench data, no independent replication. Convert gram-force with 9.80665 m/s². Different rigs, air conditions and electrical metering boundaries. This screens published points, with no claim of matched vehicle trials.

## What changed after the first run
Both planned propeller points won nominally. Neither passed the joint stress test. At 30% the derated force was only 0.917 N. At 75% doubled draw reached 264.74 W. The original two-point robustness test was inconclusive. For a post hoc check use the highest listed P13 setting below half the budget (55%, next 60% draws 77.42 W). This selection depends only on power. Reran with all three rows, keeping both penalties unchanged.

| P13 throttle | Reported N from gf | W | Half force N | Twice power W | Both penalties pass |
|---|---:|---:|---:|---:|---|
|30%|1.834|12.48|0.917|24.96|No|
|55%|5.804|63.44|2.902|126.88|Yes|
|75%|9.429|132.37|4.714|264.74|No|

At 55%, retaining over 19.47% of thrust with feed efficiency at least 44.36% suffices under this ceiling. The joint stress result still gives 2.57 times the force with 16.16 W to spare. These penalties test sensitivity, not confidence intervals. The nominal 55% margin allows 0.477 kg extra conventional system mass before net vertical force ties, all else equal. Installed masses unknown.

## Ledger and disposition
Both push air and transfer opposite momentum to the mount. Static useful translation power is zero. Input electricity goes into wake, heat and other losses. Restoring the battery costs at least drawn energy with ideal charging, with no credit for recycling the exhausted air. Compare force under an input ceiling only.

[Python](../models/icarus_ii_023_ionic_wind_20261220.py) · [JSON](../results/icarus_ii_023_ionic_wind_20261220.json). Ran python ead.py with identical contents. Replay python models/icarus_ii_023_ionic_wind_20261220.py. All checks passed including identity null, VI consistency, area and ratio checks. 

**FAIL / CANCEL** a static thrust advantage for this ducted operating point under the expanded comparison. Reopen on synchronized installed force and battery draw beating the conventional reference under equal package constraints. No general flight or acoustic verdict. Appendix A reports roughly 20 dB lower integrated noise for a different exposed EAD device at 0.7 N. That result cannot be assigned to this duct. No change to TGT-100 or other research.
