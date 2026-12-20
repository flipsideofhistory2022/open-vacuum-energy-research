# ICARUS-II-033 — Can the tested rotor reach the low-drag point?
2026-12-20 UTC. Start 27a80735d66e5030e1d9ae7c68d0dcf0de5386ee. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, proposed reviewer Codex pending. Second sailing attempt. Replace II-032 arbitrary induction with published drag and shaft coefficient pairs, 13 river intervals. Screen net 100 W with ≤10% speed loss and assumed 1 W use, 75% conversion. Compute exact 3% and 10% CT limits in the prior beam model. Transfer CT to 10 knots only as sensitivity. Reconstruct mechanical power from means and compare passage 3 to Table 2 within 5%. Cross-check unloaded speed, momentum balance and drag power. CANCEL support for tested settings if no joint pass, distinguish modeled speed loss from observations.

## Evidence
[Babarit et al., opened conference PDF](https://www.weamec.fr/en/wp-content/uploads/sites/2/2021/02/17JH_Babarit_et_al.pdf), Eqs. 1–3, Tables 1–2, Figs. 11 and 14. The 13 selected intervals use wind angles 80–100 degrees. Drag comes from a balance, shaft power from generator current and rotation using calibration curves. CT references a 240 mm disk and GPS speed. CP references true wind and 20.45 m² of sail. The appendix gives relative towing results at 2.1 m/s. It does not establish an absolute high-speed drag floor. This is the same campaign as the prior reference, not independent replication.

[II-032](../research/icarus_ii_032_sailing_drag_20261220.md) allowed arbitrary induction. Keep its hull and sail law. With U boat speed, W wind speed and K=ρwater πd²/8, the hydro drag is K CT U². In beam wind the spare thrust after hull resistance is

    B(U) = 0.5 ρair S hypot(U,W) (1.5W−0.5U) − 18U².

Bisection solves B(U)=K CT U². Use 10 knots beam wind for all speed comparisons, still water and constant coefficients. This transfers trial coefficients to a different operating point. No paired unloaded speeds are claimed.

## Original rotor
At 3% speed loss the maximum CT is 0.04985. At 10% it is 0.18542. All 13 interval means (0.469–0.593) exceed both. The corresponding modeled loss is 20.85–24.52%. **CANCEL the 3% estimate as a performance claim for the tested settings.** This does not exclude a different load setting.

For each interval estimate shaft power from CP times half air density times sail area times mean wind cubed. Passage 3 gives 64.74 W vs 63 W in Table 2. Products of means are approximations. At 75% conversion less 1 W assumed auxiliaries, four intervals (7, 10, 11, 12) exceed 100 W by this proxy. No direct metered electrical qualification. The proxy and beam-wind test have different inflows.

## Follow-up sizing calculation
For each row calculate q=shaft estimate/(drag × GPS speed). All lie between zero and unity. Under geometric similarity hold CT and q constant while changing diameter. The largest diameter retaining 90% speed ranges from 134.20 to 150.90 mm. Round the smallest down to 134 mm for one shared candidate. At 10 knots beam wind the resulting modeled range across those same 13 coefficient pairs is **124.35–215.12 W net with 8.13–9.97% speed loss**. At the stricter 3% loss boundary even separately sized rotors produce only 41.43–80.52 W under this assumption.

This is an in-sample design screen. Changing speed and diameter changes rotational speed, Reynolds number, electrical loading and relative support drag. The worst loss leaves only 0.026 percentage points of headroom. A non-scaling support or modest coefficient change could erase it. No evidence establishes transfer of the coefficients, generator efficiency or the auxiliary budget. Sail thrust supplies hull and turbine work. The water takes wake momentum and shaft power is below drag work. No battery or towing credit.

## Decision
**ADVANCE 134 mm only as a conditional modeling candidate.** Next test should separate fixed support drag from rotor drag and check shaft-to-load conversion at the required speed. Require ≥100 W delivered after ≤1 W auxiliary consumption and ≥90% retained speed against a matched unloaded boat. No programme status change.

[Code](../models/icarus_ii_033_rotor_drag_20261220.py) · [JSON](../results/icarus_ii_033_rotor_drag_20261220.json). Executed python drag.py with identical contents. All 13 rows, energy inequality, baseline speed, equilibrium and passage 3 checks passed. No physical work.
