"""OVER reference models, SI units unless stated. Python 3 standard library."""
import math

H = 6.62607015e-34
HBAR = H / (2 * math.pi)
C = 299792458.0
E = 1.602176634e-19
KB = 1.380649e-23


def casimir_energy(area, gap):
    return -math.pi**2 * HBAR * C * area / (720 * gap**3)


def fermi(energy, mu, temperature):
    if temperature == 0:
        return 1.0 if energy < mu else (0.5 if energy == mu else 0.0)
    x = (energy - mu) / (KB * temperature)
    if x > 700:
        return 0.0
    if x < -700:
        return 1.0
    return 1 / (1 + math.exp(x))


def current(mu_l, mu_r, temp_l, temp_r, asymmetry, n=20001):
    """Landauer current, illustrative logistic energy-dependent transmission.

    Integrate over +/- 1 eV relative to chosen energy reference.
    No inelastic tunnelling, self-consistent potentials or actual cavity data.
    """
    lo, hi = -E, E
    step = (hi - lo) / (n - 1)
    integral = 0.0
    for i in range(n):
        energy = lo + i * step
        transmission = 1 / (1 + math.exp(-asymmetry * energy / E))
        integrand = transmission * (fermi(energy, mu_l, temp_l) - fermi(energy, mu_r, temp_r))
        integral += integrand * (0.5 if i in (0, n - 1) else 1)
    return (2 * E / H) * integral * step


def work_qubit(gap, angle, excited=False):
    """Work output after unitary rotation by angle about y, H=gap|1><1|."""
    return (1 if excited else -1) * gap * math.sin(angle / 2)**2


def probe_rates(gamma, occupation):
    return gamma * occupation, gamma * (occupation + 1)


def main():
    area, a, b = 1e-4, 100e-9, 200e-9
    closing = casimir_energy(area, b) - casimir_energy(area, a)
    opening = -closing
    print('Ideal Casimir stroke closing work (J):', format(closing, '.9e'))
    print('Ideal reset work output (J):', format(opening, '.9e'))
    print('Complete cycle net work (J):', closing + opening)
    assert closing > 0 and closing + opening == 0
    for temp in (0, 77, 300):
        for asym in (-20, -2, 0, 2, 20):
            assert current(0, 0, temp, temp, asym) == 0
    print('Equilibrium junction: zero current in all 15 parameter cases.')
    driven = current(0.01 * E, 0, 300, 300, 2)
    print('Biased junction control (10 mV, 300 K), current (A):', format(driven, '.9e'))
    assert driven > 0
    for i in range(101):
        assert work_qubit(E, 2 * math.pi * i / 100) <= 0
    print('Ground-state qubit: no positive output over 101 rotation angles.')
    assert math.isclose(work_qubit(E, math.pi, True), E)
    print('Excited-state control at pi rotation (J):', format(work_qubit(E, math.pi, True), '.9e'))
    print('Vacuum probe rates (gamma=1/s):', probe_rates(1, 0))
    print('Populated field probe rates (n=0.1):', probe_rates(1, 0.1))
    assert probe_rates(1, 0) == (0, 1)
    print('All assertions passed. Baseline checks only; no physical validation.')


if __name__ == '__main__':
    main()
