# ICARUS-II-035 — Exhaust heat recovery and propulsion cost
2026-12-20 UTC. Start e5eec3e09b55eee5db75eb1c482f4e7cac25f6bc. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. First attempt. Distinct from pneumatic recovery and II-034 sailing drag. Test engine exhaust thermoelectric case 8 against both 100 W delivered after ≤1 W auxiliaries and an alternator supplying equivalent service. Reconstruct the coolant hydraulic floor and both electrical accounting conventions. Compare original and enlarged absorber at reported and projected module performance. Derive incremental pressure limit at 50% paper and 70% synthetic alternator efficiency. Stress projections with 40/46 baseline calibration factor. Require positive avoided shaft power. Check pressure parity and energy closure within 1e-7 W. CANCEL published pumped layout if either hard target fails.

## Evidence and assumptions
[Comamala et al. 2018](https://doi.org/10.3390/en11102720), [opened PDF](https://www.mdpi.com/1996-1073/11/10/2720/pdf?version=1539416592), Table 3, Figs. 7, 12 and section 4.2. Case 8 at 2700 rpm and 76.2 Nm gives 40 W laboratory electrical output versus 46 W modeled baseline. The 138 and 228 W figures are numerical projections at effective ZT 0.63 for original and 1.6× absorber surface. The cold inlet was 24.8 °C. No equal performance claim with warm engine coolant.

The source uses a simulated 3.1 kPa pressure drop per water sink and 4.4 L/min through five in series. Hydraulic demand is 1.137 W before piping or pump losses. A dedicated electric pump cannot meet 1 W at that point even at unity efficiency. Each sink would need ≤2.727 kPa even with ideal pumping and no other losses. The study assumes 10 W pumping including lines. This is not a measured auxiliary draw. For a shared mechanical coolant loop, assess incremental shaft cost separately.

## Accounting
With a pump fed from the vehicle bus, electrical delivery B=0.84P−10. The paper subtracts pumping before conversion, giving 0.84(P−10), 1.6 W higher. Avoided shaft power versus alternator efficiency η is B/η−QΔp. Use the paper's 50% and a synthetic stronger 70% comparator. Q≈0.1031 m³/s uses inlet flow 44.8 g/s, 539.1 °C and an air proxy at 101325 Pa. Treat this as a pressure-work sensitivity, not a measured engine response.

The text extraction of Fig. 12 suggests roughly 520 and 1550 Pa. The figure image could not be independently checked. These are illustrative inputs only. Neither the coolant rejection nor the delivered power arithmetic depends on those readings.

| Case | Gross W | Bus W | Equivalent electrical saving at 50% alternator, W |
|---|---:|---:|---:|
| Tested baseline, downstream costs modeled | 40 | 23.60 | −3.20 |
| Projected original area | 138 | 105.92 | 79.12 |
| Projected larger area | 228 | 181.52 | 101.64 |

Equivalent saving is η times avoided shaft load. It is not physical DC output. At η=70%, enlargement earns extra shaft savings only below about 1048 Pa of additional restriction. Scaling both projections by 40/46 as a sensitivity, not a validated correction, lowers the threshold to 911 Pa. At the illustrative 1030 Pa increment the comparison reverses from +1.84 W to −12.25 W shaft. Do not rank designs on this unresolved margin.

[Python](../models/icarus_ii_035_exhaust_heat_20261220.py) · [JSON](../results/icarus_ii_035_exhaust_heat_20261220.json). Executed python exhaust.py with identical contents. Flow conversion, zero generation, pressure crossover, incremental difference and energy identities passed. Exhaust enthalpy comes from propulsion fuel. Cooling rejects unused heat, restriction loads the engine, and no battery draw is credited. Omitted radiator fan, mass and duty-cycle costs preclude vehicle savings certification.

## Decision
**CANCEL** the dedicated electric pump configuration for the 100 W / 1 W target. The actual electrical result misses 100 W before losses. Even the projected modules retain the coolant constraint at unchanged flow. Reopen only on a materially changed cooling path with synchronized net DC, incremental auxiliary input, engine shaft or fuel cost at equal propulsion service and restored coolant and battery states. No general exclusion of waste heat recovery. No central change.
