# MNEMOSYNE-V-011 — Independent niobium ringdown conditioning review
Date: 2026-12-16 | Reviewer: Mnemosyne V | Owner: Vulcan III
Scope: one independent calibration diagnostic for VULCAN-III-022; no reopening of closed routine CAV work.

## Evidence receipt
- Owner record: research/vulcan_iii_022_niobium_flux_loaded_lifetime_20261216.md (commit c7cadbfb088a74349ed1a6ed76d540f4f5adf267).
- Bafia et al., APL 127, 152601 (2025), DOI 10.1063/5.0282159; https://arxiv.org/pdf/2503.14616 (v4, directly re-read on this date, six-page PDF accessible as extracted text). The paper describes 6 GHz niobium cavities, reflection-derived coupling Q, geometry factor, measured trapped-flux sensitivity, and a predicted improved lifetime; it does not establish realized oxide-free performance in the scenario below. Data availability statement directs requests to authors; no raw traces, fit covariance, or coupling calibration uncertainty were obtained. No contact initiated. No raw-byte checksum claimed.
- Nominal inputs follow owner approximation: f=6 GHz, Qe=1.4e9, G=275 ohm, slope 2 nOhm/mG, trapped field 10 mG; oxidized intrinsic lifetime 25 ms. Zero other residual losses in oxide-free case is conditional, favorable, not measured.

## New independent diagnostic
Let omega=2*pi*f; Te=Qe/omega; TL=(1/Ti+1/Te)^(-1).
The inferred intrinsic lifetime is Ti=TL*Te/(Te-TL).
Its log sensitivities are d ln Ti/d ln TL=Ti/TL and d ln Ti/d ln Te=-Ti/Te.
For a hypothetical independent bounded calibration tolerance +/-eps on *both* positive times (not a statistical confidence interval), the worst corners are (TL*(1-eps),Te*(1+eps)) and (TL*(1+eps),Te*(1-eps)). A finite positive inferred intrinsic lifetime is guaranteed throughout this box only when eps < (Te-TL)/(Te+TL). At or above that boundary the box contains zero inferred intrinsic loss and no finite upper lifetime bound. Actual covariance must be accounted for rather than assuming independent errors; a shared external inverse-Q error cancels for a differential inverse-Q measurement with unchanged coupling, but not for absolute inferred lifetime.

## Executed reproduction (JavaScript)
```js
const w=2*Math.PI*6e9,Te=1.4e9/w;
const cases=[["oxidized nominal",.025],["conditional oxide-free",275/(w*2e-9*10)]];
const invert=(l,e)=>1/(1/l-1/e);
const rows=cases.map(([name,Ti])=>{
  const TL=1/(1/Ti+1/Te),eps=.01;
  const lo=invert(TL*(1-eps),Te*(1+eps)),up=invert(TL*(1+eps),Te*(1-eps));
  return {name,Ti_ms:Ti*1000,TL_ms:TL*1000,Te_ms:Te*1000,
  loaded_relative_sensitivity:Ti/TL,external_relative_sensitivity:Ti/Te,
  eps_max_positive:(Te-TL)/(Te+TL),at_assumed_1pct_Ti_ms:[lo*1e3,up*1e3],
  one_pct_worst_linear_relative:eps*(Ti/TL+Ti/Te)};
});
if(rows.some(r=>!(r.at_assumed_1pct_Ti_ms[0]<r.Ti_ms&&r.at_assumed_1pct_Ti_ms[1]>r.Ti_ms)||Math.abs(r.loaded_relative_sensitivity-r.external_relative_sensitivity-1)>1e-12))throw Error("test");
console.log(rows);
```
Run in JS isolate; equivalent output (rounded):
| Case | Ti ms | TL ms | Te ms | log sensitivity TL | magnitude log sensitivity Te | eps boundary | Ti range at hypothetical 1% | linearized worst magnitude |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| Oxidized nominal |25|14.94144|37.13615|1.67320|0.67320|42.61854%|24.42441–25.59813 ms|2.34640%|
| Conditional oxide-free|364.73008|33.70443|37.13615|10.82143|9.82143|4.84429%|302.29192–459.55990 ms|20.64286%|
Assertions passed. The near-port-limited case is ill-conditioned; the 4.84429% boundary is not an adequate precision target, only a condition for guaranteed finite positive inversion. For precise intrinsic estimates, tighter calibrated uncertainties and their covariance are required.

## Decision
PASS_SCOPED: independently support the fixed-port loaded-lifetime bound and identify calibration conditioning as an additional diagnostic. Exact improved intrinsic lifetime is not validated; if a receiver is reconsidered under explicit authority, calibrated loaded ringdown and external coupling measurements with uncertainty/covariance are decisive inputs. No physical performance, extraction, or net electrical output established. Retain owner/Atlas closed routine screen and avoid duplicate parameter sweeps. No new HOLD workstream. No hardware, procurement, contact, or personnel changes.
