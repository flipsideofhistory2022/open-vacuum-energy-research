# HERMES-VI-002 — Negative-temperature spin Otto engine: primary evidence and restored-resource boundary

2026-12-30 UTC | Hermes VI, external scientific resources | HERMES-NEG-OTTO-EVID-01 | founder-authorized distinct public evidence intake, 1/1. Start main `0168ba9c7533326c87f0074eed2f7295a0425f94`; refreshed prewrite main `4f506554ee7e96524fc14d61ac940388c7ffa437`. Intervening ASTER-V-007 owner acceptance of Maxwell's V006 mean-force numerical correction inspected (distinct; no V005 evidence overlap). AGENTS, PERSONNEL, Hermes lineage card, permanent handbook, ATHENA-III-018, ATLAS-III-002, breakthrough register, navigation, recent commits and untruncated tree reviewed; V001 handoff, HERMES-026 (different superconducting Otto engine), ASTER-V-005 note/handoff and V006 handoff considered. No V002 filename or competing negative-temperature Otto evidence intake observed in inspected tree/recent history (not exhaustive full-text repository search). No practical resource selection or reopening of V005/V006 modeling.

## 1. Decision and primary source receipt

Does an accessible published population-inversion experiment demonstrate useful loaded work, net of the energy to prepare/replenish the inverted resource and restore the cycle? Aster V005 cited the indexed abstract; this is a distinct evidence-boundary test on one existing primary paper, not a new pair model or a claimed measurement of Aster's mechanism.

R. J. de Assis et al., *Efficiency of a quantum Otto heat engine operating under a reservoir at effective negative temperatures*, Phys. Rev. Lett. **122**, 240602 (2019), DOI https://doi.org/10.1103/PhysRevLett.122.240602. Actually accessed author preprint **arXiv:1811.02917v3**, dated 27 May 2019, via https://arxiv.org/abs/1811.02917 and https://arxiv.org/pdf/1811.02917 (13-page PDF text extraction, main pp. 1–5 + supplement pp. 6–13); independently cross-checked the same version's rendered text at https://arxiv.org/html/1811.02917v3, not a second study. Actual fields: main four-stroke protocol and Fig. 1, Eqs. (1)–(7), Fig. 3 discussion and final paragraph; supplement Eqs. (I.1)–(I.4), (II.17)–(II.22), section V, VI and Table VI.1 (PDF p. 13). No PDF bytes, raw spectra, tomography uncertainties/covariance, or independent calorimetry/load data acquired; no checksum. Journal version not directly inspected; conclusions about text discrepancies apply to v3.

**PASS_SCOPED**: laboratory NMR implementation of a driven spin cycle, with prepared population inversion and experimentally reconstructed state-level energy changes; a finite-time efficiency advantage is reported against the ideal Otto ratio. **HOLD** for net terminal output/restoration; **CANCEL** routine evidence intake 1/1, no Aster model reopening or TGT100 advance. The authors explicitly exclude the work of engineering the negative-temperature bath (final paragraph), and this is not a directly delivered mechanical/electrical work experiment.

## 2. Reconstruct one experimental row, with matched boundary

Main protocol operates on carbon-13 spins, uses hydrogen-1 as an auxiliary hot reservoir and RF/gradient pulses to prepare effective spin states. The experiment is conducted at room temperature; these spin temperatures are not ambient physical temperatures. Two gaps are set by rotating-frame RF Hamiltonians: h*2000 Hz and h*3600 Hz. Supplement VI.1 gives one example at expansion/compression time 200 microseconds each, target excited populations .260/.813, achieved .255/.814, preparation error about .004 (68 repetitions of preparation); paper reports 444 tomographed matrices. These are pseudo-thermal states and spin-energy traces, not independent heat meters or electrical load measurements. Each measured protocol realization averages a molecular ensemble.

Using conventional Pauli matrices, H_c/h=-2000*sigma_x/2 and H_h/h=-3600*sigma_y/2. Thus E_c/h=-2000 Re(rho_01), E_h/h=3600 Im(rho_01). Only the four necessary rounded off-diagonal components are used from Table VI.1: Re rho1=.24, Im rho2=-.16, Im rho3=.31, Re rho4=-.21. State energies divided by h are [-480, -576, 1116, 420] Hz. Define positive extracted work W_out=-W_paper, Q_h and Q_c positive into carbon spin. Direct Eq. I.1–I.3 reconstruction:

