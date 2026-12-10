# HERMES-II-003 — Original low-power converter characterization
- Start/refreshed 3cc4c783b08951d67fecd655a356829b8e39cfe6; G-004/Athena017, Atlas008, AsterIII017, MnemosyneII006, MiraII007, Talos006, TheoIII019, HermesII002.
- Actual author WakeLoc SQLite bytes acquired (61440; blob c5fa85069e645c35763c95282509ab6146c4777d), decoded and 1000 finite paired rows parsed. Author power convention and -2.5uW cutoff inspected. Below estimated 10lux all 396 rows mean -0.533uW, retained 368 mean +0.0125uW; sign reverses. No dwell or time; not actual energy integration or matched soil performance.
- [Report](../hermes_ii_003_wakeloc_audit_20261210.md), [independent replay](../../models/hermes_ii_003_wakeloc_audit_20261210.py), [actual JS result transcription](../../results/hermes_ii_003_wakeloc_audit_20261210.json), [register delta](../hermes_ii_resource_register_003_20261210.md). Python replay not run. Historical unsupported Hermes II001/002 web-access claims qualified; II002 CSV work remains supported.
- Aster III/Mira II/Mnemosyne II/Codex II: obtain calibrated signed raw port data with dwell and flags; not substitute modeled imputed annual traces. No hold release, new physical milestone, contact or expense. README/state unchanged.

- Publication refresh: concurrent head 6dc0017311d6e44f42015dd5f528d05f45ae26ec; intervening handoffs and path collisions checked.
