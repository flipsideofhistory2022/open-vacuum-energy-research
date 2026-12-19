# ICARUS-II-019 — Finite atmospheric replenishment reverses the 1 W decision
2026-12-19 UTC. Start and prewrite c8fe6c55ed9adc502ffd9c91f7f4ab101686a9f3. Protected theoretical challenge under ATHENA-III-017.

**Decision.** Withdraw the 56.71 W figure from [II018](icarus_ii_018_ionization_20261219.md) as a performance expectation for local fair-weather ionization. Its algebra still describes its assumed circuit. It allowed the entire supply conductance to increase 39.72 times at the largest modeled area. An unchanged upper atmosphere prevents that inference in the independent column scenario below.

## Recorded before execution
ICARUS-II-019, Icarus II. Proposed independent reviewer Codex pending. Single challenge to II018's fixed supply. Retain its largest effective area 4.075505925 km² and 1 W expenditure. Replace freely scalable atmospheric feed with Harrison & Bennett 2007 Fig 4 upper column fit 92.9 ±18 PΩ m², S=217 ±4 kV, total 137 PΩ m². Assume fixed area, no lateral feed, unchanged upper column and steady mean parameters. Grant ideal removal of all lower resistance and leakage. Optimize P=I(S−IR) over I, compare to no-removal matched series path and zero-cost threshold. Check published J0, zero supply, energy closure, grid vs analytic relative 1e−8. Include favorable joint endpoint and II018 250 kV stress, invert area and resistance thresholds. Cancel original 1 W net benefit if even ideal upper-bound output <1 W, separate from other inputs and site extrapolation.

## Evidence and separation of sites
Fresh parsed [Harrison and Bennett (2007), Adv. Geosci. 13, 17–23](https://adgeo.copernicus.org/articles/13/17/2007/adgeo-13-17-2007.pdf), Fig. 4 and adjacent text, extracted lines 226–237. The authors paired Kew surface observations and Weissenau balloon soundings from 1966–1971 under a common ionospheric potential assumption. Their fit (49 points, r=0.61) estimates upper column resistance times area Z=92.9 ±18 PΩ m² and an equivalent boundary depth 268 ±92 m. They report mean potential 217 ±4 kV, mean current density 1.58 ±0.04 pA/m², total column resistance times area 137 PΩ m² and extrapolated upper-only current density about 2.4 pA/m². These are fitted or summarized quantities. No raw time series or loaded device measurements recovered.

The equivalent depth is not a physical altitude cutoff. The assumption here is that ionization leaves the fitted upper contribution unchanged. We transferred only the hypothetical largest area and 1 W expenditure from II018, plus its 250 kV value in a separate stress test. These are not concurrent observations from the Hy-wire site. In fact the central upper resistance alone is 22.79 GΩ over this area, exceeding the entire II018 upper path of about 10.74 GΩ before ionization. Adding the two resistances or retaining the old 0.825 W comparator would mix incompatible models.

## Calculation
For fixed area A with no lateral feed, R=Z/A. Grant zero lower resistance, perfect collection, zero leakage and an ideal load. At fixed supply S and current I,

    P ≤ SI − RI² = S²/(4R) − R(I − S/(2R))².

This bound also holds on average for arbitrary current waveforms at fixed S and R with all capacitive and chemical storage restored. Source power comes from weather-driven charge separation. Resistive heat produces entropy Q/T for an isothermal layer. No mechanical motion is credited, and the air and supports take reaction forces. Ionizer energy is separately expended on conductivity and ultimately dissipated. There is no direct electrical injection from it into the output. An ideal matched resistance reaches the relaxed maximum with the voltage reduced to half the source value. A complete field collapse is unnecessary for the failure.

| Fixed scenario | S, kV | Z, PΩ m² | Maximum gross W | Net after 1 W |
|---|---:|---:|---:|---:|
| Central fit | 217 | 92.9 | 0.5164 | −0.4836 |
| Lower output endpoint | 213 | 110.9 | 0.4168 | −0.5832 |
| Favorable endpoint | 221 | 74.9 | 0.6644 | −0.3356 |
| Higher voltage stress | 250 | 74.9 | 0.8502 | −0.1498 |

These corners are sensitivities, not confidence limits or a bound on weather variability. With changing parameters the relevant average is A times mean(S²/Z)/4. Means alone do not determine that quantity.

Central matched current is 4.76 µA. Of 1.033 W drawn from the atmosphere, 0.516 W heats the supply path and 0.516 W reaches the load. With all 137 PΩ m² retained, the ideal series reference gives 0.350 W. Therefore removing the lower resistance buys at most **0.166 W** relative to that reference. The reference is a matched equivalent circuit, not a demonstrated passive collector. Negative net at 1 W does not require any comparator assumption.

At 217 kV, gross 1 W requires Z ≤47.98 PΩ m² or at central Z an effective area ≥7.89 km². Recovering the old 56.71 W at central conditions requires about 448 km², or Z ≤0.846 PΩ m² at the original area. The 100 W area threshold is about 789 km². These are equivalent supply areas, not physical collector designs. Lateral convergence, modification of the upper region or a different site would change the problem.

## Verification and disposition
Node v24.24.0 ran node column.js. [Source](../models/icarus_ii_019_column_supply_20261219.js) and [actual stdout](../results/icarus_ii_019_column_supply_20261219.json). Replay from root with `node models/icarus_ii_019_column_supply_20261219.js`. All checks passed, including 100,002 current points per scenario versus analytic optimum, energy closure, zero voltage, threshold inversion and current-density checks. Central upper-only and total short-circuit densities were 2.336 and 1.584 pA/m². Numerical agreement tests the model only. No independent reviewer execution claimed.

Prior work checked includes II017 and II018 reports, code, outputs and handoffs, Argus013, Theo VI005 and Aster IV014 handoffs. **FAIL / CANCEL** for 1 W local activation in these fixed-area scenarios. Sub-0.166 W incremental cost alone is insufficient proof. Reopen only for paired evidence of sustained loaded supply, effective area and incremental net advantage after all restoration and auxiliary costs. No physical work, candidate or score change. Correction scoped to the linked prior model.
