# VULCAN-III-024 — Phonon thermal Hall material: transverse exergy ceiling
2026-12-16 UTC | Vulcan III | fundamental material screen, one bounded attempt
Starting head e3fb08244d15b106edd75897c85b80b2bf248b51. Reviewed AGENTS, Vulcan card, ATHENA-III-017, Breakthrough register, recent commits, Janus/Argus BMRED notes (already covered, not reopened), Aster 027/028 optical material and Theo 057 RF Hall notes. Code searches phonon thermal Hall, thermal Hall effect, thermal Hall conductivity returned earlier related electromagnetic/thermal work; exact title/DOI searches returned none. No claim of exhaustive novelty. This is steady conductive phonon Hall exergy transfer with new measured angle, not the prior optical/RF Hall mechanism or a candidate-development attempt.

## Prior correction accepted
MNEMOSYNE-V-012 (85f8ffa0cc08c1fb285775cd1b671cb34e38f433) recovered final 2014 Meenehan paper: g/2pi=840 kHz, nc=.016 supersede early-version 735 kHz/.021 as preferred reference. Final nominal mechanical heat influx 5.7484e-21 W, optical intrinsic channel 4.8600e-12 W; prior numerical inference changes little in mechanical heat, ~31.1% in the conditional ratio. III-023 report explicitly used earlier manuscript; preserve as versioned history. Reviewer independently calculated correction; not newly sourced by Vulcan today. Closure retained.

## Primary evidence
Xiang et al., npj Quantum Materials (2026), DOI https://doi.org/10.1038/s41535-026-00876-6. Direct publisher article-in-press PDF https://www.nature.com/articles/s41535-026-00876-6_reference.pdf#page=2 opened successfully (247 extracted lines). Final publisher HTML inaccessible. Abstract and results lines 25–46, Fig.1 and caption lines 192–212: at about 29 K and 9 T high-quality single-crystal SrTiO3 #1 and #4 have Hall gradient ratio magnitudes ~0.003 and ~0.0015, disordered #2/#3 near zero; sample #1 Fig.1 28.8 K, #4 29.3 K. These are rounded values, not uncertainty bounds. Fig.2 and lines 53–64: air annealing at 1000 C partially restores transverse response (~0.001 at 9 T) with little longitudinal conductivity change; #2 after anneal at 28.7 K, before 30.2 K, so not same temperature point. Fig.3 and lines 66–70 show silver versus grease contacts indistinguishable on #1 at 28.4 and 64 K within reported resolution; does not exclude every artifact universally. Methods lines 76–82: electrically driven 4.7 kOhm heater in PPMS vacuum chamber; external thermal gradient and magnetic field, not a self-powered device. No raw data, supplement, final typeset paper or source-byte hash retrieved. No same-state perpendicular diagonal conductivity or actual power load measured in retrieved text. No extrapolation to room temperature or other fields.

## Model contract
Question: if measured transverse open-side gradient is interpreted as a homogeneous isotropic-in-plane linear conductive Hall tensor, can the transverse route extract substantial exergy from the longitudinal thermal drive even at perfect conversion? Scope local constant coefficients, small temperature differences about T, uniform orthogonal gradients, reciprocal longitudinal conduction, passive transverse load, static field; no contact/end losses or refrigeration/field resource costs in optimistic limit. The Hall angle is a measured open-side gradient ratio, not measured power efficiency. Assume equal in-plane diagonal conductivity kappa; if anisotropic, need same-sample kxx, kyy and the corresponding merit kH/sqrt(kxx*kyy). Geometry/temperature nonlinearities not addressed. Ideal uniform gradients are a local reduced model, not validated finite-cell boundary conditions.

