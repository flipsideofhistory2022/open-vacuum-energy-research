# Research note 001: Can geometric asymmetry make vacuum energy useful?

## Question and scope
Can a static asymmetric optical cavity and electron junction produce sustained power in a passive, stationary, zero-temperature vacuum? This note tests necessary conditions, not a complete microscopic device model.

## 1. Ground-state bound
Let H be a time-independent, bounded-below Hamiltonian for the energy-bearing system, and |g> its ground state with energy E0. A cyclic external control returns the Hamiltonian to H and induces a unitary U. Work delivered by the system to the control is

    W_out = E0 - <g|U† H U|g> <= 0.

In the eigenbasis, W_out = -sum_n (En-E0) |<n|U|g>|². Each term is nonpositive. This is a special case of passivity [1]. A battery coupled to a vacuum in its ground state cannot gain usable energy from that state alone while everything else is restored. Care is needed with interaction energy, battery entropy, and the distinction between local and global ground states. A device initially in a non-ground state, a time-dependent environment, or an uncounted reservoir is outside the simple proof; it is not automatically a free energy source.

## 2. Ideal static Casimir cycle
For perfectly conducting parallel plates at zero temperature, the interaction energy is U(d) = -pi² hbar c A/(720 d³). Force is -dU/dd. Closing from b to a (a<b) delivers W_close=U(b)-U(a)>0. Opening consumes the same work in the reversible limit. At A=1 cm², a=100 nm, b=200 nm the ideal calculation yields about 3.79e-11 J per closing stroke, zero over a complete reversible cycle. Real losses reduce output. If reflectivity is switched, the model must include the work of switching it and restoring the switch; using different force curves is not sufficient evidence of net production.

## 3. Static junction: equilibrium transport baseline
For elastic, noninteracting two-terminal transport, with a common reciprocal transmission function T(E),

    I = (2e/h) integral T(E)[f_L(E)-f_R(E)] dE.

At equal electrochemical potentials and temperatures f_L=f_R, so I=0 even for an asymmetric, energy-dependent T(E). This is a restricted Landauer model, not a simulation of a specific metal-insulator-metal cavity device. Different metals can have internal contact potentials while sharing a common equilibrium electrochemical potential. A complete device analysis must include interfaces and leads. Photon-assisted processes require an inelastic model and equilibrium detailed balance, not merely an arbitrary difference between forward and reverse transition probabilities.

A stationary zero-temperature field can have nonzero symmetrized noise while not supplying energy to an initially ground-state detector in the long-time weak-coupling limit. An uncertainty relation is not an energy loan that a fast detector can keep. Transient switching and preparation effects can transfer externally supplied energy.

Moddel et al. [2] reported cavity-associated electrical signals and interpreted them as evidence of asymmetric vacuum-driven injection. We treat this interpretation as a hypothesis. The baseline model does not reproduce their device geometry or measured magnitudes and cannot establish or disprove their experimental observations.

## 4. Candidate direction: non-equilibrium photon reservoir
Consider a two-level probe with gap hbar*omega, coupled to a stationary bosonic reservoir of occupation n at the transition frequency. In a weak-coupling Markov model the excitation rate is gamma*n and relaxation rate gamma*(n+1). At n=0 the excitation rate vanishes despite spontaneous emission. At n>0 excitation is possible; a harvesting mechanism can draw energy from the prepared field. Its source must be included. Squeezed, pumped or otherwise non-equilibrium reservoirs are worth investigating for efficient conversion, not as free equilibrium vacuum energy. Dynamical Casimir photon production [3] likewise depends on external modulation.

## 5. Falsifiable predictions and next calculation
H0: a complete static junction with equal reservoir temperature and chemical potential and no non-equilibrium resource has zero steady-state extractable electrical work. H1: there exists a deviation, requiring a specifically defined non-equilibrium state or a modification of the model. H1 is not yet a theory of new physics.

Next derive photon-assisted tunnelling rates using a cavity spectral density J(omega) and a bath correlation spectrum S(omega)=integral dt exp(i*omega*t)<B(t)B(0)>. In equilibrium the KMS relation is S(-omega)=exp(-beta*hbar*omega) S(+omega) for omega>0 and a Hermitian B under the usual stationarity assumptions. Vary J and enforce this relation, rather than assigning an arbitrary upward rate from symmetrized vacuum fluctuations. Check charge and energy conservation, zero-bias current, and the effect of finite switching time. If any apparent excess survives, isolate which equilibrium assumption fails. A driven control should reproduce positive output with a corresponding input.

Future laboratory discrimination: cavity/no-cavity matched controls, cavity thickness variation, lead reversal, thermal gradients, optical and RF shielding, chemical and charge-storage transients, instrument offsets, sustained loaded output and independent replication. Predict outcomes quantitatively before fitting data.

## References
1. Pusz & Woronowicz (1978), Passive states and KMS states for general quantum systems. https://doi.org/10.1007/BF01614224
2. Moddel et al. (2021), Optical-Cavity-Induced Current. https://doi.org/10.3390/sym13030517
3. Wilson et al. (2011), Observation of the dynamical Casimir effect in a superconducting circuit. https://doi.org/10.1038/nature10561

Status: elementary theoretical baseline, not peer reviewed. No experimental data analyzed and no claim of a solution. The models are illustrative and not novel physical results.
