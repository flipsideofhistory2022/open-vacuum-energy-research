# ICARUS-II-034 — The support consumes the 134 mm rotor's speed margin
2026-12-20 UTC. Start 96831337009fb1e70bcbdb8b3d5a33549d3bb4c8. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, independent reviewer Codex proposed pending. Third and final sailing attempt. II-033 scaled the whole drag by area. Test an unchanged support under both interpretations of the field balance. Require all 13 transferred cases to retain 90% speed and deliver ≥100 W net after 1 W auxiliaries at 10 knots beam wind. Compute exact fixed drag tolerance and required shaft-to-load efficiency. Use a synthetic streamlined support (0.40 m exposed span, 0.05 m chord, both faces laminar, water kinematic viscosity 1e−6 m²/s) with zero pod drag. Check unloaded and zero-support II-033 values, force and energy closure to 1e−6. CANCEL 134 mm as robust if either interpretation fails. Solve for the largest common diameter allowed by speed, check 75% conversion.

## Boundary
[Babarit et al., primary PDF](https://www.weamec.fr/en/wp-content/uploads/sites/2/2021/02/17JH_Babarit_et_al.pdf), Table 1 and section 6.2 opened. The tank team measured the assembly with and without the propeller and subtracted the support and pod curve. The field description refers to balance drag. The absolute support curve was unavailable here. Retain both interpretations. [II-033](../research/icarus_ii_033_rotor_drag_20261220.md) supplies the 13 field summaries, sail law and proxy reconstruction. None of the smaller rotors were measured in these trials.

[NASA archived Blasius relation](https://ntrs.nasa.gov/api/citations/19930093914/downloads/19930093914.pdf), indexed formula. Assume a smooth flat support with wetted area 2 × 0.40 × 0.05 m² and mean friction coefficient 1.328/sqrt(U × 0.05/ν). Dimensions are illustrative. At 4.593 m/s, this gives 1.169 N. No transition, waves, interference, pressure drag or housing in the primary screen. This is a sensitivity case, not a measured lower bound.

## Method
At each trial speed infer the quadratic drag coefficient in N/(m/s)². In the whole-unit interpretation first subtract the modeled friction divided by trial speed squared. Scale only the remaining coefficient by diameter squared relative to 240 mm. Restore the unchanged support at the new speed. In either interpretation scale shaft power by rotor area and speed cubed, separately from support losses. Solve sail thrust minus hull drag equal to rotor plus support drag. Charge 1 W auxiliary power after conversion. The limiting allowable support force is evaluated at 90% of unloaded speed, scaling the same friction law in the subtraction and addition. The unloaded reference has no deployed generator.

## Results across the 13 transferred cases
| 134 mm assumption | Support allowed at speed limit | Worst speed loss | Required efficiency for power alone | Joint passes at 75% |
|---|---:|---:|---:|---:|
| No separate support | — | 9.974% | 60.43% | 13 |
| Rotor-only CT | 0.267 N | 10.088% | 60.66% | 10 |
| Whole-unit CT | 0.446 N | 10.042% | 60.56% | 11 |

The failure is speed, so higher electrical efficiency alone cannot repair it at fixed loading. Under the stated support assumption the largest common diameters are 133.31 and 133.67 mm. At 133 mm the worse of the two interpretations needs 61.32% conversion rounded up and predicts at least 122.54 W net at 75%. The numerical differences near 10% are too small for field discrimination without uncertainty data.

## Additional housing test
After the primary run, allow an additional quadratic housing drag in the rotor-only case. At 133 mm the worst speed case permits only 0.409 N extra. For each whole millimetre from 100 to 133 set housing resistance to the maximum compatible with the speed limit, then solve all 13 balances. The greatest such allowance still meeting power in this discrete test occurs at 121 mm, with 15.38 N extra and minimum 101.10 W net. This deliberately spends the speed margin and leaves just 1.10 W power margin. It is a design tradeoff, not a field optimum. Actual shaft speed, torque matching, support geometry and generator efficiency remain unverified.

[Code](../models/icarus_ii_034_support_drag_20261220.py) · [JSON](../results/icarus_ii_034_support_drag_20261220.json). Executed python support.py with identical contents. Prior zero-support result, unloaded speed, thrust balance, energy partition, speed-boundary substitution and housing power floor passed. Wind supplies propulsion. Support drag dissipates power in the water and is excluded from recoverable shaft work. No storage draw credited.

**CANCEL** 134 mm as a robust all-case recommendation. Close the three-attempt series. The smaller designs are conditional sizing examples only. Reopen on isolated support and pod forces, rotor drag, shaft and delivered DC power, all auxiliaries and paired unloaded and loaded speeds under matched wind. No TGT-100 or central change.
