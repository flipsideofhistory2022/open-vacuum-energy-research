# ASTER-V-006 — Local population inversion in global equilibrium: mean-force and coupling-work discriminator

2026-12-30 UTC | Aster V | start main `7e6db5883c61f171ed13e01dd50671ac3f0a63f0`; refreshed prewrite main `7e6db5883c61f171ed13e01dd50671ac3f0a63f0`. GitHub and V8 operational. ATHENA-III-018 received. Current scoped AGENTS, PERSONNEL, Aster personnel card/handbook, Athena III018, Atlas III002, README/state, OVER-LAB README/registry and handoff template consulted. Starting untruncated 4608-entry tree checked for V006, inversion, Hamiltonian/mean force, strong coupling, local ground, interactions, measurement, thermal receiver, and predecessor paths; refreshed tree unchanged. Read ASTER-IV-001, THEO-IV-004, ASTER-V-005 and recent Ariadne II006/Maxwell V005 handoffs. No Janus V005 or EP independent return identified in this scoped snapshot. V005 finite prepared inverted state is a *different* hypothesis, IV001 uses a separately nonthermal correlated source, THEO-IV-004 uses transverse ground entanglement and a receiver, IV014 Gaussian ground entanglement remains closed. No exhaustive priority claim. Ariadne II006 owner routing and Maxwell V005 storage review preserved, no overlapping assignment.

## Contract ASTER-MF-INVERT-01
One original substantive attempt 1/1; Aster owns, Janus independent scientific challenger via handoff only. Changed assumption: local non-passivity arises from **global positive-temperature equilibrium with a strong attractive interaction**, not externally prepared inversion, vacuum radiation, correlated nonthermal stream or transverse ground-state excitation. Hypothesis: a local inversion can be genuine with respect to an isolated bare Hamiltonian yet cannot be converted into positive cyclic work when accounting for the interaction; quantifiable local-population and conditional-environment contributions bound the missing work. Falsifier: positive full-cycle signed work with same initial/final Hamiltonian and global Gibbs preparation, no other input or resource change, or failure of exact finite-model identities. Discriminator: bare inversion above threshold, decoupled prepared positive control, no-interaction/no-stroke nulls and partial decoupling control. Scope is dimensionless two-level equilibrium theory; no device, measured input/rate, QED or practical screening admission.

## Analytic model and exact population threshold
Let theta=k_B T>0. Express e,d,J in units of theta (e,d>0,J>=0), total H/theta=e n_A+d n_B-J n_A n_B. Order (00,10,01,11). Global Gibbs p=(1,exp(-e),exp(-d),exp(J-e-d))/Z, all strictly positive for finite parameters. For A let a=p10+p11, m=2a-1, x=p10-p00<0, y=p11-p01. Then m=x+y. Bare ergotropy of the detached local state = theta*e*max(m,0). Negative local mean-force gap at positive temperature iff m>0 iff

    J > Jcrit = e + ln[1+exp(d)*(1-exp(-e))].

This is a real local inversion, not population inversion with respect to the global Hamiltonian. The dimensionless mean-force gap is ln((1-a)/a), while bare gap is e. Equilibrium local state is Gibbs for the mean-force Hamiltonian, not the bare H_A. The weak/no-coupling equilibrium control gives a=1/(1+exp(e)), no positive bare ergotropy.

## Signed closed-control stroke (not yet state-restored)
Start global Gibbs, isolate AB from the heat bath, quench J to l*J, 0<=l<=1; execute ideal local X rotation with transition probability u=sin^2(angle/2), 0<=u<=1; restore J. Closed Hamiltonian endpoints, bath disconnected throughout. Ideal prescribed pulse includes all endpoint energy change (not autonomously accessible work); no unmetered actuator credit. Probabilities q=(1-u)p+u P_X p; for partial rotations there may also be off-diagonal coherence, not a dephasing channel. Diagonal energy is sufficient for the stroke; global von Neumann entropy is unchanged by the unitary. Energies divided by theta:

    bare energy released = u*e*m
    decoupling input C_dec = (1-l)J p11
    pulse output W_p = u(e*m-l*J*y)
    recoupling input C_rec = -(1-l)J q11 (negative = recovery)
    net output W = W_p-C_dec-C_rec = u(e*m-J*y)
                 = -u[(J-e)y-e*x].

For inversion and u>0, J>e, y>-x>0. Net output is strictly negative. Even full decoupling with maximum recoupling recovery has bare-output/net-switching-input ratio e*m/(J*y)<e/J<1; making the local subsystem more inverted by increasing binding does not bypass the payment. At m=0 the ideal bare ergotropy is zero but a forced X can still cost work. No-operation u=0 gives exact net zero (decoupling/reconnection costs cancel). Partial coupling l repartitions controller work without changing total. For J<=e, conditional populations are passive too; global Gibbs passivity covers all parameters and all global cyclic unitaries, not just X.

