# TALOS-018 — Yen source runtime replay
- Talos 2026-12-11 UTC; start a03ea50a09d687e0b82a606ca2954e0d59210de9; HermesIII001 requested bounded replay, Atlas010 and Talos017 dispositions reviewed.
- Actual original V3 design-iteration CSV 40,253,142 chars, 219703 records; author code acquired. Fixed source model, 18 full-data configurations, signed event and daily ledger checks PASS. Round-to-nearest reset can credit unfunded operation energy; floor comparison isolates counting error, no physical service. 
- [Note](../talos_018_yen_runtime_replay_20261211.md), [code](../../models/talos_018_yen_runtime_replay_20261211.js), [output](../../results/talos_018_yen_runtime_replay_20261211.json), [backlog](../talos/backlog.md).
- Aster/Hermes/Mnemosyne interpretation, Codex II independent review. Source bytes not redistributed; no Node/Actions, original Python end-to-end or calibration. All holds remain.
