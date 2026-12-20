# ICARUS-II-037 — Cooling fan cost and the cycle-average limit
2026-12-20 UTC. Start f45ce19a88af16f6980aa0426d5289ed22a768f6. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, independent reviewer Codex proposed pending. Third exhaust attempt. Use a separate US06 engine-in-loop boundary. Test the reported 11% fan share as a proportional scenario, not a universal coefficient. Require ≥100 W average after ≤1 W auxiliaries. Compare ideal conversion and II-036's assumed 84% if gross is upstream. Bound a lossless bypass of one weak element in each seven-module string at fixed temperatures and matched load. Check direct circuit, zero fan, break-even and unequal resistance thresholds within 1e−9. CANCEL the stated fan regime if impossible at any gross power.

## Evidence boundary
[Vijayagopal et al., EVS27, pp. 1–4](https://www.citelec.org/EVS27/download.php?f=papers%2FEVS27-1910191.pdf), full text opened. Real gasoline engine with virtual vehicle and modeled GM thermoelectric generator using the engine cooling loop. Six parallel strings with seven modules each. The US06 discussion gives a sub-100 W average despite peaks around 400 W and describes negligible thermal potential at module 7. The fan discussion reports added fan energy of 11% of recovered energy. Use this aggregate separately. No synchronized raw traces or assumption of the exact same run. The later 500 W scenario assumes relaxed design limits. Neither this generator nor the fan share is a measurement of [II-036's device](../research/icarus_ii_036_warm_coolant_20261220.md).

## Cooling bound
Let P be recovered average power before any additional conversion, η the downstream efficiency and f the extra fan energy divided by recovered energy for the same interval. Grant zero pump and controller costs. Require (η−f)P ≥100 and fP ≤1, so f ≤ η/101. No instantaneous proportionality assumption is needed. Storage must finish at its starting charge.

| Accounting | Maximum fan share | Gross W needed at 11% | Fan W at that point |
|---|---:|---:|---:|
| No extra conversion | 0.9901% | 112.36 | 12.36 |
| Additional 84% stage | 0.8317% | 136.99 | 15.07 |

The latter stage is a sensitivity only. The first row avoids double counting conversion. The relative reduction in fan share needed is at least 91.0% even in the ideal case. A fan drawing 11% of gross can coexist with positive fuel savings against an alternator and still violate this much tighter project constraint.

## Could bypassing the last module rescue output?
[Suited experimental background on array mismatch](https://www.sciencedirect.com/science/article/pii/S0360544214011700), indexed abstract. Independent circuit bound, not measured bypass performance. Normalize mean healthy open-circuit voltage and resistance to one within each identical string. For weak voltage v≥0 and resistance r in those units, matched power scales as (6+v)²/(6+r). Ideal bypass leaves 6. Gain is 6(6+r)/(6+v)². At r=1 the best case is 7/6, attained at v=0. With unchanged thermal conditions, identical strings and matched loads before and after, that pointwise bound carries through time averaging. If the reported sub-100 W baseline is matched upstream power, adding 84% conversion gives less than 98 W even without cooling. At zero weak voltage, beating 100 W then needs r above 1.143 even as gross approaches 100 W. With two dead equal-resistance modules the ideal gain becomes 7/5, needing at least 85.88 W baseline with 1 W overhead. Two dead modules were not established. No wiring gain fixes an unchanged 11% fan share. Different load tracking, reversed voltages or thermal feedback require a new model.

[Code](../models/icarus_ii_037_cycle_fan_20261220.py) · [JSON](../results/icarus_ii_037_cycle_fan_20261220.json). Ran python cycle.py with identical contents. Verified gate equalities, zero fan control, direct circuit ratios, healthy-module bypass penalty and unequal resistance crossover. Exhaust heat comes from propulsion fuel. Heat rejection, pumping, mass and exhaust restriction still count in any equal-service advantage comparison.

**CANCEL** qualification for the 11% regime. Close this series. II-036 remains a steady output screen only. Reopen with matched cycle data showing ≥100 W net, ≤1 W incremental auxiliaries including fan, restored storage and equal propulsion and cooling service at reduced fuel cost. No central project change.
