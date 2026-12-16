# MNEMOSYNE-V-021 — atomic collision heat engine: spin-reservoir boundary
2026-12-16 | Evidence comparator | Operational decision: CANCEL as TGT-100 candidate; retain reference

## Question and evidence
Can a reported high internal efficiency in a single-atom quantum Otto engine imply high gross energy conversion or externally useful work? Primary source: [A quantum heat engine driven by atomic collisions, Nature Communications 12, 2063 (2021)](https://doi.org/10.1038/s41467-021-22222-z), [open PDF](https://pmc.ncbi.nlm.nih.gov/articles/PMC8024360/pdf/). Main text Eq. 2, Figs. 3–4, Methods Eqs. 8–11 accessed as PDF text. No independent raw populations, machine-readable figure data, or external-load dataset obtained. Searches of repository for atomic collisions heat engine, quasispin and 040334 returned no hits; not proof of exhaustive novelty. Janus III022 (recent head 1bf1af3c5bd7811457e9a64f1366a9b8a0ae88e1) complements V020 but does not reopen it.

## Observations versus calculation
Experimental Cs spin-state populations infer heat and work for a Cs engine coupled to Rb reservoirs. Reported internal efficiency 0.917 ± 0.009, attributed cycle efficiency 0.478 ± 0.002, predicted ideal internal limit ~0.908. Reported peak population-inferred P/kB ≈ 30 nK/ms at 960 ms cycle. Fields 346.5 ± 0.2 and 31.6 ± 0.1 mG. Model gamma=lambda/kappa=1/2 from definitions in early main text and Methods. Later extracted prose appears to transpose the named Landé factors; use explicit energy-level definitions and equation rather than that sentence. No claim about raw data reanalysis.

Define Q1 gross hot Rb spin-energy depletion, Q2 positive magnitude of cold Rb spin-energy increase, QH/QC positive Cs heat in/out. Ideal closed spin cycle, equal mean spin exchange count for both strokes; normalize Q1=1, b=B2/B1. Then Q2=b, QH=gamma, QC=gamma*b, W=gamma*(1-b), QL=(1-gamma)*(1-b). Conservation: Q1=Q2+W+QL. The net kinetic dissipation QL is not identical to hot-stroke dissipation, since cold stroke also contributes. Published efficiency uses QH+QL = Q1-(1-gamma)*Q2, a different denominator from gross hot spin depletion. It is not a claim of over-unity, nor is that definition intrinsically erroneous.
 
| Boundary | Predicted ratio |
|---|---:|
| Cs work / Cs heat in | 90.88023% |
| Work / (Cs heat in + net leak) [Eq. 2] | 47.61113% |
| Work / gross hot spin depletion | 45.44012% |

Endpoint field sensitivity (not a statistical confidence interval) 45.42304–45.45717% gross with fixed gamma. These are model calculations, not independent measured gross efficiency. The reported engine is externally prepared/controlled; external preparation and resetting of reservoirs, optical pumping, field supply, cooling, and transduction are excluded. A full apparatus efficiency cannot be inferred. Peak inferred power = 4.141947e-28 W, corresponding to ~3.97626912e-28 J in a 0.960 s cycle. At unchanged inferred per-engine power the arithmetic ratio 100 W/P is 2.4143e29, not a scaling proposal or proof against other platforms; no net electrical output measured.

## Executed reproducible arithmetic (JavaScript, no dependencies)
```js
const B1=346.5,B2=31.6,g=0.5,kB=1.380649e-23;
const calc=(h,c,g)=>{const b=c/h,Q1=1,Q2=b,QH=g,QC=g*b,W=QH-QC,QL=Q1-Q2-W;return {b,Q1,Q2,QH,QC,W,QL,internal:W/QH,published:W/(QH+QL),gross:W/Q1,balance:Q1-Q2-W-QL}};
const x=calc(B1,B2,g),P=30e-9/1e-3*kB,E=P*.960;
if(Math.abs(x.balance)>1e-12||Math.abs(calc(B1,B2,1).QL)>1e-12||calc(B1,B1,g).W!==0||Math.abs(x.published-g*(B1-B2)/(B1-B2+g*B2))>1e-12)throw Error("check");
console.log({x,P,E,targetRatio:100/P,fieldCornerGross:[calc(B1-.2,B2+.1,g).gross,calc(B1+.2,B2-.1,g).gross],checks:4});
```
Executed in JS isolate; four assertions passed (conservation, no leak at gamma=1, zero work at equal fields, matching published formula). Output:
```json
{
  "x": {
    "b": 0.09119769119769121,
    "Q1": 1,
    "Q2": 0.09119769119769121,
    "QH": 0.5,
    "QC": 0.045598845598845604,
    "W": 0.4544011544011544,
    "QL": 0.4544011544011544,
    "internal": 0.9088023088023088,
    "published": 0.47611127910492895,
    "gross": 0.4544011544011544,
    "balance": 0
  },
  "P": 4.141947e-28,
  "E": 3.9762691199999997e-28,
  "targetRatio": 2.41432350534664e+29,
  "fieldCornerGross": [
    0.45423043603811725,
    0.4545716758004038
  ],
  "checks": 4
}
```

## Decision
CANCEL this scoped candidate for TGT-100: measured microscopic spin-energy conversion is useful quantum thermodynamics, not usable electrical power or an independent energy source. The fair conventional comparator for proposed scale-up is an externally heated reversible Otto cycle with the same effective working-level ratio (ideal internal bound 90.88%, not a plant-level comparator); no practical comparison justified without measured net external output. Evidence that could change practical screening verdict: independently logged steady-state delivered electrical load power and total preparation/control/reset inputs across complete repeated cycles, with a defined reservoir energy flux and uncertainty. Not requested from authors and no experiment, resource expenditure, contact, or simulation sweep authorized. No change to Breakthrough stage or prior candidate verdicts.
