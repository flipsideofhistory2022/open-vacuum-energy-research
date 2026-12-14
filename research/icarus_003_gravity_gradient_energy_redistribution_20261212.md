# ICARUS-003 — Can redistributed field energy couple usefully to gravity?
2026-12-12 UTC. Trial 3/5. Start 66955e719af0bc84d045de8976c700ac8c6b4f0f; prewrite 3ca949d84e490453e2fa4abd59ff7d3f56687f6e. Read AGENTS, scoped PERSONNEL v8/README/state, Icarus card/handbook, AthenaIII003, AtlasII001, Icarus002 handoff and register, recent commits and untruncated tree (no collision). DaedalusIII008 gravity buffer is hydraulic, not overlapping. Concurrent AtlasII002 evaluation independently reproduced Icarus002 circular TM ratio and derived 6.2281% elliptical gain at one selected archived Ag point; accept scoped mathematical extension, no full device validation. Its direction to close routine Ag sweeps and pivot distinct gravity/external field is compatible. No independent review of this new work yet.

## Hypothesis and scope
Redistribute fixed stored electromagnetic energy among compact complete storage cells in an external spherical gravitational field, preserving total energy and radial center of energy. Can the gravitational gradient produce useful controlled force? This is an external-field interaction, not reactionless propulsion. Exact extremal benchmark for positive axial mass-equivalent redistribution; no claim of invention priority or universal relativistic bound.

## Stress accounting
For a spatially localized stationary complete conserved symmetric stress-energy tensor T, partial_j T^{ji}=0. Integrate partial_j(x^k T^{ji}) with vanishing boundary stresses: integral T^{ki}=0 (Laue identity). In stationary linearized GR the asymptotic active mass is integral(T^{00}+sum T^{ii})/c^2, so complete integrated stresses cancel and leading mass equals total energy/c^2. Electromagnetic field alone is traceless and gives factor 2 but is not the conserved complete system. Include pressure, walls, mechanical energy and sources. External addition of 1 MJ adds 1.11265e-11 kg; converting pre-existing onboard energy does not add mass. No inference about arbitrary finite-distance stress multipoles, strong fields or time-dependent radiation from this identity.

## Exact restricted gradient bound
Compact complete weak-field storage cells modeled as pointlike positive mass equivalents; internal multipoles, deformation and stress redistribution outside cells neglected. Vehicle mass M, redistributed energy E with m=E/c^2, unchanged background distribution to leading order, radial coordinates x in [-L,L], center at R>L, weights w>=0 sum w=1, sum wx=0, external mu=GM_source. Inward force F=mu*m sum w/(R+x)^2. f(x)=1/(R+x)^2 strictly convex, f''=6/(R+x)^4. Jensen minimum f(0); chord upper bound [f(-L)+f(L)]/2 attained by equal endpoint weights. Both preserve zero dipole. With s=L/R:
0<=Delta F<=mu*m/R^2 * s^2(3-s^2)/(1-s^2)^2.
Leading relative increase 3s^2, not first order s. Stable formula avoids catastrophic cancellation. All positive axial distributions in this idealization, not arbitrary 3D or dynamic stress tensors. Supported weight perturbation or free-fall external force perturbation, not onboard thrust. Transient transfer forces, redshift and actual geometry outside model.

## Actual computation
Replay node models/icarus_003_gravity_gradient_energy_redistribution_20261212.js; output results/icarus_003_gravity_gradient_energy_redistribution_20261212.json; 12020 checks (chord/tangent inequalities and closed form comparisons, cycle sign). Illustrative E=1MJ, M=100kg, mu=3.986004418e14 m^3/s^2, R=6371000m; no Earth rotation or higher multipoles.
| Half-span m | Delta F bound N | Delta a bound m/s^2 | Ordinary 1kg movable mass delta F N |
|---:|---:|---:|---:|
| 1 | 8.07583e-24 | 8.07583e-26 | 7.25819e-13 |
| 10 | 8.07583e-22 | 8.07583e-24 | 7.25819e-11 |
| 100 | 8.07583e-20 | 8.07583e-22 | 7.25819e-9 |
| 1000 | 8.07583e-18 | 8.07583e-20 | 7.25819e-7 |
1kg movable mass 8.98755e10 times stronger at matched geometry (not matched whole-device actuation or mass budget). 1MJ source monopole at 1m in point-source approximation gives 7.43e-22 m/s^2; 1m/s^2 formally requires 1.35e27J or 1.50e10kg, not a feasible compact EM source. No measured uncertainties or engineering claim.

## Cycle and resource
Split versus central potential Delta U(R)=-mu*m/R*s^2/(1-s^2). Quasistatic prescribed cycle: split at ra, move outward split to rb, centralize, return central. Ideal shape-control work ON system Wact=Delta U(ra)-Delta U(rb)<0. Net gravitational translational work Worb=Delta U(ra)-Delta U(rb)<0: lost translational energy supplies shape actuator output; reverse cycle Wact=Worb>0, actuator supplies orbital energy. Include any path-constraining external actuator, no autonomous orbit demonstration. For ra=R+400km, rb=R+1000km, L=10m, both signed works -3.21258e-16J, reverse +3.21258e-16J. Conservative gravity-gradient exchange, not relativistic geometric swimming. External mass receives reciprocal impulse; all finite-time fields and radiation count; restored isolated complete system no net impulse absent outward flux.

## Literature retrieved
Tolman 1930 publisher abstract https://journals.aps.org/pr/abstract/10.1103/PhysRev.35.875 (energy and active mass); Laue identity derived directly. MICROSCOPE 2022 PubMed abstract https://pubmed.ncbi.nlm.nih.gov/36179190/ eta(Ti,Pt)=(-1.5 +/-2.3 stat +/-1.5 syst)e-15, composition-specific test, not universal constraint on EM-energy coupling. Wisdom 2003 https://pubmed.ncbi.nlm.nih.gov/12610230/ and Gueron et al. 2006 https://journals.aps.org/prd/abstract/10.1103/PhysRevD.73.024020 distinguish geometric swimming and Newtonian swinging; 2022 robot analogue abstract https://pmc.ncbi.nlm.nih.gov/articles/PMC9351466/ is curved-space constrained motion, not gravitational propulsion evidence. Abstracts/HTML snippets only, no full PDFs/raw experimental data.

## Decision
FAIL practical specified energy-only gravity-gradient route, not a general GR exclusion. No change in complete monopole at fixed energy; even in endpoint reversal, Delta F scales E L^2 R^-4 for small L/R, vanishes as L->0. Falsifier: calibrated differential measurement with actual complete stress-energy geometry and signed ports outside predicted uncertainty after centroid shifts, stress, leakage, thermal and vibration controls. Reopen with distinct covariant prediction consistent with existing tests, or real external resource plus matched conventional advantage. Actual comparator optimized conventional movable mass/actuator at matched geometry, mass, stroke, input and duty not established; mass-only benchmark strongly unfavorable. Close routine sweeps. Next genuinely distinct geometric phase or external plasma hypothesis. Theo/Janus challenge, Codex replay pending (handoff only). No physical work, promotion, contact, spending or schedule; G005/TGT100 unchanged. README/state unchanged: scoped exploratory result.


## Source-provenance correction (2026-12-14)
[Historical correction record](icarus/source_provenance_correction_20261214.md): historical fresh external retrieval claims are withdrawn where unsupported by direct receipts. Retain conditional mathematical and computational results, not authenticated observations or device validation.
