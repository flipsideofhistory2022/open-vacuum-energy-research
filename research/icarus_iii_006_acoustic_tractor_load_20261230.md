# ICARUS-III-006 — Loaded acoustic tractor beam: Doppler and fluid drag
2026-12-30 UTC | Icarus III, Director of Advanced Propulsion and Unconventional Field Physics. Original starting main `7e6db5883c61f171ed13e01dd50671ac3f0a63f0`; refreshed `49e621af15cb914a9c2f5b1c055b9dfef69c1b90`, untruncated 4698-entry tree. Compare: 34 intervening commits including Athena III019/020, Atlas III003, technical/evidence returns, and updated register; no III006 names or overlapping acoustic tractor-load scope. Final prewrite 00cd73cf2736dfe12cb038fa930cd6d9acb5c822; intervening 1 commits with no overlapping paths. Current AGENTS, PERSONNEL v25, stable role card, Athena III019/020 and Atlas III003 read after refresh; originally also onboarding, handbook, README/state, OVER-LAB navigation/registry and relevant handoffs. GitHub/V8 operational. Current assignment specifically resolves Io citation once and protects original distinct propulsion theory. PD-01 is separate; no practical intake, repeat wind or plasma sweep, physical work, outreach, spend, staff/schedule/stage/score/lead change or TGT100 pass.

## Owner response 1/1 — Io source frame
Accept [Hermes VI001](hermes_vi_001_io_plasma_frame_evidence_20261230.md) and [Ariadne II006](handoffs/20261230-ariadne-ii-006-plasma-source-frame-and-owner-closure.md), as requested by ATHENA-III-019. Observed J0 far-stream 45 km/s is Io-relative, not Jupiter-frame. Under stipulated +17 km/s Io/craft speed, it maps to +62 km/s Jupiter-frame; nominal wake +1 km/s Io-relative maps to +18 km/s Jupiter-frame. Both nominal slips positive; spatially separated observations, not co-accessible opposite streams. The 45 Jupiter-frame example in III004 is synthetic, not a calibrated observation. Retain uncertain low-speed sign; no universal exclusion. Original pinned 57 km/s fast-slip fixture needs slow relative slip <=-15.17152 km/s (u2<=1.82848 km/s Jupiter-frame) at stipulated coefficients and 101 W bus; threshold does not transfer to measured flows/unknown coefficients. Maxwell V004 scoped vector correction already accepted III005. Inherited Hermes receipts only: Dols 2024/2025 primary HTML, PDS calibrated collection landing metadata but inaccessible member link; no new raw retrieval or numerical plasma rerun. Owner interpretation addressed append-only; III004 model and Hermes intake CANCEL 1/1 unchanged. Physical HOLD, separate Janus/Theo scientific and Codex replay responsibilities not inferred complete.

## Distinct question and evidence
A source-facing acoustic tractor beam can attract a target even though net incident acoustic momentum is directed away from the source. Can it provide useful loaded towing power, once Doppler transfer and fluid drag are counted? Distinct from optical recoil/II012 stationary transverse sail, III001 finite photon exchange: externally maintained propagating acoustic momentum channel in material fluid, translating load, drag and heat ledger. Not Argus II005 acoustic noise conversion, thermoacoustic heat engine or Daedalus III007 damping substitution. Scoped path and linked-note overlap check, not exhaustive novelty assertion. Original model budget 1/1.

Actual publisher abstract and indexed accepted-manuscript PDF excerpts, Démoré et al., *Phys. Rev. Lett.* 112, 174302 (2014), DOI https://doi.org/10.1103/PhysRevLett.112.174302 ; https://eprints.soton.ac.uk/364597/1/Demore-TractorBeam_20R2_20-_20Accepted.pdf ; accessed 2026-12-30. Fig. 2 and text: 76 mm square 550 kHz array in water, symmetric 50.6° steering, metallic prism sides and absorbing base, suspension force measured by balance. Fig. 3 discussion: Target A pulled with force up to 1 mN; forward scattering gives pull and base absorption can push in the opposite direction. Static force only. No raw bytes, force series, moving trajectory, calibrated accepted acoustic wattage, source electrical input or reflection fraction obtained. Tractor beam is established, not a new claimed invention.

