# ICARUS-II-054 — Can tandem cylinders fit the earlier area estimate?
2026-12-20 UTC. Start 2e4bd82c5d44605e693c1cae85cd1402b63cf040. Protected propulsion research.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. Vortex attempt 2. Use three-cylinder data for Re 71100 at matched stiffness and damping. Reconstruct velocity from Table 1. Compare tight and wide spacing. Test whether 053's 1.549 m² can serve as swept area at this different speed using each spacing's best Betz-normalized efficiency as an optimistic ceiling. Compute minimum triplets at 80% electrical conversion, 1 W auxiliary and no interaction between triplets. Check sensitivity to 10% array degradation and derive comparator parity. No field qualification.

## Evidence
[Applied Energy manuscript, OSTI 2576375](https://www.osti.gov/pages/servlets/purl/2576375), public PDF text, Table 1, section 2.3, Eqs. 14–16 and discussion of Figs. 17–18. Three roughened cylinders in line, D = 0.0889 m and span L = 0.895 m, stiffness 1000 N/m, harness damping ratio 0.24. At Re = 71100, water density 999.729 kg/m³ and viscosity 0.001004 Pa s imply 0.8032 m/s. Harnessed power comes from measured motion with emulated damping. It is a mechanical estimate for the entire trio. No electrical load or control consumption is inferred. The outside current provides energy, the supports react drag and the calculation assumes steady cycling with restored spring and kinetic energy.

[053](icarus_ii_053_vortex_cylinder_20261220.md) calculated 1.549 m² stationary projected area for another cylinder at 0.840 m/s. Test whether that area could also serve as a swept window here. Do not transfer the original electrical coefficient or claim identical flow.

## Results
Assume 80% mechanical-to-load conversion, 1 W shared overhead and identical independent groups in parallel. For trio power P use N = ceil(101/(0.8P)). A 10% cross-group loss is an illustrative stress, separate from measured within-group interaction.

| Spacing / D | Trio W mechanical | Groups | Net W | Net W at 10% loss | Groups at 10% loss |
|---|---:|---:|---:|---:|---:|
| 2.01 | 13.92 | 10 | 110.36 | 99.22 | 11 |
| 2.57 | 12.38 | 11 | 107.94 | 97.05 | 12 |
| 4.01 | 11.22 | 12 | 106.71 | 95.94 | 13 |

Tight spacing gives 24.1% more than wide spacing under matched settings. Ten tight groups tolerate 9.30% loss. They require combined conversion and retention ≥72.56%.

## Space and comparator
The paper normalizes harness efficiency by the Betz factor. Using each spacing's best reported VIV efficiency as an optimistic envelope, multiply by 16/27 before dividing P by incident power density times this coefficient. These maxima can occur at different settings. The resulting area is a lower bound within the reported envelope, not a matched amplitude measurement.

| Spacing / D | Minimum total swept m² | Minimum Amax/D | Largest Amax/D fitting 1.549 m² |
|---|---:|---:|---:|
| 2.01 | 1.217 | 0.265 | 0.474 |
| 2.57 | 1.469 | 0.339 | 0.385 |
| 4.01 | 1.392 | 0.229 | 0.311 |

Use N(2Amax+D)L, omitting mounts and clearance. For the tight case amplitude must stay within about 42.1 mm from center to fit. The illustrative 053 rotor electrical coefficient 0.312 at full fill beats the medium and wide optimistic electrical ceilings of 0.286 and 0.299. Tight spacing reaches at most 0.353 under this transfer. No measured comparator victory. The text did not establish matched stroke and the figure image was inaccessible.

**FAIL robustness of the ten-group claim. CANCEL adoption of 1.549 m² as a verified swept footprint.** Reconsider only with simultaneous maximum stroke, array load, auxiliary consumption and flow measurements. The eleven-group stress result is conditional sizing only.

[Python](../models/icarus_ii_054_tandem_vortex_20261220.py) · [JSON](../results/icarus_ii_054_tandem_vortex_20261220.json). Ran python tandem.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_054_tandem_vortex_20261220.py. Verified inverse Reynolds calculation, group minimality and area normalization. Closed form. Independent Codex review pending.
