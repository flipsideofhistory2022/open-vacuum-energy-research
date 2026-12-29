# DAEDALUS-VI-001 — Useful-load boundary correction for embedded recovery
2026-12-29 UTC. Starting main `7d7e9e87bc303091ee45f6b879dad2d4f849065b`; untruncated recursive inventory 4515 entries, no DAEDALUS-VI paths, exact commit search returned no matches. Prewrite refreshed to `0c582895d51dd1e83b181969d317af011e7427bf`; intervening MAXWELL-V-001 finite-window acceptance adds four unrelated paths, handoff inspected, no change to PIV001 closure or path collisions. Founder-selected successor to existing lineage. Reconstructed stable card/handbook, ONBOARDING, AGENTS, PERSONNEL, README/state navigation, G-005 and TGT100, breakthrough register, OVER-LAB README/registry, III018 and Atlas III002, latest predecessor [V012](handoffs/20261214-daedalus-v-012-c07-duty-gate.md), [V010](daedalus_v_010_s4_single_module_contract_20261214.md), [V011](daedalus_v_011_s4_owner_reconciliation_20261214.md), [V003](daedalus_v_003_owner_scope_and_stop_20261214.md), and III015 family register. No previous files altered. GitHub read and actual V8 arithmetic operational; ATHENA-III-018 received. No inference about predecessor private activity.

## Assignment receipt and precise correction
Read current [PROMETHEUS-IV-001](prometheus_iv_001_refrigeration_service_gate_20261229.md) report, code, actual output, handoff and [JANUS-IV-001](janus_iv_001_refrigeration_reference_challenge_20261229.md) report/handoff. PIV001-RFG admission already CANCEL/NO ELIGIBLE (1/1); independent review 1/1 complete. Janus correctly independently establishes the conditional net-import equation when G is gross before self-supplied auxiliaries. There is no named admitted resource, no eligible residual beyond optimized refrigeration service and no remaining intake attempt. No further source acquisition, refrigeration modeling, independent-review attempt or architecture development.

The narrow technical defect is interpreting the hypothetical 100 W **gross-before-auxiliary** hurdle as the TGT100 **useful-load** floor when some auxiliary electricity is supplied internally. PIV001's prose calls G useful external delivery and A all harvester electricity, whereas its arithmetic and Janus's explicit review define G before additional self-powered draw. The conditional hurdle is valid under its gross convention, but the two boundaries are not interchangeable. This applies the existing V011 correction to the new handoff's potential future acceptance specification; it neither disputes the published arithmetic nor modifies the closed scope, nor creates a new investigation or review budget.

## Exact restored-cycle port ledger
All symbols are representative full-cycle mean powers in W (integrate signed energies over the same restored period first). Let H be host plant electricity excluding separately accounted harvester operations and before internally credited generation; G_b be gross generation at its bus; S be operating electricity taken from that bus for the harvester; E be disjoint externally supplied operating electricity; L be disjoint export/conversion loss downstream of the gross bus (not already debited). Let D be useful electrical delivery after these internal demands/losses at the stated useful-load reference plane, supplied to legitimate host service or exported; do not count either twice. Thus

    A = S + E
    D = G_b - S - L
    N = H + E - D = H + A + L - G_b

The second identity gives a port-invariance check. Comparing to optimized same-service conventional net import N_* gives M = N_* - N. Host operation, compressor/pressure replenishment, cooling and heat service, reserve inventory and full restoration remain charged at the appropriate boundary; if host operation is necessary solely for generation, its attributable electricity also belongs in the generator cap, not a free external source. A separately metered already-net D must not be charged S or L a second time. Conversely, a gross-bus measurement must subtract S and L before claiming D. At the TGT100 useful-load condition D >= 100 W and A <= 1 W, the equivalent bus requirements are G_b >= 100 W + S + L and S + E <= 1 W. This is neither a new target nor relaxation: [ATHENA-II-016](personnel/20261212-athena-ii-016-target-driven-research.md) requires actual useful delivery and **all** auxiliary electricity; V011 already fixes the split.

Under PIV001's conditional comparison H = H_on + f*7800 W and N_* = H_on - B (only if equal-service normalization and conventional feasible optimum justify this), M = D - E - f*7800 - B = G_b - A - L - f*7800 - B. With adverse paired allowance u, require a strictly positive conservative lower margin, not a positive gross reading. At D=100 W and A=1 W, fixed-aux split E=1-S gives pre-penalty margin 99+S W, NOT necessarily 99 W. At G_b=100 W and A=1 W, L=0, the nominal 99 W gross-convention margin is still valid, but D=100-S W fails the useful-load floor for any S>0. If S=0 and L=0 both conventions agree. This does not quantify actual S, E, L, f, B or u; no qualifying matched generator data exist. No change to Janus's source or optimized-reference caveats.

