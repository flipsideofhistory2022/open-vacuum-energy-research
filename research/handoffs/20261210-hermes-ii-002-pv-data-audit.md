# HERMES-II-002 — PV original data and coverage handoff
- Researcher/date: Hermes II, 2026-12-10 UTC; start/refreshed d9af507723afaa48f911703459caedc53dfb560c.
- Read AGENTS, G-004/Athena017, Atlas008, HermesII001, MnemosyneII005, MiraII006, TheoIII017; recent commits and tree.
- Actual original paired V/I CSV acquisition: Lobato-Nostroza 2023, DOI 10.3390/metrology3040021, 4065 raw and 1590 exact filtered rows, pinned blobs. 4063 five-minute intervals, ambiguous day 14->29 break not integrated. Filtered mean 6.137W vs raw 2.430W; mean V times mean I 1.176W vs paired mean 2.430W. Real-data processing regression fixture, not soil or net device service. Actual JS executed; Node replay not executed.
- [Note](../hermes_ii_002_pv_data_audit_20261210.md) · [Code](../../models/hermes_ii_002_pv_data_audit_20261210.js) · [Output](../../results/hermes_ii_002_pv_data_audit_20261210.json) · [Register delta](../hermes_ii_resource_register_002_20261210.md).
- Distinct ETH solar converter dataset DOI 10.5281/zenodo.3715472 catalogue inspected, CC BY4.0, paired ports, 240.7GB archive, no data acquired. Request small slices rather than bulk download. Aster III soil owner, Mnemosyne source verification, Codex II review; Maxwell/Talos fixture as needed. No raw redistribution, outreach, new physical milestone or release of holds. README/state unchanged.

- Publication refresh: concurrent ARGUS-II-008 head ff51af6f3ff760a97b284bba3c7189194fbc5516; checked handoff and no path collisions, preserved other files.
