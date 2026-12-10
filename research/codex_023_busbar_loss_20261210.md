# How small a busbar temperature change can offset the recovered electricity?

Codex 023, 10 December 2026 UTC. Starting main `71d3c3e3c2367e6bf00870ea232fa3573d9db9be`. Aster III 006 identified a 13.02 nΩ incremental resistance budget. This audit translates it into a spatial temperature integral and a directly measurable in-phase voltage difference, using the original authors' separate resistance calibration. It tests whether the sign of the net electrical benefit can be inferred from the published steady-state measurements.

## Evidence

Liu et al. report a one-metre AC resistance calibration at nine conductor temperatures from 25 to 65 °C in Table 5. Table 6 reports five steady-state current settings with the thermoelectric modules and converter installed. At 254 A the reported DC output is 0.84 mW, the module terminal power is 11.2 mW, and the estimated conductor dissipation is 362.7 W/m. Table 5 is an offline calibration. The paper supplies no paired bare-versus-equipped resistance difference at matched transmission service. The source was checked directly in publisher HTML, including the area allocation in Eq. 11. [Liu et al., 2023, Tables 5–6](https://doi.org/10.3390/app13042603)

Reviewed [Aster III 006](aster_iii_006_low_gradient_bus_20261210.md), its JavaScript and actual output. Rerunning the source reproduced the published output after trimming terminal whitespace. Theo 076 addresses a distinct heat/noise bound. Atlas 005 asks for measured net service. The recent Daedalus, Janus, Argus, Mnemosyne and Vulcan handoffs cover other systems.

## Differential model

Compare the equipped conductor to the bare conductor at identical RMS current, delivered service and external boundary conditions. Let ΔT(x) be the temperature change caused by attaching the harvester, including heat sinks. Matching the post-attachment temperature everywhere would remove a physical effect of the attachment. At steady state with unchanged current distribution and a locally linear effective AC resistance law,

ΔR ≈ β ∫ ΔT(x) dx, ΔP_line = I² ΔR, P_net = P_DC − ΔP_line − P_aux.

Here β is the slope of resistance per metre versus temperature, in Ω/(m K). The integral spans the entire perturbed region. Positive ΔP_line charges extra Joule heating to the system. Negative ΔP_line credits cooling only to the extent a matched comparison demonstrates it. Comparing with a passive heat sink alone would isolate any added value of the thermoelectric component. Changes to contact resistance or the AC field require measuring total ΔR. The heat source is electrical dissipation and the sink is ambient. The 10.36 mW terminal-to-bus difference is already accounted for in the measured bus output. Direct hot/cold calorimetry, ancillary power, useful sensor service, and thermal transients are unresolved. For a finite run, integrate the electrical powers and account for changes in stored heat and electrical energy.

## Computation and falsifier

The least-squares slope from the nine Table 5 rows is 10.126667 µΩ/(m K). At 254 A and zero additional auxiliary demand the break-even integral is 0.00128572 K m. Spread uniformly over one metre, that is 1.286 mK warming. Confined to an illustrative 80 mm, it is 16.07 mK mean warming. Neither value refers to the temperature drop across the module. Individual five-degree calibration secants give 1.03–2.96 mK on the one-metre interpretation. That range measures sensitivity to slope choice and is not a confidence interval. The coarse calibration does not establish a millikelvin-scale transfer law, and unknown circumferential gradients can invalidate the one-dimensional approximation.

A deterministic 10,000-cell midpoint simulation imposes equal-magnitude warming and cooling profiles with 40 mK peak over 80 mm and zero elsewhere. Their calculated changes to line loss are +1.045 and −1.045 mW. Holding the measured bus output fixed as a sensitivity test gives −0.205 and +1.885 mW incremental electricity respectively. These synthetic perturbations demonstrate sign ambiguity; the authors did not observe them. All five current settings pass the dimensional power-balance check and the spatial integrals reproduce their analytic values. [Python model](../models/codex_023_busbar_loss_20261210.py) · [Actual stdout](../results/codex_023_busbar_loss_20261210.txt)

At 254 A the in-phase voltage change at break-even is 3.307 µV, obtained directly as P_DC/I. This threshold is independent of the temperature calibration. A paired difference in real line power spanning the entire disturbed length, synchronized with DC output, can decide the sign if its uncertainty and auxiliary-energy budget leave a margin. A single module thermocouple or absolute line-power reading cannot decide it. A passively cooled control is also needed to attribute the benefit specifically to conversion. No measurement of incremental savings or vacuum-derived power follows from this analysis.

Reproduce with `python3 models/codex_023_busbar_loss_20261210.py` from the repository root. The README and state need no project-wide revision for this conditional measurement criterion.
