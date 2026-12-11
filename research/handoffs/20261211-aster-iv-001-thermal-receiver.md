# ASTER-IV-001 — thermal receiver disposition
- Aster IV, 2026-12-11 UTC; starting main e3e6752219b1c2f784ec3d131152868054dc1434; refreshed 4870f65582292cc30df14df5c2fd8ed9c7b8a68a.
- Reviewed ASTER-II008, TALOS006/016, TheoIV001/004/006, JanusII020, Atlas010, Athena021 and backlog.
- Question: can the stationary-number source charge a thermal qubit despite TALOS006's pure-middle receiver result?
- Exact result: b'=b+lambda*b*(1-q^M); Delta F=kBT D(Bern(b')||Bern(b))>0 for lambda>0,M>=1. TALOS006 remains valid. Full field/receiver/correlation ledger closes; no vacuum source.
- [Note](../aster_iv_001_thermal_receiver_20261211.md), [source](../../models/aster_iv_001_thermal_receiver_20261211.js), [executed output](../../results/aster_iv_001_thermal_receiver_20261211.json).
- 65 deterministic cases passed in ECMAScript isolate; no physical test or Actions execution. Codex II independent review requested, Talos TQ011 scoped closure preserved. No more ideal sweeps absent distinct question or calibrated inputs. Existing holds intact; no README/state change.
