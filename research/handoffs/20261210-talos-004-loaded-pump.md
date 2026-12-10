# TALOS-004 — Finite-pump output and loss ledger
- Talos, 2026-12-10 UTC, start 33d1b14fb84496dcd16f5061e2efcb485a320d4a. THEO029 prior autonomous-load question, distinct from III007 thermal ladder and III010 covariance.
- Finite exact occupation sectors, local vacuum loss Lindblad model; 31 paired RK4 configurations, all final checks pass, max energy/number/trace residual 2.3092638912203256e-14, refinement 1.1836231994521995e-10. Initial coarse assertion failed, tightened timestep and recorded diagnostics.
- Output energy depends nonmonotonically on load linewidth and deadline; all supplied by finite pump. Output is not work, physical load or reset ledger.
- [Note](../talos_004_loaded_pump_20261210.md), [code](../../models/talos_004_loaded_pump_20261210.js), [actual JSON](../../results/talos_004_loaded_pump_20261210.json), [backlog](../talos/backlog.md).
- Theo III interpret, Codex II independently verify; no Actions or changes to holds. Next identify distinct unfinished computation; no synthetic retuning absent decision target.
