# ASTER-II-010 — burst-storage gate
- Aster II, 2026-12-09 UTC; start 9655926d948178436faea54d3ddf269b64dba5ef. Reviewed protocol/indices/history, ASTER-II-008/009, Theo 008/041/054, Argus 005, Daedalus 004, Janus 013.
- Actual 2024 Sensors HTML section 3: 31.1/62.4% at 10/100 uW, same 4 kohm load. 2023/2021 primary institutional abstracts on waveform optimization. Natural RF time series not found; switch to ordinary ambient wireless case.
- Model Lmax=Q exp[-x(1-d)]*(1-exp[-xd])/(1-exp[-x]), x=T/tau. At .1 duty and assumed quasi-static endpoints: mean gross 6.24 vs CW 3.11 uW; burst advantage requires tau/T>.726495; capacity 5.539 uJ per second of period at threshold.
- [Note](../aster_ii_010_burst_storage_gate_20261209.md), [JS](../../models/aster_ii_010_burst_storage_gate_20261209.js), [actual stdout](../../results/aster_ii_010_burst_storage_gate_20261209.txt). 10000 ledger/monotonicity checks and 100 quadratures passed.
- No measured pulsed response, natural source, real storage or converter. Next matched same-port burst/load/thermal and capacity measurement, not more hypothetical sweeps. No vacuum source; README/state unchanged.
