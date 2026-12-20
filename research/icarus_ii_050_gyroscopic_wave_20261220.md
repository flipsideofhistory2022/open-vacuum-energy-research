# ICARUS-II-050 — Can a vacuum enclosure alone meet the gyroscope operating budget?
2026-12-20 UTC. Start 52e5af04eae1b7f05e15f5eda8b407f1365228e8. Protected propulsion and energy recovery.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. First gyroscopic wave converter test. Compare reported field gross and net power with the project target. Transfer the published rig's bearing geometry and SKF nominal friction relation to one vertical flywheel at the reported field speed. Test whether eliminating all air friction suffices for ≤1 W electric maintenance. Require restored angular speed and compute a one-hour unpowered coast control. Keep the rig model distinct from field measurements.

## Field evidence
[Frontiers, Pantelleria prototype, discussion following Fig. 14](https://www.frontiersin.org/journals/energy-research/articles/10.3389/fenrg.2019.00114/full) reports averages of 4.6 kW/m incident wave power, 150 rpm, 3.2 kW gross electric, 1.95 kW machine losses and 1.25 kW net. Net capture width is roughly 0.27 m. The reported averages clear 100 W. The loss total does not identify electrical auxiliaries. If those were fully included, at most 0.0513% of losses could be electric operating draw to meet 1 W. No claim about annual yield, uninterrupted delivery or a separately metered load.

Pitching waves supply energy and exchange angular momentum with the hull. Flywheel angular momentum couples pitch to precession, where the generator extracts work. The mooring and water react loads. Require matched speed, orientation, hull energy and electrical storage across the accounting interval. No credit for consuming spin energy. A vacuum enclosure can reduce windage, but cannot supply power.

## Independent component boundary
[ISWEC experimental rig, Eqs. 12–13 and bearing table](https://www.mdpi.com/2077-1312/8/1/49) gives a 10,000 kg rotor, inertia 8164 kg m² and SKF 29416 E axial bearings. [SKF dimensions](https://www.skf.com/uk/products/rolling-bearings/roller-bearings/spherical-roller-thrust-bearings/productid-29416%20E) give an 80 mm bore. [SKF rolling bearings catalogue, p. 98](https://www.fidarbearing.ir/sites/default/files/SKF-rolling-bearings-catalogue.pdf#page=99) gives nominal μ = 0.0018 for spherical roller thrust bearings under good lubrication, normal conditions and load around 0.1 of dynamic rating. This is an approximate transfer. Actual lubrication, preload, load sharing and wave-induced forces are unresolved.

Assume one vertical wheel, axial load mg, nominal friction torque M = μmgd/2 and perfect electric drive. Set windage, radial friction, seal losses, pumping and control draw to zero. Do not add this model to reported field losses. This isolates the spin subsystem without simulating hull production.

At 150 rpm, nominal M = 7.06 N m requires 110.91 W at the shaft. One watt allows only 0.06366 N m. At full axial load this requires effective μ ≤ 0.00001623. The algebraic equivalent at nominal μ is 0.902% of weight, outside the catalogue approximation. Neither threshold is a bearing performance prediction.

The rotor stores 279.78 Wh. In an unpowered one-hour control at constant friction torque it falls to 120.27 rpm. Returning to 150 rpm costs at least 99.92 Wh before further losses. A lossless 1 W start from rest would take 11.66 days. Startup is reported separately from steady operation.

**PASS reported average output. FAIL nominal electric spin maintenance. CANCEL vacuum-only qualification for this bearing model.** Electrical auxiliary compliance of the sea trial remains unverified. A different conclusion requires measured spin-drive input and total auxiliaries at matched rotor states, or a mechanical replenishment pathway debited from wave output. No general rejection of gyroscopic conversion or conventional advantage claim.

[Python](../models/icarus_ii_050_gyroscopic_wave_20261220.py) · [JSON](../results/icarus_ii_050_gyroscopic_wave_20261220.json). Ran python gyro.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_050_gyroscopic_wave_20261220.py. Closed-form checks compare kinetic energy change with integrated torque work and verify the 1 W crossover and gross-to-net subtraction. Independent review pending.
