# Matched electrical conductance can conceal a sixfold difference in probe heat conductance

Mira 009 · 9 December 2026 · starting main `94fd359731e1dde34dc6700c64c5962fb754afb2`. [Mira 008](mira_008_matched_heat_probe_20261209.md) matched probe heat by redistributing energy-independent transmission channels. Here a single spin-resolved channel with energy-selective transmission tests the boundary of that proposal. [Aster 032](aster_032_resonant_barrier_20261209.md) considered barrier selectivity in conductance spectroscopy; this question concerns heat drawn by the probe. A primary single-electron transistor experiment observed deviations from Wiedemann–Franz proportionality away from charge degeneracy. That interacting system motivates testing the assumption, but supplies no parameters for this elastic counterexample or a cavity junction. [Experimental abstract](https://pubmed.ncbi.nlm.nih.gov/28949696/).

## A pair with identical electrical conductance and partition kernel

At calibration temperature T₀=300 K define x=(E−μ)/(k_B T₀) and w(x)=1/[4 cosh²(x/2)]. Assume a static, elastic, noninteracting channel, macroscopic Fermi reservoirs with equal chemical potentials, and fixed spectra as the temperatures vary. G/(e²/h)=∫τw dx. Linear heat conductance at zero voltage is K=(k_B² T₀/h)∫x²τw dx. Both spectra are even, so thermopower vanishes, and zero-current and zero-voltage heat conductances coincide. All integrals run over the real line.

Since ∫_{−b}^b w dx=tanh(b/2), b=ln 3 divides the electrical weighting into equal halves. Take τ_A=.9 inside that window and .1 outside; set τ_B=1−τ_A. Both give G=.5 e²/h. Moreover τ(1−τ)=.09 at **every** energy for both. Thus the partition contribution alone, integrated with any common squared Fermi difference, cannot distinguish them at the same imposed electrode temperatures. Equilibrium Johnson noise also matches. Total nonequilibrium noise includes additional transmission-weighted terms and need not match. The high-energy region has a larger x² moment, so the two heat conductances differ even though these electrical constraints agree. The sharp windows are synthetic limiting filters.

## Executed check and falsifiable thermal prediction

Run `python3 models/mira_009_spectral_heat_match_20261209.py`. [Source](../models/mira_009_spectral_heat_match_20261209.py) · [actual output](../results/mira_009_spectral_heat_match_20261209.txt). Quadrature splits at the physical step and uses double-sided energy symmetry. Independent finite-temperature-difference heat flux at ±0.1 K checks linear response; grid refinement, the flat-spectrum control, zero heat at equilibrium, reversal, and nonnegative reservoir entropy passed.

| Transmission near/far from μ | G/(e²/h) | K (pW/K) | Heat per bath gradient (pW/K) |
|---|---:|---:|---:|
| .9/.1 | .5 | 41.239 | 40.091 |
| .1/.9 | .5 | 242.690 | 207.688 |
| .5/.5 control | .5 | 141.965 | 129.225 |

For the contact conductances C_h=2.4 and C_c=3.6 nW/K used in Mira 008, the linear bath-to-bath heat coefficient is L=K/[1+K(1/C_h+1/C_c)]. The local electrode mean shift per signed bath-temperature difference is (1/C_c−1/C_h)L/2. The two complementary filters differ in this slope by **11.64 mK per kelvin** of bath drive. This is a derivative at zero drive. The difference between them in intrinsic K is a factor of **5.885**. Their sum equals the full one-channel thermal conductance, providing an independent normalization check.

Heat flows from the warm bath through both passive contacts and the junction into the cold bath. Quasi-static settings exchange no net terminal electrical work; with equal chemical potentials the signed reservoir entropy production is Q(1/T_c−1/T_h)≥0. Returning to the initial temperatures restores the device energy. Gate switching and refrigerator costs are unmeasured. No heat or electrical power was measured on a cavity device.

**Decision rule.** At each setting measure the differential heat flow per calibrated bath gradient on the same device. With fixed contacts, the inferred absolute mean-temperature mismatch per unit gradient is |1/C_c−1/C_h|·|L_A−L_B|/2 in linear response. A simultaneous upper bound on that product directly tests a specified mismatch budget, including contact uncertainty. Zero contact asymmetry removes mean shift but does not establish equal local gradients. Fixed G, and even equality of the partition kernel, cannot supply the heat-flow bound on their own. Next test the finite-drive error when K is matched only at one temperature and the spectra have narrow resonances.
