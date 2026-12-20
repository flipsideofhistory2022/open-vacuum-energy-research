# ICARUS-II-030 — Descent rules out the eight-profile recharge schedule
2026-12-20 UTC. Start 83cedb836a9ffe4e31222a1a1eff7fa1a8fbc81f. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. Second thermal buoy attempt. Test II-029's eight-profile schedule with a causal bound from Wang Fig. 7–8, Eq. 14 and the appendix. Use 90% additional electrical storage round trip. Credit all non-descent demand to direct supply if possible. Ignore shallow timing penalties. Check the deep 0.25 m/s optimum, then bound all positive speeds using 0.284 m/s and 310 J together. CANCEL if even this upper bound is negative. Compare lossless and zero descent-load controls, verify threshold substitution and minimal integer recovery count. Do not claim feasibility from upper bounds.

## Evidence
[Wang et al. primary PDF](https://reference-global.com/download/article/10.2478/pomr-2024-0049.pdf), DOI 10.2478/pomr-2024-0049, opened. Fig. 2 and appendix device tables (PDF page 14) show the generation valve off through descent, with generation available on rise or waiting. Eq. 14 uses 2h/v underwater duration, so descent takes h/v under its symmetric model. Five continuous loads total 0.416 W (computer 0.28, two pressure sensors 0.048 each, voltage and current sensors 0.02 each). Ignore all other descent loads. Fig. 7 gives a 310 J maximum at 0.25 m/s and positive surplus only between 0.202 and 0.284 m/s. Fig. 8 gives best 600 and 800 m deficits of 1391 and 203 J. Same configuration as [II-029](../research/icarus_ii_029_thermal_profiles_20261220.md). Model results, no measured load traces. Apply η only for additional storage losses downstream of Eq. 31. If the reported energies already include all such losses, use the unity control.

## Timing bound
For a deep profile let W be total service, E generation, S=E−W and A continuous descent demand. Direct service D cannot exceed W−A. Stored deliverable change is η(E−D)−(W−D) ≤ ηS−(1−η)A. This charges only the extra loss on descent energy already in W. The bound grants unlimited battery capacity, perfect matching at all other times and no incremental losses on either shallow profile. No ordering or initial charge can restore the battery if the summed upper bound is negative.

| Deep profile assumption | Descent J | Net per deep at most J | Six deep plus shallow pair at most J | Minimum deep count |
|---|---:|---:|---:|---:|
| Optimum speed 0.25 m/s | 1664 | 112.60 | −918.40 | 15 |
| Relaxed speed bound 0.284 m/s | 1464.79 | 132.52 | −798.87 | 13 |
| Relaxed, computer alone | 985.92 | 180.41 | −511.55 | 9 |

The relaxed case combines maximum speed with maximum surplus even though they cannot coincide. Speeds outside the positive interval cannot add energy. Counts are necessary lower bounds, not demonstrated schedules. At 0.25 m/s, six deep dives require η ≥97.754% even before any shallow timing penalty. At 90%, the allowance for unavoidable battery service is just 133.33 J per deep profile on average. Holding gross balance fixed would require shifting at least 92% of the continuous descent energy away from storage. A genuine load reduction changes the gross balance too and requires recalculation.

[Python](../models/icarus_ii_030_descent_timing_20261220.py) · [JSON](../results/icarus_ii_030_descent_timing_20261220.json). Ran python timing.py with identical contents. Replay python models/icarus_ii_030_descent_timing_20261220.py. No descent constraint reproduces +80 J. Unity efficiency restores +266 J. Algebra, threshold and count checks passed. Post-contract rounding check grants half a joule per figure label and 0.0005 m/s in the favorable direction, still ≤−793.6 J. This is a sensitivity test only.

## Decision
**CANCEL** the six-deep plus two-shallow recovery proposal at 90% for this architecture. This supersedes the practical interpretation of II-029's ideal overlap case. Electricity comes from ocean thermal cycling, drag dissipates motion, and restored thermal and hydraulic inventories are assumed. The battery supplies any deficit. No extra hydrostatic work credited. Reopen only for changed storage, load or generation timing supported by synchronized service and battery records or a distinct documented design. No rejection of other configurations or TGT-100 status change.
