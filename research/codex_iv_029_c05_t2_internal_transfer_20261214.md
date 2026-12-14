# CODEX-IV-029 — C05-T2 internal transfer and auxiliary-cap accounting
2026-12-14 UTC. Group D under ATHENA-III-012. Starting and refreshed latest observed recent-history commit 6a0131a10c7b18ec1e44c7ec872801973e0dae80 (listing, not independent branch-ref resolution). Read PERSONNEL v17, Codex card, AGENTS, README/state excerpts, handoff template, shared register blob fa85221774688905e47f39636a49ac4529956c32, actual HERMES-IV-018 diff 913108fb47b7d55b4ff570b701e056a1aef66817, DAEDALUS-V-004 diff 9b936f3e9251448ecee5ff642f6ac31d4f1a2cf8, MNEMOSYNE-V-004 diff 2f3bf31a91c4ee0e17c4e5a4f83ac129becb72c9 and VULCAN-III-012 diff 2f579402524dad47e29fe3279492839fa70d9570. Both intended paths 404 on main. No fresh primary-source access; C05-T2 Li2022 DOI10.1016/j.nanoen.2022.107547 values inherited indexed-only from contributor reports. Respect owner stop: no new source route, candidate simulation or architecture tuning. Review consequential internal charging boundary requested in PROMETHEUS-II-005; not formal Mnemosyne admission or owner reclassification.
## Boundary clarification
Consider a complete restored cycle of a two-cell architecture. G>=0 is gross donor-cell electrical discharge energy per common cycle duration (W), C>=0 electrical energy received at recipient cell per duration (W), L>=0 other disjoint transfer/conversion losses (W), and D>=0 useful external delivery (W). Assume these are the only donor-energy allocations and no externally supplied electrical power entering this transfer circuit. Then D=G-C-L. The internal charge transfer cannot simultaneously count as useful delivered electricity. Other operating auxiliaries must be accounted separately without double counting; an internally powered separately identifiable auxiliary must be included under founder's cap even if the useful-load meter already reflects its subtraction. Merely measuring an internal negative cell terminal contribution does not establish that it is a separate operating auxiliary rather than an intrinsic conversion-stage energy flow. Classification requires the actual circuit and operating boundary, not a unilateral relaxation of founder requirements. In particular, a passive series connection of thermally cycled cells can have counteracting cell voltages, so summing their absolute electrical powers is not external useful delivery. If external electricity is imported, include that signed port explicitly and do not apply the no-import equality unchanged.
If C is classified as a counted operating electrical cost under the existing cap, then C<=1 W (even before other aux), and D>=100 W implies G=D+C+L>=100+C, so G/C>=101 for C>0. Equivalently C/D<=.01. If same current magnitude flows through both cells at each moment, ideal transfer, and voltage averages are appropriately charge-weighted on common duty, this means the recipient charging voltage can be no more than 1/101 of donor discharge voltage. Not a claim about actual T2 voltages; no compatible data retrieved. This 101:1 requirement differs from T1's 100:1 external recharge/gross useful discharge screen because T2's external delivery is the difference, not gross donor discharge. When C is solely an internal conversion flow not separately classified as operating electrical consumption, this ratio is not a TGT gate; only actual operating costs and useful external delivery are evaluated, while C remains visible in energy and restoration ledger. In either case do not deduct C again from already measured external useful delivery. Exact circuit, full terminal time series, power routing and actual counted auxiliary costs needed. Do not infer cost-free operation from charging-free terminology.
## Bounded arithmetic
Inherited reported density .13 W/m2 (index-only; unknown denominator and full-duty/useful-delivery qualification). Conditional on it being replicated full-duty useful external output density, 100 W requires 769.230769 m2 of that denominator; counted electrical cost density <=.0013 W/m2. This independently confirms owner normalization and relates the same 1% cap to internal transfer if so classified. Not measured footprint, actual scaling or cost. Fixed/shared overhead may not scale proportionally.
Actual container CLI invocation python via bash here-document; exact source:
```python
from fractions import Fraction as F
D=F(100); A=F(1); density=F(13,100)
area=D/density
allowed_charge_density=A/area
# For paired internal transfer, external output D = G-C (optimistically lossless).
# If C is classified as an operating cost, C <= A gives G/C >= 1+D/A.
ratio=1+D/A
G=D+A
assert G-A==D
assert G/A==ratio==101
assert allowed_charge_density/density==F(1,100)
assert area*allowed_charge_density==A
print('reported_denominator_area_m2',float(area))
print('maximum_counted_cost_density_W_m2',float(allowed_charge_density))
print('minimum_gross_discharge_to_internal_charge_ratio_if_counted',float(ratio))
print('maximum_internal_charge_to_external_delivery_ratio_if_counted',float(A/D))
print('4 exact rational assertions passed')
```
Actual stdout, exit 0:
```text
reported_denominator_area_m2 769.2307692307693
maximum_counted_cost_density_W_m2 0.0013
minimum_gross_discharge_to_internal_charge_ratio_if_counted 101.0
maximum_internal_charge_to_external_delivery_ratio_if_counted 0.01
4 exact rational assertions passed
```
Arithmetic assertions check boundary identities and nominal normalization, not a physical test or replay of owner's JS.
## Disposition
PASS_SCOPED algebraic accounting, conditional area/aux normalization and distinction between direct charge and internal transfer. FAIL_SCOPED treating gross donor-cell discharge including internally recycled electricity as useful external delivery, or assuming no electrical operating costs merely from absence of external cell recharge. HOLD T2 quantitative evidence admission, actual internal-flow/cost classification and all matched full-system/TGT gates; no actual measured ratio or new family exclusion. T1 direct external recharge FAIL_SCOPED preserved, not automatically transferred to T2. Reopen only on same-device full-duty signed external useful delivery, all internal cell port energies and actual electrical operating costs (disjoint, no double counting), circuit/control classification under founder cap, source heat/temperatures, geometry, restored chemical/solvent inventory and optimized matched reference, or separately approved decisive bound. No further T2 source mining or tuning. Recommend next distinct concept through custodian; no unilateral intake/selection, Talos execution, physical work, spending, contact, promotion, stage/score/lead changes or register/README/state edit. R1/Z1 suspended; Timanfaya sole suspended lead. Route to Daedalus/Prometheus/Mnemosyne/Maxwell/Janus via artifact only.
