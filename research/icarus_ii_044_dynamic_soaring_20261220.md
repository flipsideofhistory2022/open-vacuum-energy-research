# ICARUS-II-044 — Can dynamic soaring support a 100 W onboard load?
2026-12-20 UTC. Start 4e3f87d0ee3671c8e9c9c2eef0b5280da71c4fe7. Protected propulsion theory under ATHENA-III-017.

## Pre-run contract
Icarus II, proposed independent reviewer Codex pending. First dynamic soaring test, distinct from 039 tether torque. Add generating drag to Richardson Eq. 4 at the 200 mph reference airspeed. Minimize wind step over period for a 100 W net load. Compare unloaded and loaded loops, unconstrained and capped at an illustrative 10 g. PASS a modeled case only if an assumed 25 mph effective step suffices. Check analytical optimum against numerical search and Table 1. Require periodic energy restoration. No hardware inference.

## Evidence and boundary
[Richardson, High-Speed Dynamic Soaring](https://www2.whoi.edu/staff/prichardson/wp-content/uploads/sites/75/2023/05/high-speed-dynamic-soaring.pdf), public text, Table 1 and appendix Eqs. 1–4. Take V = 200 mph, best-glide speed C = 45 mph and peak lift to drag ratio R = 30 from the representative model. Field radar speeds and ridge gusts are not synchronized energy measurements. No measured electrical production. Assumptions for a falsifiable screen are 5 kg total mass, 70% conversion of incremental drag power, 1 W operating draw, 25 mph effective wind step and an optional 10 g limit. The hypothetical loaded craft retains the reference polar except for generator drag.

## Energy closure
Two opposite crossings of an abrupt wind change W supply approximately 2mVW per loop of period t. Air layers exchange momentum through aerodynamic forces. Weather maintains the gradient. Require the same speed, altitude, heading and storage at each return. No descent credit. An onboard load avoids a delivery tether. No claim of geographic station keeping or ground power. Assume periodic flight has begun, excluding launch and recovery.

For gross electrical demand P, add Pt/η to the work dissipated by aerodynamic drag. With g = 9.80665 m/s² the required effective step in SI is

    W(t) = kt + b/t
    k = g[(V/C)²+(C/V)²]/(4R) + P/(2ηmV)
    b = (2πC)²/(4gR)
    n² = 1 + (2πV/gt)²

Minimize at sqrt(b/k), lengthening the period as necessary to obey the load cap. The larger root of kt²−Wt+b = 0 gives the smallest allowed n at fixed W. Negative signed electric equivalents denote mechanical shortfall scaled by η before subtracting overhead. They do not estimate motor input.

| Demand | Cap | Optimum seconds | Load factor | Required step mph |
|---|---|---:|---:|---:|
| No generation | None | 2.90 | 19.80 | 20.97 |
| 101 W gross | None | 2.76 | 20.77 | 21.99 |
| No generation | 10 g | 5.76 | 10 | 26.12 |
| 101 W gross | 10 g | 5.76 | 10 | 28.20 |

At 25 mph, delivering 100 W net requires at least 12.405 g at this speed. The limiting period is 4.633 s. Even the unloaded vehicle fails at 10 g. The source table gives 2.9 s, 20 g and about 20 mph unloaded. The equation yields a 0.97 mph higher step than the rounded table value. Retain the equation.

**CANCEL the 200 mph, 10 g case at 25 mph. ADVANCE only the theory question of whether changing airspeed can meet the same cap and load.** The unconstrained conditional pass cannot certify hardware. Finite shear, misalignment, structural mass, parasitic drag, path closure, storage and actual auxiliary draw require testing. No conventional advantage or TGT-100 qualification established.

[Python](../models/icarus_ii_044_dynamic_soaring_20261220.py) · [JSON](../results/icarus_ii_044_dynamic_soaring_20261220.json). Ran python shear.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_044_dynamic_soaring_20261220.py. Checked analytical optima against 95 ternary iterations over 0.1–30 s clipped at the cap using the drag polar, relative tolerance 1e−10. Checked the quadratic threshold and failure 0.01 g below it. Independent review pending.
