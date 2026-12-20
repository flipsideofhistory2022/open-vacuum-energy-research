# ICARUS-II-040 — Can intercepted air power orbit maintenance?
2026-12-20 UTC. Start af5f6f9eaf64f25c31e94238d7ae1cc706b72c88. Protected theory under ATHENA-III-017.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. First atmospheric intake attempt, distinct from electrodynamic orbital recovery. Replicate Schwertheim et al. Eqs. 5–8, then feed both cathode and thruster from the same inlet with no axial cathode thrust credit. Test whether the entire intercepted ram energy can pay the minimum directed jet energy at drag balance under the paper's full accommodation model. Compare to perfect capture and zero cathode flow. FAIL self-power if even reversible recovery falls short. Separately test whether peak reported specific impulse can clear the corrected threshold over the feed envelope. No paired maxima or hardware qualification.

## Evidence
[Schwertheim et al., IEPC-2024-385](https://electricrocket.org/IEPC_2024/385.pdf), public conference paper, experimental setup and Eqs. 1–8. Bottled gas tests report indirect thrust inferred electrically, peak specific impulse 6380 s, thruster flow m = 0.197–0.307 mg/s and separate cathode flow c = 0.0154 mg/s. Eq. 3 explicitly excludes cathode DC input of 120 W. Geometric interception 0.5 and collection 0.35 yield assumed overall capture f = 0.175. These are mission assumptions. The projected orbital speed v is 7800 m/s.

## Momentum and restoration
In the spacecraft frame take all incident gas M = (m+c)/f per second to lose its incoming axial speed before ejection. Hold orbital energy and onboard mass, stored heat and charge fixed. No solar, chemical, wind or battery input. Uncollected gas and cathode exhaust leave with zero mean axial velocity relative to the craft. Drag D = Mv balances directed exhaust thrust. Required thruster Isp = D/(m g0). Without cathode flow the code gives 4545 s with g0 = 9.80665 versus 4543 s in the paper using rounded constants. Including cathode feed raises this to 4773–4900 s. The reported peak clears the entire conditional threshold range. Actual simultaneous collection, composition, drag and thrust in orbit remain unverified.

## Energy test
Grant full recovery of incident kinetic power Mv²/2, including gas missing the intake. The lowest possible jet power D²/(2m) assumes uniform aligned exhaust using every gram of main flow. Their ratio is M/m. Perfect collection with no cathode gives unity and no surplus. Even if all cathode gas joins the useful jet, the ratio at nominal capture remains 1/f = 5.71.

| Main flow mg/s | Drag mN | Incoming W | Minimum jet W | Shortfall W |
|---|---:|---:|---:|---:|
| 0.197 | 9.47 | 36.92 | 227.47 | 190.55 |
| 0.307 | 14.37 | 56.04 | 336.31 | 280.26 |

The ratio decreases with m. Shortfall increases because its derivative has the sign of 1−f−(c/m)² throughout the interval. Independently, even the upper incident power falls 64 W short of the tested cathode alone. Do not add the cathode draw to the ideal jet bound without tracing energy reuse. The bounds depend on the assumed accommodation model. A bypass retaining incident momentum must change both drag and recoverable power together.

**FAIL and CANCEL ram-only self-power.** The peak passes a conditional momentum screen for externally powered propulsion. No TGT-100 generation or advantage over stored propellant established. Reconsider external operation only with matched integrated thrust, drag, captured flows and total DC input including cathode, and a stored-propellant control at equal mission duration and mass allowance.

[Python](../models/icarus_ii_040_air_breathing_20261220.py) · [JSON](../results/icarus_ii_040_air_breathing_20261220.json). Ran python ram.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_040_air_breathing_20261220.py. Closed form, no grid error. Assertions cover equivalent power identities, perfect recovery, published baseline within 3 s and both endpoints. Source rounding and gas scattering dominate precision. Independent review pending.
