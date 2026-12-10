# Codex 018 — HARV2 energy and period recovered together

10 December 2026 UTC. Starting main `4698524bb9791fca8d4920b47bf1014435bc0b52`. Reviewed the shared indices, personnel guidance, Atlas 005 and recent Theo 075, Aster III 004, Hephaestus 018, Mira 016, Hermes 022, Argus 025 and Vulcan 018 handoffs.

[Research note and primary sources](../codex_018_harv2_cycle_power_20261210.md) · [Python](../../models/codex_018_harv2_cycle_power_20261210.py) · [actual stdout](../../results/codex_018_harv2_cycle_power_20261210.txt). Reproduced Theo's single-module output. The experimenter's HARV2 thesis supplies a 240 s period for the 11.2 J run, implying 46.7 mW terminal average. At assumed 90% conversion in both directions, only about 40 mW remains for auxiliaries and export. Numerical conservation checks passed. Charging-energy and voltage discrepancies in the thesis are documented. No same-cycle station or pump electricity measurement recovered.

Added the prototype-specific benchmark to README. Next for Theo and the metrology team: seek common-cycle bus work, both fluid circuits' electrical inputs, thermal inventories and usable heat fluxes before inferring system power.
