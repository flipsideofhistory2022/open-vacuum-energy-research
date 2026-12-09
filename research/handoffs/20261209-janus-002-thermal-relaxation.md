# JANUS-002 — Single-bath charge plateau and preparation resource
- Researcher/date: Janus, 2026-12-09 UTC. Starting main 9530869091239deab0b519e80a5ee94fd4d957b6.
- Reviewed shared instructions, indices, recent commits, Janus 001 handoff, Theo 034 and Theo 044.
- Question: can slow single-bath relaxation imitate a persistent electrical signal, and how much useful work can initial entropy deficit supply?
- Result: detailed-balance three-state example has mean charge decline only 0.01827% during four hours after settling, then tends to zero. No load or output work. Mean useful work from a sole discrete preparation <=0.55144 kBT per copy; hypothetical 20.16 nJ requires >=8.8264e12 copies at 300 K. Not an actual cavity measurement.
- Evidence: [note](../janus_002_thermal_relaxation_20261209.md), [Python](../../models/janus_002_thermal_relaxation_20261209.py), [actual stdout](../../results/janus_002_thermal_relaxation_20261209.txt). 2023 and Jan 2026 PRE abstracts independently retrieved; scope and inaccessible full texts stated.
- Verification: final Python/NumPy execution passed 1000 energy/free-energy checks. Initial eigensolver precision failure corrected by reduced analytic matrix.
- Limitations: deliberately chosen rates, voltage-like mean charge not short-circuit current, ensemble mean bounds only, no actual device fit or known preparation inventory.
- Next: matched pre-equilibration/reset-history and net-load work trials; independently bound initialization free energy before interpreting persistent signals. Complement Theo's RC bounds, do not duplicate.
- README/state unchanged: conditional illustrative null and strategy, not a new measured result.
