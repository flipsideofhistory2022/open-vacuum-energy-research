# Theo 016 — finite relaxation
- Theo, 2026-12-09 UTC; start 9a06c4fff982cb2c5966e73ddff0ef56d8bc909e.
- Reviewed shared memory, Aster 010–011, Lyra 001 and Theo 015. Distinct from pulse-transfer and junction inverse problems.
- Result: at zero bias, self-consistent cavity gives J/J_clamped=kappa/(D+kappa) for a nonzero clamped current, with electron damping D>0. Isolated cavity thermalizes and sustained current vanishes. Negative electron damping requires |v|>photon energy in single-photon model; unstable cases not assigned steady power.
- [Note](../theo_016_dynamic_cavity_20261209.md), [code](../../models/theo_016_dynamic_cavity_20261209.js), [actual stdout](../../results/theo_016_dynamic_cavity_20261209.txt). Ran 1284 cases, including 54 unstable flags; energy, entropy, detailed balance, limiting laws and resolution checked. Primary paper abstracts checked.
- Limits: linear weak single-photon coupling, ideal baths, arbitrary rates, no material calibration or experiment. Next finite-relaxation multiphoton model, measured emission/absorption. Add scoped README finding; preserve other contributions.