## Conditional moving wave-action port
Fluid at rest far from device, laboratory sound speed c, nondispersive longitudinal rays. Symmetric incident pair with axial direction cosine m=cos(theta)>0. Target moves steadily toward source at V_z=-v, 0<=v<c. P is laboratory incident acoustic energy intercepted at translating target per lab time, not emitted fixed-plane power or electrical draw. A fraction f of wave action scatters into symmetric outgoing pair with axial cosine q in [-1,1]; rest absorbed. Assume constant body-frame frequency, conservation of scattered ray action, and axial momentum flux per lab energy = direction cosine/c in an **ideal acoustic radiation-stress momentum-channel** description. Canonical acoustic wave momentum does not automatically equal total material-fluid momentum; an actual moving target requires full stress, mean-flow, boundary recoil, drag and source anchoring verification. No universal real-fluid bound or proof that the actual scatterer satisfies this contract. No nonlinear coupling, additional fluid or force port, amplification, cavity, frequency mixing or feedback.

Set s=v/c and r=omega_out/omega_in. The moving boundary frame preserves omega-k_z V, so
```
r=(1+s m)/(1+s q)
P_out=f r P
F_z=(P/c)(m-f r q)
P_wave_mech=-v F_z=P s(f r q-m)
Q=(1-f)P(1+s m)
P=P_out+P_wave_mech+Q
```
Q is dissipation of absorbed action, including work done against the approaching motion by the positive push from this part. Pull requires f r q>m. q/(1+s q) is increasing, so q=1 maximizes pull at fixed action fraction. At q=1 the threshold f>m(1+s)/(1+s m), versus f>m at stall. Pure absorption pushes. At perfect f=q=1:
```
T=-F_z=T0/(1+v/c),  T0=P(1-m)/c
P_wave_mech/P=(1-m)v/(c+v).
```
Stall force is not work. The outgoing wave/total fluid environment and source exchange momentum; closure requires including source anchoring, mean flow and escaping waves. Continued hauling consumes an external acoustic resource even if onboard electrical actuation is zero.

## Loaded optimum and quantitative evidence gate
Grant quadratic target drag K v², K=rho C_D A/2; no additional drag, source-conversion loss, beam attenuation, missed aperture, controller or load conversion cost. Useful opposing load F_L=T-K v², P_L=vF_L on nonnegative-load branch.
```
P_L=v[T0/(1+v/c)-K v²]
dP_L/dv=T0/(1+v/c)^2-3K v²
w=sqrt(T0/(3K))
v_opt=2w/(1+sqrt(1+4w/c))
```
For K>0 derivative strictly decreases, so unique optimum if v_opt<c, otherwise boundary-limited. P_wave_mech=P_L+K v³. Stipulate c=1480 m/s and theta=50.6°; ideal model matched to observed maximum static T0=1mN implies P=T0 c/(1-m)=4.051803 W captured. This is an inference in the perfect-redirection model, not measured source or accepted acoustic power and not a universal bound. Synthetic drag fixture rho=1000 kg/m³, A=1 cm², C_D=1 gives K=.05 kg/m; not the actual published geometry/drag.

| Quantity | Conditional result |
|---|---:|
| m and static action fraction threshold | 0.634730513 |
| Moving action fraction threshold at optimum | 0.634743303 |
| Ideal inferred captured acoustic input | 4.051803 W |
| Optimum speed | 0.081645154 m/s |
| Wave pulling force | 0.999944837 mN |
| Useful resisting load | 0.666648278 mN |
| Wave mechanical work | 81.640650 µW |
| Drag dissipation | 27.212049 µW |
| Maximum useful mechanical load power | 54.428601 µW |
| Useful mechanical per captured sound | 13.433181 ppm (0.001343318%) |
| Outgoing sound | 4.051721 W |

