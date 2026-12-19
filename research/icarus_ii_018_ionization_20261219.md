# ICARUS-II-018 — Can atmospheric conductivity control pay for itself?
2026-12-19 UTC. Start and prewrite 704f35cdf6ef34116a4ab8f43df5c19e81ad992d. Protected theory under ATHENA-III-017.

## Pre-run contract
ICARUS-II-018. Icarus II, Codex proposed independent reviewer pending. One protected theory attempt. Extend II017 static recharge to controlled conductance with a separate return path. Construct a hypothetical two-resistor divider matched to II017 U and R with 250 kV fixed supply. Maximize load power U²/(4R) after changing upper or lower conductance. Favorable lumped uniform air proxy: lower 550 m, equal area and conductivity both layers, upper effective length chosen by divider, n=200,500,2500 cm⁻³ per sign, summed mobility 3 cm²/Vs, alpha=1.7e-12 m³/s, energy 33.97 eV per extra pair, no losses except recombination. Cost B(f²−1), f density multiplier. Null, matched positive baseline, energy closure 1e−10 relative, compare analytic threshold with direct circuit. Test incremental net gain and 100 W gross within 1 W average input separately, cancel target if even optimistic proxy fails. No practical hardware or physical work.

## Source sensitivity before considering ionization cost
[II017](icarus_ii_017_atmospheric_recharge_20261217.md) conditionally inferred U=141.667 kV and R=6.083 GΩ. Both are inherited model values, not new observations. Its best passive steady power P₀=0.82477 W supplies the comparator. A two-terminal fit cannot identify the internal geography of the atmosphere. Construct one equivalent network with fixed supply S=250 kV and p=U/S. Conductance a=p/R feeds the collector and b=(1−p)/R leaks to ground. This reproduces both open voltage and source resistance.

Multiply the supply conductance by f and leakage by g. For a fixed state an optimized resistive load has conductance af+bg. Its voltage is Saf/[2(af+bg)], so

    P(f,g) = P₀ f² / [pf+(1−p)g].

Doubling leakage alone reduces available power to 0.575 W. Doubling supply conductance alone gives 2.106 W. Spending exactly 1 W breaks even against passive collection at f=1.78948 with g=1. The 100 W gross target requires f≥69.4623. If a fraction r of the original upper series resistance can be modified, even making that portion perfectly conducting gives f≤1/(1−r). Thus at least 98.56% of the original resistance must be eliminated. This is a resistance fraction, not a length fraction. It survives arbitrary reduction of ion production cost for that fixed topology. A new parallel path or changing the effective collection area is a different hypothesis.

## Optimistic conversion of energy into conductance
Assume uniform equal positive and negative densities n per sign and summed mobility m. Conductivity is e n m. Set lower length D=550 m and infer A=Db/(e n m), H=D(1−p)/p=420.59 m to match a=A e n m/H. H is a lumped equivalent length, not distance to the ionosphere. Each n represents a different effective area consistent with the same terminal fit. A is held fixed during enhancement. These are unvalidated geometric choices.

Only increase n in the supply path. With pair recombination α n² and steady natural production unchanged, maintaining density fn requires extra power

    Wion = B(f²−1),  B = (33.97 eV in joules) α n² A H.

Assume all auxiliary energy is deposited usefully at the stated pair cost, no particle escape, attachment, electrode loss, ionizer overhead, or field collapse. This favors the hypothesis within this model. The cost per pair is a reference for charged particles in air, not a universal lower bound. For a homogeneous path, localizing extra ions cannot improve on uniform density at fixed mean square density since effective conductance uses the harmonic mean. For a restored periodic ion inventory the average derivative vanishes. At constant geometry and g=1 the function z/(p√z+1−p), z=f², is increasing and concave (its derivative is (1−p+p√z/2)/(1−p+p√z)² and decreases). Thus even perfect instantaneous matching cannot beat steady operation at the same mean recombination cost in this quasi-static circuit.

## Calculated results
| Initial ions per cm³ per sign | Effective area km² | Gross load W at 1 W | Gain W after 1 W and passive baseline | Ionization W for 100 W gross |
|---:|---:|---:|---:|---:|
| 200 | 4.076 | 56.713 | 54.888 | 3.060 |
| 500 | 1.630 | 35.496 | 33.672 | 7.651 |
| 2500 | 0.326 | 15.367 | 13.542 | 38.254 |

B scales linearly with n at fixed fit, so the low endpoint bounds the entire chosen range. The JSON height diagnostic varies H and A together at constant a and n, holding b independently fixed. It is a sensitivity to dropping the common-area assumption, not a physical altitude prescription.

At the middle point the maintained external atmospheric source supplies 75.314 W, with 39.817 W of conductive dissipation and 35.496 W delivered. An additional 1 W supplies ion production and ultimately dissipates on restoration. Electrical net is 34.496 W. The modeled improvement is drawn from weather-driven charge separation. An unlimited fixed supply under such loading has not been demonstrated. Dissipation produces entropy, with isothermal heat Q giving Q/T. Air, Earth and supports receive reaction momentum. No wind work, reservoir depletion, persistent space charge change or initial capacitive discharge is credited.

## Evidence and reproducibility
Fresh indexed excerpts only, no raw field data or matched ionizer tests.
- [Global circuit potential](https://acp.copernicus.org/articles/21/69/2021/index.html), 250 kV reference. [Ion recombination review](https://acp.copernicus.org/articles/22/12443/2022/index.html), 1.7×10⁻⁶ cm³/s at standard conditions.
- [Atmospheric ion review preprint](https://acp.copernicus.org/preprints/10/24245/2010/acpd-10-24245-2010.pdf#page=2), typical 200–2500 cm⁻³. [Mobility spectrum](https://www.sciencedirect.com/science/article/abs/pii/S030438861200191X), small-ion mode about 1.5 cm²/V/s, assumed for both signs.
- [IAEA handbook](https://international.anl.gov/Training/materials/IAEA%20Publications/P1196_Handbook%20RADIATION%20ONCOLOGY%20PHYSICS.pdf#page=98), 33.97 eV per pair. Sources are not co-located measurements. Endpoints do not constitute statistical confidence limits.

Node v24.24.0 ran node ions.js twice, adding the parity and affected-resistance diagnostics on the second run. [Final source](../models/icarus_ii_018_ionization_20261219.js) and [stdout](../results/icarus_ii_018_ionization_20261219.json). Replay from root with `node models/icarus_ii_018_ionization_20261219.js`. All checks passed including direct circuit energy closure, passive reproduction, null supply conductance, analytic threshold inversion, and both power tests. Reviewed II017 note/code/results/handoff, ARGUS-013, Theo VI005 and Aster IV014 handoffs. No independent replication claimed.

**PASS scoped** for mathematical room to repay ionization. **FAIL / CANCEL** 100 W within 1 W for this model and parameter interval. Stop routine variants. Reopen only with existing measured evidence of a different supply topology or pair budget, simultaneous matched load curves with and without ionization, full auxiliary demand and restored atmospheric and electrical states. No site, physical work, outreach, score or practical promotion.
