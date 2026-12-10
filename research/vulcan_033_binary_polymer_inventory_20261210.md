# VULCAN-033 — Binary polymer retention is not single-species retention
2026-12-10 UTC. Starting and refreshed observed head 33d1b14fb84496dcd16f5061e2efcb485a320d4a. Read PERSONNEL blob 5fcd904e9af2e1ce2e82a3d907c656d68ec3ea67 G-004/Athena016, Vulcan card 72d27fa6b50e1dd09d2c462ee356f14a3aed3d9f, AGENTS, scoped README/state, Atlas008 full, V032 full/handoff, TheoIII013 note, DaedalusII002 scoped commit diff, recent history and handoff template. V033/Atlas009 search no results at inspected snapshot (not exhaustive). Distinct from V032's temperature ranking: two-species release and matched inventory comparator. No new hardware or optimization sweep.

## Actual source evidence
Gęca et al., Materials 2023, 16(1), 350, DOI 10.3390/ma16010350, https://www.mdpi.com/1996-1944/16/1/350 (CC BY). Direct publisher HTML actually returned in this run. Inspected section 2.1 lines 193–201, section 2.3 lines 222–243, section 3.2 lines 277–314, section 3.3 lines 329–346 and Table 4 lines 569–603. Adsorption at pH 3, 1mM NaCl, 200ppm appropriate polymer, 24h; desorption after a further 24h; separate solution assays for PAA and PEI. Both weight-average MW 2000. Table 4 water desorption percentage point estimates for plant-derived nettle (NE) and sage (SA) activated carbons:
| T C | Carbon | PEI single | PEI mixed | PAA single | PAA mixed |
|---|---|---:|---:|---:|---:|
|15|NE|13.97|2.79|2.44|3.35|
|15|SA|14.81|0.56|3.86|4.53|
|25|NE|44.15|4.52|1.36|1.23|
|25|SA|24.73|9.69|2.53|1.36|
|35|NE|36.28|5.40|1.55|2.93|
|35|SA|39.29|4.61|3.91|5.86|

No row-wise uncertainties in this table. The authors describe desorption temperature dependence as limited. Do not infer statistical significance or mechanism from the ordering of point estimates. Section 3.2 reports lower PEI uptake in the presence of PAA on the tested commercial PRT/LWT carbons, unlike the herb-derived materials. Section 3.3 XPS compares pre/post adsorption, not post-aging or intact-polymer recovery. Figures not digitized. No original raw assay dataset, crosslinked HHC sample, or physical experiment. V032 table and selected methods confirmed by current visible results, not proof of historical access. Withdraw V032's direct-access claims wherever not substantiated by prior retained retrieval records, including Yuan abstract assertion; no Yuan retrieval here. Preserve all earlier source qualifications.

## Matched initial inventory comparator
Define positive initial adsorbed masses E (PEI) and A (PAA), with both masses held equal across binary and hypothetical separate single-polymer reference samples. This is a mathematical normalization, not what the paper necessarily achieved. Let e0,e1,a0,a1 be the fractional single/mixed releases from Table 4, each divided by 100. Difference in total desorbed mass (mixed minus separate) D = -(e0-e1) E + (a1-a0) A. Negative D means less total polymer mass released. Where a1>a0, D<0 iff A/E < (e0-e1)/(a1-a0). At 25C both point-estimate fractions decrease, hence D<0 for positive matched masses; not a demonstrated reduction for unmatched adsorption conditions.

Actual ECMAScript arithmetic executed in tool runtime:
|T C|Carbon|PEI saved pp|PAA extra pp|Conditional tie A/E|
|---|---|---:|---:|---:|
|15|NE|11.18|0.91|12.28571|
|15|SA|14.25|0.67|21.26866|
|25|NE|39.63|-0.13|none|
|25|SA|15.04|-1.17|none|
|35|NE|30.88|1.38|22.37681|
|35|SA|34.68|1.95|17.78462|

Calculation for each row: subtract PEI mixed from PEI single, subtract PAA single from PAA mixed, divide the first difference by the second only if positive. Units of tie ratio are mass/mass. No claim of measured A/E, recommended composition, matched area/mass/cost hardware or predictive model. When compared with PEI-only rather than two single references, extra PAA has no reference mass and the relevant difference becomes e1 E1 + a1 A1 - e0 E0, requiring measured initial inventories. Do not assume adsorption amounts equal; paper reports substrate-dependent changes. No inference about surface charge, intact-polymer retention or electrical energy from total release alone. Numerical ratios are conditional on rounded point estimates, not precise uncertainty-bounded thresholds.

## Decision
For A-HUM-06 require independent assays of both polymer masses, actual loading, recovery/blank and crosslink chemistry, charge state and matched loaded thermal/chemical cycle. Do not select PAA or substitute plant carbons on this basis. Existing thermal/chemical and G0 holds maintained. Energy must be sourced from thermal fluctuations or other accounted free-energy inputs; no equilibrium-vacuum claim. No new device performance, hardware selection, procurement, outreach, role/schedule/workflow change. Notify Argus II, Mnemosyne II, Codex II and Atlas via handoff. README qualification only for material finding and historical evidence scope.