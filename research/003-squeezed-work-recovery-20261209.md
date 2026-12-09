# OVER research note 003 — Can squeezed vacuum yield net work after preparation and loss? (2026-12-09)

## Scope and provenance
Builds on OVER notes 001–002 and the photon-stall model, as present at 09e20855878bf43e44f804a57d031a19a1836176. This is a new single-mode Gaussian work-recovery calculation, not a tunnelling-device simulation. No measured parameters, laboratory work, or new physics claimed.

## Model
Let H=hbar*omega*(a†a+1/2). Define dimensionless quadratures with [x,p]=i, vacuum covariance I/2, zero means. An ideal unitary squeeze of strength r prepares a pure squeezed vacuum with covariance diag(exp(-2r),exp(2r))/2. The energy added by preparation above the vacuum is Eprep=hbar*omega*n, n=sinh²(r). Treat this as a minimum supplied work in the ideal unitary model, excluding real pump losses and control overhead.

A passive beam splitter of power transmissivity eta (0<=eta<=1), with a second mode at the same frequency initially in its vacuum, gives receiver covariance V=diag(1-eta+eta*exp(-2r),1-eta+eta*exp(2r))/2. The environment receives (1-eta)*n photons on average; the receiver has N=eta*n. Define A=N+1/2, B=eta*sinh(r)*cosh(r), and symplectic eigenvalue nu=sqrt(det V)=sqrt(1/4+eta*(1-eta)*n).

A phase-aligned inverse squeeze of amplitude s produces energy hbar*omega*(A*cosh(2s)-B*sinh(2s)). Minimizing gives tanh(2s)=B/A and minimum hbar*omega*nu. The output is a thermal state with the same spectrum as the received Gaussian state; it is passive, so this is also its full single-copy ergotropy (maximum energy decrease under a unitary). The receiver's ideal recoverable work is

    W/hbar*omega = 1/2+eta*n-sqrt(1/4+eta*(1-eta)*n).

It satisfies 0<=W<=eta*Eprep. The accounting identity Eprep=W+hbar*omega*(nu-1/2)+hbar*omega*(1-eta)*n partitions the supplied work into recovered work, remaining local passive excitation, and environment excitation. No energy from the initial equilibrium vacuum is recovered. These are local recovery bounds; an ideal global inverse of the loss beam splitter and squeezing could recover Eprep if both output modes were accessible. Neither operation yields positive net work after including preparation. Reinitializing a thermalized receiver or control apparatus is not free.

## Two discriminating limits
For n>0, W/Eprep=eta-[sqrt(1/4+eta*(1-eta)*n)-1/2]/n. At weak squeezing (n->0), W/Eprep->eta²; at strong squeezing (n->infinity) it tends to eta. At eta=1, W=Eprep; at eta=0 or r=0, W=0. This is a benchmark for how imperfect transmission destroys locally accessible work even beyond its energy loss.

If the receiver can only squeeze along a fixed quadrature axis misaligned by theta relative to the input ellipse, allowing an optimal signed squeeze amplitude but no phase rotation, replace B with B*cos(2theta) in the minimization. The maximum recovered work for that restricted control is

    W_axis/hbar*omega = A-sqrt(A²-B²*cos²(2theta)).

At 45 degrees the restricted work vanishes although N remains the same. An aligned receiver can access coherence-dependent work which a misaligned restricted receiver misses. Random phase averaging is not generally a Gaussian state, so this calculation does NOT imply its total ergotropy vanishes or that all phase-insensitive devices cannot extract work. An ordinary thermal state at the same N is passive, unlike the aligned squeezed Gaussian state. At zero pump (r=0) all phase controls give zero extraction.

## Computation and interpretation
Run node models/squeezed_recovery_20261209.js. The model executes 2601 squeezing/transmission parameter pairs, four phase cases per pair, and five weak-squeezing tests. See results/squeezed_recovery_20261209.txt for actual output. Units: energies in hbar*omega, dimensionless r and eta; multiply by hbar*omega in joules to obtain work. Work per preparation is not continuous power. An electrically coupled junction has not been shown to implement the assumed inverse squeeze; real extraction, coupling and pump overhead would reduce the net balance.

Prediction for a controlled oscillator experiment: at fixed squeezing amplitude and calibrated loss, phase-selective work recovery should follow the above bounded dependence. A deviation would first require checking the loss model, displacement, thermal photons, control work, non-Gaussian dynamics and phase calibration. Next: connect a phase-sensitive two-photon interaction to the junction model and compare a squeezed source with a thermal source at equal mean occupation, including the pump and phase reference explicitly.

## Sources
- Niedenzu et al., On the operation of machines powered by quantum non-thermal baths, New J. Phys. 18 083012 (2016), https://doi.org/10.1088/1367-2630/18/8/083012 — distinction between ergotropy and thermal energy.
- Manzano et al., Entropy production and thermodynamic power of the squeezed thermal reservoir, Phys. Rev. E 93 052120 (2016), https://doi.org/10.1103/PhysRevE.93.052120 — squeezing as a nonequilibrium resource.
- Niedenzu et al., Quantum engine efficiency bound beyond the second law of thermodynamics, Nat. Commun. 9 165 (2018), https://doi.org/10.1038/s41467-017-01991-6 — total supplied energy accounting.

AI-assisted analytic benchmark and numerical consistency checks, not peer reviewed. The results follow standard quantum mechanics; no working vacuum-energy generator.
