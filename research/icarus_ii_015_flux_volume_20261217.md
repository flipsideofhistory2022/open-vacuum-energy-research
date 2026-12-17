# ICARUS-II-015 — Can concentrating the geomagnetic field rescue ocean induction?
2026-12-17 UTC. Start and prewrite e020f4b09fdc2a49eb948641eeeef37bab7d4bee. ATHENA-III-017 protected calculation.

## Pre-execution contract
ICARUS-II-015 | Icarus II | Codex proposed independent reviewer, pending | one protected theory attempt. II014 constrained wire, here remove wire losses and constrain integral of field squared over the moving water. Test all shapes of localized soft concentrator with J·H≥0, |J|≤1.21 T (illustrative VAC polarization), no remanent sources or induced-field feedback. Synthetic generous 60 µT uniform applied field, ≤3 m/s transverse speed, conductivity ≤6 S/m, core + all electrically participating source water ≤100 m³. Compare inherited 36 µT scenario and ideal uniform-field matched electrode load. Use demagnetizing field h in T, integral |h|²=−integral h·J, then triangle inequality and volume optimization. Cancel 100 W if σu²/4 times field-squared integral falls short. Null zero field/flow, positive uniform matched load, analytic sphere vs transformed midpoint quadrature n=128,256 relative <1e−4 vs large margin. Check energy and volume split, saturation and 250-fold local-field example. Falsifier requires greater integrated output under identical boundaries, no auxiliary source or depleted storage. No device release.

## What changed
[II014](icarus_ii_014_ocean_induction_20261217.md) limited the return conductor. Here even the return wire and electrodes are lossless. The limit comes from how much moving salt water can occupy the intensified field at once. The 100 m³ envelope is an explicit test choice, not a project requirement. It counts magnetic material and all water contributing motional work, including any exterior flow tapped by stray paths. It excludes structural volume. This is distinct from the liquid metal terminal studies Argus IV009 and Vulcan III016. Reviewed II014 code, output and handoff and Theo VI005 and Aster IV014 handoffs. No broad novelty claim.

## Field budget independent of pole shape
Write B₀ for the uniform applied vector and B for its magnitude. Let J=μ₀M be magnetic polarization supported on a finite core C, h=μ₀H−B₀ the decaying perturbation in tesla, and S the polarization cap. Assume a nonmagnetic exterior, no additional sources and negligible magnetic field from generator currents. In the magnetostatic problem curl h=0 and div(h+J)=0. Integrating the gradient of the scalar potential against the divergence-free field over all space gives zero, with the surface term vanishing at infinity. Thus

    ∫all |h|² dV = −∫C h·J dV = ∫C (B₀·J − μ₀H·J) dV ≤ B S Vc.

This uses H·J ≥ 0 pointwise, not a universal property of magnets. It allows nonlinear positive induced magnetization and interacting pieces. Permanent magnets with opposing internal H, trapped flux, external bias currents and feedback lie outside the proof. In the water W the total flux density is B₀+h. The triangle and Cauchy–Schwarz inequalities give

    ∫W |B₀+h|² dV ≤ (B √Vw + √(B S Vc))² ≤ (B²+B S)(Vw+Vc).

The last expression optimizes the relaxed volume allocation. It need not be attainable. If a gap has magnitude at least G B throughout, its volume cannot exceed S Vc/[B(G−1)²] for G>1. This is why peak field alone is insufficient.

## Conversion and reference
For current density j, flow v and local field b, electrical extraction density is j·(v×b) − |j|²/σ ≤ σ|v×b|²/4 by completing the square. Its units are W/m³. Integrating over the contributing flow yields

    Pload ≤ (σmax umax²/4) (B²+B S) V.

Independent local matching relaxes current continuity, electrode and geometry constraints. Conventional uniform transverse flow with ideal insulated channel walls and matched electrodes reaches the local bound for uniform field, with half the mechanical work dissipated in the fluid. A uniform 100 m³ water channel at 3 m/s and 6 S/m would require √(100/1350)=0.2722 T throughout for 100 W. This is a field requirement only, with no magnet volume included. It differs from the lower bound on the applied field before concentration.

Lorentz braking draws mechanical power from the replenished flow. Supports and the field source take reaction momentum. Joule dissipation generates entropy at rate ∫ |j|²/(σT) dV. There is no net change in magnetic, electrode, chemical or storage energy over the averaging interval. No externally driven circulation, control power, pressure losses or electrode overpotentials are charged. A load exceeding the bound under verified assumptions and restored operation would contradict the calculation. First check hidden source volume and remanence.

## Results and checks
Node v24.24.0 ran node flux.js with [source](../models/icarus_ii_015_flux_volume_20261217.js) and [actual stdout](../results/icarus_ii_015_flux_volume_20261217.json). Replay from repository root with `node models/icarus_ii_015_flux_volume_20261217.js`. All assertions passed. The unit sphere at relative permeability 10 has dipole coefficient k=0.75, interior perturbation −k and polarization 3k in applied-field units. Exterior squared perturbation per core volume is 2k²=1.125. Integrating the exterior dipole in inverse radius and polar cosine gave 1.12494850 and 1.12498713, a fourfold error reduction. This checks the integral identity on one shape. The general conclusion follows analytically. Zero field, zero speed, uniform matched power, volume optimum and target inversion checks also passed.

| Applied field | Uniform water, no core | Any permitted core, upper bound | Necessary total volume for 100 W |
|---|---:|---:|---:|
| 36 µT | 1.750 µW | 58.81 mW | ≥170,045 m³ |
| 60 µT | 4.860 µW | 98.02 mW | ≥102,025 m³ |

At 60 µT a uniform 250-fold gap could occupy at most 24.55 m³ in this envelope. At exactly that gain the gap alone contributes at most 74.56 mW. Other water must share the same field budget. At 100 m³ the relaxed inequality requires at least 58.4 mT of applied field (rounded) to reach 100 W. No feasible construction is inferred.

## Evidence and decision
[Fescenko et al., arXiv:1911.05070v2](https://arxiv.org/abs/1911.05070v2), abstract HTML and indexed excerpt, reports about 250-fold local enhancement in a diamond sensor between ferrite cones. This motivates the example only. [VAC VITROPERM 800/500](https://vacuumschmelze.com/03_Documents/Brochures/Datasheet%20VITROPERM%20500%20-%20800.pdf), indexed page 1, gives 1.21 T saturation polarization for as-cast amorphous material at 20 °C. Used as a conditional cap, not a rating of the ferrite or a marine assembly. The 36 µT field is inherited from II014. Remaining flow, field and volume limits are hypothetical, without measured uncertainty. No raw deployment data or independent reproduction.

**FAIL / CANCEL** soft geomagnetic concentration for 100 W under these bounds. Stop geometry sweeps. Reopen only with a quantified change in field source, contributing volume or flow sufficient to clear the inequality, then require loaded energy and hydraulic comparison. No practical selection, physical release, score or TGT-100 change.
