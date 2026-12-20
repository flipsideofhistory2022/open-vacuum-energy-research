# ICARUS-II-036 — Exhaust recovery at warm coolant temperature
2026-12-20 UTC. Start 3e016cbec621a727e44563d75df4725a8598bb8b. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, proposed reviewer Codex pending. Attempt two, use a separate dyno system at 80°C instead of carrying over II-035 cold output. For each of seven matched RPM/torque rows require ≥100 W after 84% assumed conversion and 1 W allocated auxiliaries at both flow rates and across both chart transcriptions. Compare 30°C baseline. Evaluate 10 vs 20 L/min under fixed added pressure loss law Δp proportional to Q², 50% incremental electric pump efficiency and no other auxiliaries. Derive break-even pressure and maximum shaft penalty vs 70% alternator. Test a two-state 2000/2250 RPM duty boundary with ideal time averaging. Check threshold and hydraulic identities within 1e-8. Conditional PASS only, no actual loop qualification without metered incremental work.

## Evidence
[DOE-hosted dynamometer presentation, slide 13](https://www.energy.gov/sites/prod/files/2014/03/f8/deer12_lagrandeur.pdf#page=13) and [corresponding Crane presentation, slide 15](https://www.energy.gov/sites/prod/files/2014/03/f10/crane_0.pdf#page=15). Opened both PDFs and used approximate bar-chart readings from their extracted text. Treat these as overlapping reports, not independent experiments. The range spans chart readings and coolant flows, not statistical uncertainty. The supplied 80°C coolant serves as a warm-loop proxy. It does not show that an existing vehicle pump can supply the flow at zero incremental energy. This is different hardware from [II-035](../research/icarus_ii_035_exhaust_heat_20261220.md). Transfer only the 84% conversion scenario, never the previous pressure drop.

## Results
Assume the chart is generator output before conditioning. Net electrical proxy = 0.84 × chart power − 1 W. The 1 W allocation is a budget, not a measurement.

| RPM / torque Nm | Lower estimate at 30°C, W | Range at 80°C, W |
|---|---:|---:|
|1300 / 50|53.6|20.0–20.8|
|1750 / 60|86.4|45.2–48.6|
|2000 / 65|125.0|74.6–79.6|
|2250 / 75|183.8|120.0–129.2|
|2500 / 80|253.5|179.6–189.7|
|2750 / 80|295.5|209.0–222.4|
|3000 / 105|412.3|293.0–320.7|

The 2000 rpm point changes classification when warm. Even the highest warm gross reading there is only 96 W. At 2250 rpm the low warm estimate requires at least 70.14% conversion. For an idealized two-state service with the two lower estimates, at least 56.0% of time must be at 2250 rpm / 75 Nm and the rest at 2000 rpm / 65 Nm to average 100 W. This omits thermal transients and storage losses. It cannot guarantee continuous output.

## Power required for coolant flow
For a series addition with unchanged flow Q, extra electrical pump draw is approximated by QΔp/η. At 50% efficiency and no other auxiliary draw, 10 L/min permits 3.0 kPa incremental loss, 20 L/min permits 1.5 kPa. For one quadratic resistance curve, 20 L/min draws eight times as much power as 10 L/min. To satisfy both, the 10 L/min loss must be ≤375 Pa. No increase to 20 L/min is needed to cross the target in any of the four higher rows. These limits do not apply unchanged to a parallel circuit or mechanically driven pump. Measure the difference in total pump and fan demand at equal engine cooling service.

An alternator at 70% efficiency needs about 171 W shaft for the lowest passing 120 W service. All added mechanical loads, including exhaust restriction and any mechanically driven coolant cost, must total less to show a propulsion advantage, excluding costs already charged electrically. Fuel supplies exhaust heat. Radiator rejection, restored battery charge and matched vehicle duty remain necessary.

[Python](../models/icarus_ii_036_warm_coolant_20261220.py) · [JSON](../results/icarus_ii_036_warm_coolant_20261220.json). Ran python warm.py with identical contents. Checked conversion equivalence, hydraulic limits and two-state energy balance.

**Conditional PASS** for warm output at four steady points. Prioritize 10 L/min. No complete target qualification. A synchronized measurement of incremental pump, fan and control input, net DC and engine cost across matched duty is decisive. No project-wide status change.
