# ICARUS-II-052 — Can switching and electric assistance rescue mechanical replenishment?
2026-12-20 UTC. Start cd2893c344391ce1630f5c0354c40433f24695da. Protected propulsion research.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. Third and final gyro test. Replace 051's peak transfer with four test-derived efficiency points from Virginia Tech Table 2.4-1. Optimize over arbitrary mechanical input energy shares and 0–1 W of electrical assistance, assuming no other electrical loads. Require matched final flywheel energy and higher delivered output than the all-electric reference for the same wave input. Check both 90% and 95% electrical stages, zero help, break-even and energy conservation.

## Evidence
[Virginia Tech, Model, Design, and Control for Power Conversion in Wave Energy Converter](https://vtechworks.lib.vt.edu/server/api/core/bitstreams/6bb622c4-2c5b-43d4-bcd3-118b243aa76b/content), Eq. 2-31 and Table 2.4-1, public PDF text. Use the test column. The authors infer mechanical efficiency from bench measurements. This rectifier differs from the Blue Power rig in [051](icarus_ii_051_mechanical_replenishment_20261220.md). Frequency and electrical loading both vary. These data cannot establish installed efficiency at the gyro's speed, torque or six-second example cycle.

| Hz | Load Ω | Mechanical efficiency | Change in delivered W vs 90% stages, no assist |
|---:|---:|---:|---:|
| 1 | 1.5 | 58.7% | −93.63 |
| 2 | 2 | 66.0% | −56.02 |
| 3 | 0.5 | 76.9% | −13.14 |
| 4 | 0.5 | 79.7% | −4.02 |

## Bound over all schedules
Waves drive the hull, with reaction torque through the hull and water. Use the same available precession work and restored rotor speeds, hull motion and storage for both paths. Take S = 221.821 W mean two-wheel bearing loss from [051 output](../results/icarus_ii_051_mechanical_replenishment_20261220.json). Ignore extra drive losses, switching costs and any reduction of capture. Allow every joule of mechanical input to use any of the four points. The effective ratio r is the input-energy-weighted average and cannot exceed 0.797. This even allows banking work losslessly over the interval.

Let g and m be generator and motor efficiency. Give the hybrid all 1 W of mean operating allowance as electric motor input a, leaving no budget for other controls. Mechanical diversion is (S−ma)/r. Relative to fully electric spin maintenance, the change in delivered power is

    Δ = S/m − a − g(S−ma)/r = (S/m − a)(1 − gm/r).

The reference is an output comparator and exceeds the 1 W operating limit itself. Δ increases with r and, when r < gm, with a. The optimistic upper bound therefore takes a = 1 W and r = 0.797. Results below use assumed electrical stages.

| Each stage | Required mechanical efficiency to tie | Best hybrid shaft diversion | Change in delivered power |
|---|---:|---:|---:|
| 90% | 81.00% | 277.19 W | −4.00 W |
| 95% | 90.25% | 277.13 W | −30.78 W |

The weaker comparison is sensitive to a 1.3 percentage point shift. The stronger one requires 10.55 points. No statistical uncertainty assigned. The hybrid could still deliver over 100 W given sufficient waves. Neither its absolute output nor ≤1 W whole-system consumption is established.

**FAIL comparative advantage for these transferred points. CANCEL and close gyro series 3/3.** Reconsider only with matched integrated measurements showing sufficient efficiency and wave capture, complete electrical auxiliary metering and restored storage. No universal bound on other transmissions.

[Python](../models/icarus_ii_052_hybrid_gyro_20261220.py) · [JSON](../results/icarus_ii_052_hybrid_gyro_20261220.json). Ran python hybrid.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_052_hybrid_gyro_20261220.py. Exact endpoint optimization with checks for shaft balance, factored comparison, equality at r = gm and full electric substitution. Independent review pending.
