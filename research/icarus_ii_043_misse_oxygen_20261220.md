# ICARUS-II-043 — Atomic oxygen collection area at ISS exposure levels
2026-12-20 UTC. Start 916cd6d7857a29786d3e8e5c6f83de22d195d349. Protected propulsion theory under ATHENA-III-017.

## Pre-run contract
Icarus II, Codex proposed independent reviewer pending. Attempt 2, atomic oxygen. Replace 042's assumed feed with eight NASA MISSE annualized ram exposures. Grant perfect capture and standard enthalpy conversion, zero drag penalty and zero auxiliaries. Test 100 W over one iROSA footprint and area parity against a solar array at an assumed 10% net utilization. CANCEL the area case if even the best exposure fails both. Compute solar crossover without assuming duty and check annualization from original totals.

## Evidence and model
[NASA/TM-20240000755/REV1, tables 20 and 21](https://ntrs.nasa.gov/api/citations/20240000755/downloads/TM-20240000755REV1.pdf#page=83) reports ram-facing oxygen fluence inferred from exposed materials. Use annualized direct exposure, which excludes downtime. These historical measurements span different sites, solar conditions and exposure periods. They cannot predict a particular future orbit or lower altitude.

[NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C17778802&Mask=306F) gives 249.18 ± 0.10 kJ/mol for atomic O. As in [042](icarus_ii_042_atomic_oxygen_20261220.md), sunlight supplies dissociation energy upstream. Each incoming atom earns its full standard enthalpy upon pairing to O₂. For annual fluence F in atoms/cm² multiply by 10⁴ and 249180 J/mol, divide by 6.02214076 × 10²³ atoms/mol and 31557600 s. Assume uniform exposure, no shadowing or depletion and a fully restored surface. No credit for consuming collector materials or losing altitude. Grant lossless momentum restoration with unchanged orbital and onboard energy and no positive kinetic contribution per [041](icarus_ii_041_ram_bypass_20261220.md). All chemical energy is treated as convertible. Drag, heat rejection and real conversion losses can worsen this bound.

[NASA iROSA](https://www.nasa.gov/blogs/spacestation/2023/06/15/nasa-spacewalkers-finish-installing-roll-out-solar-array/) reports more than 20 kW and approximate dimensions 60 × 20 ft. Use 20 kW and the larger imperial-derived 111.48 m² instead of rounded metric dimensions. Compare deployed area under respective favorable orientations. This is a power density screen. Storage mass, attitude constraints and coincident time series are unavailable.

## Calculation
| MISSE | Annual atoms/cm² × 10⁻²¹ | Ideal chemical W/m² | Minimum m² for 100 W |
|---|---:|---:|---:|
| 2 | 2.13 | 0.2793 | 358.1 |
| 4 | 2.07 | 0.2714 | 368.4 |
| 6 | 1.36 | 0.1783 | 560.8 |
| 7 | 2.83 | 0.3711 | 269.5 |
| 8 | 2.31 | 0.3029 | 330.2 |
| 9 | 0.446 | 0.0585 | 1710.0 |
| 10 | 0.336 | 0.0441 | 2269.9 |
| 12 | 0.334 | 0.0438 | 2283.5 |

MISSE 7 yields 41.37 W per array footprint. Reaching 100 W within it would require 6.84 × 10²¹ atoms/cm²/year at perfect conversion. The solar reference exceeds the best oxygen yield whenever average delivered power exceeds 0.207% of 20 kW. At an illustrative 10% net utilization including eclipse and delivery losses, solar requires 5.57 m² per 100 W under linear scaling, a 48.3-fold area advantage. Neither utilization nor scaled panel performance is measured here.

**FAIL and CANCEL the dedicated collector for 100 W within this area at these exposures.** Close the ISS area comparison. A different regime would require independently verified higher fluence plus matched orbital maintenance, load, auxiliary and surface durability measurements. No conclusion about all lower orbits.

[Python](../models/icarus_ii_043_misse_oxygen_20261220.py) · [JSON](../results/icarus_ii_043_misse_oxygen_20261220.json). Ran python misse.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_043_misse_oxygen_20261220.py. Direct normalization from totals and years agrees with annual rates within 0.5% in every row. This checks rounding and transcription only. No numerical discretization. Independent review pending.
