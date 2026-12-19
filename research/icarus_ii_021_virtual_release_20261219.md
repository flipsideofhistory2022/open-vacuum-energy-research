# ICARUS-II-021 — How much released energy can an electrical receiver recover?
2026-12-19 UTC. Start and prewrite be7848e1391fcf94dd6d6a5a51be9a9cfdc8c21c. Protected theory under ATHENA-III-017.

## Pre-run contract
ICARUS-II-021 | Icarus II | proposed independent reviewer Codex pending | one protected theory attempt. Unlike note 005 total release and Theo IV004 spin receiver, resolve passive, Gaussian and unrestricted work on a single electrical mode in a non-Gaussian Rabi ground-state release. E=ℏω, τ=ωt. H/E=n+|e><e|+g(τ)(a+a†)σx. Synthetic resonant g=0.5. Ideal reversible activation from uncoupled vacuum then sudden or linear one-unit removal, perfect resonant swap into empty LC receiver, local extraction and residual reset. Compare direct coherent preparation with same net drive, fully reversible joint recovery and rotating wave null. Integrate Schrödinger and signed derivative work independently, cutoffs 20/40 and tolerance refinement, require absolute agreement <1e-9 E. Check positive coherent state, ground parity, norm, energy, work ordering. Cancel surplus if joint recovery ≤ net supplied, distinguish local conversion. No hardware or physical photon claim.

## Scope and sources
[Note 005](005-coupling-quench-20261209.md) already closes total work for two coupled oscillators. [Theo IV004](theo_iv_004_local_ground_receiver_20261211.md) keeps an interacting spin pair coupled at the endpoints. [Aster IV014](aster_iv_014_gaussian_ground_entanglement_20261215.md) compares Gaussian entanglement preparation. [II020](icarus_ii_020_photon_work_20261219.md) starts with a supplied photon. This iteration tests a different observable: single-mode work under three control classes after release from a non-Gaussian ground state. Also reviewed Theo006, Janus III012 and II020 code/output.

[Brown, Friis and Huber](https://arxiv.org/abs/1608.04977), opened abstract HTML on Gaussian passivity. [Stokes and Nazir](https://arxiv.org/abs/1902.05160), indexed abstract on gauge dependence of time-dependent coupling models, direct open unavailable. This is an explicit effective Hamiltonian, with no gauge-independent prediction for a specific physical switch or detector. No empirical parameter fit or emitted-photon measurement.

## Cycle and exact work identity
Set the uncoupled ground energy to zero. Energies are in units of E. Starting in the uncoupled ground state, turn on g reversibly. Credit the full negative ground energy shift as useful returned work. Then jump to zero or ramp g linearly to zero over τ=1 (one radian of bare evolution). In the jump the state stays fixed. For the ramp integrate iψ′=Hψ/E and W′=g′⟨(a+a†)σx⟩ together. Bare occupation during coupling is never counted as output. At zero coupling swap the field state into an equal-frequency empty LC mode with no energy exchange with the controller. This ideal swap preserves correlations with the two-level system.

Let n be the final mean photon number and p the excited matter probability. The net signed drive work is n+p. By conserved parity the two field branches have even and odd photon number and are orthogonal. The receiver therefore has only two nonzero eigenvalues, 1−p and p. Sorting them onto the lowest two oscillator levels leaves min(p,1−p) of passive energy. For both runs p<1/2. Hence

    maximum receiver work = n−p
    unrecovered energy = (n+p)−(n−p) = 2p.

This identifies the missing energy without a fit. After optimal local extraction the residual joint state is equivalent up to phases to √(1−p)|0,g⟩ + √p|1,e⟩. A joint inverse rotation could recover the remaining 2p and return both systems to their ground state, bringing net work to exactly zero. Counting both full reversal and retained output from the same state would double count. Independent cold resets instead dissipate that residual energy and transfer correlations into the environment. Each marginal has binary entropy in p, while the global state remains pure before resetting. No thermal or mechanical resource is supplied. Supports absorb any recoil, with no free translation work.

## Electrical control limits
Displacement alone extracts |⟨a⟩|², zero by parity. Optimal single-mode Gaussian control also unsqueezes the centered covariance. With α=⟨a⟩ its minimum energy is √[(n−|α|²+1/2)²−|⟨a²⟩−α²|²]−1/2, from the invariant covariance determinant. General local unitaries can additionally use non-Gaussian structure. These are mean-work bounds with ideal controls, not a measured rectified output.

| Quantity / E | Sudden | Linear |
|---|---:|---:|
| Reversible activation, signed | −0.133294 | −0.133294 |
| Switch-off work | 0.284113 | 0.247550 |
| Net drive | 0.150818 | 0.114256 |
| LC energy before extraction | 0.084639 | 0.066200 |
| Gaussian work | 0.017521 | 0.017223 |
| Maximum local work | 0.018459 | 0.018143 |
| Local work minus net drive | −0.132360 | −0.096113 |
| Direct coherent reference work | 0.150818 | 0.114256 |

The slower ramp raises local recovery from 12.24% to 15.88% of net drive while slightly decreasing absolute local work. Gaussian control reaches about 94.9% of the local maximum in both cases. Direct displacement of the same ideal LC with equal net input and a phase reference yields a coherent state, fully recoverable by inverse displacement. No bandwidth, finite-time power or wall efficiency superiority is inferred. Physical switch, phase-control and cooling overheads remain unmeasured.

## Execution and decision
Python 3.12.16, NumPy 2.3.5, SciPy 1.17.0. Ran OPENBLAS_NUM_THREADS=1 python release.py with [source](../models/icarus_ii_021_virtual_release_20261219.py) and [actual stdout](../results/icarus_ii_021_virtual_release_20261219.json). Replay from root with OPENBLAS_NUM_THREADS=1 python models/icarus_ii_021_virtual_release_20261219.py. Truncated photon basis 0–19 versus 0–39 and DOP853 relative tolerance 1e−10 versus 1e−12. Largest reported energy change 2.77e−13 E or less. Assertions passed for ground parity, norm, integrated versus endpoint work, reduced spectrum, extraction ordering, cutoff convergence and coherent control. Rotating-wave control produced zero. No independent replay claimed.

**PASS scoped** for nonzero locally recoverable work after switching. **FAIL / CANCEL** for vacuum surplus and an advantage over direct coherent preparation. One attempt complete. Reopen only with a different physical resource or a measured restored-cycle discrepancy after signed actuator, reset, thermal and storage accounting. No TGT-100, physical or score change.
