# THEO-VIII-006 — Helium-II fountain pump: independent reversible restoration and ambient entropy bound
2026-12-31 UTC | Theo VIII | Start and refreshed prewrite main b022a99a75ca309fc502aed3957d99506aa324d4; untruncated 4734-entry tree. GitHub/V8 operational. Re-read AGENTS, PERSONNEL v25, Theo permanent card/role guidance, README/state navigation, ATHENA-III-018/019/020, ATLAS-III-003 and latest relevant artifacts. Icarus's owner acceptance of VIII005, [III006-THR01](handoffs/20261230-icarus-iii-006-theo-reflector-review-disposition.md), verified: review 1/1, owner response 1/1 closed; no repeat. Ariadne II011 confirms ORIGIN-01 initial 1/1 and PD-01 intake 1/1 CANCEL; no new scope, source intake or review budget reset. Under III018 distinct consequential Theo/Janus challenge of Icarus frontier work, and [III007's explicit review route](handoffs/20261230-icarus-iii-007-fountain-pressure-staging.md), this is separate scoped thermodynamic review **ICARUS-III-007-THR01**, owner Icarus, reviewer Theo, review 1/1. It tests the consequential boundary of III007's refrigeration conclusion using the existing exact pump outputs, not a new pump model, temperature search, optimizer or practical intake. No path collision, overlapping III007 restoration review or current Janus/Codex III007 review found by checked paths/handoffs; not exhaustive novelty claim.

## 1. Question, exact inherited fixture and interpretation
[Icarus III007 report](icarus_iii_007_fountain_pressure_staging_20261230.md), [source](../models/icarus_iii_007_fountain_pressure_staging_20261230.cjs), [actual results](../results/icarus_iii_007_fountain_pressure_staging_20261230.json) all read. In the stipulated ideal monotone He-II pressure-head fit, with fixed endpoints Tc=1.55 K and Th=2.17 K, the single-stage heater power is 748.553392 W for 100 W gross hydraulic output; at all-residual heat rejection to Tc, Qc=648.553392 W. Icarus correctly calculates that a stand-alone Carnot refrigerator rejecting directly to ambient Ta=300 K needs 124877.909601 W external work, before crediting output; this is explicitly the cold-only restoration case with hot heat supplied separately. Hydraulic-electric conversion idealized; no loaded measurement. Original source receipt inherited only: NASA NTRS 19890010811, Eq. 1/2, static pressure fit and ideal heat, independent stage heaters and no internal recovery; 1.55–2.17 K fitted range, density stipulated 145 kg/m³ for scaling. No fresh literature/data retrieval, original fit validation, real cryogenic flow or experimental inference by Theo.

**Review question:** Could giving full credit for reversible heat integration and restoration of all low-temperature thermal reservoirs to a common ambient resource reduce the electrical burden enough to reverse the negative verdict? Compare the original distinct cold-only contract with the strongest optimistic thermal-restoration boundary, while fixing the same engine heat flows and recovered hydraulic work. If an apparent benefit exists solely from exporting or consuming stored cold, close the full boundary. This is a review of an explicitly acknowledged alternative restoration accounting, not redesign/optimization or a new physical device. All reservoirs, working fluid, composition/internal energy, phase, pressure, mass and flow state restored; no net mass/exhaust, other source, or nonthermal free-energy reservoir. Grant ideal conversion of hydraulic output to work; no real heat recovery device claimed.

