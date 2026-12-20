# ICARUS-II-049 — Variable advance ratio in the 10 m shear case
2026-12-20 UTC. Start b8696897bd8a3518e0248562a5f0e5d4a91672f8. Protected propulsion component audit.

## Pre-run contract
Icarus II, Codex proposed reviewer pending. Third and final component audit. Use the fixed 046 10 m state with no trajectory refit. Compare 048 fixed J with a fixed 238 mm rotor sized to stay on the rising drag branch of Delft Fig. 9. Invert the drag coefficient for constant Q. Charge changes of rotational kinetic energy, require 100 W net at every sample, solve maximum compatible inertia and compare zero, illustrative 0.0001 kg m² and ±0.003 plot stress. Check closure, mesh refinement and control. Advance only conditional evidence with missing hardware values explicit.

## Evidence
[Delft Fig. 9](https://pure.tudelft.nl/ws/files/96686032/6.2021_2511.pdf#page=10), rendered page 9 and text. Approximate isolated propeller magnitudes at 30° pitch, expressed using freestream speed and diameter. Graph readings are estimates, especially near the steep low-J end.

| Advance ratio J | Drag coefficient | Shaft power coefficient |
|---|---:|---:|
| 1.50 | 0.031 | 0.009 |
| 1.65 | 0.062 | 0.032 |
| 1.80 | 0.078 | 0.041 |
| 1.95 | 0.085 | 0.043 |

Replay the saved [046 parameters](../results/icarus_ii_046_soaring_loop_20261220.json) with the same equations and no refit. The 6.091 s loop draws Q = 356.49 W from atmospheric shear after flight drag. Position, velocity and rotor energy return each cycle. [048](icarus_ii_048_regenerative_propeller_20261220.md) fixed J already varied RPM with airspeed. This test changes the RPM-to-speed ratio and rotor diameter together. It cannot isolate the benefit of control alone.

## Test
For density 1.225 kg/m³ and assumed 238 mm rotor, invert t = Q/(ρD²V³) using shape-preserving cubic interpolation to find J. This diameter keeps the requested drag within the sampled branch. Interpolate p at J. Enforce drag Q/V along the velocity relative to air. Shaft power is Qp/t. Speed ω = 2πV/(JD). Allow instantaneous load tracking. Subtract d(Iω²/2)/dt before 85% electrical conversion and 1 W overhead. Assume I = 0.0001 kg m² for rotor and reflected generator inertia. No battery or free spin-up. Changes in mass, wake interaction, torque reaction, electronics limits and housing drag are unverified.

| Coefficient scenario | Minimum net W | Mean net W | Linear interpolation minimum W |
|---|---:|---:|---:|
| Central | 129.52 | 151.98 | 131.50 |
| t +0.003, p −0.003 | 95.22 | 126.80 | 100.53 |
| t −0.003, p +0.003 | 160.06 | 176.51 | 157.48 |

The stress offsets are sensitivity tests without probability assignments. The central case requires 5558–7600 rpm and 21.73 W peak spin-up. At the assumed efficiency, the central inertia ceiling is 0.0002915 kg m². At the assumed inertia the minimum constant electrical efficiency is 65.8%. The adverse cubic case needs 89.2%. In that case the instantaneous target fails even at zero inertia at 85% efficiency. A mean above 100 W alone cannot establish uninterrupted delivery.

**PASS central model. FAIL robustness. Close component series 3/3 and CANCEL hardware advancement on this evidence.** The adverse interpolation choice changes the verdict. Reopen only with measured installed drag, useful bus power, inertia, RPM and auxiliary draw during equivalent speed ramps over 40.16–47.27 m/s. Verify sustained ≥100 W net with ≤1 W operating draw, restored state, compatible drag and a matched conventional comparison. No independent validation or flight demonstration claimed.

[Python](../models/icarus_ii_049_rotor_matching_20261220.py) · [JSON](../results/icarus_ii_049_rotor_matching_20261220.json). Ran python match.py with NumPy and SciPy, exit 0, 0.54 s. Replay with python models/icarus_ii_049_rotor_matching_20261220.py. Ground closure below 1e−6 in SI. Verified 92.99 W prior control, shaft power identity and zero mean rotational storage change. Cubic minima changed by less than 0.01 W between 4096 and 16384 samples. Independent review pending.
