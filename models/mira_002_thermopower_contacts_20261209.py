"""Steady thermoelectric generator with symmetric finite thermal contacts (SI)."""
from math import isclose, sqrt

T = 300.0
S = 200e-6       # V/K, illustrative
R = 1.0e4        # ohm
K = 1.2e-9       # W/K, active device at zero current
C = 2.4e-9       # W/K, each contact


def operating_point(current, delta):
    hot, cold = T + delta/2, T - delta/2
    joule = current**2 * R
    # Solve C*(hot-th)=Qh and C*(tc-cold)=Qc for electrode temperatures.
    a, d = C + K + S*current, C + K - S*current
    b1, b2 = C*hot + joule/2, C*cold + joule/2
    det = a*d-K*K
    th, tc = (d*b1+K*b2)/det, (K*b1+a*b2)/det
    voltage = S*(th-tc)-R*current
    power = voltage*current
    qh = K*(th-tc)+S*th*current-joule/2
    qc = K*(th-tc)+S*tc*current+joule/2
    assert max(abs(qh-C*(hot-th)), abs(qc-C*(tc-cold)),
               abs(qh-qc-power)) < 2e-21
    assert qc/cold-qh/hot >= -1e-22
    return power, voltage, th-tc, qh, qc


def main():
    attenuation = (C/2)/(C/2+K)
    s_eff = S*attenuation
    r_eff = R+S*S*T/(C/2+K)
    target = 1.4e-12
    threshold = 2*sqrt(r_eff*target)/abs(s_eff)
    print(f"S_eff={s_eff*1e6:.3f} uV/K; R_eff={r_eff:.3f} ohm")
    print(f"1.4 pW thresholds: fixed local gradient {2*sqrt(R*target)/S:.6f} K;"
          f" finite-contact bath gradient {threshold:.6f} K (linear response)")
    assert max(map(abs, operating_point(0., 0.))) < 1e-18
    assert operating_point(1e-9, 0.)[0] < 0
    for delta in (0.1, 1., threshold, 10.):
        lo, hi = 0., S*delta/R
        for _ in range(65):
            i1, i2 = (2*lo+hi)/3, (lo+2*hi)/3
            if operating_point(i1, delta)[0] < operating_point(i2, delta)[0]:
                lo = i1
            else:
                hi = i2
        current = (lo+hi)/2
        p, v, local, qh, qc = operating_point(current, delta)
        assert isclose(operating_point(-current, -delta)[0], p, rel_tol=1e-9)
        assert isclose(operating_point(0., delta)[1], s_eff*delta, rel_tol=1e-9)
        linear = (s_eff*delta)**2/(4*r_eff)
        assert abs(p/linear-1) < 1e-4
        print(f"bath_dT={delta:.6f} K local_dT={local:.6f} K load={v/current:.2f} ohm "
              f"P={p*1e12:.7f} pW Qh={qh*1e12:.5f} pW Qc={qc*1e12:.5f} pW")
    print("PASS: heat at both contacts, energy, entropy, equilibrium, reversal and small-gradient limit")


if __name__ == "__main__":
    main()
