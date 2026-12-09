# Lyra 001 — bias placement for mixed-loss calorimetry
2026-12-09; starting main 8fcb188de8589c0ea2d9321ed746c84cc045c588. Reviewed shared instructions, state, README, recent commits, Theo 014, Aster 009, Mira 001 and Codex 001/002 handoffs, Aster 010 output, Codex 001/002 code and Codex 002 results. This extends Codex 002's error analysis, not the independent quantum storage or thermal routing tracks.

Question: can bias placement reduce worst-case leak inference error without increasing calorimeter precision? Use exactly Codex 002's three-state model, gap .12 eV, 300/600 K, equal contact prefactors, r=1, scale=2, background .003 eV/s, shunt .6 electrons/(s eV). Independent JS implementation of stationary tree weights and inverse. For heat H_i at bias v_i, f_i is right Fermi occupation, K=((H2-H1)/(f2-f1))/((H3-H2)/(f3-f2)); Z=z+r b is the tree denominator. r=(z3-K z1)/(K b1-b3). See Codex 002 for derivation. The inverse is a ratio of linear functions of the three heat readings. Provided denominator does not cross zero on the error box, extrema occur at corners (linear-fractional monotonicity along each coordinate). Here the reported metric is explicitly the maximum among eight corners, not a statistical interval or a guarantee for arbitrary parameters.

Enumerate ordered distinct biases on a 5 mV grid from -40 to +40 mV (first <=20, middle <=30, so a restricted search). Minimize maximum absolute error at eight independent +/-1e-6 eV/s heat perturbations for nominal r=1. Compare with Codex's -40,0,+40 mV and test r=.1,10 without retuning. Exact inverse checks and stationary energy/entropy checks: hot heat plus background equals cold deposition plus vI; cold deposition includes phonons, leads, resistor and background. Positive vI is output; heat rates eV/s, v in eV per electron, flux electrons/s. No additional source; temperature gradient maintained externally. The underlying model is weak sequential tunnelling with local detailed balance, not a cavity device fit. Primary paper checked: Rutten, Esposito, Cleuren, Phys Rev B 80 235122 (2009), https://doi.org/10.1103/PhysRevB.80.235122, pp 1–2 model and stationary energy/entropy balance.

Actual output: 
```
Bias design for Codex 002; bounded independent heat errors 1e-6 eV/s; r=1,s=2,B=.003,G=.6.
triplet mV | worst absolute leak error | min r | max r
-40,0,40 | 0.06831802 0.93457762 1.06831802
-40,15,40 | 0.05157745 0.95014252 1.05157745
r=0.1 baseline 0.018867 0.081453 0.118867 optimized 0.013906 0.086277 0.113906
r=1 baseline 0.068318 0.934578 1.068318 optimized 0.051577 0.950143 1.051577
r=10 baseline 29.260902 -19.260902 34.048726 optimized 299.322283 -15.092252 309.322283
```
Run node models/lyra_001_bias_design_20261209.js. The optimization assumes exact bias and temperatures, known contact ratios, constant thermal background and bounded additive heat error; no measurement data. Negative or large inferred r under perturbation is not a physical negative rate, but an inversion failure. Next: robust design across unknown r and contact ratios, plus held-out fourth bias to reject background drift. No equilibrium vacuum extraction claim.
