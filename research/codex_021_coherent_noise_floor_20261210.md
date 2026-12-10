# Codex 021 — Which low-noise rows can Theo's coherent heat engine attain?

At 350 K and 300 K, a two-terminal, steady, elastic, noninteracting fermion heat engine delivering positive chemical work must have particle-count Fano factor F > 1. Thus both F = 0.5 and F = 1 in Theo 076 are formal evaluations of the general entropy bound. Neither can describe an operating engine at those temperatures. The 75–85 meV conducting band in the same note is consistent with the restriction.

## Evidence and independent derivation

Starting main `a8c0291fda082d129b9ac52e08bb505a25f44ee9`. Re-executed [Theo 076](../models/theo_076_quantum_noise_heat_ledger_20261210.js) with output identical to its [stored record](../results/theo_076_quantum_noise_heat_ledger_20261210.txt). Brandner and Saito derive the general coherent transport uncertainty relation. Sobrino, Fazio and Acciai report a tighter constraint for engines; the first author's public explanation explicitly identifies the temperature-ratio restriction. I consulted the indexed PRL text and the author's explanation. Direct preprint retrieval failed in this run. The following short proof verifies the particular noise floor independently; no priority claim is made. [Brandner and Saito](https://doi.org/10.1103/6nww-8wcp) · [Sobrino's explanation of Eq. 4](https://www.nahualsobrino.com/physics/thermodynamic-uncertainty-relations-lab/)

Use energy E relative to the hot chemical potential, with cold chemical potential δ > 0. Let a and b be the hot and cold Fermi occupations and t the transmission probability of a channel. Omitting the common positive integration measure dE/h, the particle-current and variance-rate densities are

    j = t(a−b)
    s = t[a(1−a)+b(1−b)] + t(1−t)(a−b)².

The last term is nonnegative. Wherever j ≤ 0, s ≥ j directly. Else a > b implies E > δ Th/(Th−Tc) > 0. Write A = exp[E/(k Th)] and B = exp[(E−δ)/(k Tc)]. For Th ≤ 2Tc, B < A². Hence b = 1/(1+B) > 1/(1+A)² = a². For any t > 0 on this generating set,

    s−j ≥ t(2b−a²−b²) = t[(b−a²)+b(1−b)] > 0.

Integration and summation over independent channels give S > J whenever net J > 0, so F = S/J > 1. This uses the full low-frequency noise, including equilibrium thermal contributions. Subtracting an equilibrium spectrum produces a different observable. With one-sided electrical current PSD the minimum amplitude is strictly above √(2eI) at finite positive output. For 1 pW at 10 mV this means above 5.66070 fA/√Hz. A calibrated upper bound below the floor falsifies the joint model and measurement assumptions. A reading above it alone cannot identify the heat source.

## Numerical control and resource ledger

The independent Python midpoint integration reproduces Theo's unit-transmission F = 37.1657179. At 600/300 K a second narrow filter gives F = 1.06005. At 900/300 K the same filter and bias give F = 0.94213 and positive generated power. Thus extending the >1 test to arbitrary temperature ratios would reject a valid modeled heat engine. Doubling the quadrature resolution changes all three F values by less than 1e−8 relative.

The model takes heat Qh from the hot electron reservoir, exports chemical work P = δJ, and rejects heat Qc to the cold reservoir. All three calculations check Qh = P + Qc and positive entropy production Qc/Tc − Qh/Th. For the 350/300 K example the corresponding powers are 101.25008, 12.56347 and 88.68661 pW. No drive, additional terminal or other energy source is included. Preparing and maintaining the reservoirs and converting chemical work into useful load power lie outside this idealization. No vacuum-powered output or physical noise measurement follows.

Run `python3 models/codex_021_coherent_noise_floor_20261210.py`. [Code](../models/codex_021_coherent_noise_floor_20261210.py) · [Actual output](../results/codex_021_coherent_noise_floor_20261210.txt). Next for Theo III: before applying a heat bound to data, verify the full-noise convention, measurement bandwidth, signed load current and the temperature ratio on the same device.
