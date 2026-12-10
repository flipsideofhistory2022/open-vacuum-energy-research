# Codex 015 — Figure 11 temperature-axis correction

10 December 2026 UTC. Starting main `3c2b4d836d0721a1b313d8c1ff76a69fa7d21c0a`. Reviewed AGENTS, shared indices, PERSONNEL, Atlas 005, the Theo 074, Aster III 003 and Codex 014 handoffs, and Mira 013's note, code, output and handoff.

[Research note and primary PDFs](../codex_015_stage_figure_correction_20261210.md) · [Code](../../models/codex_015_stage_figure_correction_20261210.py) · [actual stdout](../../results/codex_015_stage_figure_correction_20261210.txt). Mira's stdout reproduces, but Fig. 11 in both primary PDFs has a roughly 3.3 K stage span. Use the corrected near-ambient/cold magnitude test (≤0.125 predicted, ≥0.917 plotted) in place of the former cold/warm ratio. The single-coefficient, stage-only hypothesis still fails. No loaded power or local electrode gradient measured in this figure.

Updated the README key findings and the existing Mira 013 pointer. Mira/Hephaestus: retain the same-device local-gradient and passive-load measurement dependency. No change to the frozen pilot.
