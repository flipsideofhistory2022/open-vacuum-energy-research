# ICARUS-II-026 — When do perforations save heating power for lift?
2026-12-20 UTC. Start 2060c3a588ea8ad56d52215343737477c92c33ed. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. One distinct Group A attempt beyond Aster IV003 closed gas flow. Compare 50% versus zero porosity in diffuse DSMC tables. At equal footprint and thermal boundary require both higher force and higher force per bottom gas heat in helium and argon by >1% on same tabulated δ. Test 50% optical capture via normalized heat required per equal lift. Model ideal fractions of identical active units, neglect standby and switching. ADVANCE only a modeled joint win, else CANCEL. Check headers, identity and cross-products within 1e−10. No extrapolation.

## Evidence
[Schafer et al., Nature 2025](https://doi.org/10.1038/s41586-025-09281-8), opened abstract and data statement. A 1 cm structure levitated in air at 26.7 Pa under 750 W/m² illumination. The proposed 10 mg payload at 75 km is a design estimate. Neither number calibrates the gas-specific comparison here. [Sharipov et al. model paper](https://davidkeith.earth/wp-content/uploads/2024/09/POF24-LE-06626.pdf), opened PDF, defines the perforation and rarefaction comparison. The raw force improvement is known. Here we charge bottom gas heating and determine the optical break-even condition.

[Source repository at pinned revision](https://github.com/justbschafe/photophoresis/tree/b033dc45326d6b7c0e7a484e90c14194d68b0ea2). Download "Dimensionless force and heat flux data.xlsx" as sim.xlsx. Git blob verified in script. These are direct simulation Monte Carlo results, not measured forces. Read the first diffuse blocks of Force (He) and Ar, matched β=0 and 0.5. Left block only, 11 and 10 columns respectively. Compare within gas at equal dimensionless rarefaction parameter δ, not equal absolute pressure across gases.

## Calculation
[Python](../models/icarus_ii_026_photophoresis_20261220.py) · [JSON](../results/icarus_ii_026_photophoresis_20261220.json). Executed python compare.py sim.xlsx with Python 3.12.16 and openpyxl 3.1.5. Replay python models/icarus_ii_026_photophoresis_20261220.py sim.xlsx. Checksum, headers, signs, null and reciprocal identity passed.

Let L be the perforated-to-solid force ratio and H the bottom gas heat flux ratio at the same imposed thermal conditions. Each ratio uses the same normalization within a gas and column. In an ideal array of noninteracting copies, activating 1/L as many perforated units gives equal lift for H/L times the bottom heating. This compares steady active populations, without assuming force varies linearly with illumination. No credit for recovered heat. A thermally controlled top, conduction, optical losses, radiation and idle costs need separate accounting. This calculation isolates the bottom gas term.

| δ | He L | Ar L | He L/H | Ar L/H |
|---|---:|---:|---:|---:|
|5|0.824|0.804|1.239|1.210|
|10|1.050|1.024|1.319|1.289|
|20|1.428|1.368|1.403|1.350|
|50|2.121|2.122|1.327|1.339|
|100|3.211|3.199|1.378|1.388|

Exactly four shared grid points pass both 1% tests, δ=10,20,50,100. The threshold is a screening convention with no statistical confidence implied. At δ=100, H is 2.330 and 2.306. For the same lift, ideal bottom heat falls 27.44% and 27.93%. The largest force ratio among common points does not maximize lift per gas heating.

## Optical test and decision
With equal conversion from absorbed energy to bottom gas heat, multiply L/H by relative optical capture r to get the ratio of force per incident watt. At δ=100 break-even requires r above 0.7256 in He and 0.7207 in Ar. If half the light escapes relative to solid, performance falls to 0.689 and 0.694 of solid. This sensitivity is hypothetical. Equal irradiance alone does not guarantee the same temperature difference. No sampled common point wins in both gases with r=0.5.

**ADVANCE** the modeled thermal comparison only. **CANCEL** the simple half-capture solar advantage for this grid. Next decisive evidence is paired force and incident optical power at equal footprint and gas state including full heat losses, with the same solid reference and recorded absorption. No mass savings assumed. Ambient gas takes recoil, incident light supplies energy, steady hover produces no translational work. Restoring the environment or powering a lamp cannot be credited as free. No vacuum thrust, net electricity or central programme change.
