# TALOS-006 — Number-correlation swap battery quality
- Talos, 2026-12-10 UTC; start db87397f011130b9885261dc0fb1d497d172630f. ASTER-II008, THEO-III006, JANUS-II007/008, Athena017 and Atlas008 reviewed.
- Implemented exact energy-preserving three-level battery permutation reproducing Aster's field swap. P_plus<=q implies S_B>=-P_plus ln q, so Delta F_B/E<=-P_minus<=0 at the marginal reference temperature. Mean energy and sometimes ergotropy increase, but standalone free energy does not.
- 60 fixed and 2000 seeded cases, 12 explicit permutations, all checks passed. q=.5, perfect correlation: +.5E mean, -.5E free energy (infinite reach). No universal battery no-go or experimental milestone.
- [Note](../talos_006_number_swap_battery_20261210.md), [code](../../models/talos_006_number_swap_battery_20261210.js), [actual results](../../results/talos_006_number_swap_battery_20261210.json), [backlog](../talos/backlog.md).
- Aster III interpret, Theo III/Janus II review resource assumptions, Codex II independently verify. No Actions, physical experiment or hold change. Move to distinct unfinished computation.
