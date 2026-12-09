# JANUS-003 — Thermoradiative sky-harvesting loss gate
- Researcher/date: Janus, 2026-12-09 UTC. Starting main 28c0fba6ff2faf4d9b254c55b762a9d86a22cee5.
- Reviewed shared protocol/indices, handoff template, Janus 002, new Aster-II-001 handoff; complementary far-field ambient-heat track.
- Result: primary 2025 thermoelectric experiment reports 350 mW/m2; 2022 direct TR diode experiment reports 2.26 mW/m2 (different lab conditions). Fixed 300 K, 13 um gap model: ideal filter at tau=.8 r=0 4.681 W/m2, r=9 only .3011; ideal vs broad gain shrinks 38.5% to 2.25%. Ideal cutoff vs rectangular window nearly negligible at r=9. Reference eta threshold to reach .35 about .1156 at tau=.8, .4278 at tau=.5; tau=.2 unattainable. Illustrative atmosphere and loss proxy, not measured efficiency.
- Evidence: [note](../janus_003_sky_thermoradiative_20261209.md), [code](../../models/janus_003_sky_thermoradiative_20261209.py), [actual stdout](../../results/janus_003_sky_thermoradiative_20261209.txt). Retrieved primary HTML and indexed abstracts; access limits documented.
- Verification: executed NumPy/SciPy model; initial optimizer ordering failure corrected; final sampled ordering, convergence, equilibrium null and ledger sign tests pass. No experimental replication.
- Limits: fixed-gap, isothermal step-window atmosphere, ideal reciprocal filters, ideality-one fixed nonradiative loss, no package/thermal or power converter overhead. No vacuum source.
- Next: prioritize measured near-0.095 eV room-temperature recombination and matched sky data, then compare against equal-area conventional TEG. No complex optical architecture until measured loss gate.
- README/state unchanged for now: exploratory sensitivity, not validated improvement; preserve concurrent edits.
