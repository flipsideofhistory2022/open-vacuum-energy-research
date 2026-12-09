"""Invert electrode heat balances; SI throughout. Run with standard Python 3."""
from math import isclose
from mira_002_thermopower_contacts_20261209 import C, K, R, S, T, operating_point


def forward(i, bh, bc, heater_h, heater_c):
    # Temperature rises relative to T, to avoid subtracting two large heat currents.
    a = C + K + S*i
    d = C + K - S*i
    half_joule = i*i*R/2
    b1 = C*(bh-T) + heater_h - S*T*i + half_joule
    b2 = C*(bc-T) + heater_c + S*T*i + half_joule
    det = a*d-K*K
    return T+(d*b1+K*b2)/det, T+(K*b1+a*b2)/det


def invert(i, bh, bc, th, tc):
    dh = th-tc
    power = i*(S*dh-R*i)
    qh = K*dh+S*th*i-R*i*i/2
    qc = K*dh+S*tc*i+R*i*i/2
    heater_h = qh-C*(bh-th)
    heater_c = C*(tc-bc)-qc
    assert abs(qh-qc-power) < 1e-21
    return heater_h, heater_c, power


def main():
    tol = 1e-20
    heater = 240e-12
    for delta in (0., 1.):
        bh, bc = T+delta/2, T-delta/2
        for i in (-5e-9, 0., 5e-9):
            base = forward(i, bh, bc, 0, 0)
            assert abs(base[0]-base[1]-operating_point(i,delta)[2]) < 1e-10
            th, tc = forward(i, bh, bc, heater, 0.)
            changed_bath = forward(i, bh+heater/C, bc, 0., 0.)
            assert max(abs(th-changed_bath[0]), abs(tc-changed_bath[1])) < 1e-10
            hh, hc, power = invert(i, bh, bc, th, tc)
            assert abs(hh-heater) < tol and abs(hc) < tol
            assert abs(C*(bh-th)+hh+hc-C*(tc-bc)-power) < tol
            # Heaters take work; bath entropy change includes their dissipation.
            assert C*(tc-bc)/bc-C*(bh-th)/bh >= -1e-21
            print(f"D={delta:g} K I={i*1e9:+.0f} nA d={th-tc:+.7f} K "
                  f"P={power*1e12:+.6f} pW Hh={hh*1e12:.6f} pW")
    eps = 0.001  # independent bounded errors per thermometer
    worst = 0.
    for dh in (-eps, eps):
        for dc in (-eps, eps):
            for db in (-eps, eps):
                hh = invert(0., T+db, T, T+dh, T+dc)[0]
                worst = max(worst, abs(hh))
    predicted = (2*C+2*K)*eps
    assert isclose(worst,predicted,rel_tol=1e-9)
    print(f"Zero-current hot-heater uncertainty at 1 mK per sensor: {worst*1e12:.3f} pW")
    print("PASS: Mira 002 limit, matched baths, heater inversion, energy, entropy and error extrema")


if __name__ == "__main__":
    main()
