# Where does the photon heat go at electrical stall?

The earlier [stall benchmark](../models/photon_stall.py) ties every transferred electron to one net absorbed photon. Here a cold phonon bath can also excite or relax the same electronic transition. This tests whether an open-circuit voltage measurement alone identifies reversible operation. The model follows the radiative and nonradiative channels of Rutten, Esposito and Cleuren, [Phys. Rev. B 80, 235122 (2009)](https://doi.org/10.1103/PhysRevB.80.235122). The numerical cases below are model benchmarks with illustrative rates.

## Model and prediction

Start empty and take the stationary limit. The static diagonal Hamiltonian has energies 0, −Δ/2 and +Δ/2 for states empty, L and R, with double occupation forbidden. Δ = 0.12 eV. Each electronic state exchanges electrons with its own ideal 300 K lead at unit tunnel rate per second, with Fermi occupation evaluated at its level energy. The left chemical potential is zero and the right is v = eV. A hot photon bath at 600 K and an independent cold phonon bath at 300 K each couple L and R. Write n_i = 1/[exp(Δ/kT_i)−1]. Up/down rates in channel i are γ_i n_i and γ_i(1+n_i). Fix γ_hot = 1/s and vary r = γ_cold/γ_hot. Weak coupling, fixed reservoir states, a single resolved gap and incoherent Markov transitions are assumed.

At zero electrical current both lead edges separately balance. Their Fermi ratios impose p_R/p_L = exp[(v−Δ)/(kT_c)]. Stationarity of the internal populations independently imposes p_R/p_L = u/d, the ratio of total upward and downward transition rates. Therefore

    v_stall = Δ + kT_c ln[(n_h + r n_c)/(1 + n_h + r(1+n_c))].

Since n_h > n_c, the ratio decreases strictly with r (its derivative has numerator n_c−n_h). The voltage falls from the ideal 60 mV toward zero. Even at stall the hot channel has positive upward flux for r>0: substituting p_R/p_L=u/d gives J_hot = p_L γ_hot r(n_h−n_c)/[1+n_h+r(1+n_c)]. A matched increase in cold coupling at fixed gap and reservoir temperatures should reduce the stall voltage and leave finite hot-to-cold heat flow at zero electrical output. Failure of either sign would challenge this rate model.

## Energy and entropy ledger

A forward electron cycle absorbs Δ from whichever bath excites L→R, delivers v of electrical work and deposits Δ−v of heat in the leads. Its reverse reverses these transfers. A different closed cycle absorbs a hot photon and relaxes through the phonon channel, depositing Δ in the cold bath while transferring zero charge. In stationarity J_e=J_hot+J_cold, with both bath fluxes positive upward. The heat drawn from hot photons equals electrical work plus heat deposited in the leads and phonons. The script evaluates both lead currents independently and checks this balance and nonnegative reservoir entropy production. At electrical stall the leads exchange zero net heat, and the phonon bath receives all net photon heat. Maintaining the hot bath supplies that energy. There is no modulation work or stationary increase in device energy.

## Reproduction and results

Run `python3 models/photon_stall_leak.py` from the repository root using standard Python 3. The code solves the stationary master equation and locates the current reversal by bisection without using the predicted stall voltage as an input. It checks agreement with the analytic voltage, the original leak-free model, and an isothermal zero-bias control with vanishing currents for all four coupling ratios.

```text
cold/hot   stall_mV   hot_eV/s    phonon_eV/s
       0   60.00000  -6.6613e-18            0
     0.1   57.97713   0.00082704   0.00082704
       1   45.47684    0.0048653    0.0048653
      10   16.71347    0.0095078    0.0095078
```

The residual in the first row is floating-point roundoff. The equal-coupling prediction is 45.48 mV with heat flowing at 0.004865 eV/s per modeled junction. The voltage and heat magnitude depend on model inputs. There is no device calibration, experimental comparison, or evidence for equilibrium vacuum power. A voltage change alone cannot identify a phonon leak if temperatures or level energies also vary.

Next question: can paired measurements of open-circuit heat flow and stall voltage distinguish this internal loss channel from an electrical shunt with the same measured stall voltage?
