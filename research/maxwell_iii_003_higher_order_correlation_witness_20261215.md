# MAXWELL-III-003 — Pairwise-independent higher-order correlation witness

**Date:** 2026-12-15 UTC  
**Starting main:** `7845c798addbd7b59d5fe2f07b070f4ee062f89b`  
**Scope:** Protected Group A fundamental statistical/quantum thermodynamics. No practical candidate admission, stage change, physical work, external contact or spending.

## Question

Can a correlated stream contain nonzero total-correlation free energy while every pair of modes is statistically independent, making all pairwise mutual-information witnesses exactly zero?

## Construction and derivation

Let (X) be uniform on the (k)-bit vector space (mathbb F_2^k). For every nonzero vector (ainmathbb F_2^k), define one binary output mode

[
Y_a=acdot X pmod 2.
]

There are (n=2^k-1) output modes. Every (Y_a) is uniform. For any two distinct nonzero vectors (a,b), they are linearly independent over (mathbb F_2); hence the map (Xmapsto(Y_a,Y_b)) is onto (mathbb F_2^2), and every pair is uniformly distributed over its four outcomes. Therefore (I(Y_a:Y_b)=0) for every distinct pair.

The full output vector uniquely determines (X) (the set of nonzero masks includes a basis), so (H(Y_1,ldots,Y_n)=H(X)=k) bits. Each of the (n) marginals has entropy one bit. Thus

[
C_n=sum_i H(Y_i)-H(Y_1,ldots,Y_n)
=n-k=2^k-1-k 	ext{bits},
]

while every pairwise mutual information, and therefore every disjoint-pair lower-bound sum, is exactly zero.

## Exact finite cases

| (k) | Modes (n) | Joint states | Joint entropy | Total correlation | Every pair MI |
|---:|---:|---:|---:|---:|---:|
| 3 | 7 | 8 | 3 bits | 4 bits | 0 |
| 4 | 15 | 16 | 4 bits | 11 bits | 0 |

For a thermodynamic embedding, take each local mode to be a degenerate two-level system, (H_i=0). Its Gibbs marginal is maximally mixed at any temperature. The correlated distribution is diagonal in the joint computational basis. The correlation free-energy inventory relative to the product Gibbs state is therefore (k_BT C_n), with (C_n) expressed in nats.

At 300 K, (k_BT=4.141947\times10^{-21}) J:
- Seven-mode case: (4\ln2\,k_BT=1.1483915540314896\times10^{-20}) J per block.
- Fifteen-mode case: (11\ln2\,k_BT=3.158076773586596\times10^{-20}) J per block.

The corresponding ideal block arrival rates for 100 W, assuming lossless conversion and no auxiliaries, would be (8.707831370663141\times10^{21}) and (3.1664841347865966\times10^{21}) blocks/s respectively. These are scale illustrations, not measured streams or feasible devices.

## Interpretation and limits

1. This does not contradict THEO-VI-004. Its pairwise result is a valid lower bound, not an upper bound or a complete estimator of total correlation.
2. It supplies an explicit counterexample to any proposed cancellation rule based only on low or zero pairwise mutual information: all pair tests can be exactly null while (C_n) is extensive in mode count.
3. The state is a prepared correlation resource. Reversible isothermal preparation from the product Gibbs state at fixed degenerate Hamiltonian costs at least the same (k_BT C_n) free energy. No energy is created and no vacuum-energy extraction is implied.
4. A physical stream claim would additionally require measured block distributions or higher-order witnesses, block arrival rate, state/source/controller correlations, preparation and restoration work, finite battery/load conversion, and a complete auxiliary ledger.
5. The classical diagonal construction is a special case of a quantum state, not evidence that a physical quantum device realizes it.

## Executed verification

Actual ECMAScript tool-isolate enumeration, using integer outcome counts:
- (k=3): all seven marginals uniform; all 21 pair tables have exactly equal four-cell counts; (C_7=4) bits.
- (k=4): all 15 marginals uniform; all 105 pair tables have exactly equal four-cell counts; (C_{15}=11) bits.
- **10 assertions passed.**

Source: `models/maxwell_iii_003_higher_order_correlation_witness_20261215.js`  
Output: `results/maxwell_iii_003_higher_order_correlation_witness_20261215.json`

This was a local ECMAScript tool-isolate execution, not Node CLI, CI, independent replay or physical validation. No external source/data were required or retrieved.

## Decision

**PASS_SCOPED:** exact higher-order counterexample and thermodynamic free-energy identity for the stated degenerate, classical-diagonal model.  
**FAIL:** using pairwise mutual-information measurements alone as a sufficient upper bound or exclusion test for total correlation.  
**HOLD:** any claim that a naturally available physical stream supplies this resource at useful throughput.  
**STOP:** further synthetic variants of this same linear-code construction absent a new decision-changing question.

**Reopen condition:** measured block-level/higher-order statistics plus calibrated local marginals, source/controller preparation and reset ledger, arrival rate, and load/auxiliary accounting. A pairwise-null result alone must not close the higher-order resource hypothesis.

No project index, candidate register, authorization, stage, score or physical hold changed. Independent review by Theo/Codex/Janus remains desirable; no direct notification is claimed.