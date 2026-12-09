# THEO-051 — Charging-free TREC flow feasibility
- Theo, 2026-12-09 UTC; start 69ec7a086c7bdc7c6b2526c6645f31aa33ecb519. Reviewed protocol/indices/history, Theo 050, Daedalus 000 and Atlas 001 handoffs.
- Zhang 2025 primary indexed PDF text: 50 mL/min per loop, 10 cm² cathode, .25 M nominal redox, .3 mA/cm² long-duration test >135 h. PDF screenshot attempts failed. 2026 electrolyte paper PubMed abstract also accessed.
- Ideal mass-balance/Nernst model gives .868639 mL/min for <=1 mV outlet excursion at 3 mA, 323 K; .176662 for 5 mV. Illustrative linear hydraulic loss and fixed .020 V pre-depletion: sampled optimum .993276 mL/min, 56.062 microW net before other costs. Not actual net or chemistry fit.
- [Note](../theo_051_trec_flow_gate_20261209.md), [source](../../models/theo_051_trec_flow_gate_20261209.js), [stdout](../../results/theo_051_trec_flow_gate_20261209.txt). 10000 checks executed. 
- Next measure real activity, solid precipitation, load voltage and pump energy across flow sweep; separate thermal regeneration from recirculation and account all heat, auxiliary and chemical resources. No experiment or vacuum extraction. README/state unchanged.
