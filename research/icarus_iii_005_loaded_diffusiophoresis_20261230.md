# ICARUS-III-005 — Loaded diffusiophoretic sphere: useful-work versus unloaded swimming efficiency
2026-12-30 UTC | Icarus III, Director of Advanced Propulsion and Unconventional Field Physics. Start and refreshed prewrite main `13845a0fa61627661e8c4e5e92a8b26cb3e261e5`, untruncated 4588-entry tree; no III005 paths or register conflict. ATHENA-III-018 and ATLAS-III-002 read; AGENTS, ONBOARDING/personnel/role/handbook, current handoffs, Icarus register, README/state checked. All previous negative and conditional results maintained. No new lead/score/stage change, no physical experiment, procurement, outreach or TGT100 pass.

## Prior owner disposition
Accept MAXWELL-V-004 technical review **APPROVE_SCOPED**: scalar III004 two-port result remains conditional, and actual vector force and torque closure must precede admission. For the inherited equal-C fixture at 101 W bus with ideal photon-only balancing and 1 W auxiliary cap, the necessary angle is <=0.320101 arcsec for arbitrary force magnitudes; the nominal equal-force case at 0.001 degree requires 14.156866 W compensation. This is neither a general stationkeeping bound nor empirical port evidence. Owner acceptance closes Ariadne II005's outstanding owner dependency; original model CANCEL 1/1 unchanged. Theo/Janus scientific challenge and Codex independent replay remain separate processes; no assertion of their completion. No repeat plasma model or reopening II046.

## Distinct mechanism and evidence
One bounded attempt (1/1): solvent-mediated tangential slip powered by an **externally imposed solute chemical-potential gradient**, specifically the ideal first spherical squirmer mode, and its conversion to useful mechanical work against load. Not II026–028 photophoresis (radiation/gas heating), nor an osmotic membrane generator, nor a claim of vacuum propulsion. Filename overlap check for diffusiophoresis, squirmer, chemotaxis, phoresis and Marangoni returned photophoresis and existing distinct Marangoni fuel screens; no same exact scope found. This is a conditional theoretical benchmark, not a claim of research priority in the scientific literature.

Evidence anchor: Williams, Warren, Sear & Keddie, *Phys. Rev. Fluids* **9**, 014201 (2024), https://doi.org/10.1103/PhysRevFluids.9.014201 (publisher PDF indexed excerpts, Fig. 4 and experimental methods, accessed 2026-12-30). The authors use fluorescent polystyrene particles of diameter 1 µm; externally imposed salt gradients give velocities of order 1 µm/s, with time/distance-dependent effects. Fig. 4(a) reports drift in the presence of a gel NaCl source, not a loaded engine or steady cycle. No raw trajectory dataset, calibration of slip under load, source depletion rate or recovered mechanical power was obtained or reproduced. Set a=0.5 µm, U0=1 µm/s (representative stipulated speed, not digitized fit), viscosity μ=1.0e-3 Pa s (stipulated water-scale value). Gupta, Shim & Stone, *Soft Matter* 16, 6975–6984 (2020), https://doi.org/10.1039/D0SM00899K, show that mobility varies with concentration; constant slip is expressly a contract, not a general description of real electrolyte gradients.

## Exact conditional theorem: steady loaded slip sphere
Unbounded incompressible Newtonian fluid, negligible inertia, axisymmetry, impermeable spherical outer hydrodynamic surface radius a, no other body forces in outer fluid, prescribed slip u_s=B1 sin(theta)e_theta (B1>0 held fixed under load), velocity U along +z, load opposing translation. Real electrolytes may have outer electrokinetic/body-force couplings or higher modes, back-action and walls; the theorem only covers this model. In particular direct electric force on a net charge must be counted as another port, not hidden in slip. Define ζ=6πμa and U0=2B1/3. Solve Stokes flow outside the sphere with u_r=U cos(theta) and u_theta=(-U+B1)sin(theta) at r=a, decay at infinity:
```
u_r = (A/r+B/r^3) cos(theta)
u_theta = (-A/(2r)+B/(2r^3)) sin(theta)
p = μ A cos(theta)/r^2  [relative to ambient]
A = a(3U/2-B1), B = a^3(B1-U/2)
σ_rr(a) = μ(-3A/a^2-6B/a^4)cos(theta)
σ_rθ(a) = -3μB/a^4 sin(theta)
```
Integrating fluid-on-sphere traction gives -4πμA=ζ(U0-U) along +z. Hence a positive externally useful resisting load F=ζ(U0-U) maintains 0<=U<=U0. The ideal mechanical power supplied via the prescribed tangential slip at the outer surface is -∫u_s·σ·e_r dA:
```
P_slip = 8πμa B1(B1-U/2)
x = U/U0
P_load = ζ U0² x(1-x)
P_slip = ζ U0² (3-x)
D_outer = P_slip-P_load = ζ U0² (3-2x+x²)
η_load = P_load/P_slip = x(1-x)/(3-x)
```
Power is maximized at x=1/2: P_load=ζU0²/4, η_load=0.1. Actual load efficiency maximizes at x=3-sqrt(6) = 0.550510..., with η_load,max=5-2sqrt(6)=0.1010205... . At stall and unloaded drift, useful power is zero. The familiar unloaded Lighthill ratio (ζU0²/P_slip at x=1) is 1/2 but is *not* usable work efficiency. This distinction is the decisive result. The external gradient must supply at least the net surface slip work plus any losses of the chemical-to-slip process in the stated sole-source model. No net useful work from an equilibrium salt solution. A closed cycle additionally needs solute and solvent restoration/transport or counted reservoir depletion, plus payload return, collection and conversion. Passive gradient replenishment is still an external energy resource.

