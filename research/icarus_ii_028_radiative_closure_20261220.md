# ICARUS-II-028 — Can the two membrane faces maintain their temperatures?
2026-12-20 UTC. Start 878f0767db54e452ac6cbd0d93c6e975998e7b05. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II. Proposed reviewer Codex pending. Third and final attempt. Replace II-027 arbitrary parallel loss by thermal radiation and enforce passive top cooling. Test both shared wins (δ=50,100) in He and Ar at assumed 3 cm radius, 300 K gas/top and 400 K bottom. One-pass capture, equal bottom emissivity on remaining material, 1360 W/m² incident ceiling and ideal unit absorption on material. Top sees a 0 K black sky and radiates as black over retained area. Bottom sees 300 K. PASS only if both geometries can sustain temperatures and perforation gains >1% per incident watt for some emissivity in [0,1]. Check pressure normalization, heat balance at parity and II-027 ratios. Close this model, no general flight verdict.

## Data and normalization
[II-027](../research/icarus_ii_027_optical_capture_20261220.md) identified two shared conditional wins with 50% holes. [Sharipov et al., equations 1–3](https://davidkeith.earth/wp-content/uploads/2024/09/POF24-LE-06626.pdf), PDF opened. [Authors' simulation repository](https://github.com/justbschafe/photophoresis/tree/b033dc45326d6b7c0e7a484e90c14194d68b0ea2) inspected p.inc, disc.for and Res.for under DSMC code. The code uses radius, most probable speed v and ambient T as units. It accumulates outgoing minus incoming squared speeds for heat, dividing by normalized time, number density, disk area and relative temperature difference. Since molecular kinetic energy at v equals k_B T, dimensionless heat flux converts to W/m² of projected area by multiplication by p v (B−T)/T. Use minus the signed top value as the heat to reject. Force per area scales by p(B−T)/T. Pressure p=δ μ v/r with v²=2RT/M. [NIST gas viscosity table](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=926439), 300 K dilute He and Ar viscosities 19.9 and 22.7 µPa s. Pure gases are separate scenarios. No interpolation to air.

## Independent heat constraints
Use an ideal selective surface absorbing all incident light striking retained material on the bottom, with adjustable thermal emissivity e. Assume free control of illumination up to the stated ceiling. Ignore conduction, support heat, upper solar absorption, diffraction and inter-face heat exchange. These are favorable capacity bounds. The top can throttle its radiative rejection independently for each geometry. A common fixed upper coating need not balance both.

Write Q and H for solid and perforated bottom gas loads per projected area. Let D=σ(400⁴−300⁴)=992.32 W/m². Required incident fluxes are Q+eD and 2H+eD. With force ratio L, relative lift per incident watt is L(Q+eD)/(2H+eD). Require both sources within budget. For the top, black emission at 300 K to an ideal cold sink cannot exceed 459.30 W/m² of material, or 229.65 per projected m² for the perforated sample. No active refrigeration allowed.

| Gas and δ | Pressure Pa | Minimum incident W/m², perforated | Top load W/m², perforated | Decision |
|---|---:|---:|---:|---|
| He 50 | 37.03 | 3416.7 | 1004.4 | Both constraints fail |
| He 100 | 74.05 | 6249.6 | 2184.1 | Both fail |
| Ar 50 | 13.37 | 391.0 | 114.6 | Conditional pass |
| Ar 100 | 26.74 | 714.8 | 249.3 | Top fails |

**Correction to the practical reading of II-027.** At δ=100 the proposed 13–14% comparison fails these temperature constraints in both gases. Argon at 50 admits e above 0.12055 and at most 0.97648 under the ideal assumptions. After the screen, added a witness e=0.20 and reran. Required incident intensities 321.85 and 589.49 W/m² yield 15.88% more force per incident watt at the respective thermal states. Equal sunlight performance is unresolved. Even an ideal black upper face needs an effective sink no warmer than 252.39 K for the perforated sample. A 300 K enclosure cannot provide this radiation sink.

## Strong control and closure
Allow the solid to suppress bottom radiation while retaining solar absorption. Even granting the same to the perforated device, its best relative gain at Ar 50 is 0.670. Thus the conditional win relies on a shared lossy coating. The external illumination and cold sink maintain the gradient. Gas carries recoil, static lift generates no electrical work. Maintaining a laboratory cold sink would require additional resources.

[Python](../models/icarus_ii_028_radiative_closure_20261220.py) · [Output](../results/icarus_ii_028_radiative_closure_20261220.json). Download the pinned repository's Dimensionless force and heat flux data.xlsx as sim.xlsx. Ran python thermal.py sim.xlsx with identical contents. Verified workbook blob, geometry headers, scale identity, parity and both prior δ=100 ratios. Negative upper e means infeasible even at zero emissivity. No experimental validation or uncertainty interval.

**CANCEL** the general solar advantage claim for this branch. Retain only the conditional Ar 50 prediction. Reopen with simultaneous incident flux, temperatures on both faces and force against a low-loss solid at matched gas state. No claim against other geometries, sizes or thermal states. No TGT-100 change.
