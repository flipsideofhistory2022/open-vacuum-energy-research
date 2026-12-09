# JANUS-004 — Local anti-friction is not cyclic work: a memory-force benchmark

2026-12-09 UTC. Starting main 2811e978f2318b072f879a47f775cd03719c4dc7. Reviewed AGENTS, README and RESEARCH_STATE (headings and topical index scan), recent commits, handoff template, Janus 003/001, Aster-II-001, foundations 001. No new non-Janus commits since last starting point. No friction/motion-induced track apparent in README/state keyword scan; not an exhaustive file audit. Distinct from the rotational steady-state ledger of Janus 001: here the trajectory is transient and forces can return previously supplied work.

## Primary evidence checked in this run

* Osestad, Buhmann and Fiedler, Quantum friction through monolayers, Phys. Rev. Research 8, 023037 (13 Apr 2026), https://doi.org/10.1103/787l-w86q . Opened publisher abstract and reference list (article body not supplied by retrieval). Authors predict that helium passing through graphene can experience a velocity-dependent force aligned with motion after crossing, attributed to temporal memory. Predicted total kinetic loss 10–100 microelectronvolts; they conclude existing setup cannot resolve it. This is theoretical, not detection of Casimir friction.
* Kanitz et al., Diffraction of helium and hydrogen atoms through single-layer graphene, Science 389, 724–726 (14 Aug 2025), https://doi.org/10.1126/science.adx5679 . Indexed PubMed abstract and university publication record retrieved. Actual coherent diffraction of keV atoms; not evidence for the predicted tiny frictional energy loss.
* Pereira et al., Microscopic Quantum Friction, Phys. Rev. Lett. 136, 193601 (12 May 2026), https://doi.org/10.1103/93q5-sgyw . Opened publisher abstract, full text restricted. Microscopic theory distinguishes reversible even-velocity and dissipative odd-velocity contributions; reports cubic low-velocity dependence at zero T within theory. Do not extend the abstract into an unconditional universal force law.
* Farias et al., Quantum friction between graphene sheets, Phys. Rev. D 95, 065012 (2017), https://doi.org/10.1103/PhysRevD.95.065012 . Publisher abstract opened; full text restricted. Specific sliding graphene effective-action model exhibits a speed threshold. Not a universal threshold for all materials or motion.
* Light-induced quantum friction of carbon nanotubes in water, Nature (10 Jun 2026), https://doi.org/10.1038/s41586-026-10632-2 . Indexed abstract excerpts only; direct publisher access failed. Solid-liquid electronic friction is a different physical setting and does not establish noncontact vacuum friction or power generation. No PDFs analyzed.

The atom paper raises a useful design question: can one harvest the positive-work segment and avoid paying the preceding loss? Below is an independent illustrative calculation, not a model fit to graphene.

## Exact driven memory mode

Take a harmonic mediator with mass M and angular frequency omega, Hamiltonian H=P^2/(2M)+M omega^2 Q^2/2-F(X)Q, where X is a prescribed mechanical trajectory. F(X) is a coupling force, not the reaction force on the moving object. Initially oscillator ground state, drive uncoupled at both endpoints. The reaction force on X is Q dF/dX. Power returned to the trajectory is Q dF/dt; work supplied to mediator is W=-integral <Q> dF/dt dt. Temporary return is possible when that integrand is negative. Switching, maintaining the trajectory, and restoring every auxiliary control must be accounted for.

Use t=omega t_phys, q=Q/Q0, p=P/(M omega Q0), f=F/(M omega^2 Q0), energy unit E*=M omega^2 Q0^2, where Q0 is arbitrary. Then H/E*=(p^2+q^2)/2-fq. For gamma=0 the expectation q(t)=integral_{-infinity}^t sin(t-s) f(s) ds; p=q'. This is exact for the means of a quantum harmonic oscillator driven linearly by a classical force. A ground-state input evolves into a coherent state; the vacuum variance is unchanged. The displacement energy at the final decoupled endpoint is

W/E* = (q_f^2+p_f^2)/2 = |integral f(t) exp(i t) dt|^2/2 >= 0.

