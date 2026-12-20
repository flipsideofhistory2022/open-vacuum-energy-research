# ICARUS-II-029 — Can deep dives repay shallow profiles?
2026-12-20 UTC. Start 8631527582d6b2ca13153f9d5f8189299b2fb011. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, proposed independent reviewer Codex pending. One Group A attempt. Beyond HERMES-IV-019 gross Smart Float evidence, test Wang et al. Fig. 8 depth scheduling at profile endpoints. Combine one 600 m and one 800 m profile with the minimum number of 1000 m profiles restoring stored energy. Use each reported best surplus and corresponding generation/load ratio. Bound relief by ideal direct service versus 90% battery round trip on all generation and on surplus only. Synthetic 90% sensitivity, not measured. PASS if finite recharge count, CANCEL if each deep profile drains storage. Check reconstruction and minimality within 1e−8 J, unity null and worst-order shallow reserve. Benchmark battery-only same electrical service.

## Evidence boundary
[Wang et al. 2024](https://doi.org/10.2478/pomr-2024-0049), [opened PDF](https://reference-global.com/download/article/10.2478/pomr-2024-0049.pdf), Fig. 8 and equations 31, 33–34. Use only that figure's modeled configuration. Other pressure settings have different optima. Treat its paired extrema as co-located best points, a favorable reconstruction from rounded labels. Equation 31 lists hydraulic motor and generator conversion. I model any additional downstream storage loss separately. If already included at the service bus, use the unity case to avoid double counting.

[Zhang et al. field report](https://tethys-engineering.pnnl.gov/sites/default/files/publications/Zhang-et-al-2022.pdf), opened pp. 15–16, six profiles averaged 1.368 Wh generated on a different system. Fig. 14 describes brief generation bursts. This motivates testing timing. It supplies no efficiency or direct-use fraction for Wang's model. HERMES-IV-019 already covered that gross-generation evidence.

## Computation
With surplus n and ratio r, infer service load W=n/(r−1) and generation E=W+n. Direct energy D=f min(E,W) is usable simultaneously without storage. Count battery balance in deliverable joules, Δ=η(E−D)−(W−D). The order-independent endpoint test assumes enough storage and no curtailment. Starting with the two shallow profiles requires at least their combined deficit in usable reserve. Intra-profile loads may require more.

| Depth m | Modeled ratio | Source surplus J | Δ at 90% all buffered J |
|---|---:|---:|---:|
|600|0.8811|−1391|−2422|
|800|0.9818|−203|−1298|
|1000|1.028|310|−828|

| Assumption | Minimum 1000 m profiles after one each at 600 and 800 m | Final margin J |
|---|---:|---:|
| No extra losses | 6 | 266 |
| 90%, maximum simultaneous use | 6 | 80 |
| 90%, f=0.8 | 36 | 53 |
| 90%, all buffered | impossible | every profile drains |

The minimum count is ceiling of total shallow deficit divided by positive deep surplus. A fully buffered deep profile needs η above 1/1.028 = 97.28% to recharge. At η=90% it needs direct use above 74.8% of deep load. As a follow-up, solved the eight-profile balance with common f and verified its zero. Six deep dives require about **99.1%** of the smaller energy stream to bypass storage across profiles. In the best 90% case the margin is just 80 J over about 89.3 kJ of electrical service, under 0.1%. That service would draw about 24.8 Wh from an ideal battery alone, excluding any replacement propulsion system. This comparison cannot rank installed vehicles.

[Python](../models/icarus_ii_029_thermal_profiles_20261220.py) · [JSON](../results/icarus_ii_029_thermal_profiles_20261220.json). Ran python profiles.py with identical contents. Replay python models/icarus_ii_029_thermal_profiles_20261220.py. Reconstruction, lossless control, count and zero-balance checks passed. Additional precision in output is arithmetic only.

## Decision
**CANCEL** all-buffered recharge for the stated 90% case. Conditional PASS for a schedule with sufficient simultaneous use. No measured autonomy claim. Temperature cycling supplies the energy. The surrounding water receives momentum and dissipates drag. Buoyancy work is already allocated separately, with no credit for static pressure. Assume repeatable thermal and hydraulic states on resurfacing. A decisive test would log synchronized generator, service and battery power plus restored hydraulic and thermal states across the eight profiles. No TGT-100, ownership or central status change.