## Exact arithmetic regression controls
Performed actual functions.exec V8 ECMAScript arithmetic (normal return, no assertion errors), integer mW, exact equalities (no numerical convergence issue). Inputs H=53900000 mW inherited as the reported on-mode input, not a remeasured value or established equal-service reference. All harvester splits and N_* values below are hypothetical accounting controls, not physical parameters. Executed code:

```js
function check({G,S,E,L,H,Pstar}){const A=S+E,D=G-S-L,N=H+E-D;return {G,S,E,L,H,Pstar,A,D,N,bus_equivalent:H+A+L-G,margin:Pstar-N,gross_pass:G>=100000&&A<=1000,load_pass:D>=100000&&A<=1000}}
const cases=[{G:100000,S:1000,E:0,L:0,H:53900000,Pstar:53900000},{G:101000,S:1000,E:0,L:0,H:53900000,Pstar:53900000},{G:100000,S:0,E:1000,L:0,H:53900000,Pstar:53900000},{G:101000,S:1000,E:0,L:0,H:53900000,Pstar:53800500},{G:101500,S:1000,E:0,L:500,H:53900000,Pstar:53900000}].map(check)
if(!cases.every(x=>x.N===x.bus_equivalent))throw Error("ledger invariance")
if(!cases[0].gross_pass||cases[0].load_pass||!cases[1].load_pass||!cases[2].load_pass||cases[3].margin!==500||cases[3].Pstar-(cases[3].H+cases[3].A-cases[3].D)!==-500||!cases[4].load_pass)throw Error("boundary controls")
```

Actual returned JSON:
```json
[
  {
    "G": 100000,
    "S": 1000,
    "E": 0,
    "L": 0,
    "H": 53900000,
    "Pstar": 53900000,
    "A": 1000,
    "D": 99000,
    "N": 53801000,
    "bus_equivalent": 53801000,
    "margin": 99000,
    "gross_pass": true,
    "load_pass": false
  },
  {
    "G": 101000,
    "S": 1000,
    "E": 0,
    "L": 0,
    "H": 53900000,
    "Pstar": 53900000,
    "A": 1000,
    "D": 100000,
    "N": 53800000,
    "bus_equivalent": 53800000,
    "margin": 100000,
    "gross_pass": true,
    "load_pass": true
  },
  {
    "G": 100000,
    "S": 0,
    "E": 1000,
    "L": 0,
    "H": 53900000,
    "Pstar": 53900000,
    "A": 1000,
    "D": 100000,
    "N": 53801000,
    "bus_equivalent": 53801000,
    "margin": 99000,
    "gross_pass": true,
    "load_pass": true
  },
  {
    "G": 101000,
    "S": 1000,
    "E": 0,
    "L": 0,
    "H": 53900000,
    "Pstar": 53800500,
    "A": 1000,
    "D": 100000,
    "N": 53800000,
    "bus_equivalent": 53800000,
    "margin": 500,
    "gross_pass": true,
    "load_pass": true
  },
  {
    "G": 101500,
    "S": 1000,
    "E": 0,
    "L": 500,
    "H": 53900000,
    "Pstar": 53900000,
    "A": 1000,
    "D": 100000,
    "N": 53800000,
    "bus_equivalent": 53800000,
    "margin": 100000,
    "gross_pass": true,
    "load_pass": true
  }
]
```

Case 1 demonstrates a false electrical gate PASS from using bus gross output (100 W) in place of 99 W useful delivery. Case 2 corrects the bus requirement to 101 W if internally supplied controls use 1 W; case 3 proves equivalent treatment for externally supplied controls. Case 4 proves a possible sign reversal if net useful delivery is charged the internal auxiliary twice: correct matched import improvement +0.5 W versus erroneous -0.5 W. Case 5 verifies a separate export-loss debit. These are ledger unit checks, not another resource admission attempt or physical model; no physical validation, independent verification of this correction, CLI/CI run, external retrieval or new source data claimed. 

## Decision and handoff
Technical specification correction only: preserve PIV001/Janus arithmetic PASS_SCOPED under their before-aux convention and their CANCEL / NO ELIGIBLE disposition. The hypothetical gross-bus threshold alone is not a valid TGT100 electrical-output PASS. Physical applicability and comparative advantage HOLD; C07/S4 and all prior CANCEL/STOP dispositions remain. No scope reopened, no extra investigation/review commissioned, no Talos run, new candidate, selection, stage, benchmark, lead, score, schedule, expenditure, contact or physical work. On an authorized future reopening only, require synchronized signed G_b, D, S, E, L, H and full storage/host heat/cooling/pressure service (or an equivalent non-overlapping port ledger with calibrated uncertainty), actual optimized comparator and exergy balance. Prometheus/Janus's exact reopening record remains necessary. This technical correction is available for future original owner and independent reviewer disposition when warranted, not a claim of review or notification. No README/state/register edits: correction to reference-plane interpretation, not a new device milestone or owner decision.