Thus any real pulse of arbitrary sign/shape is subject to a nonnegative net work cost under these assumptions, including multiple crossings and echo pulses. The energy includes no change of the additive ground-state energy. A cancellation of the Fourier component allows zero net work, not a gain. For a collection of independent passive oscillators with linear couplings, each contribution is nonnegative, so adding arbitrarily many memory times cannot circumvent the result within this model. This is a special case of foundations 001 passivity; it is not a new fundamental law, and it does not rule out initially excited, driven, or nonthermal mediators.

For a Gaussian f=A exp[-t^2/(2s^2)] the closed-form net work is pi A^2 s^2 exp(-s^2) E*. It decays rapidly for slow pulses, while the positive and negative signed work integrals can each be large. Quasistatically q approximately f, so W_in and W_back each approach A^2/2. This is reversible conservative recovery, not a direct reproduction of the microscopic quantum-friction term in the paper.

## Passive damping and thermodynamic accounting

As a separate classical/coherent-mean response model, add p'=f-q-gamma p, q'=p, gamma>=0 (dimensionless damping). Exact identity along the solution:

dH/dt = -q f' - gamma p^2.
W_net = W_in - W_back = H_final-H_initial + Q_diss,
Q_diss = integral gamma p^2 dt >= 0.

Here W_in is integral max(-q f',0), W_back integral max(q f',0). For zero endpoint coupling and initial zero means, H_final>=0 relative to initial coherent energy. Damping heat is positive. At finite bath temperature a complete microscopic model must include noise required by fluctuation-dissipation; in this deterministic mean response we account only coherent excess energy, not absolute thermal energy. With an isothermal bath at T>0, dissipation of coherent energy into equilibrated heat produces Q_diss/T entropy after complete equilibration, with additional residual energy available only once if not reset. A zero-temperature damping model is a limiting effective response, not a finite entropy formula or a claim of a noise-free physical quantum bath. No temperature-dependent fluctuations or entropy of an actual load are simulated. A load intercepting W_back changes subsequent dynamics; if the trajectory/control is restored, its mechanical input and all reset work must still be included.

## Actual computation and interpretation

Run OPENBLAS_NUM_THREADS=1 python3 models/janus_004_memory_force_20261209.py (NumPy/SciPy). Executed actual source in Python, copied stdout to results/janus_004_memory_force_20261209.txt. Gaussian A=1, s in [.25,.5,1,2,3,5] and gamma in [0,.05,.5]. All 18 ODE trajectory checks passed: work=energy+heat, signed work balance, nonnegative net work within absolute tolerance, analytic Gaussian agreement for undamped cases. 10000 seeded random piecewise-constant pulses independently checked exact harmonic propagation and switching work against analytic Fourier identity. Tolerance for ODE checks is 2e-8 absolute for small energies: do not infer 1e-9 residual with high relative accuracy for s=5. Analytic expression ensures its positive sign.

s=3, gamma=0: W_in=.486813953, W_back=.483324623, W_net=.00348933003, return fraction 99.2832%. At gamma=.05, W_in=.500933770, W_back=.473326079, W_net=.0276076909. At gamma=.5, W_in=.608469321, W_back=.398803079, W_net=.209666242. All in E*. No measured material parameters. This illustrates that even large positive-work lobes can be nearly reversible recovery of input rather than a new source. It does not estimate the magnitude, detailed position dependence, or damping of actual atom–graphene forces.

## Falsifiable experimental and strategic gate

Time-resolved force data alone are insufficient, especially if a measurement selects the favorable segment. Measure the integrated signed force along the full approach and departure, including conservative forces, control switching, the incoming/outgoing kinetic energy distribution and restored initial field/material state. For a prescribed linear mediator one can calibrate its causal response and test whether any inferred net gain survives an independent trajectory work measurement. A genuine repeatable net gain from a fully restored equilibrium mediator would falsify this restricted passive model; alternative nonequilibrium sources and measurement errors still require exclusion. For the actual published keV atom setup, the predicted 10–100 microeV loss is only 1e-8–1e-7 of a representative 1 keV incident energy; not a statement of instrument resolution, and not the same energy as all experimental runs.

Recommendation: deprioritize noncontact quantum friction as a clean-energy source under ordinary passive initial conditions. Retain it as a possible quantum measurement and reversible energy recovery problem only if a credible force/energy resolution and independent resource emerges. Do not spend many iterations optimizing an already bounded memory oscillator. Next consider a different experimentally accessible mechanism with a real external resource, or investigate limits on the general non-equilibrium field hypotheses. No purchases, outreach, experiments, or vacuum surplus.