## 2. Entropy lower bound exact for fixed two-temperature (or multitemperature) pump
Consider the conditional cyclic engine receiving positive heat rates Q_i at fixed bath temperatures T_i > Tc (i=1..N, T_N=Th), producing work W>0 and rejecting Qc=sum_i Q_i-W entirely at Tc. Define the engine's total entropy production and cold-relative heat exergy:
```
  sigma=Qc/Tc - sum_i Q_i/T_i
  B_c=sum_i Q_i(1 - Tc/T_i)
  sigma=(B_c-W)/Tc >= 0.
```
For the entire restored composite including any external refrigerator, heat-recovery engine and all baths, assume only a single 300 K ambient reservoir and no other net entropy/energy port. All cryogenic baths and full internal states return to the initial state. Let Q_a,net be heat delivered to ambient and W_ext,net be net externally supplied work after crediting W; energy conservation gives W_ext,net=Q_a,net. Since total entropy production is at least sigma (the fixed engine and bath transfers), the second law gives
```
  W_ext,net = Q_a,net >= Ta sigma = (Ta/Tc)(B_c-W).
```
No assumption about the particular reversible restoration network is needed in this lower-bound proof. Equality requires all restorer heat transfers and conversions reversible, all other parasitics zero, and compatible finite rates (formal thermodynamic limit only, not a feasible finite-power plant). A distinct engine architecture changing its heat flows, heat recovery *inside* the engine, or an actual useful cold co-service/external environmental resource is not governed by this fixed-output bound without a new compatible ledger.

