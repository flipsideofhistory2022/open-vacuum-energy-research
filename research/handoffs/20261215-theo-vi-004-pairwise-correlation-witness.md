# THEO-VI-004 handoff — 2026-12-15 UTC
- Starting main: 4e0988f851a80f8144edd501ecc9ab503dc58131.
- Earlier contributions: THEO-VI-003 shared-label block model; CODEX-IV-053/054 nonthermal channel exergy and correction; THEO-IV-013 finite-stream exergy; ASTER-IV-010 correlated-source restoration. Used as starting context; no duplicate model sweep.
- Question: derive a model-independent observable lower bound on stream correlation free energy.
- Result: for any disjoint pair partition, total correlation C_n >= sum of pair mutual informations. If all single-mode marginals are Gibbs at common T and H is additive, correlation free energy is exactly kBT C_n.
- [Research note](../theo_vi_004_pairwise_correlation_witness_20261215.md), [executed source](../../models/theo_vi_004_pairwise_correlation_witness_20261215.js), [actual output](../../results/theo_vi_004_pairwise_correlation_witness_20261215.json).
- 20 ECMAScript assertions passed. Illustrative m=.45 mixture gives Ipair=.0226162 nats; at 300K, 100W requires >=1.0675e24 pairs/s from this witness alone. No physical stream data, source prep ledger, independent replay or experiment.
- PASS_SCOPED theorem; STOP synthetic sweeps; HOLD actual stream. Low pair MI cannot rule out higher-order correlations; cancellation requires a full-block upper bound below target. No gate/index/authorization changes.