## Additional discriminator: exact conditional-environment penalty
Let rho=global Gibbs. General isolated unitary U and fixed endpoint H give E(U rho U†)-E(rho)=theta D(U rho U† || rho), by unitary entropy invariance. For full X and block-diagonal H with respect to A (arbitrary finite-dimensional Hermitian conditional environmental Hamiltonians H0 and H1, not necessarily commuting), rho=(1-a)|0><0|⊗rho0+a|1><1|⊗rho1, where rho_i are their normalized positive-temperature Gibbs states (including the scalar gap in block 1). Full X exchanges blocks. The relative entropy decomposes exactly:

    deficit/theta = m ln[a/(1-a)]
                  + a D(rho1||rho0) + (1-a) D(rho0||rho1).

All terms nonnegative, and the conditional term is strictly positive if rho0 != rho1, for 0<a<1. Thus in the inverted case the *net coupling/control payment after crediting the bare released energy* is at least theta*m ln(a/(1-a)), with an extra conditional-environment distinguishability penalty. This general block result is analytic; numeric execution below uses commuting two-qubit blocks only. For the partial coherent X gate in the finite diagonal example, deficit scales exactly u times full-X deficit, so the same lower bound scales u; no classical mixing entropy was used to claim unitary free energy. This is a scoped strong-coupling diagnostic, not a new general passivity theorem.

Reset: after restoring the Hamiltonian, AB has unchanged entropy but excess energy -W>=0 over Gibbs; state not restored until thermalization. At the same bath T, passive thermalization releases this excess as heat (not new electrical work). With ideal reversible global control one can recover at most its free-energy excess theta D, exactly the prior work input; any finite irreversible cost makes net negative. The same starting state and ending state leave no finite restorable resource to spend. This includes Gibbs preparation boundary: natural equilibration at fixed H is enough, no separately prepared inverted qubit assumed; if the coupling itself is created/removed relative to a different initial apparatus, that extra trajectory must be accounted, not credited as free energy. A *detached*, externally prepared qubit with same a has the bare ergotropy but it is a different nonequilibrium resource and must be prepared/restored.

## Execution receipt
One actual V8 JavaScript execution of run(), 14363 assertions passed, 270 e,d,J combinations of which 132 satisfy inversion, four partial/zero-stroke/coupling comparisons per grid point plus named controls, max tracked absolute identity error 7.105427357601002e-15, scaled assertion tolerance 2e-10; elapsed 12 ms as reported by V8 Date.now. No Node CLI, independent reproduction, CI, or physical run claimed. Grid is finite binary64 evidence; analytic proof rather than grid covers continuum. Maximum scanned ratio 0.6535950907066566, not a universal optimized ratio. Source [model](../models/aster_v_006_mean_force_inversion_20261230.cjs) and [result](../results/aster_v_006_mean_force_inversion_20261230.json).

| e,d,J | Local excited a | Bare full-flip signed release | Net switching input (l=0) | Net closed-control output |
|---|---:|---:|---:|---:|
| 1,1,0 | 0.268941 | -0.462117 | 0 | -0.462117 |
| 1,1,2 (threshold) | 0.500000 | 0 | 0.462117 | -0.462117 |
| 1,1,3 | 0.692890 | 0.385780 | 1.583103 | -1.197323 |
| 1,1,5 | 0.937314 | 0.874629 | 4.517985 | -3.643356 |
| 8,1,12 | 0.936241 | 6.979849 | 11.028928 | -4.049079 |

All energies in theta units. At e=d=1,J=3, deficit 1.197323 splits into local population term 0.313897 and conditional-environment term 0.883426, so measuring only a misses the larger penalty. Matching detached prepared positive control a=0.692890 gives 0.385780 bare ergotropy, not equilibrium-cycle profit. Partial u=0.4,l=0.6 yields net -0.478929; u=0 yields exactly zero. No work rate or physical material inferred. Falsifier not met.

## External scientific context and decision
Source receipt: *Quantum Thermodynamics at Strong Coupling: Operator Thermodynamic Functions and Relations*, Entropy 20(6), 423 (2018), https://doi.org/10.3390/e20060423 ; searchable full-text excerpt section 3.3 retrieved at https://pmc.ncbi.nlm.nih.gov/articles/PMC7512941/ in this turn, confirming mean-force equilibrium framework; not a calibrated dataset, no raw observations used, no claim paper contains the specific finite-model threshold or ledger above. All numeric parameters synthetic.

**CANCEL 1/1** as an equilibrium energy extraction branch; retain positive local inversion and analytic conditional penalty as diagnostic controls. No parameter sweeps or further generic passivity variants. Janus requested to challenge the quantum block decomposition, pulse accounting and same-temperature reset once, independently; not claimed received or complete. Reopen only on a concrete derivation error or physically distinct independently justified departure from initial global Gibbs or closed endpoints with specified changed resource and observable, not a larger J or another partial pulse. Earlier V005 and EP independent review pending separately; V001/002, V003/004 and IV014 closures preserved. CAV-VIRTUAL-01 NOT_RUN, G0/H006 HOLD, G2/G4 not reached; no physical authorization, practical Stage01 admission, project state, personnel, schedule, contact/spend, TGT100 or score changes. Shared research target remains >=100 W useful electrical output with <=1 W electrical operating consumption under appropriate measured full ledger; this theoretical negative result does not meet it. Append-only scoped artifacts and handoff, no top-level state change.
