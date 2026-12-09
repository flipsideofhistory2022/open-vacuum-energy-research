"""Project OVER: can asymmetric tunnel rates shift the stall load?

Run: python3 models/photon_stall.py  (standard library only)
Reference: Rutten, Esposito & Cleuren, Phys. Rev. B 80, 235122 (2009),
https://doi.org/10.1103/PhysRevB.80.235122 . This is a reproducibility
benchmark for a photon-assisted junction, not a fit to device data.

States 0,L,R have energies 0,-gap/2,+gap/2 (diagonal Hamiltonian).
Double occupation is forbidden. Start empty and solve the stationary
weak-coupling Markov process with fixed, ideal leads and a thermal photon
bath. The cycle 0->L->R->0 moves one electron uphill by load=mu_R-mu_L
and absorbs one photon of energy gap. No modulation or other work source.
Neglect coherences, leakage, linewidths and contact cross-couplings.

The log forward/reverse cycle-rate ratio from the Fermi and Bose factors
is (gap-load)/(kB*Tlead) - gap/(kB*Tphoton). All kinetic prefactors
cancel. Thus stall = gap*(1-Tlead/Tphoton), independent of left/right
asymmetry. A reproducible shift at fixed energies and temperatures would
falsify this restricted model. At common positive temperature and zero
bias the current vanishes. At zero temperature and zero bias, L is
absorbing: the vacuum cannot excite L to R. Test both limits below.
"""
import math

KB = 8.617333262145e-5  # eV/K
GAP = 0.12  # eV


def fermi(offset, temperature):
    if temperature == 0:
        return 0.5 if offset == 0 else float(offset < 0)
    return 1 / (1 + math.exp(offset / (KB * temperature)))


def fluxes(lead_temp, photon_temp, load, right_rate):
    # mu_L=0, mu_R=load. Rates in 1/s are illustrative.
    f_left = fermi(-GAP / 2, lead_temp)
    f_right = fermi(GAP / 2 - load, lead_temp)
    photons = 1 / math.expm1(GAP / (KB * photon_temp)) if photon_temp else 0
    a, ar = f_left, 1 - f_left
    b, br = photons, 1 + photons
    c, cr = right_rate * (1 - f_right), right_rate * f_right
    # Stationary weights from the three directed trees into each state.
    empty = ar*c + ar*br + b*c
    left = a*br + a*c + cr*br
    right = cr*b + cr*ar + a*b
    total = empty + left + right
    return ((empty*a - left*ar)/total, (left*b - right*br)/total,
            (right*c - empty*cr)/total)


def run():
    for rate in (0.01, 1, 100):
        for temp in (0, 77, 300):
            assert max(map(abs, fluxes(temp, temp, 0, rate))) < 1e-13
        stall = GAP * (1 - 300 / 600)
        for load in (stall/2, stall, 1.5*stall):
            jl, jp, jr = fluxes(300, 600, load, rate)
            assert max(abs(jl-jp), abs(jp-jr)) < 1e-13
            heat_in = GAP*jp
            power = load*jr
            heat_to_leads = (-GAP/2)*(-jl) + (GAP/2-load)*jr
            assert abs(heat_in - power - heat_to_leads) < 1e-13
            if load == stall:
                assert abs(jp) < 1e-13
            else:
                assert jp*(stall-load) > 0
            print(f"rate_R={rate:g}/s load={load:.3f} eV "
                  f"flux={jr:.6g}/s photon_input={heat_in:.6g} eV/s "
                  f"electrical_output={power:.6g} eV/s")


if __name__ == "__main__":
    run()
