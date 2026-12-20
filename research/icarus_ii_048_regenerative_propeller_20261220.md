# ICARUS-II-048 — Regenerative propeller drag and electrical service
2026-12-20 UTC. Start afc7b1c4e92096afbd7ee6aef31e01eaa82bc649. Protected propulsion component evidence audit under ATHENA-III-017.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. Component audit 2 after 047. Use paired Fig. 9 isolated propeller coefficients near J=1.95 and the frozen 046 budgets. Require 101 W gross at all speeds while respecting the instantaneous drag budget. Compare ideal resizing per speed with one fixed diameter at constant J. Stress approximate plot readings ±0.003 in each coefficient. Check dimensional identities and a lossless control. No trajectory rerun or new hardware claim.

## Evidence and denominator
[Delft paper, DOI 10.2514/6.2021-2511](https://pure.tudelft.nl/ws/files/96686032/6.2021_2511.pdf#page=10), section 3, Eqs. 1–2 and Figs. 7–9. Public text and rendered pages 8–9 inspected. Isolated measurements came from another setup, per section 3. The 30° propeller is a conventional propulsion reference operating regeneratively. No optimized dual-role hardware or installed electrical result inferred.

Near advance ratio J = 1.95, read magnitudes t ≈ 0.085 and p ≈ 0.043 from Fig. 9. Both signed values are negative in the source. These use freestream speed V and diameter D. Shaft recovery = pρV³D². Flight power absorbed by drag = tρV³D². Disk power coefficient 8p/π ≈ 10.95% and shaft recovery per drag power p/t ≈ 50.6% describe the same point. The latter still requires shaft-to-load conversion. [047](icarus_ii_047_ram_turbine_20261220.md) used measured resistive load power directly.

## Matching test
Use [046 frozen results](../results/icarus_ii_046_soaring_loop_20261220.json) without a new flight simulation. Atmospheric shear supplies the mechanical budget Q after airframe drag and periodic position, speed, altitude and storage restoration. Assume density 1.225 kg/m³, 85% shaft-to-load conversion e, 1 W overhead and unchanged coefficients at each airspeed through ideal RPM tracking. Ignore added housing drag, inertia, mass changes and control transients. No battery buffering. The instantaneous 100 W service test is stricter than average delivery.

Ideal continuous matching gives eQp/t − 1 W net. A fixed diameter must satisfy both D² ≥ 101/(eρpVmin³) and D² ≤ Q/(ρtVmax³). At the upper diameter the worst-speed net is eQ(p/t)(Vmin/Vmax)³ − 1. A compatible diameter would still need a way to absorb any unused drag allowance to preserve the trajectory.

| Layer | Ideal matching net | Required minimum D | Permitted maximum D | Best fixed floor | Required shaft-to-load efficiency at fixed floor target |
|---|---:|---:|---:|---:|---:|
| 10 m | 152.3 W | 186.6 mm | 180.1 mm | 93.0 W | 91.34% |
| 20 m | 78.1 W | 180.8 mm | 133.3 mm | 53.9 W | 156.32% |

Moving the two plotted magnitudes oppositely by 0.003 gives fixed floors 83.4–103.2 W and 48.3–59.9 W. These are stress cases, not statistical intervals. With central coefficients and lossless electrical conversion the fixed floors are 109.6 and 63.6 W. The 10 m result is sensitive to actual component data.

**CANCEL fixed-J adoption at the central assumptions. ADVANCE only the 10 m matching question for evidence review.** Require installed paired drag, RPM and electrical power across 40.16–47.27 m/s with controller draw. Verify whether 101 W gross is maintained while total additional drag power stays at or below 356.49 W. No TGT-100 hardware pass, average-energy rejection or general propeller limit. The 046 flight series stays closed.

[Python](../models/icarus_ii_048_regenerative_propeller_20261220.py) · [JSON](../results/icarus_ii_048_regenerative_propeller_20261220.json). Ran python rotor.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_048_regenerative_propeller_20261220.py. Direct dimensional and constant-speed controls verified. No numerical discretization. Transfer and plot precision dominate. Independent review pending.
