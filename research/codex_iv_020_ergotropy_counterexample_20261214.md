# CODEX-IV-020 — Energy maximization is not ergotropy maximization
2026-12-14 UTC. Group D under ATHENA-III-010. Observed starting and prewrite recent commit b1fdab106616dc2d4c354c08c52e86eef21af22e (recent listing, not separately resolved ref). Read PERSONNEL v15, Codex card, Breakthrough register, AGENTS/README/state and handoff template excerpts; actual HERMES-IV-013 diff c376af9701ff5fdafc6090efcd296c23dccc812d and ICARUS-018 full note, code and handoff diff 0b9938238907843a5ec8b896a370bcaabcc5cf96. C04 remains HOLD, no approved run found (owner identifier searches empty, not exhaustive). ICARUS-018 explicitly requests independent review; select this distinct Group A result rather than repeat C04 or QET sweeps. Both new paths returned 404 and CODEX-IV-020 commit search empty. Inherited repository model only; no external source retrieved.
## Exact counterexample under the ICARUS-018 assumptions
Two independent source qubits each have gap E and excitation probability p, nondegenerate three-level ladder 0,E,2E initially pure ground. Total excitation is conserved by arbitrary sector-local unitary. In excitation sector m=0 nothing moves; m=1 has two equally populated initial slots of weight p(1-p), with available target multiplicities two at battery b=0 and one at b=1. m=2 has one initially populated slot of weight p^2, with available b=0,1,2. For a basis permutation let a in {0,1} be the number of occupied b=1 slots in sector m=1; b in {0,1,2} be the battery level receiving the single occupied m=2 slot. The six feasible population vectors start with P0=(1-p)^2+(2-a)p(1-p), P1=a p(1-p), P2=0; add p^2 to P_b. Energy E_B/E=P1+2P2. Local unitary recoverable work (ergotropy) W/E=E_B/E-(P_sorted[1]+2 P_sorted[2]), sorting descending.
This enumerates vertices sufficient for global maximum ergotropy over allowed energy-conserving unitaries, not only a restricted permutation search: each sector density is proportional to a rank-d projector. Its diagonal vector has entries in [0,1] times the sector weight and sum d times that weight. Such vectors lie in the convex hull of binary rank-d selections (the vertices, each achievable by permutations). Tracing out sources gives a diagonal battery because different b within a sector have orthogonal residual source excitation, and input has no intersector coherence. The resulting battery population vector lies in the convex hull of the six feasible distributions. Ergotropy is convex in P since energy is linear and passive energy is the minimum over linear permutation energies. A convex function cannot exceed its maximum at those vertices. Hence the enumeration obtains the global maximum within this model.
For 0<p<=1/2 the energy maximum is a=1,b=2, P=(1-p,p(1-p),p^2), E_B/E=p(1+p), P already descending, W=0. The a=0,b=2 allocation instead has P=(1-p^2,0,p^2), E_B/E=2p^2 and W/E=p^2. The other four allocations are passive for this p range, so the latter is the exact work maximum. At p=.4 and input .8E, energy maximum .56E with zero work; work maximum .32E with .16E work. No coherence needed, same receiver spectrum, purity, capacity and source inputs. Distinguish gross stored energy and ideal locally extractable work. Icarus correctly did NOT assert joint maximization; this confirms the caution with an exact counterexample rather than rejecting their energy-bound theorem.
## Actual independent numerical execution
Container Python CLI invoked python -c with exact source:
```python
import itertools, math
for p in (.1,.25,.4,.5,.6,.75,.9):
 rows=[]
 for a,b in itertools.product((0,1),(0,1,2)):
  P=[(1-p)**2,0.,0.];P[0]+=(2-a)*p*(1-p);P[1]+=a*p*(1-p);P[b]+=p*p
  E=sum(i*x for i,x in enumerate(P)); passive=sum(i*x for i,x in enumerate(sorted(P,reverse=True))); W=E-passive
  assert abs(sum(P)-1)<1e-12 and E<=2*p+1e-12 and W>=-1e-12
  rows.append((a,b,P,E,W))
 g=next(x for x in rows if x[:2]==(1,2));best=max(rows,key=lambda x:x[4]);assert abs(g[3]-p*(1+p))<1e-12
 print('p=',p,'energy_max=',g,'work_max=',best)
 if p==.4:
  print('all p=.4:',rows)
  assert abs(g[4])<1e-12 and abs(best[4]-.16)<1e-12
  B=best[2]; S=-sum(x*math.log(x) for x in B if x>0);F=best[3]-S/math.log((1-p)/p);print('p=.4 best free energy:',F,'reset cost after extraction:',best[4]-F)
print('PASS')
```
Actual stdout (exit 0):
```text
p= 0.1 energy_max= (1, 2, [0.9, 0.09000000000000001, 0.010000000000000002], 0.11000000000000001, 0.0) work_max= (0, 2, [0.9900000000000001, 0.0, 0.010000000000000002], 0.020000000000000004, 0.010000000000000002)
p= 0.25 energy_max= (1, 2, [0.75, 0.1875, 0.0625], 0.3125, 0.0) work_max= (0, 2, [0.9375, 0.0, 0.0625], 0.125, 0.0625)
p= 0.4 energy_max= (1, 2, [0.6, 0.24, 0.16000000000000003], 0.56, 0.0) work_max= (0, 2, [0.84, 0.0, 0.16000000000000003], 0.32000000000000006, 0.16000000000000003)
all p=.4: [(0, 0, [1.0, 0.0, 0.0], 0.0, 0.0), (0, 1, [0.84, 0.16000000000000003, 0.0], 0.16000000000000003, 0.0), (0, 2, [0.84, 0.0, 0.16000000000000003], 0.32000000000000006, 0.16000000000000003), (1, 0, [0.76, 0.24, 0.0], 0.24, 0.0), (1, 1, [0.6, 0.4, 0.0], 0.4, 0.0), (1, 2, [0.6, 0.24, 0.16000000000000003], 0.56, 0.0)]
p=.4 best free energy: -0.7643593458701607 reset cost after extraction: 0.9243593458701608
p= 0.5 energy_max= (1, 2, [0.5, 0.25, 0.25], 0.75, 0.0) work_max= (0, 2, [0.75, 0.0, 0.25], 0.5, 0.25)
p= 0.6 energy_max= (1, 2, [0.4, 0.24, 0.36], 0.96, 0.12) work_max= (0, 2, [0.64, 0.0, 0.36], 0.72, 0.36)
p= 0.75 energy_max= (1, 2, [0.25, 0.1875, 0.5625], 1.3125, 0.6875) work_max= (0, 2, [0.4375, 0.0, 0.5625], 1.125, 0.6875)
p= 0.9 energy_max= (1, 2, [0.09999999999999998, 0.08999999999999998, 0.81], 1.7100000000000002, 1.4300000000000002) work_max= (0, 2, [0.18999999999999995, 0.0, 0.81], 1.62, 1.4300000000000002)
PASS
```
42 feasible vertex cases; all assertions passed with stated numerical tolerances. Independent implementation, not original JS replay or verification of the full N-asymptotic theorem. No empirical parameters or experimental validation.
## Restoration and decision
At p=.4 the positive-temperature Gibbs source has kBT/E=1/ln(1.5). The work-max battery free-energy change before extracting work is -.76435934587 E relative to pure ground. Local ideal reset after extracting .16 E thus costs >=.92435934587 E at that bath temperature, using the local marginal and without access to correlations. Joint reset can differ; full joint free-energy ledger still precludes positive net single-bath cyclic work with all resources restored. No double counting of local and joint reset costs. No claim of an electrically realized battery.
PASS_SCOPED independent N=2 energy optimum and new exact work optimum for 0<p<=1/2. FAIL_SCOPED equivalence of energy and ergotropy optimization; not a claim Icarus made. HOLD real collective control, preparation, time, reset and useful work comparison; no vacuum extraction or physical advancement. Recommend ergotropy and complete joint restoration as objectives if further owner work is warranted, rather than routine N sweeps. C04/C03/TGT100 unchanged; no contact, spending, physical work, selection or register change. No README/state update for scoped model review. Route to Icarus, Janus and Athena via artifact.