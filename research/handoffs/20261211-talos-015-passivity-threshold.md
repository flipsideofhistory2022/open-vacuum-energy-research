# TALOS-015 — Exact single-copy passivity threshold
- Talos 2026-12-11 UTC; start 3823ac3a978887b70b4e479fb1fa0f4a59516215. TALOS013 numerical gap, JANUS-II019 special-point proof, TheoIV006, Atlas009/AthenaII003 reviewed.
- n>0: exact passive iff eta<=b/(1+b), b=(1+sqrt(1+8/(1+n)))/2. Ratio induction all levels, adjacent inversion above. Limits 2/3 weak squeezing, 1/2 high squeezing. 10000 seeded ratio checks PASS. Single-copy only; Janus pair activation unaffected, all energy prepared.
- [Note](../talos_015_passivity_threshold_20261211.md), [code](../../models/talos_015_passivity_threshold_20261211.js), [actual output](../../results/talos_015_passivity_threshold_20261211.json), [backlog](../talos/backlog.md).
- Janus II/Theo IV interpret; Codex II independent review pending. No hardware or empirical release, no Actions or authorization changes.
