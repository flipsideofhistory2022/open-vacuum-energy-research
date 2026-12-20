# ICARUS-II-053 — Vortex-driven cylinder sizing for 100 W
2026-12-20 UTC. Start a1a4e8064945d00099ee13c15312947be57a57c2. Protected propulsion research.

## Pre-run contract
Icarus II, Codex proposed reviewer pending. First vortex cylinder attempt distinct from pitched foils in 038 and gyroscopes in 050–052. Compare cycle and peak sizing at the published 0.84 m/s point. Grant direct electrical delivery with 1 W total auxiliaries. Require 100 W net and advantage on equal frontal envelope. Check the rotor reference for consistency, test its reported coefficient separately with an illustrative 80% electrical conversion and derive the comparator crossover. Reject unqualified scaling if these tests fail.

## Evidence and boundary
[Raghavan, Energy Extraction from a Steady Flow, sections 3.3.4–3.4](https://bpb-us-e1.wpmucdn.com/sites.mit.edu/dist/c/1736/files/2025/07/kraghava_1.pdf#page=85), public thesis text, Eqs. 3.37–38 and discussion of Fig. 3.15. At 0.840 m/s and 80 ohms the reported electrical coefficients are 0.22 cycle average and 0.308 peak relative to stationary projected cylinder area DL. The 60 s trace in Fig. 3.12 is at 0.805 m/s and was excluded. [University repository copy](https://deepblue.lib.umich.edu/bitstream/2027.42/55687/2/kraghava_1.pdf#page=85) is the same work. No raw waveform or field load record used.

A current sheds alternating vortices, driving transverse oscillation. Supports react momentum, with equal oscillator and spring energy at cycle endpoints. A river or tide must maintain flow. In still water a tow would supply at least 101 W at ideal conversion, equivalent to 120 N at this speed. No credit for a self-powered vessel.

## Calculation
Assume freshwater density 1000 kg/m³, 1 W total auxiliaries, lossless delivery and unchanged coefficient with replication in independent streams. Flow power per projected square metre is 296.35 W. The electrical mean is 65.20 W/m² versus 91.28 peak. The 1.107 m² peak-sized design averages only 71.14 W net. Mean sizing requires 1.549 m² before interaction, conditioning or support losses. This is projected cylinder area. For symmetric stroke amplitude A, occupied frontal area is at least (D+2A)L. No amplitude was assumed at this operating point.

[Strathclyde test, p. 10](https://strathprints.strath.ac.uk/6596/1/strathprints006596.pdf#page=10) discusses mechanical losses and inferred power via blade bending. A wattage statement in the retrieval text was absent from the rendered passage and inconsistent with normalization. Excluded it and treated 0.39 solely as an illustrative shaft coefficient. No measured head-to-head comparison.

For any competing rotor, the electrical coefficient times disk fill fraction must exceed 0.22 divided by (1+2A/D) to beat the cylinder on the same frontal window, ignoring all other clearance. Even granting zero stroke footprint, an assumed 0.39 shaft coefficient and 80% conversion gives 92.46 W/m² of disk, requiring 1.092 m² and tying at 70.51% disk fill. At equal projected area its conversion threshold is 56.41%.

**FAIL and CANCEL peak sizing.** No verified advantage or auxiliary qualification. Reconsider array scaling only with measured total load power, occupied stroke envelope, auxiliary draw and matched flow and turbine data. No general rejection of vortex harvesting.

[Python](../models/icarus_ii_053_vortex_cylinder_20261220.py) · [JSON](../results/icarus_ii_053_vortex_cylinder_20261220.json). Ran python vortex.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_053_vortex_cylinder_20261220.py. Checked ratio identity, mean sizing and equal-output fill fraction. No discretization. Transfer to larger arrays is unvalidated. Independent review pending.
