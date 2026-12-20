# ICARUS-II-056 — Can an electrically spun rotor sail meet the operating budget?
2026-12-20 UTC. Start dfc7478da69d8369446ef7526a234ef8ab0513c9. Protected propulsion research.

## Pre-run contract
Icarus II, Codex proposed reviewer pending. First powered Magnus rotor test. Distinct from 032 sail towing. Screen whether duty cycling or proportional scaling of reported Fehn Pollux average performance can provide 100 W net at ≤1 W average drive. Grant 100% conversion and both gross and net interpretations of expected savings. Compare direct propulsion service to an illustrative 80% conversion. Check one hour on/off and a peak-force necessary condition at assumed speed. No synchronized test inference.

## Evidence
[Emden/Leer university factsheet, results](https://www.hs-emden-leer.de/fileadmin/user_upload/fbsf/Dateien/6.-Factsheet-A5-Windship-Engineering.pdf#page=2) reports an 18 × 3 m rotor, 20–30 kW average consumption, approximately 70 kN largest onboard thrust and roughly 110 kW expected savings for Fehn Pollux. [DNV](https://www.dnv.com/expert-story/maritime-impact/eco-flettner-rotor-sail-stands-the-test/) gives 108 kW as a medium-wind estimate based on projected area. These are estimates of avoided propulsion demand. The factsheet does not establish simultaneous drive and thrust or equal averaging windows. [SSPA report on a different ship, section 4](https://keep.eu/api/project-attachment/62071/get_file/) distinguishes gross savings from net after rotor input. No mixing of vessel measurements.

## Energy and momentum
Wind acting on the spinning cylinder provides thrust. Hull and water react the load. Hold ship speed, route, main engine input, rotor energy and battery endpoints fixed against a no-sail baseline. For an optimistic screen let every watt of displaced engine demand G be available to an added electrical generator. This is an assumed substitution, with no claim of actual exported electricity. Direct propulsion relief saves G before drive costs. At illustrative conversion η = 0.8, diverting the service loses 0.2G on this power basis. The services differ in value. No credit for increased engine input or slowing the vessel.

## Duty and scaling
For drive D and common activity multiplier f, average drive is fD and net export is f(ηG−D). At 1 W average drive and 100 W net, ηG/D must reach 101. Grant perfect storage, zero idle consumption, zero startup penalty and no other loads. Common scaling preserves the ratio by construction. It does not predict a resized rotor or preferential gust selection.

| Drive kW | 110 kW interpretation | Ideal net W at 1 W drive | Drive W for 100 W ideal net |
|---:|---|---:|---:|
| 20 | already net | 5.50 | 18.18 |
| 20 | gross | 4.50 | 22.22 |
| 30 | already net | 3.67 | 27.27 |
| 30 | gross | 2.67 | 37.50 |

The most generous case adds D back to 110 kW to obtain G and subtracts it once after conversion. At 80% the best net is 4.20 W. A 1 W hourly average permits just 0.12–0.18 equivalent active seconds per hour at these power levels. A strict instantaneous cap excludes the full drive outright.

Separate instantaneous diagnostic only. At an assumed 6 m/s, 70 kN aligned forward would give 420 kW useful thrust power. Even then ideal recovery would require concurrent drive ≤4.16 kW for a 101 ratio. Peak and average values were never paired as an observed operating point.

**FAIL and CANCEL fixed-ratio scaling or ordinary duty cycling.** This leaves wind-assisted propulsion intact. Reconsider only with synchronized drive, thrust, speed and useful electrical load across a restored cycle demonstrating a materially different ratio. No vacuum contribution.

[Python](../models/icarus_ii_056_magnus_drive_20261220.py) · [JSON](../results/icarus_ii_056_magnus_drive_20261220.json). Ran python magnus.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_056_magnus_drive_20261220.py. Checked integrated hourly energy against average power, inverse scaling and 101 crossover. Closed form. Independent review pending.