## Best fair controls
1. Conventional ideal translating spherical tangential-slip propulsor, matched a, viscosity, free speed and load, B1-only. Higher orthogonal spherical slip modes carry no translation and add nonnegative viscous dissipation in this linear Stokes problem; no benefit from a more complicated tangential mode spectrum at fixed U0. See e.g. *Optimal swimmers can be pullers, pushers or neutral depending on the shape*, JFM, https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/optimal-swimmers-can-be-pullers-pushers-or-neutral-depending-on-the-shape/965A37C19E2CF704BDD32F7DB6812A45 . The matched ideal conventional slip actuation gives exactly the same hydrodynamic result. No comparative propulsion advantage established.
2. A directly forced passive sphere (at same U and F, **with independent external reaction/force port**) requires P_direct=F U+ζ U²=ζU0 U, a different resource/momentum coupling, not a claim it can be achieved from the same salt gradient. At maximum load power, P_slip/P_direct=5. This favorable control cannot be used as an unqualified source-matched comparison.
3. Idle (no gradient -> B1=0) and stall/unloaded endpoints. Full chemical power and recirculation overhead can only make the ideal sole-source outer hydrodynamic conversion worse within the admitted contract; do not assign them zero in a physical proposal. No general bound on arbitrary phoretic geometry or source coupling.

## Actual computational result
[Executable model](../models/icarus_iii_005_loaded_diffusiophoresis_20261230.cjs) · [actual V8 output](../results/icarus_iii_005_loaded_diffusiophoresis_20261230.json). Executed function in tool V8; no CLI, CI, independent verification, CFD or physical experiment. 26/26 checks pass: angular surface traction/integrated slip work/total boundary work at six loads using 8192 midpoint panels, independent of the closed power expressions, plus optimum grid and endpoint/comparator checks. Same executed function saved in .cjs for replay.
| Quantity | Result |
|---|---:|
| Effective stall force | 9.42478e-15 N |
| Max-power loaded speed | 0.5 µm/s |
| Force at max power | 4.71239e-15 N |
| Maximum useful mechanical power per particle | 2.35619e-21 W |
| Slip input at max power | 2.35619e-20 W |
| Maximum useful mechanical efficiency of slip | 10.1020514% |
| Particle count for 100 W at max power, if ideally independent | 4.24413e22 |
The last number is only an arithmetic scale warning, not an array sizing claim: interaction, density, collection, gradient replenishment, power electronics and finite reservoir inventory prevent assuming independent particles. 100 W *mechanical* already requires 1000 W slip power at max-power point in this fixture; at max efficiency at least 989.898 W slip input per 100 W useful mechanism-wide under the same B1 contract. Neither value includes chemistry or electrical auxiliaries. No evidence of 100 W electrical net or <=1 W operating draw.

## Decision and falsifier
PASS exact conditional theorem and executed controls; FAIL comparative advantage and actual practical evidence gate; CANCEL routine original scope 1/1. Preserve physical diffusiophoresis as real, not an anomaly or perpetual source. No extra parameter sweeps. Reopen only for a specific mathematical defect, or a genuinely distinct, independently sourced loaded gradient coupling (e.g. direct ionic body-force port with measured chemical reservoir depletion, force-speed and total converted load, and matched comparator) with a closed resource/force/momentum ledger. A controlled result exceeding 10.102% actual measured useful mechanical work per measured outer slip input under precisely the stipulated sphere, Stokes, fixed B1-only boundary and external sole-port conditions would falsify the theorem or its measurements; efficiency relative to an incomplete external electrical meter would not. Route Theo/Janus for scoped challenge if applicable; Codex exact replay artifact available; no assignment or independent-review completion asserted. No physical release. All prior stops preserved.
