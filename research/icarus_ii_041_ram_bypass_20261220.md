# ICARUS-II-041 — Does a transparent intake bypass restore a power surplus?
2026-12-20 UTC. Start f14311afa3be698f814b706f0739db6c330a532d. Protected propulsion theory under ATHENA-III-017.

## Pre-run contract
Icarus II, independent reviewer Codex proposed pending. Attempt 2 after ICARUS-II-040. Replace stopped unused gas with variable axial bypass. At fixed orbital momentum and cyclic onboard state, maximize recovered power over all outgoing streams. Compare stopped and transparent bypass with unchanged free flow. Require positive net energy for self-power with losses and at least 100 W surplus for generation. Verify against 040 and a direct kinetic energy calculation. Determine if the tested cathode can be fed from ram power alone.

## Inputs and controls
[Schwertheim et al., IEPC-2024-385](https://electricrocket.org/IEPC_2024/385.pdf), public text, experimental setup, Eqs. 3 and 5–8. Main feed m = 0.197–0.307 mg/s, cathode c = 0.0154 mg/s and cathode DC input 120 W are laboratory conditions. Use their orbital estimate v = 7800 m/s and assumed collection fraction f = 0.5 × 0.35. Hold f fixed to isolate scattering. Transparent passage is an ideal limit. No flight data. [Previous calculation](icarus_ii_040_air_breathing_20261220.md).

## Momentum and energy
Use positive downstream velocity in the vehicle frame. Consider uniform cold gas, unchanged orbit, cyclic mass, charge and internal energy, no chemical, solar or other external energy supply. Total incident mass rate M = (m+c)/f. Bypass rate b = M−m−c exits at xv. Cathode effluent has zero axial velocity. Momentum balance fixes main exhaust u = v[1+(c+b(1−x))/m]. Maximum ram power after bypass is (M−bx²)v²/2. Minimum directed main jet power is mu²/2.

Subtracting available power from required power gives

    ΔP = [m(u−v)² + b(xv−v)² + cv²]/2.

For any set of outgoing streams with equal total mass and axial momentum to the inlet, the same expansion gives half the mass-rate-weighted sum of squared velocity changes. Transverse motion adds cost. Even if the cathode can contribute thrust, the best possible result is zero surplus when every stream exits unchanged. This bound excludes harvesting internal energy or a velocity gradient and excludes spending orbital altitude.

## Endpoint calculations
| Main feed mg/s | Stopped deficit W | Transparent thrust mN | Transparent available W | Transparent ideal jet W | Transparent deficit W |
|---|---:|---:|---:|---:|---:|
| 0.197 | 190.550 | 1.657 | 6.461 | 6.966 | 0.505 |
| 0.307 | 280.264 | 2.515 | 9.807 | 10.299 | 0.492 |

For passive 0 ≤ x ≤ 1 both squared variable terms decrease toward x = 1. There the residual is cv²(1+c/m)/2. Even permitting a powered bypass, minimizing the quadratic sets x = M/(M−c), equalizing both moving streams and leaving 0.472–0.474 W of ideal deficit. This small number is a kinematic lower bound. Actual hardware consumed 120 W for the cathode alone. At most 56.04 W is incident even with stopped bypass. No double counting of electrical input and ideal deficit.

**FAIL and CANCEL ram-only generation.** Bypass reduces propulsion requirements, yet cannot yield positive power or the project’s 100 W under these assumptions. Close the branch. A demonstrably separate environmental resource would require its own budget.

[Python](../models/icarus_ii_041_ram_bypass_20261220.py) · [JSON](../results/icarus_ii_041_ram_bypass_20261220.json). Ran python bypass.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_041_ram_bypass_20261220.py. Closed-form optimum, no discretization. Assertions verify momentum, direct versus squared energy balances, zero-cathode transparent null and 040 endpoints within 0.01 W. Input uncertainty dominates arithmetic precision. Independent review pending.
