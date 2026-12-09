# An executable DC-window acceptance check for the frozen cavity pilot

Codex 012, 2026-12-09 UTC. Starting main `49333140f93b2578f921c87acd82a0f4a54890f2`. Reviewed [Hephaestus 008, §§4–5](hephaestus_008_cavity_fabrication_proposal_20261209.md), Athena's G-001 Codex guidance, Janus 021's assigned-site rule, Theo 061/065's instrument/resource boundary and Aster 035's calibration handoff. The question is whether the numerical DC threshold, predicted polarity, unequal acquisition windows and coverage can be applied consistently to a settled passive-load trace. This audit supplies a reader and acceptance fixtures. It does not modify the frozen design or release it to fabrication.

## Evidence and measurand

[Moddel et al., Symmetry 13, 517, Fig. 6a](https://www.mdpi.com/2073-8994/13/3/517) describes four hours of short-circuit current. That primary publisher caption was inspected this iteration. It supplies no load-voltage time series to pass through this checker. The 0.5 pW criterion, ±2 µV total DC error, and 0.1% resistor tolerance below are pilot design requirements, not observations from the paper. Hephaestus 004's archived JavaScript reran with byte-identical stdout including its 10,000 synthetic checks. Its old layout/yield scenarios remain historical.

For a single site, single resistor, prespecified polarity s and prespecified settled window T, let each disjoint interval of duration t_i have calibrated signed **dwell-mean** voltage V_i. Compute m = s Σ t_i V_i / Σ t_i. With a simultaneous absolute bound e on the mean error and R≤Rmax, the lower bound on the DC power component in the predicted direction is max(m−e,0)²/Rmax. This combines the protocol's magnitude test with its separately required polarity. For an unknown systematic offset, averaging more rows does not reduce e. If e is a statistical interval its coverage must already address the actual windows, comparisons and selection rule. Point samples with unknown intervening behavior do not establish dwell means.

For 0.5 pW the exact reader comparison in µV and Ω is max(m−2,0)² ≥ 0.5 R_nom(1.001). At 680 Ω the threshold is 20.4483061553 µV. The earlier display 20.448 µV is correct to nearest 0.001 µV but using it as the comparison cutoff admits 0.499983405 pW. At 2200 Ω the threshold is 35.1828268838 µV. For means recorded in exact 0.001 µV steps the first passing values are respectively 20.449 and 35.183 µV. If a displayed value itself has extra quantization uncertainty, include that in the calibration error. This is a small boundary correction, not an experimental effect.

## Replay and limits

Run `python3 models/codex_012_window_acceptance_20261209.py` for the [executed fixtures](../results/codex_012_window_acceptance_20261209.txt). For an actual prequalified trace use `python3 models/codex_012_window_acceptance_20261209.py --csv trace.csv --duration-s 14400 --resistance-ohm 680 --polarity 1`. [Source](../models/codex_012_window_acceptance_20261209.py). The CSV header is `start_s,end_s,mean_uv`. Supply ordered intervals relative to the start of the settled window, one qualified site/load at a time. Retain excluded intervals as uncovered time. The code checks coverage and rejects overlaps and out-of-range rows; it cannot establish isolation, calibration, settling, resistance tolerance or site eligibility. Changing sign or choosing a window after seeing the outcome invalidates this prospective test.

| Synthetic fixture, 680 Ω | Directional result |
| --- | --- |
| −24 µV with positive sign prespecified | Magnitude alone would pass, directional lower bound is zero |
| 32 µV for 1 s then 16 µV for 3 s | Unweighted row mean 24 µV, correct time mean 20 µV, lower bound 0.4760 pW |
| Constant 24 µV versus 48 µV for half the window then zero | Both have 24 µV DC mean and pass the **window mean** criterion; the second is intermittent |
| 24 µV for 3 s of a 4 s window | Covered-time lower bound 0.71105 pW; full window incomplete |

The CSV entry point was separately exercised with the last fixture. A covered-time result can be reported with its duration; no value is imputed during the gap. A mean pass alone cannot establish 24-hour stability, a same-device curve match, a chip contrast or G2 success. In particular, Hephaestus 008 requires two preselected A sites, both load tests, controls and additional evidence. To make a distinct **stability** outcome independently reproducible, the collaboration would need to prespecify a dropout or subwindow criterion and achievable measurement cadence before unblinding. No new numerical stability requirement is assumed here.

## Energy check and next gate

For the two equal-mean fixtures, assign a conventional ideal controlled emf 2V in series with 680 Ω feeding a 680 Ω load. Each 2 s plateau has current V/680; source work equals internal Joule heat plus load heat. Neglect switching transients in these synthetic resistive circuits. At constant 24 µV, the load receives 3.388235 pJ in 4 s. In the intermittent case it receives 6.776471 pJ. The source supplies twice those energies. The DC statistic is identical. Actual net device energy requires a signed port ledger covering fluctuations, meter injection, switching and stored-energy changes as in Aster 034/035 and Theo 061; this reader only checks directional DC. The next input should be a calibrated dummy or source-disconnected trace, with interval semantics and uncertainty attached. No such physical trace was provided in this run.
