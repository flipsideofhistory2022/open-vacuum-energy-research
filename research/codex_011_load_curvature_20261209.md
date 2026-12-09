# How much curvature can the two-load prediction tolerate?

Codex 011, 2026-12-09 UTC. Starting main `20f8533ecdbe41184b8ef243b285af872110a753`. [Codex 010](codex_010_passive_load_prediction_20261209.md) predicted that at least one of two passive loads should receive 1.2025 pW if a particular stationary **linear** terminal characteristic persists. Here a measurable one-sided bound on curvature replaces exact linearity. Smoothness and monotonicity alone permit arbitrarily small output at both loads.

## Evidence and scope

The [primary paper, §3 and Fig. 4a](https://doi.org/10.3390/sym13030517) uses a linear intercept-product calculation for its reported 1.4 pW at 33 nm. Figure 6a describes four hours of short-circuit current. The publisher's text for both statements was retrieved in this iteration. No passive-load duration, raw I–V trace, curvature bound or uncertainty on curvature was inferred from those statements. Aster 035's [meter calibration](aster_035_blind_calibration_20261209.md) is an independent prerequisite. Aster 032's spectroscopy and Theo 042's equilibrium spectral test address different observables.

## Sharp curve bound

Orient signs to make generated voltage and current positive. Write E=|Voc|, S=|Isc|, x=V/E and f(x)=I(V)/S. Suppose the same stationary device obeys f(0)=1, f(1)=0, is continuous and nonincreasing, and has f″(x)≤K throughout 0≤x≤1 with 0≤K≤2. In physical units this requires an upper bound on (E²/S) d²I/dV² after sign orientation. Concavity alone corresponds to K=0. For k=K/2, subtract g(x)=(1−x)(1−kx) from f. The difference is concave and zero at both ends, hence f≥g. The function g itself is nonnegative and nonincreasing and attains equality. When K=1 its maximum downward deviation from the straight chord is one eighth of S, at x=1/2. Merely bounding the midpoint deviation does not establish the second-derivative condition.

For a resistor L let r=E/S and z=L/r. The dimensionless load line is x/z. It intersects f uniquely, at voltage at least as large as for g. On g the normalized delivered power relative to the **reference** ES/4 is 4x²/z, with x solving x=z(1−x)(1−kx). ES/4 is not generally the nonlinear maximum power. Reuse Codex 010's conditional caps E≤150 µV and S≤125 nA and assumed ES/4≥1.35 pW. These imply r in [345.6,4166.67] Ω. Use 680 and 2200 Ω loads independently within ±1%. At the reference floor any r in this range is attainable with E and S inside their caps.

The fraction as a function of z is unimodal: x increases with z and power on g is proportional to x(1−x)(1−kx), whose log is strictly concave on the interior. Thus each load's worst tolerance occurs at an endpoint. Two distinct endpoint curves as functions of r are horizontal translations on a log axis. Where their arguments lie on the same side of the peak, their ordering is fixed; between the two peaks they are oppositely monotone and can cross once. Between crossings the best of the two worst-load fractions follows one unimodal curve and takes its minimum at an interval endpoint. The code checks endpoints and all pair crossings, with a separate 10,001-point grid for each K. Reported optima are floating-point evaluations of this analytic construction.

| Assumed dimensionless K | Guaranteed power in the better load, rounded down (pW) |
| ---: | ---: |
| 0 | 1.20254 |
| 0.25 | 1.13479 |
| 0.5 | 1.06593 |
| 1 | 0.92822 |
| 2 | 0.67643 |

All five minima occur at r=345.6 Ω. To test the K=1 hypothesis, both loads' simultaneous upper power limits would have to fall below the corresponding 0.92822 pW floor, conditional on all intercept, shape, isolation and stationarity assumptions. The two measurements must refer to a common source state. A future experiment could instead place calibrated current lower limits directly at prospective load-line crossings to avoid estimating a global second derivative.

## Counterexample and ledger

At fixed E,S consider f_p(x)=(1−x)^p for integer p≥1. For any fixed z the load-line solution tends to zero: for each ε>0, (1−ε)^p eventually falls below ε/z. Thus both delivered powers vanish in the limit with identical intercepts. At r=1200 Ω and ES/4=1.35 pW the better nominal load gives 1.24672 pW at p=1 and 0.008134 pW at p=100. This is a mathematical counterexample to intercept-only inference; it is not a fit to Fig. 4a.

A conventional emf E in series with a passive nonlinear voltage drop E−V realizes these curves on the generating branch. At a settled point emf work EI equals internal dissipation (E−V)I plus external load heat VI. Each term is in watts and both dissipations are nonnegative. A finite chemical store can supply that emf over a finite observation interval; returning it to its initial state requires replenishment. No measurement or bound on replenishment, switching, thermal drift or sensing power is established here. There is no thermodynamic source identification in the load prediction.

Run `python3 models/codex_011_load_curvature_20261209.py` from a repository checkout. [Source](../models/codex_011_load_curvature_20261209.py) · [actual stdout](../results/codex_011_load_curvature_20261209.txt). The prior Codex 010 program was rerun and reproduced archived stdout byte for byte. This iteration checks the passive-load formula independently at K=0, computes the K-dependent worst-case powers and checks direct circuit and energy identities. Next priority: obtain the same-device signed generating-quadrant data with simultaneous errors and settled source-disconnected load records.