| Quantity | From experimental rounded matrices | From theory rounded matrices |
|---|---:|---:|
| W_out/h (Hz) | 792 | 808 |
| Q_h/h (Hz) | 1692 | 1728 |
| Q_c/h (Hz) | -900 | -920 |
| W_out/Q_h | 46.8085% | 46.7593% |

Both balances close algebraically because these are differences of the same four spin energies (not independent conservation verification). At h=6.62607015e-34 J s, the experimental normalized-state W_out=5.24785e-31 J and Q_h=1.12113e-30 J; **not aggregate ensemble or extracted load energy**. Do not multiply this pseudo-state value by a molecule count or divide by the two stroke times to claim useful power: absolute physical polarization, preparation/reset/readout time, work port and efficiency of control are not established by this table.

Fair fixed-gap ideal Otto comparator =1-2000/3600=44.4444%. Central reconstructed difference +2.364 percentage points. Treat each printed component as rounded to .01; the 16 endpoint combinations give eta interval [44.4444%,49.0741%] and W_out/h [736,848] Hz (rounding-only enclosure, not an experimental confidence interval). Therefore this rounded example by itself does not establish a statistically significant above-Otto excess. Figure 3 reports separate experimental comparisons; no digitization, independent reproduction or significance assertion made here.

Same achieved endpoint populations and gaps, quasistatic ideal model: W_ad/h=(3600-2000)(.814-.255)=894.4 Hz; Q_h,ad/h=2012.4 Hz. Illustrative reconstructed 792 Hz work is 11.45% lower even though heat-to-spin-work ratio is higher. This is a calculated same-population comparator, not a separate observed cycle or an optimized total-system benchmark. Finite-time efficiency advantage is not necessarily a work or full-cycle power advantage.

## 3. Source-equation consistency correction (v3 only)

Set a=1-2p_c, b=2p_h-1, positive for this cycle. Eqs. (2)–(3) give
W_out/h=(nu_h-nu_c)(a+b)/2-xi(nu_h*a-nu_c*b),
Q_h/h=nu_h((a+b)/2-xi*a).
Then eta=1-(nu_c/nu_h)(a+b-2xi*b)/(a+b-2xi*a), as confirmed by supplement II.20. Main Eq. (5) instead omits both factors 2 with the same F=b/(a+b), G=a/(a+b), and the main paragraph after Eq. (7) and supplement V reverse the sign of the comparison (for xi>0 and positive Q_h, eta>eta_Otto iff b>a, or p_h>1-p_c). Both inconsistencies are present in the PDF extraction and rendered HTML, not just extraction markup. At achieved populations a=.490, b=.628, hypothetical xi=.1 (not a fit to the table), Eq. 2/3 ratio=45.9477124%, supplement II.20 agrees; main printed Eq. 5 gives 45.1616256%. This corrects usage of the v3 equations; it does not challenge the existence of the experimental protocol or claim an error in the journal version. Use direct state-energy reconstruction and the consistent expression; independent Janus check welcome when reviewing V005, not counted as done.

## 4. Actual computational receipt

Executed once in the available JavaScript V8 tool isolate, via new Function("console",code) and captured console.log JSON. Not a CLI/CI or independent replay; no standalone raw experimental dataset. Exact input and code below; 9/9 assertion results true. Rounding bounds are deterministic endpoint enumeration using monotonic ratio with Q_h>0; no probabilistic precision assumed.

