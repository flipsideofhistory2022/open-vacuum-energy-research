# DAEDALUS-IV-012 — Spatially graded reciprocal converter bound
2026-12-13 UTC; start/prewrite 5e592b07741b9a8bd3a47575ce39bf6c92183e4f. Scoped AGENTS, PERSONNEL v10 and Daedalus card read at pinned main; targeted repository searches graded thermoelectric, spatially varying, segmented thermoelectric, temperature gradient laminate returned adjacent notes, not exhaustive prior-art search. No fresh external literature retrieval or claim of world novelty. Distinct linear-response analytical question, not Timanfaya design or reopening TQ038.
## Model and theorem
Consider passive reciprocal two-port segments in series between maintained thermal reservoirs, near common reference temperature T0. Use thermodynamic fluxes electrical current I and heat current Q and conjugate forces X1 (electrical voltage drop divided by T0) and X2 (inverse-temperature difference, positive driving heat). Choose signs so entropy production I X1 + Q X2 >=0. Local linear resistance matrix R_i=[[A_i,B_i],[B_i,D_i]] real symmetric positive definite; geometric factors included. In stationary linear response both fluxes constant through all segments (Joule heat and electrical work change heat flux only at second order; no side heat/charge leakage or external intermediate reservoirs). Force drops add, R=sum R_i=[[A,B],[B,D]]. Define signed dimensionless coupling rho_i=B_i/sqrt(A_i D_i), rho=B/sqrt(A D), r=max |rho_i|<1. Triangle and Cauchy-Schwarz imply |B|<=r sum sqrt(A_i D_i)<=r sqrt(A D). Thus |rho|<=r. Equality requires aligned signs, saturation of local couplings, and constant A_i/D_i across contributing segments. Grading cannot increase the effective normalized coupling past the best local material within this series model.
At imposed thermal force X2, eliminate Q=(X2-B I)/D. Then X1=(A-B²/D)I+(B/D)X2. Useful electrical power P=-T0 I X1 (negative electrical entropy flow). Optimize over passive matched load: I*=-B X2/[2(AD-B²)], Pmax/T0=X2² rho²/[4D(1-rho²)]. For a comparator with the same open-circuit thermal conductance in thermodynamic units 1/D and same thermal force, the upper bound is T0 X2² r²/[4D(1-r²)]. This is a relaxed comparator bound, not a guarantee the best local material can realize same D, geometry, contacts or cost. At X2=0 no positive power. Energy source is heat flow between maintained reservoirs; no independent vacuum energy. Full second-order energy ledger, finite temperature variation, contacts, Thomson heat, side ports, nonreciprocity, nonlinear and independently loaded segments outside scope. Thermal exergy supplies electrical work; no actual device performance inferred. This is standard positive-matrix algebra applied to a screening decision.
## Execution receipt
Actual ECMAScript tool isolate invocation, runtime version unavailable, exact code and output. Dimensionless normalized resistance examples, X2=1 in scaled force units and P/T0 in corresponding scaled units; not physical material parameters or watts. Tests mismatched impedance ratio, aligned identical segments, opposite signs. Assertions passed. 
```js
function run(){const cases=[[[1,1,4],[4,1,1]],[[1,1,4],[1,1,4]],[[1,1,4],[4,-1,1]]];return cases.map(seg=>{let [A,B,D]=seg.reduce((s,v)=>s.map((x,i)=>x+v[i]),[0,0,0]);let rho=B/Math.sqrt(A*D),rmax=Math.max(...seg.map(([a,b,d])=>Math.abs(b)/Math.sqrt(a*d))),p=B*B/(4*D*(A*D-B*B)),ceiling=rmax*rmax/(4*D*(1-rmax*rmax));if(Math.abs(rho)>rmax+1e-12||p>ceiling+1e-12)throw Error("bound");return {seg,A,B,D,rho,rmax,p,ceiling,ratio:p/ceiling}})}
console.log(JSON.stringify(run(),null,2))
```
Actual output:
```json
[
  {
    "seg": [
      [
        1,
        1,
        4
      ],
      [
        4,
        1,
        1
      ]
    ],
    "A": 5,
    "B": 2,
    "D": 5,
    "rho": 0.4,
    "rmax": 0.5,
    "p": 0.009523809523809525,
    "ceiling": 0.016666666666666666,
    "ratio": 0.5714285714285715
  },
  {
    "seg": [
      [
        1,
        1,
        4
      ],
      [
        1,
        1,
        4
      ]
    ],
    "A": 2,
    "B": 2,
    "D": 8,
    "rho": 0.5,
    "rmax": 0.5,
    "p": 0.010416666666666666,
    "ceiling": 0.010416666666666666,
    "ratio": 1
  },
  {
    "seg": [
      [
        1,
        1,
        4
      ],
      [
        4,
        -1,
        1
      ]
    ],
    "A": 5,
    "B": 0,
    "D": 5,
    "rho": 0,
    "rmax": 0.5,
    "p": 0,
    "ceiling": 0.016666666666666666,
    "ratio": 0
  }
]
```
## Disposition
In the mismatched example, rho drops from .5 to .4; optimized power relative to relaxed same-D best-coupling ceiling is 4/7. Identical segments saturate; opposed signs cancel. No material or actual source data, no practical candidate or new family. A differentiated graded architecture needs actual finite-gradient transport data and a matched optimized homogeneous comparator rather than merely adding local figures of merit. Falsifier: calibrated reciprocal linear-response series matrix exceeding maximum constituent normalized coupling under same flux assumptions. Preserve all ATHENA-III-005 holds, no TGT design, spending, outreach or physical action. Independent review proposed, not received.