# OVER note 005 — Releasing virtual excitations: complete coupling-cycle work (2026-12-09)

## Scope and provenance
Extends note 004 at commit dc641424259abd7ed6b56773078d29318ef7394f toward ultrastrong coupling. Literature describes finite bare-mode occupation in dressed ground states and emission when coupling is changed [1,2]. We compute a soluble oscillator analogue, not a gauge-complete electromagnetic material model. Physical photon observables must be defined with a consistent gauge and detector coupling. No direct radiation or experiment simulated.

## Hamiltonians and ground states
In units hbar=bare angular frequency=mass=1, use H=(p1²+p2²)/2 + x^T K x/2. Two symmetric positive definite choices:
- Cross coupling K=[[1,k],[k,1]], 0<=k<1, squared normal frequencies 1+k,1-k.
- Positive spring coupling K=[[1+k,-k],[-k,1+k]], k>=0, squared frequencies 1,1+2k.

The second includes diagonal restoring terms; it is a separate mechanical analogue, not a claim of a microscopic electromagnetic diamagnetic coefficient. Normal coordinates are related by a fixed orthogonal 45-degree rotation. Let w_i=sqrt(eigenvalue_i). Ground-state mode covariances are <x_i²>=1/(2w_i), <p_i²>=w_i/2, symmetrized <xp>=0. Ground energy E_g=(w1+w2)/2. The bare uncoupled ground energy is 1. All energies below use units hbar*omega0; time is in 1/omega0.

## Complete cycle
A: start in the uncoupled vacuum. Adiabatically turn on coupling (ideal reversible limit), W_on=E_g-1, positive for work into the system.
B: switch back to zero coupling instantaneously or over a finite ramp. For sudden switch, state does not change and bare excitation energy is

    E_exc = sum_i (w_i + 1/w_i - 2)/4 >= 0.

In this symmetric model the bare photon-like oscillator holds half of E_exc, and the other oscillator the other half. Bare number expectation while dressed is not outgoing radiation. After decoupling the bare excitations can in principle be transferred to another system. The switch work is W_off=1+E_exc-E_g. The complete identity is W_on+W_off=E_exc, regardless of the ramp waveform for closed unitary dynamics with the prescribed endpoints. Even ideal recovery of ALL excitation energy yields zero net work. Recovery from only one oscillator cannot do better. In the quasistatic return limit E_exc tends to zero; in a sudden quench it can be large. Cross coupling lowers E_g and can return work when switched on; spring coupling raises E_g and the reverse switch can return work. Counting only one favorable stroke gives a misleading apparent gain.

The cross-coupling soft-mode limit k->1 drives the bare occupation to infinity in the ideal sudden model; switching input diverges with it. This limit is not a physically realizable free-energy singularity: restoring dynamics, stability, finite ramp times and actual microscopic Hamiltonian matter.

## Finite ramp and verification
Use k(t)=k*(1-t/T) for 0<=t<=T. Propagate each normal-mode covariance exactly over constant midpoint frequency slices via the symplectic map [[cos(w*dt),sin(w*dt)/w],[-w*sin(w*dt),cos(w*dt)]]. Accumulate work at each frequency change as delta(w²)*<x²>/2; free propagation preserves energy at fixed frequency. This is a discretized ramp, not an actual drive waveform. Compare 4000 and 8000 slices; check covariance determinant, nonnegative final excitation, analytic sudden result and cycle work balance for both models. Actual results are in results/coupling_quench_20261209.txt. Run node models/coupling_quench_20261209.js. No fitted parameters or physical power predicted.

## Interpretation and next research
An experimental analogue could independently measure coupling-control work and both oscillator excitations while sweeping ramp duration. Finite-ramp excitations and a large bare ground occupation are not alone evidence of extraction from a stationary vacuum. This benchmark does not exclude unknown physics, but establishes an accounting target for any proposed device. Next: investigate a microscopic energy-resolved junction that changes coupling by electron transfer, including the electronic chemical work; compare predicted emission at zero bias with driven transport. See [3] for a directly relevant existing mechanism.

## Sources
1. S. De Liberato, Virtual photons in the ground state of a dissipative system, Nature Communications 8, 1465 (2017). https://doi.org/10.1038/s41467-017-01504-5
2. Switching on and off of ultrastrong light-matter interaction: Photon statistics of quantum vacuum radiation, Phys. Rev. A 88, 063829 (2013). https://doi.org/10.1103/PhysRevA.88.063829
3. Cirio et al., Multielectron Ground State Electroluminescence, Phys. Rev. Lett. 122, 190403 (2019). https://doi.org/10.1103/PhysRevLett.122.190403

AI-assisted theoretical benchmark, not peer reviewed. No net ground-state vacuum energy extraction demonstrated.
