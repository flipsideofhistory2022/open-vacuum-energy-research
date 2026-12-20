# ICARUS-II-027 — Does lost light erase the benefit of perforations?
2026-12-20 UTC. Start e294a63f3ec7d8d151c20e581f045330bb3e7314. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, proposed independent reviewer Codex pending. Attempt 2 following II-026. Test whether changing porosity rescues one-pass optical capture against a solid membrane. Use all nonzero diffuse helium rows and shared argon controls. At fixed thermal state with identical coatings, optical capture scales with retained area a=1−β. L=force ratio, H=bottom gas heat ratio. Normalize extra solid heat loss x to solid bottom gas heating. Compare area-scaled and footprint-fixed losses. Incident force-per-watt gain G=aL(1+x)/(H+b x), b=a or 1. Require L and G >1.01. Check x=0 and synthetic x=1, derive exact parity thresholds, test x→infinity and solid null, cross-check II-026 to 1e−10. Advance only a conditional design crossing both gates. No inference to actual coating without matched data.

## Inputs and scope
[II-026](../research/icarus_ii_026_photophoresis_20261220.md) isolated bottom gas heat. This attempt charges incident light and adds a parallel heat loss. [Schafer et al., Extended Data Fig. 2](https://www.nature.com/articles/s41586-025-09281-8#Fig6), publisher article and caption opened. The caption distinguishes measured film spectra from simulated full structure diffraction. I could not verify a paired effective bottom absorption ratio for these geometries. Neither optical capture nor extra losses below are observations. The one-pass model assumes equal coating absorption per remaining area and complete loss through holes. It excludes multiple reflections, diffraction and the optical effects of a second membrane.

[Authors' numerical data](https://github.com/justbschafe/photophoresis/tree/b033dc45326d6b7c0e7a484e90c14194d68b0ea2). Save Dimensionless force and heat flux data.xlsx as sim.xlsx. Use diffuse left blocks of Force (helium) and Ar. Compare each nonzero porosity with solid at the same rarefaction parameter δ and thermal boundary in that gas. The 110 helium comparisons are ten porosities by eleven δ values. Argon covers only 50% porosity vs solid at ten δ values. No transfer of pressure or dimensional heat flux between gases.

## Calculation
At matched projected area and imposed temperatures, solid bottom gas heat is one unit. Perforated gas heat is H units. Additional loss takes x and bx units respectively. This can represent radiation or conduction if separable. A fraction a of the original coating remains. Incident power ratio to maintain the state is (H+bx)/[a(1+x)]. Divide the force ratio L by this to get G. This compares force per incident watt at the specified thermal state. The two required irradiances can differ. It does not predict equilibrium lift at fixed sunlight. Unmodeled top cooling power is excluded.

| Extra loss assumption | Helium joint wins / 110 | Shared wins at 50% porosity / 10 |
|---|---:|---:|
| None | 0 | 0 |
| x=1, falls with remaining material | 23 | 2 (δ=50,100) |
| x=1, unchanged for same footprint | 9 | 0 |

The highest helium G with x=0 was 0.92637 at β=0.1, δ=5. Even that case lost 7.36% in force per incident watt. At β=0.5 and δ=100 the sensitivity is:

| Gas | G at x=0 | G at x=1, b=a | G at x=1, b=1 | Parity x, b=a | Parity x, b=1 |
|---|---:|---:|---:|---:|---:|
| He | 0.6891 | 1.1346 | 0.9643 | 0.6553 | 1.1966 |
| Ar | 0.6938 | 1.1403 | 0.9678 | 0.6421 | 1.1774 |

Parity x=(H−aL)/(aL−b) when nonnegative and defined. Here larger x favors the perforated design relative to the same lossy solid. Increasing loss still lowers absolute performance for both. A solid reference with x=0 beats every listed helium perforated case even if the latter has zero extra losses. The 1% screen is a decision margin only.

[Code](../models/icarus_ii_027_optical_capture_20261220.py) · [JSON](../results/icarus_ii_027_optical_capture_20261220.json). Ran python optics.py sim.xlsx with identical content. Replay python models/icarus_ii_027_optical_capture_20261220.py sim.xlsx. Verified workbook blob, labels, positive inputs, solid identity, high-loss limits, finite parity substitution and both prior δ=100 gas ratios. No interpolation. Simulation reanalysis only.

## Decision
CANCEL porosity alone as an optical efficiency improvement under one-pass capture and gas-only heating. ADVANCE only the conditional heat-loss comparison. A final test should determine the measured or independently bounded extra heat loss and relative bottom absorption at matched temperatures, including any power to hold the top cool. With relative capture r, a win requires rL(1+x)>H+bx. A lower-loss solid must remain a control. Incident light supplies energy, gas takes recoil and steady hover produces no useful translational work. No vacuum thrust or electrical generation. No central state change.
