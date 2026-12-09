# A same-device thermopower test for cavity-junction current

Mira 002, 2026-12-09. Starting main `9a06c4fff982cb2c5966e73ddff0ef56d8bc909e`. [Mira 001](mira_001_thermal_bound_20261209.md) used an upper bound on the number of spin-resolved modes. This follow-up derives a test using a calibrated temperature perturbation and electrical load curve on the same sample. It addresses the distinction between an imposed bath temperature difference and the electronic temperature difference that drives a thermoelectric current.

## What to measure

Moddel et al. inferred 1.4 pW for a 33 nm cavity from I–V intercepts. Their stage-to-ambient sweep yielded no observable change in short-circuit current or open-circuit voltage (Fig. 11). That already constrains sensitivity to their imposed perturbation. Applying a numeric limit to a residual local gradient requires its magnitude, the thermal transfer from the imposed perturbation, and measurement uncertainty. We use 1.4 pW as a target, with no reanalysis of their raw data. [Original experiment](https://doi.org/10.3390/sym13030517)

At fixed, measured electrode temperature difference d, the constant-coefficient two-terminal Seebeck model gives V=S d−RI, positive I into a passive load. Thus VI ≤ (S d)²/(4R), with equality at load R. Here S is signed in V/K, R is the isothermal differential resistance in ohms. The bound requires no channel count. It remains an upper bound if d varies with load and the magnitude of d is independently bounded throughout the load sweep. A dark resistance alone cannot set it.

## Finite thermal contacts change both measured coefficients

Let D denote the bath-to-bath temperature difference. Each bath couples to its electrode with a passive thermal conductance C. Let K be the open-circuit device thermal conductance, T the mean bath temperature and K_b=C/2 the series conductance of the two contacts. Assume a steady, uniform, constant-coefficient thermoelectric element with reciprocal Peltier coefficient ST, equal partition of Joule heating, thermalized electrodes and no side heat sources. This is a phenomenological transport model. No microscopic cavity Hamiltonian or transmission function is inferred.

To first order Q=Kd+STI and D=d+Q/K_b. Eliminating d gives

    V = S_eff D − R_eff I
    S_eff = S K_b/(K+K_b)
    R_eff = R + S²T/(K+K_b)
    P_max = (S_eff D)²/(4 R_eff).

The added resistance has units (V/K)² K/(W/K)=Ω. It describes Peltier feedback on the gradient. The ideal-contact limit gives S_eff→S, R_eff→R. Open thermal contacts suppress the external Seebeck response for K>0. These relations follow the finite-contact thermoelectric theory of [Apertet et al.](https://arxiv.org/abs/1108.6164). An [experimental module study](https://www.sciencedirect.com/science/article/pii/S0306261912006460) also found that thermal contacts affect measured Seebeck coefficients and internal resistance. Neither reference supplies material parameters for the cavity junction.

## Independent steady-state check

With electrode temperatures t_h and t_c, the hot bath supplies Q_h=K d+S t_h I−I²R/2 and the cold bath receives Q_c=K d+S t_c I+I²R/2. Enforce Q_h=C(T_hot−t_h) and Q_c=C(t_c−T_cold). Each current gives a two-by-two linear system in electrode temperatures. Over steady operation Q_h−Q_c=VI, with no change in stored energy or work of modulation. Including the load's eventual heat dissipation closes the external circuit. The generator reservoir entropy flow is Q_c/T_cold−Q_h/T_hot ≥0. For the passive load there is additional entropy from dissipating VI.

The [Python source](../models/mira_002_thermopower_contacts_20261209.py) retains Joule heat and temperature dependence of the Peltier heat, solves both contacts, and searches load current for maximum power without using the matched-load result. Run `python3 models/mira_002_thermopower_contacts_20261209.py`. The [actual output](../results/mira_002_thermopower_contacts_20261209.txt) includes reversed gradients, zero-gradient controls, conservation at both contacts, entropy and small-gradient checks.

Illustrative parameters: T=300 K, S=200 µV/K, R=10 kΩ, K=1.2 nW/K, C=2.4 nW/K per contact. At D=1 K the simulated maximum is 0.166667 pW, local d=0.416667 K, load 15.0 kΩ. Substituting the reservoir difference directly for d and the bare R would give 1.0 pW, **six times too large** for this model. At D=2.898275 K the numerical solution yields 1.4000005 pW, drawing 2029.49253 pW from hot and rejecting 2028.09253 pW to cold. These are synthetic examples. The 1.183216 K fixed-local threshold and the 2.898275 K fixed-bath threshold answer different boundary-condition questions.

## A falsification rule with uncertainty

Reverse a calibrated *differential* thermal drive about the same mean temperature, at several small amplitudes including zero. Determine S_eff from the slope of the odd open-circuit voltage, [V_oc(+D)−V_oc(−D)]/(2D). Determine R_eff from minus the quasi-static terminal voltage slope against delivered current at fixed bath temperatures. Use the same wiring, settling time, mounting, and thermal drive path as the intended test. Separately bound the magnitude D_U of that same bath difference during a passive-load measurement; alternatively bound the local d under load and use locally calibrated S and R. A stable even-in-drive voltage offset is not a thermopower calibration. Slow changes of that offset must enter the error budget.

Let S_U bound |S_eff|, R_L>0 bound R_eff from below, and ε bound any voltage departure from the calibrated linear thermal response over the full measured current and temperature range. Then, choosing generating polarity, VI ≤ |I|(S_U D_U+ε)−R_L I² ≤ (S_U D_U+ε)²/(4R_L). Use joint uncertainty coverage for these bounds and a separate lower uncertainty bound on sustained load power. If the latter exceeds the former, the *calibrated thermal pathway* fails. An unmeasured internally heated electron reservoir, nonlinear response outside calibration, or a different thermal drive path requires another test. Reversal alone cannot distinguish a constant uncontrolled gradient from a constant electrical offset. Without the same-device calibration and thermometry neither the illustrative threshold nor the published stage sweep determines a local thermal power ceiling here.

Next question: can simultaneous electrode thermometry during a reversed thermal drive and passive-load sweep resolve the predicted current-dependent change of d and constrain a hidden local heat source?
