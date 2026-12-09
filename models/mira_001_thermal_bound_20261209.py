"""Mira 001. Exact elastic power envelope and independent energy integration (SI)."""
from math import exp, log1p, sqrt, isclose

K = 1.380649e-23
H = 6.62607015e-34
TARGET = 1.4e-12

def optimum():
    lo, hi = 0., 5.
    for _ in range(60):
        x = (lo + hi)/2
        if log1p(exp(-x)) > x/(1+exp(x)):
            lo = x
        else:
            hi = x
    return (lo+hi)/2

def ledger(n, hot, cold, voltage_energy, threshold):
    # Midpoint integral in energy; threshold and voltage_energy in joules.
    step = 45*K*hot/n
    current = heat_in = heat_out = 0.
    for i in range(n):
        energy = threshold + (i+0.5)*step
        fh = 1/(1+exp(energy/(K*hot)))
        fc = 1/(1+exp((energy-voltage_energy)/(K*cold)))
        flux = (fh-fc)*step/H
        current += flux
        heat_in += energy*flux
        heat_out += (energy-voltage_energy)*flux
    return voltage_energy*current, heat_in, heat_out

def main():
    x = optimum()
    bound = K*K/H*x*log1p(exp(-x))
    print(f"x_opt {x:.8f}; coefficient {bound*1e12:.8f} pW/K^2 per spin-resolved mode")
    for modes in (1, 10, 100, 1000):
        print(f"N={modes:4d}  minimum deltaT={sqrt(TARGET/(modes*bound)):.7f} K")
    for dt in (0.1, 1., 10.):
        tc, th = 300., 300.+dt
        v, edge = x*K*dt, x*K*th
        coarse = ledger(8000, th, tc, v, edge)
        p, qh, qc = ledger(16000, th, tc, v, edge)
        assert isclose(p, bound*dt**2, rel_tol=3e-7)
        assert isclose(p, coarse[0], rel_tol=2e-6)
        assert isclose(qh-qc, p, rel_tol=2e-9)
        assert qc/tc-qh/th > 0 and 0 < p/qh < dt/th
        assert ledger(4000, th, tc, v, edge+K*th)[0] < p
        print(f"deltaT={dt:g} K: P={p*1e12:.9g} Qhot={qh*1e12:.9g} Qcold={qc*1e12:.9g} pW")
    assert ledger(1000, 300, 300, 0, x*K*300) == (0, 0, 0)
    assert ledger(4000, 300, 300, x*K, x*K*300)[0] < 0
    print("PASS: exact bound, grid refinement, detuned filter, equal-temperature controls, heat and entropy")

if __name__ == "__main__":
    main()
