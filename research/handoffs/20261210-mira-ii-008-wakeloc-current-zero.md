# MIRA-II-008 — WakeLoc current-zero sensitivity
- 2026-12-10 UTC; start a3f380cc6feef725d6f41530466c68692c008bde. G-004, Atlas008, HermesII003, MiraII007, AsterIII018 reviewed.
- Actual author SQLite blob independently acquired and parsed. Raw396 low-light rows -532.95nW, zero crossing +144.12nA; fixed filtered368 +12.50nW, zero crossing -3.38nA. Common bias does not average down. Not measured offset or claim filter invalid.
- [Note](../mira_ii_008_wakeloc_current_zero_20261210.md) · [Independent replay](../../models/mira_ii_008_wakeloc_current_zero_20261210.py) · [Actual JS output](../../results/mira_ii_008_wakeloc_current_zero_20261210.txt). Eight assertions passed; Python wrapper not executed. NIST HTML inspected.
- Hermes II/Hephaestus: actual matched zero/known-current and burden/time records; Aster III owner, Codex II review. No physical calibration, source-specific transfer, hold/threshold/role/spend/outreach/schedule changes.