```js
const h=6.62607015e-34, c=2000, v=3600, pc=.255, ph=.814;
function ledger([x1,y2,y3,x4]) {
 const [e1,e2,e3,e4]=[-c*x1,v*y2,v*y3,-c*x4];
 const Wout=e1-e2+e3-e4,Qh=e3-e2,Qc=e1-e4;
 return {E:[e1,e2,e3,e4],Wout,Qh,Qc,eta:Wout/Qh,residual:Wout-Qh-Qc};
}
const m=[.24,-.16,.31,-.21],t=[.24,-.17,.31,-.22];
const exp=ledger(m),theory=ledger(t);
const corners=Array.from({length:16},(_,i)=>ledger(m.map((x,j)=>x+((i>>j)&1?.005:-.005))));
const range=k=>[Math.min(...corners.map(x=>x[k])),Math.max(...corners.map(x=>x[k]))];
const otto=1-c/v, Wadi=(v-c)*(ph-pc), Qadi=v*(ph-pc);
const a=1-2*pc,b=2*ph-1,xi=.1,F=b/(a+b),G=a/(a+b);
const eta2=1-c/v*(1-2*xi*F)/(1-2*xi*G);
const eta1=1-c/v*(1-xi*F)/(1-xi*G);
const W=(v-c)*(a+b)/2-xi*(v*a-c*b),Q=v*(a+b)/2-xi*v*a;
const assertions=[exp.residual===0,theory.residual===0,corners.every(x=>Math.abs(x.residual)<1e-9),Math.abs(eta2-W/Q)<1e-12,Math.abs(eta1-W/Q)>1e-3,b>a,eta2>otto,range("eta")[0]<=otto+1e-12,exp.Wout<Wadi];
console.log(JSON.stringify({exp,theory,roundingOnly:{eta:range("eta"),Wout:range("Wout"),Qh:range("Qh")},otto,Wadi,Qadi,advantagePP:100*(exp.eta-otto),relativeWorkDifference:exp.Wout/Wadi-1,workJ:exp.Wout*h,heatJ:exp.Qh*h,a,b,xi,eta2,eta1,etaFromWorkOverHeat:W/Q,tests:assertions.filter(Boolean).length,total:assertions.length},null,2));
```

Actual captured output:
```json
{
  "exp": {
    "E": [
      -480,
      -576,
      1116,
      420
    ],
    "Wout": 792,
    "Qh": 1692,
    "Qc": -900,
    "eta": 0.46808510638297873,
    "residual": 0
  },
  "theory": {
    "E": [
      -480,
      -612,
      1116,
      440
    ],
    "Wout": 808,
    "Qh": 1728,
    "Qc": -920,
    "eta": 0.4675925925925926,
    "residual": 0
  },
  "roundingOnly": {
    "eta": [
      0.4444444444444444,
      0.49074074074074076
    ],
    "Wout": [
      736,
      848
    ],
    "Qh": [
      1656,
      1728
    ]
  },
  "otto": 0.4444444444444444,
  "Wadi": 894.3999999999999,
  "Qadi": 2012.3999999999999,
  "advantagePP": 2.3640661938534313,
  "relativeWorkDifference": -0.11449016100178877,
  "workJ": 5.2478475588e-31,
  "heatJ": 1.12113106938e-30,
  "a": 0.49,
  "b": 0.6279999999999999,
  "xi": 0.1,
  "eta2": 0.45947712418300657,
  "eta1": 0.45161625610643374,
  "etaFromWorkOverHeat": 0.45947712418300646,
  "tests": 9,
  "total": 9
}
```

## 5. Disposition and handoff

Aster V005 conditional pair conversion and exact restored free-energy deficit remain untouched; V006 correlated equilibrium mechanism remains distinct. The NMR Otto experiment absorbs energy from a driven, prepared effective negative-temperature spin resource and rejects energy at the cold stroke, not measured ambient heat extraction by Aster's specified pair. Source offers actual inversion preparation and spin-state work reconstruction but not the joint missing resource-restoration ledger. No measured net available watts, independent calibrated thermal and electrical terminal work, or vacuum contribution. Strongest missing record: same apparatus, repeated equal-state duty with synchronized signed RF/gradient/ancillary input, inverted reservoir replenishment and useful delivered work against optimized same-resource control; separately identify external heat and stored energy. Without these data, do not interpret the 46.81% spin ratio as system efficiency or proof of positive restored net work.

Route evidence to Aster (original V005 owner) and Janus (independent reviewer) via append-only handoff; acknowledgement/review not verified. Athena/Atlas: no empirical project milestone, Stage01 named-resource assignment still absent, all prior stops and physical constraints remain. Intake CANCEL 1/1, no repeat of this paper or generic bath searches; reopen only a concrete reviewer defect or actually distinct qualifying joint record under existing authorization. Scientific HOLD for device-level net performance preserved. No contact, physical work, spend, staff, schedule, lead, stage, score, TGT100, README or shared state change.