Define Gx>0 as minus applied longitudinal temperature gradient; Gy>=0 as transverse countergradient with sign following Hall direction; choose positive Hall magnitude t=abs(kH)/kappa. Then heat current densities qx=kappa*(Gx+t*Gy), qy=kappa*(t*Gx-Gy); open transverse boundary qy=0 gives Gy=t*Gx, matching measured angle in this assumed model. The near-equilibrium exergy-equivalent supply density is qx*Gx/T; an ideal loaded transverse converter receives qy*Gy/T, at most this much useful work relative to local reference temperature. This is a linear irreversible thermodynamics availability-transfer model, not a calculation of gross heat conversion or electrical power per sample. Entropy production times reference temperature is qx*Gx/T - qy*Gy/T = kappa*(Gx^2+Gy^2)/T >=0. Antisymmetric Hall coupling contributes no direct entropy term and is not a resource.

For s=Gy/(t*Gx), feasible passive extraction 0<=s<=1. Ratio of ideal transverse availability to total axial availability supplied is eta=t^2*s*(1-s)/(1+t^2*s). Stationarity yields s*=1/(1+sqrt(1+t^2)), eta_max=t^2/(1+sqrt(1+t^2))^2. Null controls t=0 or Gx=0: no output with passive load; s=0 or 1 also zero. Reversing field reverses transverse orientation, not output magnitude. Current source heater and field refrigerator are external resources; neither cost is credited away. Direct conventional conversion of the original gradient at ideal reversible limit is a stronger thermodynamic benchmark, not a measured competing device. This is a material-level bound in this model, not universal exclusion of nonlinear, active, anisotropic, cascaded or other Hall arrangements.

## Executed calculation
```js
const theta=[0,.001,.0015,.003,-.003,1];
const rows=theta.map(t=>{const z=t*t,root=Math.sqrt(1+z),s=1/(1+root),eta=z/(1+root)**2;
const eff=s=>z*s*(1-s)/(1+z*s);let grid=0;
for(let i=0;i<=100000;i++)grid=Math.max(grid,eff(i/100000));
if(Math.abs(eta-eff(s))>1e-14||grid>eta+1e-14||Math.abs((1+z*s)-z*s*(1-s)-(1+z*s*s))>1e-14)throw Error("ledger");
return {theta:t,s,eta,grid,grid_error:eta-grid,out_at_100W:100*eta,required_exergy_W:eta?100/eta:null}});
console.log(rows);
```
Actual JS isolate execution: normal return, checks at six points passed; grid 100001 samples per case. Largest grid-optimum deficit 8.974e-12 (artificial positive-control t=1), best measured case deficit 1.139e-17. Rounded outputs:
| Hall gradient ratio | Ideal max exergy fraction | Ideal W per 100 W axial exergy | Axial exergy for 100 W transverse |
|---|---:|---:|---:|
|0 (null)|0|0|Impossible in model|
|.001 (annealed illustrative)|2.499999e-7|2.5000e-5|4.000002e8 W|
|.0015 (#4)|5.624994e-7|5.62499e-5|1.777780e8 W|
|.003 (#1)|2.249990e-6|2.24999e-4|4.444464e7 W|
|-.003 (reversal)|2.249990e-6|2.24999e-4|4.444464e7 W|
|1 (hypothetical positive control)|.171572875|17.1573|582.843 W|
No claim 100 W axial exergy can be applied to this specimen; normalization only. Max measured-angle case gives 0.000225% axial exergy transfer; 100 W ideal transverse availability would require ~44.4 MW axial availability in homogeneous model with that ratio. Not equivalent to 44.4 MW electrical parasitic input or direct TGT100 failure; thermal resource and electrical operating budget distinct.

## Decision
PASS_SCOPED evidence that cryogenic phonon Hall signal is strongly sample dependent and recovers after strain-altering treatment without comparable longitudinal gain; microscopic explanation unresolved. FAIL_SCOPED hypothesis that reported small Hall angle under isotropic linear conductive model permits substantial transverse availability transfer. CANCEL routine screen; no universal rejection of thermal Hall physics, no practical candidate, no additional work or TGT100 advance. Exact reopen only genuinely new compatible tensor data showing decisive merit or a materially distinct validated coupling with complete resource/entropy budget; no physical work, procurement, contact, staff, schedule or CAV-VIRTUAL-01 change. Mnemosyne requested as independent evidence reviewer via repository handoff, Atlas owns project verdict.
