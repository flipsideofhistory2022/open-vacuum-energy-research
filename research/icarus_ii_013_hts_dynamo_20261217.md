# ICARUS-II-013 — Rotating superconducting dynamo in periodic service
2026-12-17 UTC. Start and prewrite ae3f26e38a8e45355563bca760e600c61a3676b1. Protected theory, ATHENA-III-017. No physical or candidate release.

## Pre-run contract
ICARUS-II-013, Icarus II, independent reviewer proposed Codex (pending). One theoretical attempt. Distinct from II012 photon routing, Janus008 superconducting cavity and Mnemosyne V018 heater. Test whether a rotating HTS dynamo delivers surplus over relative shaft work, and whether the model's reduced lead cooling survives ideal drive accounting. Source Energies 15 5392 §§2–4 and Tables 2–3, HTML. Model values only. Use V=.0994 V, r=150.9 µΩ, R=4.13 µΩ, local differential L=10 H, I=330 A ±0.2%, on loss V²/33µΩ + r i², off short. L di/dt=V−(r+R)i on, −Ri off. Ideal switch, no control or speed-transition loss. Compare exact log times and I quadrature 256 vs 1024 cells, relative error <1e−8 (far below percent discrepancies), independent energy closure within 1e−7 J relative to delivered joules. Bound duty for any positive differential L. Compare lead cooling 726 W at same excitation plus ideal DC source, 22 W/W cold multiplier as assumed. Null stationary field, positive matched load. Cancel surplus if output ≤ drive, report overhead crossover for savings only. Track magnetic restoration, cold heat, shaft reaction, reset and limitations. No prototype.

## Evidence and scope
Fresh [Energies 15, 5392 (2022)](https://www.mdpi.com/1996-1073/15/15/5392) parsed publisher HTML. Section 2 lines 53–72 gives 33 W heat at 60 K, 22 W electric per cold watt, 726 W cooling, nonlinear inductance with 10 H at rating and joint resistance. Section 3 lines 110–123 describes FEM results and circuit approximation. Section 4 lines 156–181 gives ripple limits, 1500 rpm relative motion, 43,805 s initial charge, 2.76% maintenance duty, 315.5 W on loss and 191 W average cooling. Tables 2–3 lines 444–457 give 77 K tape and electrical parameters. These are published numerical inputs, without measured uncertainty or raw waveforms. The assumed open-circuit heat term follows the resistance description and approximately reproduces the reported loss. No independent field solver or digitized figure. Table 2 pairs 1500 rpm with 0.25 Hz. I used the rpm value (25 revolutions/s) for torque only.

## Independent circuit check
During relative motion take V as the cycle-averaged internal source, r series resistance and b the intrinsic loss resistance across V. The power split is

    shaft = V(V/b + i)
    tape heat = V²/b + r i²
    terminals = i(V − ri) = R i² + dU/dt
    dU = i Ldiff(i) di.

In synchronous operation the pump shorts, shaft transfer and pump heat vanish and the winding discharges through R. The stationary null is imposed by this model. No external drive means no repeated replenishment. The reaction torque acts on the opposing assembly, and mechanical work is torque times relative angle. At rating this implies 2.115 N m resisting torque. An electrical drive cannot restore this work for less than the ideal shaft input without another resource. No net linear thrust assumed. Speed switching, friction, controls, refrigeration transients and ripple losses omitted. Rotor kinetic energy, magnetic state and current must return each period. Permanent magnets are assumed unchanged.

The Section 4 expression V/(r+R) gives **641.17 A** with Table 3 and §2, while V/r gives **658.71 A**, close to the stated 658 A. The latter describes a terminal short. Neither value is needed as a reachable hardware rating. The linear model's matched resistive maximum V²/(4r) is 16.369 W at 329.36 A. Section 3's FEM maximum of 19.8 W near 400 A and 5.74% efficiency at 330 A belong to a different curve. The circuit gives 4.93% at 330 A. Do not splice these results.

For constant local L, integrate dt = L di/[V−(r+R)i] on and L |di|/(Ri) off. The code checks both times against logarithmic integrals. For any positive single-valued differential L, the local fraction of on-time for each up/down current increment is Ri/(V−ri). Its weighted mean lies between 2.7366% and 2.7587% (rounded outward). Thus uncertainty in L alone cannot substantially alter the maintenance duty in this circuit. This does not validate startup.

## Restored maintenance cycle
Node v24.24.0, node pump.js, [source](../models/icarus_ii_013_hts_dynamo_20261217.js), [actual stdout](../results/icarus_ii_013_hts_dynamo_20261217.json). Replay with `node models/icarus_ii_013_hts_dynamo_20261217.js`. All assertions passed at 256 and 1024 midpoint cells including analytic time, power closure, matched load, duty bounds and mesh comparison. Durations depend on the local L approximation. Numerical tolerances do not bound physical model error.

| Quantity | Reconstructed value |
|---|---:|
| On / off duration | 273.63 / 9685.24 s |
| Stored energy swing / net change | 4356 J / 0 J |
| Shaft work per cycle | 90.902 kJ |
| Terminal energy per cycle | 4.479 kJ |
| Average shaft input | 9.128 W |
| Average pump heat | 8.678 W |
| Average terminal power, entirely joint heat | 0.450 W |
| Exportable electrical surplus in this service | 0 W |

Joint heating at the winding is common to both excitation methods under the same current trajectory. At the pump the modeled heat produces Q/77 K of entropy for Joules Q. A reversible refrigerator to 300 K already requires 25.13 W on average. The study's assumed 22 W/W multiplier applied to the pump requires 190.92 W. This is an assumption transferred from lead cooling, not a measured 77 K performance map.

## What could actually improve?
Compare at matched excitation to an ideal DC supply with the paper's conventional leads. Assign the same joint energy to both and no extra supply losses. Against 726 W lead cooling, the margin including ideal shaft work is 726 + 0.450 − 190.916 − 9.128 = **526.41 W**. Equivalently margin = lead cooling − (K+1) mean pump heat. Bounding heat by maximum on heat times maximum duty still gives ≥525.56 W within this model. Additional differential overhead of 526.41 W or 5.24 MJ per maintenance cycle eliminates the nominal advantage. At equal K=22 a better lead design with ≤9.07 W cold leakage effectively removes it. For reversible cooling on both sides at 60 and 77 K the same 33 W reference leaves only about 98.19 W of margin (132 − 25.13 − 8.68). No claim against optimized leads with measured heat intercepts. Initial charging and shutdown are outside periodic service. Full mission savings require measured start and stop costs, run length and peak cooling capability.

**FAIL / CANCEL** as a surplus generator. **PASS scoped** for conditional reduction against the specified lead model. Stop further optimization here. Reopen only with synchronized relative torque and speed, terminal VI, cooling and switching wall energy and a matched optimized lead reference including startup. A restored cycle with delivered energy above measured mechanical and other inputs beyond uncertainty would challenge the ledger. No TGT-100 change.

Continuity checked against [II012](icarus_ii_012_sail_orders_20261217.md), its code/output and handoff, [Janus008](janus_008_superconducting_cycle_20261209.md), [Mnemosyne V018](mnemosyne_v_018_bipolar_josephson_heater_boundary_20261216.md), Theo VI005 and Aster IV014 handoffs. The new test concerns nonlinear induction and field maintenance. No dynamo or flux-pump filename match at start.
