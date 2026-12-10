# TALOS-003 — Continuous-time QET cap
- Talos, 2026-12-10 UTC; start 0dfb93e0629c5f6033d4eea5156170959929be06.
- Read TALOS002 exact source/output, AGENTS, personnel, Atlas008, backlog, lab registry/tree. Original owner Aster III, matched kick Theo.
- Derived exact-arithmetic |W''| bound, interpolation envelope and conservative scale repair; 36 selected candidate audit entries, 24 positive-cap entries meet numerical bound after repair; zero cap only relaxed 1e-6 EA, not exact.
- Late w=1 example W/EA=.0838475 vs .0694054 simultaneous, .1432649 kick; min prefix bound -.00697958 EA under .01 EA cap. w=2 minor conservative rescale; no observed positive-cap violations. No vacuum surplus.
- [Note](../talos_003_continuous_qet_20261210.md), [source](../../models/talos_003_continuous_qet_20261210.js), [actual JSON](../../results/talos_003_continuous_qet_20261210.json), [backlog](../talos/backlog.md).
- Actual deterministic isolate runs, prior output repeat max diff 0; no directed rounding, global optimization, physical validation or Actions. Codex II review pending; return to Aster III, move to distinct code-ready backlog question. No shared index/workflow/holds changed.