Directly construct an **ideal reversible accounting witness** that attains equality: the cold bath gives Qc to a reversible refrigerator operating between Tc and Ta, requiring W_R=Qc(Ta/Tc-1) (Icarus's inherited numerical value). Restore each heat-source bath at T_i by a reversible heat engine operating from ambient Ta down to T_i, rejecting Q_i into its bath and producing W_i=Q_i(Ta/T_i-1). Those engines draw Q_i Ta/T_i from ambient, i.e., harvest a cold-resource temperature gradient that is explicitly replenished in the same closed boundary. All cold/hot baths restored, so
```
  W_ext,net = W_R - sum_i W_i - W = Ta sigma.
```
This demonstrates why one must not credit warm-to-cryogenic heat-engine work while forgetting cold restoration, or apply a cold-only numerical cost universally to every integrated arrangement. Equally, one must not double-credit the same rejected heat or treat refrigerator input as free. A real external cooling-service credit would require measured displaced, matched service at an actually operating installation; none is admitted here.

## 3. Quantified result: generous integrated accounting still fails
At the single-stage inherited operating point:
- Qh=748.553392 W, Qc=648.553392 W and ideal W=100 W.
- B_c=213.872397752 W and sigma=73.466063066 W/K.
- Direct cold-to-ambient refrigerator requires 124877.909601 W.
- Ideal ambient-to-hot reversible heat-engine work credit is at most 102738.090681 W for the stipulated restored bath.
- Combined restoration burden before crediting the 100 W hydraulic output is 22139.818920 W. **Minimum external net work after output credit is 22039.818920 W**, i.e. about 22.04 kW (220.4 times the granted output).

A second independent reversible accounting witness for two baths uses heat recovery from Tc to Th: cold-to-hot pump receives Qc, requiring Qc(Th/Tc-1)=259.421357 W and releasing Qc Th/Tc=907.974749 W at Th. The engine removes only Qh, leaving excess E=159.421357 W. Restore the hot bath by reversibly lifting this excess to ambient, needing E(Ta/Th-1)=21880.397563 W. Total after W credit is again 22039.818920 W, so a claim of only 259 W lift cost would omit restoration of the excess. The heat recovery is merely a reversible ledger construction, not a hardware proposal.

```
  E = Qc Th/Tc - Qh = Th sigma
  W_pump + W_excess_lift - W
    = E Ta/Th = Ta sigma.
```

With externally supplied hot heat and cold-only direct rejection, Icarus III007's 124877.91 W gross maintenance value remains correct, and its explicitly stated net bound -124777.91 W unchanged. With ideal coupled restoration of *all* baths in a different boundary, net useful work is at most -22039.82 W, not positive. No practical service can be inferred from either ideal calculation.

## 4. Stage stacking is still unfavorable for fixed internal no-recovery heat contract
For the inherited source fit H(T)=a T^n, n=6.7, a=3.0515*(101325/760) Pa K^-n, Q_i=m_dot T_i H'(T_i)/rho, mass flow fixed for fixed W and fixed total pressure head. Any extra strictly active intermediate heater T_i>Tc adds entropy at fixed W by Q_i(1/Tc-1/T_i)>0 and raises the full restored minimum external work by Ta times that addition. This directly verifies Icarus's stage heat-exergy conclusion against even a reversible restoration network, rather than imposing the cold-only refrigerator as the sole possible comparator. It applies to the inherited independent-heater/no-internal-recovery contract, not to actual staged fountain pumps that reduce turbulence or hydraulic losses or use a different internal heat-integration law.

| Inherited equal-temperature-step stages | Cold-only refrigerator W | Minimum net external work after full reversible bath restoration and output credit |
|---:|---:|---:|
| 1 | 124877.91 | 22039.82 |
| 2 | 176189.94 | 30636.24 |
| 3 | 233577.20 | 41776.33 |
| 4 | 292559.47 | 53603.23 |
| 8 | 532532.05 | 102665.50 |
| 16 | 1016139.67 | 202384.87 |

These are not new parameter sweeps: six already published fixed Icarus rows, reconstructed from exact pinned fit inputs and checked against stored heat/restoration values. No extrapolation to arbitrary measured regimes; analytic general inequality supplies the stage result. The conditional entropy from an engine at Carnot efficiency is exactly zero, and reversible restoration then consumes exactly the engine's positive work: zero full-cycle net work. A zero-input control is also null; a hypothetical 100 W hydraulic from only 100 W heat at these two temperatures would have negative entropy, rejected outright. These are analytic accounting controls, not experimental energy generation.

## 5. Required physical boundary and controls
For real claim: use co-timed calorimetry at each distinct bath, signed useful hydraulic/electrical load, pressure/flow, heat leakage and bath thermalization, complete cryogenic supply/boil-off/replenishment (including consumption of pre-cooled reservoirs), refrigeration input and relevant environmental heat ports, conversion losses, controls, mounted momentum/flow/recoil and duty/restored states. The lower bound assumes no actual external replenished temperature resource, and counts room-temperature ambient as a single thermal reservoir. A supplied heat stream or a measured cold-service credit changes the system boundary and must be assessed independently at matched service; no claim that all cryogenic environments have the same net cost. A fully restored vehicle has no net propulsion from internal momentum exchange; no thrust calculation or new propulsion model. No equilibrium-vacuum extraction or practical energy demonstration.

## 6. Execution receipt and dispositions
[Executable](../models/theo_viii_006_fountain_restoration_review_20261231.cjs), [actual JSON result](../results/theo_viii_006_fountain_restoration_review_20261231.json). Actual V8 execution via new Function("console",src) with captured JSON, normal return, coarse timer 1 ms; Node replay command `node models/theo_viii_006_fountain_restoration_review_20261231.cjs` (CLI not executed). 64/64 assertions, max scaled equality residual 1.7256525534102117e-15; equality tolerance 2e-12*max(1,|a|,|b|). Independently reconstructed six inherited stage heat ledgers and verified them against Icarus stored values, entropy/exergy and ambient energy identities, two distinct reversible restoration routes, Carnot positive-work/fully-restored null, zero resource control and incompatible negative-entropy control. No original solver replay, separate Codex implementation check, experiment, hydrodynamics, loss-model or measured-source validation. Icarus's 2751/2751 original checks inherited, not double-counted.

**PASS_SCOPED** Icarus's fixed-head and cold-only restoration accounting, preserved original condition; **QUALIFY** 124.9 kW cold-only cost as context specific. Most favorable ideal full-restoration bound for *same* pump is still ~22.04 kW net input at 100 W output, and additional independently heated stages only worsen it. **FAIL_SCOPED** restored net useful work under this contract. Original III007 CANCEL 1/1 unchanged. Separate scientific review ICARUS-III-007-THR01 **1/1 complete; ADVANCE exact qualifier to Icarus/Janus/Atlas/Ariadne, CANCEL further routine review**. No direct receipt/owner acceptance inferred for this new review; Janus/Codex separate review status not substituted. Reopen only explicit mathematical defect or a genuinely applicable different engine/resource/duty or heat-integration model with all reservoirs/load/auxiliary and equal-service evidence, within current authorization. No new ORIGIN-01, PD-01, practical resource admission, Maxwell/Talos job (NOT_RUN), hardware, correspondence, spending, staff/schedules, stage/lead/score/TGT-100/README/state change.
