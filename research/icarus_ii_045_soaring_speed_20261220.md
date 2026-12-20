# ICARUS-II-045 — Slower dynamic soaring under electrical load
2026-12-20 UTC. Start 4fe1806a965871c653b245d418a90f9e1b6fa444. Protected theory under ATHENA-III-017.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. Attempt 2 dynamic soaring. Optimize mean speed and period for minimum effective shear and minimum load factor for 100 W net under 044 assumptions. Repeat with mean lift coefficient capped at its best-glide value. Compare with failed fixed 200 mph case and no wind. Require a feasible witness below 10 g at 25 mph including an estimated peak load check under constant radius. Check analytical optimum by numerical minimization. No hardware qualification.

## Boundary
[044](icarus_ii_044_dynamic_soaring_20261220.md) and [Richardson appendix, Eqs. 1–4](https://www2.whoi.edu/staff/prichardson/wp-content/uploads/sites/75/2023/05/high-speed-dynamic-soaring.pdf#page=14) supply the approximate two-layer model. The representative polar has C = 45 mph best-glide speed, R = 30 maximum lift/drag. Assume m = 5 kg including converter, 70% conversion from incremental aerodynamic drag to electricity, 1 W overhead, 25 mph effective shear and 10 g load cap. No measured electrical trace or structural rating. Wind supplies work via atmospheric momentum exchange. Speed, altitude, heading and onboard stores must repeat. No descent, motor boost or battery depletion credited. Launch, recovery, station keeping and ground delivery are outside this onboard calculation.

## Optimization
Let n be the load factor at mean speed V, t = 2πV/(g√(n²−1)), and Q = 101/0.70 W. Two crossings deliver mean power 2mVW/t independent of V at fixed n. Minimize the aerodynamic loss mgC[(V/C)³+n²C/V]/(2R). Differentiation gives V = Cr√n, r = 3^(−1/4). This needs 1.732 times the straight best-glide lift coefficient at mean speed. For a more conservative test constrain that ratio to ≤1, yielding r = 1. This is a mean-speed constraint only.

    A = mgC(r³ + 1/r)/(2R)
    W_required = π(A n^1.5 + Q)/(mg√(n²−1))
    stationary condition: n² − 3 − 2Q√n/A = 0

Dividing the stationary equation by √n gives a strictly increasing left side. Both optima lie inside 1 < n ≤ 10. The lower root of W_required = 25 mph gives the minimum modeled load factor.

| Case | Mean mph | Period s | Mean-speed load factor | Required step mph |
|---|---:|---:|---:|---:|
| 044 fixed control | 200.00 | 5.76 | 10.00 | 28.20 |
| Minimum shear, unrestricted lift | 76.82 | 4.45 | 5.05 | 13.66 |
| Minimum shear, limited lift | 97.47 | 6.09 | 4.69 | 14.96 |
| Minimum load, limited lift | 56.15 | 13.48 | 1.56 | 25.00 |
| Separate 6 g check | 110.23 | 5.34 | 6.00 | 15.20 |

At the limited-lift optimum the 25 mph scenario gives 324.8 W net equivalent if the converter absorbs all spare power. At 14.96 mph the same loop needs only the specified 101 W gross. At least 59.8% of a nominal 25 mph difference must translate into effective shear at unchanged losses. Extra drag and weaker crossings share this margin. The low-load root has no margin and a large speed swing relative to mean speed.

For a fixed radius and speed swing ±W/2, estimated peak n is hypot(1,√(n²−1)(1+W/(2V))²). At 25 mph the limited optimum estimates 5.92 g and the 6 g check 7.40 g. This diagnostic does not integrate real crossing loads. JSON net_W is evaluated at 25 mph throughout. Negative values are signed equivalent deficits.

**PASS the variable-speed mean-loop screen. ADVANCE only a final trajectory check** with finite shear, cycle closure, instantaneous drag and peak loads. Reject if no periodic ≥100 W net case within 10 g survives that test under its declared conditions. No measured TGT-100, structural qualification or conventional advantage established.

[Python](../models/icarus_ii_045_soaring_speed_20261220.py) · [JSON](../results/icarus_ii_045_soaring_speed_20261220.json). Ran python speed.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_045_soaring_speed_20261220.py. Verified optima against nested 85-step ternary searches to relative 1e−9, checked 70-step root solves, 044 control, no-wind failure and 6 g check. Same-author tests. Independent Codex review pending.
