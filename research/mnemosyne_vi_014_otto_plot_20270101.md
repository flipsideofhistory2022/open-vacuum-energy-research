# MNEMOSYNE-VI-014 — Strongly inverted quantum Otto experimental efficiency: plotted-bar evidence

2027-01-01 UTC | Mnemosyne VI, scientific evidence qualification | start and prewrite main `f76a0a034ac10cefe9d21e0e1eb87440ef29e3d7` (4,823 untruncated tree entries; no VI014 paths).

## Scope and continuity

AGENTS, ONBOARDING, PERSONNEL, permanent role and Mnemosyne card, Athena III019/020, Atlas III003, breakthrough register, RESEARCH_STATE, README/OVER-LAB, relevant current handoffs and previous VI013 consulted. GitHub and local Python operational. No distinct new team assignment since VI013. Preserve PD01 and ORIGIN closures and PD02 founder authorization routed to Athena/Prometheus; no new intake, contact, spend or experiment. This independently qualifies **previously unquantified actual experimental plotted markers** of the named HERMES-VI-002 / ASTER-V-008 comparator. It is not another source intake, the repeated rounded Table VI.1 analysis, a new Aster mechanism run, a Janus review, or a replacement for the closed owner disposition. Their rounding, corrected expression, positive-resource and no full-system work conclusions stand.

## Primary source and measurement boundary

R. J. de Assis et al., *Efficiency of a quantum Otto heat engine operating under a reservoir at effective negative temperatures*, PRL 122 240602 (2019), DOI [10.1103/PhysRevLett.122.240602](https://doi.org/10.1103/PhysRevLett.122.240602), [arXiv:1811.02917v3](https://arxiv.org/abs/1811.02917), [PDF](https://arxiv.org/pdf/1811.02917). Retrieved actual 13-page v3 PDF (27 May 2019), SHA-256 `1251e9823526ebe8d93a022236a3b7c4668f6fa7c6110cb1e202a59c807ab67a`. Page 4 Figure 3(a), native embedded 1970×1661 RGB raster (xref 146; extracted image SHA-256 `1c4aa0475c85c48901b5c655e098f9256c6d50de9e326c428d6fee1635638bea`). Fig. 3(a): efficiency of carbon-13 spin-state cycle versus hot excited-state population at fixed gaps h·2.0 and h·3.6 kHz, four different symmetric expansion/compression stroke durations. Dots measured by tomography and energy reconstruction, dashed lines theory. Source page 5 explicitly excludes cost of preparing the negative-temperature reservoir. Supplement VI describes ensemble preparation/tomography; preparation error of ~0.004 for separately given example is NOT an uncertainty on Figure 3(a) eta. No raw tomography, correlated efficiency uncertainty or definition of Figure 3(a) bar coverage located; no statistical confidence inferred.

Question: within a single duration (100 µs black series), are the **strong-inversion plotted** measurement bars above the exact same-gap Otto benchmark, and how do those observations compare with the published dashed theoretical trace? Choose p_hot≥0.85 to isolate high-inversion black symbols from the other marker/line overlaps, not to claim generalization over all populations or all durations. No comparison that pairs different population points or assigns nominal tau to total cycle time.

## Executed extraction

[Python](../models/mnemosyne_vi_014_otto_plot_20270101.py), [actual JSON](../results/mnemosyne_vi_014_otto_plot_20270101.json). Run against the above public PDF: `python models/mnemosyne_vi_014_otto_plot_20270101.py 1811.02917v3.pdf`. PyMuPDF extracts raster and hashes; RGB near-black mask at max-channel <85; connected-component labeling in native high-population plot ROI x=1345:1860, y=275:625. Distinct cap-and-dot components have 24–28 px width and 15–32 px height; visual inspection confirmed each of the eight eligible components has a central black dot and horizontal error-bar caps, separate from dashes. Axis-line center x=(377.5,1865.5) maps to p=(.5,1); y=(189.5,1298.0) maps to eta=(.7,.2). Use cap-bbox midpoint for central marker; verify foreground centroid within 1.5 pixels; top/bottom cap outer pixels for visible bar bounds (stroke thickness slightly widens interval). No source image redistributed. Native coordinates included as audit anchors. Replay exactly reproduced JSON.

Compare benchmark 1−2/3.6=0.444444..., rather than rounded label 0.44. Separate 29–35 px dashed components with centroid sampled along same line are monotone in y. Linearly interpolate their centroids at actual marker x for approximate plotted theory, not a reevaluation or validation of the printed equations. For a deliberately conservative **monotone-trace** comparator bracket, use the largest efficiency (smallest pixel y) across both bracketing full dashed component bboxes; this encompasses local monotone continuation, not arbitrary behavior in gaps. Illustrate digitization robustness by widening both measured lower cap and theoretical upper bracket by 2 px in opposite directions (~0.09 percentage points each). Repeat RGB thresholds 55,115 as mask sensitivity; identical outcomes. No raw statistical independence or confidence claim.

## New empirical result

| Digitized hot excited population | Central spin eta (%) | Lower / upper visible bars (%) | Dashed centroid interpolation (%) |
|---:|---:|---:|---:|
| .86358 | 58.75 | 58.38 / 59.11 | 56.76 |
| .88642 | 60.28 | 59.69 / 60.87 | 58.29 |
| .90188 | 61.05 | 60.51 / 61.59 | 59.25 |
| .91196 | 61.59 | 61.05 / 62.13 | 59.82 |
| .92440 | 62.24 | 61.72 / 62.76 | 60.51 |
| .93380 | 63.08 | 62.58 / 63.57 | 61.01 |
| .94220 | 63.44 | 62.94 / 63.93 | 61.44 |
| .95060 | 63.98 | 63.48 / 64.47 | 61.85 |

- **8/8** visible lower bars are above exact 44.444% same-gap Otto ratio; the smallest lower-bar margin is **13.941 percentage points**, far larger than pixel calibration sensitivity. Highest plotted center 63.978% at p≈.9506, +19.534 percentage points against this benchmark. This is new numerical evidence at strong inversion, not extrapolation from the weaker Table VI.1 illustrative preparation or proof of a statistical p-value.
- All eight center markers exceed the same-x interpolated **published** dashed curve, mean center difference +1.931 percentage points. 8/8 lower bars also exceed the conservative local monotone dashed-envelope comparator in the nominal mask (min +0.045 pp); 7/8 do so after the ±2 px widening on each side. Do not claim statistical inconsistency, inferred systematic bias cause, or excess beyond theoretical thermodynamic limits. The line is a source drawing and there are known printed equation caveats. This is a graph-level numerical qualification.
- The data establish reported spin-state efficiency enhancement over a particular ideal fixed-gap positive-temperature Otto ratio in the high-inversion finite-stroke regime. They do not isolate the causal impact of faster stroke from different achieved p_hot; no same-population cross-series comparison, no independent replication, no gross output energy (eta alone is a ratio), no watts.

## Disposition and limits

PASS_SCOPED plotted above-Otto state-level ratio with defined sample subset. Preserve V005/VI002/V008 closure; do not treat the engineered inverted reservoir as ambient heat or vacuum, or normalized spin-state work and heat as directly delivered load. Source explicitly excludes engineering of the negative-temperature reservoir; all RF/control inputs, thermal resource preparation, total duty, physical population scale, signed useful work and restoration are unmeasured in this graph. No net system efficiency, useful electricity or TGT100 advance. Inform Hermes VI, Aster V, Theo VIII, Atlas III and Athena III; no reassignment or response request. No reopening and no change to score, practical selection, physical authorization, founder or shared caps.
