# ICARUS-II-012 — How many diffraction orders can compete with a tilted mirror?
2026-12-17 UTC. Start 3d574e81ead0ca2d176b820bd3679b06fed35671. Protected fundamental calculation under ATHENA-III-017.

## Recorded before execution
ICARUS-II-012, Icarus II, proposed independent reviewer Codex (pending), 1 attempt. Distinct from II011 temporal interference, II005 recycling and Theo VI005 vacuum scattering. Test whether a fixed sun-facing grating with permitted favorable orders 1 through N can beat a steerable specular mirror per equal physical area in transverse force. Cancel all N whose global upper bound fails, retain only a conditional theoretical possibility above threshold. Ideal collimated Planck spectrum, T=5778 K illustrative, stationary instantaneous rest frame, no absorption, full incident energy escapes, source supplies momentum, no stored change or control work. Dimensionless x=hc/(λkT), q=hc/(period kT), best transverse fraction min(N,floor(x/q))*q/x. Integrate via positive series and monotonic interval bounds over all q. Refine grid 0.0004 to 0.0002 on [.01,30], target envelope width <0.001, allow 1e-10 floating slack. Null N=0, positive monochromatic near grazing, mirror optimum 4/(3√3), direct quadrature control. Falsifier is larger integrated transverse force under matching conditions. No hardware prediction.

## Comparison and derivation
Define η = c |F_side|/(I A), with I the irradiance normal to the beam and A the physical sheet area. This is a momentum coefficient. A flat perfect mirror at normal tilt α intercepts I A cos α and transfers twice the normal photon momentum. Hence η = 2 cos²α sin α, maximized at sin α = 1/√3, giving 0.76980036. Subdividing or time sharing independent single-bounce mirror facets cannot improve that area-weighted maximum. At equal intercepted power instead, a 45° mirror already reaches c |F_side|/P = 1, the passive photon limit. The area constraint matters. No claim against arbitrary refractive optics, orbits or mission objectives with radial constraints.

Assume a single period Λ in vacuum, normal incidence, elastic scattering and only orders of absolute index ≤ N carrying outgoing power. Each order m carries signed lateral momentum per joule m λ/(Λ c). Reflected and transmitted waves have the same lateral rule. Allocate all power at each wavelength to the largest available positive m. This maximizes a convex combination and relaxes material realizability. The sail recoils oppositely. At wavelengths above Λ only the zero order remains. N counts the maximum index, not an arbitrary number of selected channels.

For Planck weight x³/[(exp x−1)D], D=π⁴/15, write min(N,floor(x/q)) as the sum of indicators x≥mq for m=1…N. Then

    η_best(q,N) = q Σ H(mq) / D
    H(z) = ∫ from z to ∞ x²/(exp x−1) dx
         = Σ from k=1 to ∞ exp(−kz) (z²/k + 2z/k² + 2/k³).

The optimum over periods is independent of blackbody temperature. Periods scale inversely with T. Constants in the source use SI definitions. For q in [a,b] use b Σ H(ma)/D as an upper bound by monotonicity. For q below .01 use H(0)=2ζ(3)<3. Above 30 use N q (q²+2q+2) exp(−q)/[(1−exp(−q))D], decreasing there. Truncation after kz≤45 contributes less than 1e-10 to η. For z≤45 each omitted polynomial is at most 2117 and the geometric tail starts below exp(−45) with ratio at most exp(−.01). Even multiplying by 300/D stays within tolerance. For z>45 use the decreasing full exponential bound starting at 45. Floating slack is numerical, without directed interval rounding.

## Numerical decision
Node v24.24.0 ran `node sail.js` with [source](../models/icarus_ii_012_sail_orders_20261217.js) and [stdout](../results/icarus_ii_012_sail_orders_20261217.json). Replay from root with `node models/icarus_ii_012_sail_orders_20261217.js`. All checks passed, including both meshes, null, monochromatic control, mirror and midpoint integration of individual spectral bands to x=50 at each selected period. No independent replay or physical validation.

| Maximum index | Best sampled period at 5778 K (µm) | Relaxed optimum bracket, rounded outward |
|---|---:|---:|
| 1 | 1.150 | 0.43877–0.43882 |
| 4 | 2.286 | 0.74313–0.74328 |
| 5 | 2.637 | 0.78023–0.78040 |
| 6 | 2.979 | 0.80740–0.80760 |

FAIL / CANCEL through index 4 at any period. PASS only for mathematical room at index 5. Even at its upper bound the relative force advantage is ≤1.377%. Diverting 1.36% uniformly to zero order erases it (1−η_mirror/η_upper = 0.013582 rounded). Independently, total vehicle mass ≥1.01377 times the mirror vehicle erases the acceleration advantage. In general require retained lateral fraction × η_best > η_mirror × mass ratio. At index 6 the corresponding uniform loss ceiling is 4.681%. These are derived limits, with no measured efficiencies assumed.

At rest incident and escaping energy match. For each order axial momentum transferred per joule is (1−s cos θ)/c where s is +1 for transmission and −1 for reflection and θ is acute or grazing. Source and departing radiation balance craft momentum. Ideal reversible routing needs no memory erasure, heat, switching or replenished onboard store. No electrical output. Motion requires Doppler accounting for mechanical work. Reversing the impulse requires an external exchange. Absorption, thermal re-emission, finite solar disk, structural loading, polarization, attitude and actual mass remain outside this bound.

**Operational decision** — End the ideal calculation. CANCEL routine follow-up after a bounded evidence search. The additional indexed [JBIS p. 17 excerpt](https://bis-space.com/membership/jbis/2018/JBIS-v71-no04-April-2018-r9eelv.pdf#page=17) assumed an ideal first order at 20° incidence. The returned sources did not establish a paired dataset. Reopen for index ≥5 only with order-resolved broadband power for both polarizations and compatible mass. Compare signed, spectrum-weighted lateral momentum per total mass. Stop if no usable data or no positive matched margin. A measured coefficient above the stated ceiling at fixed N would demand checking higher orders, off-normal incidence and uncounted output first. No physical release, promotion or score change.

## Provenance
[Swartzlander, arXiv:2206.10052v1](https://arxiv.org/abs/2206.10052v1), 21 June 2022, abstract HTML lines 8–25 accessed via unversioned record with one version. It predicts an idealized sawtooth sail advantage. No paper coefficients used. [Swakshar et al., DOI 10.1364/OE.473004](https://pubmed.ncbi.nlm.nih.gov/36522934/), indexed PubMed abstract, predicts reflection losses for p polarization at 2 µm period and index 3.5. Neither supplies experimental input here. The index cutoff calculation is our derivation, without a novelty claim. Prior [II011](icarus_ii_011_pulse_centroid_20261217.md) and its code/output motivated full-port accounting. Theo VI005 and Aster IV014 handoffs concern different resources. No matching sail or grating filenames in the untruncated starting tree.
