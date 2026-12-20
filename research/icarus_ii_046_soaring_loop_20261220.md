# ICARUS-II-046 — Dynamic soaring with finite wind shear and ground closure
2026-12-20 UTC. Start 3d48cd713783da2d931ff06a342283df7c44efd1. Protected theory under ATHENA-III-017.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. Third and final dynamic soaring attempt. Retain 045 assumptions and limited-lift optimum mean speed and period. Prescribe ±10 m altitude with a 10 m 10–90% tanh shear thickness, compare 20 m and uniform wind. Solve periodic ground position, speed and mean airspeed with heading corrections and constant generator draw. Require net ≥100 W, peak lift ≤10 weights, mean lift coefficient ≤ best-glide value, positive horizontal airspeed, closure <0.001 m and 0.001 m/s. Verify using step refinement, energy balance and uniform-wind control. No hardware qualification.

## Inputs
[045](icarus_ii_045_soaring_speed_20261220.md) supplies a mean airspeed 97.47 mph, period 6.091 s and assumptions of 5 kg total mass, 70% conversion of added drag power, 1 W operating consumption and 25 mph far-field wind difference. [Richardson, appendix](https://www2.whoi.edu/staff/prichardson/wp-content/uploads/sites/75/2023/05/high-speed-dynamic-soaring.pdf#page=14) motivates the parabolic polar with best glide ratio R = 30 at C = 45 mph. The finite wind profile, controls and solver are hypothetical. No matching site measurement.

## Trajectory and energy
Let u = 2πt/T. Prescribe z = 10 sin u metres relative to the layer center and horizontal air heading ψ = π+u+a sin u+b cos u. Eastward wind U = W[1+tanh(2 atanh(0.8) z/d)]/2 uses a 10–90% thickness d. Width code 0 is a uniform W/2 control. Let h be horizontal airspeed and V = hypot(h,z'). Ground velocity is (h cos ψ+U,h sin ψ,z'). Solve for initial h, a, b and constant generator mechanical draw Q, in that JSON order, enforcing periodic h, zero horizontal displacement and the specified mean V. Altitude, heading, vertical speed and wind repeat by construction. No battery draw or descent credit. Weather maintains the gradient and air exchanges momentum with the glider. Launch, recovery and ground delivery excluded.

With G = g+z'' and A = h'+U' cos ψ, project the acceleration plus gravity perpendicular to air velocity for lift n in weights. Solve the coupled drag and tangential equations by ten fixed-point updates per derivative call.

    n = hypot(h ψ' − U' sin ψ, (Gh − A z')/V)/g
    D = mg[(V/C)² + (nC/V)²]/(2R)
    hA + Gz' = −(DV + Q)/m

Independent cycle accounting integrates shear work −mh cos ψ U' and drag power DV. Net load = 0.70Q − 1 W for Q positive. Negative Q denotes needed mechanical assistance. The negative control's signed electrical equivalent does not estimate motor consumption.

## Computed results
| Transition | Wind input W | Airframe drag W | Mechanical draw W | Net W | Peak lift in weights |
|---|---:|---:|---:|---:|---:|
| 10 m | 697.91 | 341.42 | 356.49 | 248.54 | 6.54 |
| 20 m | 524.75 | 340.79 | 183.97 | 127.78 | 6.38 |
| Uniform | 0 | 340.60 | −340.60 | No generation | 5.99 |

A bracketed root between 20 and 30 m gives 100 W at 22.65 m for this trajectory family. No global optimum claimed. At 20 m, only 39.68 W of additional mechanical losses would erase the margin if the trajectory stayed fixed. Relative to best-glide lift coefficient, means are 0.998 and 0.997 but peaks reach 1.215 and 1.224. Peak feasibility and stall margin require an actual polar. The limited mean does not enforce an instantaneous cap.

## Verification and decision
[Python](../models/icarus_ii_046_soaring_loop_20261220.py) · [JSON](../results/icarus_ii_046_soaring_loop_20261220.json). Ran python loop.py with NumPy and SciPy 1.17.0, exit 0, 1.89 s. Replay with python models/icarus_ii_046_soaring_loop_20261220.py. DOP853 maximum step T/32 then T/128, peak lift change below 1e−6 weights, 4096 samples per cycle. Refined position and speed errors below 1e−6 in SI, energy residual below 1e−5 W. These check numerical consistency only. Independent review pending.

**PASS conditional trajectory existence. ADVANCE the result to independent review and close this three-attempt modeling series.** No device qualification or comparative advantage. Require measured time-resolved wind along a repeated ground track, loaded polar, generator efficiency, controller draw and load energy with restored storage. Compare with an equal-mass conventional onboard supply for the same mission. A steady horizontally uniform layer, no turbulence, negligible roll dynamics and unchanged baseline drag with installed hardware are substantial simplifications. No additional modeling round authorized by this result.
