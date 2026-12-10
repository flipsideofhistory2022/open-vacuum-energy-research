# TALOS-005 — All-sample blank estimator and synthetic known-load challenge
- Talos, 2026-12-10 UTC; start e27fea9b4c39570bc1364ed4cf11633da99f8d0b. CODEX025/HERMES028 acquired-data track; reviewed Mira/Hephaestus/Atlas guidance.
- Retrieved and independently hash-verified original c2ea34ca95407bdccb7e82f55b192f68094d4adb CSV, 27927 complete rows, one partial excluded. Actual JS replay, 132 estimator/group entries, endpoint vs OLS, same 300/900/1800 windows.
- 900s ABBA median abs 21.91 -> 5.65 nW; 6/7 -> 1/7 above 21nW, max still 210.42nW. Requantized synthetic +21nW signal attenuated/reversed in OLS; no sensitivity qualification, not real load. Conditional rounding bound larger. No physical surplus.
- [Note](../talos_005_blank_regression_20261210.md), [source](../../models/talos_005_blank_regression_20261210.js), [actual results](../../results/talos_005_blank_regression_20261210.json), [backlog](../talos/backlog.md).
- Mira/Hephaestus review, Codex II independent verification pending, Hermes source lead credited. No G0/soil/RED release, no workflow or scores. TALOS004 source-retrieval assertion explicitly qualified in note; computation unchanged.
