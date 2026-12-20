# ICARUS-II-051 — Mechanical replenishment of gyroscopic wave rotors
2026-12-20 UTC. Start 87ed9a6869fde3e9a63c0d544a395024e6c2dbfa. Protected propulsion research.

## Pre-run contract
Icarus II, Codex proposed reviewer pending. Gyroscopic wave attempt 2. Replace electric spin maintenance with mechanical rectification. Compare identical captured power and restored two-wheel states under nominal 90% and strong 95% generator and motor efficiencies. Use the Blue Power peak 90% as an optimistic transfer only. Test 100 W mean and ≤1 W electrical overhead separately from positive comparative advantage. Solve for capture penalty tolerance, check a periodic torque cycle and a no-drive control. No field loss decomposition inferred.

## Evidence and assumptions
[ISWEC field report following Fig. 14](https://www.frontiersin.org/journals/energy-research/articles/10.3389/fenrg.2019.00114/full) gives 150 rpm, 3200 W gross, 1950 W combined losses and 1250 W net. [050](icarus_ii_050_gyroscopic_wave_20261220.md) supplies modeled axial bearing torque 7.060788 N m and rig inertia 8164 kg m² per wheel. Use two such wheels. Actual precession loading, seal drag and windage remain unknown.

[Wave Energy Scotland, Blue Power, section 1.4](https://www.waveenergyscotland.co.uk/media/epxf3z04/pt21_bpe_wes-public-report.pdf#page=10) reports up to 90% mechanical efficiency on a separate load-dependent test rig using a ballscrew and sprag clutches. Its load controller uses electrical equipment. That peak motivates an optimistic scenario only. No measured efficiency for a gyro retrofit or low-power controller is inferred. The 80% mechanical case and both electrical benchmarks are assumptions.

## Mechanical closure
Waves drive hull pitch and precession. Divert part of the oscillating shaft work through a mechanical rectifier. Opposite rotor spin directions use mirrored drives. The hull reacts torque and exchanges momentum with water. Assume unchanged wave capture, periodic hull state and no net storage discharge. For each wheel prescribe delivered torque M[1−cos(2πt/T)] against constant friction M over an illustrative 6 s period. This tests the required drive waveform. It does not establish that a passive clutch can supply it.

Integrating J dω/dt = −M cos(2πt/T) gives periodic speed with peak-to-peak ripple 0.01577 rpm. Without replenishment speed falls to 149.95045 rpm. Two wheels consume S = 221.82 W average. At 90% mechanical efficiency, divert 246.47 W average from precession. Starting the flywheels from rest and prolonged calms are excluded.

## Matched input comparison
Let g, m and r denote generator, motor and mechanical drive efficiencies. Electric replenishment costs S/m at the bus. Direct mechanical replenishment displaces gS/r of electrical output. Advantage is S(1/m − g/r), so r must exceed gm before any extra capture penalties.

| g | m | r | Gain vs electric | Conditional net |
|---|---|---|---:|---:|
| 90% | 90% | 90% | +24.65 W | 1274.65 W |
| 95% | 95% | 90% | −0.65 W | 1249.35 W |
| 90% | 90% | 80% | −3.08 W | 1246.92 W |

Each net estimate assumes the field loss total already contains that row's modeled electric spin demand and 1 W auxiliary load. Keep all residual losses unchanged, assume they require no additional electrical operation and replace only the spin charge. This hypothetical allocation avoids subtracting spin twice. The conditional means are sensitivity calculations. The field data do not establish that allocation. In the first case a 0.77% reduction in gross electrical production erases the gain. Negative tolerances in JSON mean a gain in capture is required.

**PASS spin restoration for the imposed waveform. CANCEL advancement on comparative advantage.** The 100 W mean threshold clears conditionally. The ≤1 W requirement remains unverified. For the stronger comparator, a mechanical path needs more than 90.25% efficiency at actual load, plus margin for reduced wave capture and other losses. Reopen with synchronized precession torque and speed, flywheel energy endpoints, useful electrical load and all auxiliary draw for both architectures under matched forcing.

[Python](../models/icarus_ii_051_mechanical_replenishment_20261220.py) · [JSON](../results/icarus_ii_051_mechanical_replenishment_20261220.json). Ran python drive.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_051_mechanical_replenishment_20261220.py. Verified spin work equals dissipation, exact break-even and no-drive control. Ripple agrees with analytic integration to 1e−7 relative and differs by under 1e−8 rpm between 4096 and 8192 steps. Independent review pending.