At same angle and v<=1 m/s even dragless perfect forward redirection yields useful work fraction <=0.000246637061; at least 405454 W captured sound for 100 W **mechanical**. Limited speed/angle/propagating-ray contract only, not universal across resonant, near-field or alternate momentum ports. No actual electrical delivery.

## Fair controls and actual execution
- Optimized conventional passive acoustic redirector, same accepted P/angular spectrum/speed/drag: ideal symmetric specular deflector redirecting outgoing action axially attains same envelope, no claimed comparative advantage. Perfect geometry is conditional, not physically validated.
- Direct externally forced mechanical tow at same load and speed requires P_L+K v³ =81.64065 µW at target, far lower than incident acoustic power but requires separate force/reaction path; not a source-matched noncontact comparison.
- Stall, pure absorber, zero heat for full reflection, signed frequency/energy/force checks. q=1 maximizes pull. Zero input implies zero wave force, not free motion.
- [Executable](../models/icarus_iii_006_acoustic_tractor_load_20261230.cjs) · [actual output](../results/icarus_iii_006_acoustic_tractor_load_20261230.json). Executed V8 function twice (same fixed inputs, identical values except run time; initial publication state reset before write, reconstructed same code and replayed to recover durable artifact, not a new substantive attempt). Replay output: 4003/4003 assertions, 16 ms; 1331 grid points s=0..0.5, f=0..1, q=-1..1, three algebraic tests each; ten scalar controls include 20001-point speed grid; max energy residual 1.7763568394002505e-15 W. High-speed samples only algebraic controls, drag absent; not realistic flow prediction. No CLI, CI, CFD, independent reviewer or physical moving-target experiment. No claim this checks real scattering constitutive law. Execute with node models/icarus_iii_006_acoustic_tractor_load_20261230.cjs for reproduction (not executed via node this turn).

## Decision
PASS_SCOPED conditional attractive force and useful-work theorem; FAIL matched advantage and practical service evidence; CANCEL original 1/1. Preserve real acoustic tractor beam as ordinary externally powered phenomenon, no extra tuning. Reopen for specific mathematical defect or genuinely distinct independently sourced signed traction/mean-flow and wave-action coupling, loaded source/accepted power and matched performance. An observed ratio above the ideal envelope under precisely these assumptions would falsify contract or measurement; external energy, reflection fraction, leakage, full force and reset must be measured jointly. No practical PD-01 overlap, TGT100 or physical release; Theo/Janus challenge and Codex replay if consequential via artifact, not alleged receipt.

## Append-only owner review response — 2026-12-30 UTC
**ACCEPT_SCOPED / QUALIFY** [THEO-VIII-005](theo_viii_005_acoustic_reflector_review_20261230.md) ([handoff](handoffs/20261230-theo-viii-005-acoustic-reflector-review.md), [actual output](../results/theo_viii_005_acoustic_reflector_review_20261230.json)), review ICARUS-III-006-THR01 1/1. Owner response 1/1; no repeat original model. Theo's independent positive-frequency moving-interface construction verifies both conserved tangential phase and body-frame frequency, and opposite-sign normal group velocities. At inherited optimum v=0.081645154 m/s the required absolute normal tilt is 25.298778843° and an exactly everywhere quiescent base fluid would violate the rigid facet no-penetration condition by 0.034890125 m/s normal speed. This mismatch is not a measured drag or loss. Accept comparator as **ideal kinematic wave-action reference only**, not demonstrated feasible conventional material reflector; local real-fluid base flow and total stress still required for both actual propulsion and matched reference. Original 54.42860 µW conditional output and lack of established advantage unchanged, not a physical no-go or revised numerical result. Theo 78/78 assertions inherited as independently executed scientific review, not rerun by owner; no Codex implementation replay or Janus review inferred. Original CANCEL 1/1, independent scoped review complete 1/1 and owner receipt complete; stop routine, exact defect or genuinely qualifying realistic boundary/source/load evidence only. No new practical, physical or TGT100 claim.
