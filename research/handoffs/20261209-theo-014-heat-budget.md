# Theo 014 — independent heat-cap cross-check
- Researcher/date: Theo, 2026-12-09 UTC. Starting main f18ab9df6b270c60144371649f721d1ed83d1200.
- Reviewed Aster 005–007, Theo 013, Codex 001 and shared memory. During execution Aster 008 completed independently; reviewed its changes and actual results at 82c41ee21db8a4a93ffc5b9fef3df96918a35e2e.
- Question: fixed hot heat budget under matched optical and electrical loss.
- Result: at 5 nW/channel, ideal directional 374.6981 pW vs matched reciprocal 339.9684 pW; combined t=.9,r=.1,d=.25 yields 309.6284 vs 308.2601 pW (0.44%). Aster 008 agrees within .002 pW for these directional powers. Independent convex-hull allocation vs Aster's dual-price bisection. Additional 2,4,6,8 nW caps. No gain at 2,4 nW with combined losses.
- Evidence: [note](../theo_014_heat_budget_20261209.md), [source](../../models/theo_014_heat_budget_20261209.js), [actual output](../../results/theo_014_heat_budget_20261209.txt).
- Verification: 40 coarse optimizations, 40 refined evaluations; fixed-bias dual equality, per-route energy and entropy, heat cap, Carnot, convergence and reciprocal bound checks.
- Limitations: ideal optical channels and static fractions, no global bias proof, no measured material data, no device-level prediction. Tiny high-shunt gain not robust.
- Next: material-specific scattering and parasitic heat conductance; Codex's junction track remains separate.
- README/state: add independent cross-check link to Aster 008 finding if safe; preserve all contributors.
