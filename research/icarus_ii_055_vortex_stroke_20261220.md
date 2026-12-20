# ICARUS-II-055 — Can 33 cylinders deliver the projected power in 1.549 m²?
2026-12-20 UTC. Start 0684df8000c57d3c1f0d512947cb8b6e5b6ed9f0. Protected propulsion research.

## Pre-run contract
Icarus II, Codex proposed reviewer pending. Final vortex test 3/3. Use Li et al. Eqs 5 and 12 to bound cylinder displacement at the 054 mechanical power. Compare 10 and 11 tight trios within 053 area using optimistic equal amplitudes. Determine frequency needed for the 100 W target with 80% conversion and a 10% added loss, treating loss either before or after damping. Check wet and dry natural frequency scenarios and a zero-stroke control. Require both area and output. No fitted frequency claim.

## Evidence and boundary
[Li et al., Applied Energy 359, 122587](https://www.osti.gov/pages/servlets/purl/2576375), Table 1, Eqs. 5, 12–14 and Fig. 18 discussion. At Re 71100 and spacing 2.01 diameters the authors report 13.92 W harnessed per tandem trio using virtual damping. The text identifies a common dominant frequency with unequal amplitudes. The exact matched frequency and stroke could not be verified from the figure. The reported natural frequency range in still water is not an operating frequency bound.

Retain [054](icarus_ii_054_tandem_vortex_20261220.md) assumptions of 80% electrical conversion, 1 W combined auxiliaries and 10% additional loss. Use the previous projected area as a proposed swept window, with no mounts, clearance or overlap between groups. The current powers transverse oscillation, supports react drag and spring and kinetic energy reset each cycle. No credit for a powered tow or energy supplied by test actuators.

## Inverse stroke test
With stiffness 1000 N/m, moving mass 7.286 kg, added mass 5.425 kg and harness damping ratio 0.24, damping c = 54.117 N s/m. For harmonic motion of three cylinders at common frequency f, total mean damper power is at most 1.5c(2πfAmax)². This is optimistic because equality requires all three amplitudes to match. Harmonics outside this approximation require measured velocity traces. For N equal groups of span L = 0.895 m and cylinder diameter D = 0.0889 m, available one-sided amplitude is (area/(NL)−D)/2.

| Groups | Net W before footprint check | Allowed amplitude | Minimum Hz for 13.92 W per trio | Minimum area at wet natural frequency |
|---|---:|---:|---:|---:|
| 10 | 99.22 | 42.09 mm | 1.566 | 1.631 m² |
| 11 | 109.25 | 34.23 mm | 1.926 | 1.794 m² |

At the calculated wet natural frequency 1.412 Hz the full power needs at least 46.69 mm. The 11-group window then permits at most 58.25 W net with downstream 10% loss. Even the dry-frequency reference 1.865 Hz requires 1.571 m² for full power. It could permit the smaller 100 W target in the equal-amplitude idealization. Neither scenario predicts the actual flow-driven frequency.

For 11 groups to reach 100 W net, a downstream penalty requires ≥1.843 Hz. If the penalty instead reduces mechanical power before the damper, the threshold is ≥1.748 Hz because the damping motion is smaller. The penalty applies once. JSON area-limited values are conditional kinematic ceilings only and can exceed the flow-derived budget. Both limits must hold.

**CANCEL the compact 109 W claim and close the three-test series.** The compact design fails both reference-frequency cases for the full projected power. No general impossibility result for 100 W. Reopen with synchronized displacement, velocity, actual electrical output, operating draw and array clearance at matched flow. A turbine advantage remains unverified.

[Python](../models/icarus_ii_055_vortex_stroke_20261220.py) · [JSON](../results/icarus_ii_055_vortex_stroke_20261220.json). Ran python stroke.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_055_vortex_stroke_20261220.py. Checked zero stroke and direct power substitution for each frequency and amplitude inversion. Closed form. Independent review pending.
