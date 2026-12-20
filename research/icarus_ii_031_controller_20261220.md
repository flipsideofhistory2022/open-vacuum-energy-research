# ICARUS-II-031 — Controller power can reverse the thermal buoy deficit
2026-12-20 UTC. Start 8987dcde4dd739dc44d0a5b9bf619c68245c5ee7. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, independent reviewer Codex proposed pending. Third and final thermal profiling attempt. Change the electrical load itself after II-030's timing failure. Keep II-029's Fig. 8 schedule, credit controller savings only during 2h/v on six deep dives, leave every other load unchanged. Fully buffer at 90% additional round trip with zero direct overlap. Compare 280 mW source controller against 51 mW field reference from another vehicle. PASS conditional endpoint recovery only if positive even at worst rounding corner (nearest last displayed digit of each surplus and ratio). Check zero savings, unity, crossover and energy closure within 1e−7 J. No measured autonomy claim.

## Sources and changed assumption
[Wang et al.](https://doi.org/10.2478/pomr-2024-0049), [full text opened](https://www.researchgate.net/publication/386744896_An_Energy_Self-Sufficient_Underwater_Profiling_Buoy_Powered_by_Ocean_Thermal_Energy), Figs. 7–8, Eq. 14 and device appendix. The thermal model uses 280 mW continuous main computing. Retain [II-029](../research/icarus_ii_029_thermal_profiles_20261220.md)'s assumption that rounded ratio and surplus extrema at each depth are simultaneous. Use 0.25 m/s for the deep optimum. [II-030](../research/icarus_ii_030_descent_timing_20261220.md) showed that generation timing rules out six deep recoveries with the original load at 90% additional storage efficiency. This test reduces consumption without changing generation timing.

[Bruvik et al., Table 1](https://os.copernicus.org/articles/16/291/2020/os-16-291-2020.pdf), opened PDF. Iceland Sea Seaglider sg564 dive 227, 5 November 2015, 1000 m at about 0.05 m/s vertical speed. Controller budget 2028 J, averaging 51 mW with active and sleep contributions. Transfer only that average as an engineering target. The thermal buoy moves five times as fast and controls different hardware. Neither duty cycle nor functional equivalence is established.

## Computation
One 600 m, one 800 m, then six 1000 m profiles. From signed balance n and ratio r infer load W=n/(r−1) and generation E=W+n. All generation passes through storage at assumed additional η=0.90. Each deep profile adds (0.280−P) × 8000 J of avoided controller use. Credit nothing at the surface or on shallow profiles. Preserve sensor, propulsion and communication service by assumption. This is a design requirement, not an observed retrofit.

| Eight-profile quantity | Original | 51 mW target |
|---|---:|---:|
| Gross generation J | 89,547 | 89,547 |
| Service demand J | 89,281 | 78,289 |
| Final change in usable storage J | −8,689 | +2,303 |
| Minimum storage efficiency for balance | 99.70% | 87.43% |

The −918 J result in II-030 allowed almost all other loads to use power directly. Here both columns assume zero direct use. The saving of 10,992 J is consumption avoided, not generated energy. Break-even P is 98.98 mW nominal and 96.14 mW in the least favorable rounding case. At 51 mW, +2167 J remains in that case. Across the credited 48,000 seconds this gives about 45 mW for additional average overhead. Even nominally the first two dives require at least 3720 J of usable initial reserve, potentially more within profiles. Net terminal balance does not guarantee continuous operation.

[Code](../models/icarus_ii_031_controller_20261220.py) · [JSON](../results/icarus_ii_031_controller_20261220.json). Ran python controller.py with identical contents. Checked all 64 sign combinations at half a displayed unit for six inputs, lossless +266 J, zero savings, reconstructed ratios, crossover and independent energy sums. Rounding sensitivity excludes model, ocean and integration uncertainties.

## Decision
**Conditional PASS** for the lower-load endpoint calculation. Close the three-attempt series. Preserve the original timing failure. Reopen hardware evaluation on a matched controller duty trace with the same sensor sampling, hydraulic control and communication workload, including conversion and interface loads. Require measured battery restoration, no interrupted service and restored thermal and hydraulic states. Ocean heat supplies the cycle, water takes momentum and drag dissipates work. No credit for static depth, no standalone generation or TGT-100 advance.
