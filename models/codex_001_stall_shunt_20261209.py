"""Run with python3 from any directory. All energies in eV, times in s."""
from math import exp, expm1, isclose

GAP = 0.12
KB = 8.617333262145e-5
TC = 300


def ledger(v, leak=0, scale=1, shunt=0, hot=600):
    """Stationary directed-tree weights for the empty, left and right states."""
    a = 1 / (1 + exp(-GAP / (2 * KB * TC)))
    cr = 1 / (1 + exp((GAP / 2 - v) / (KB * TC)))
    ar, c = 1 - a, 1 - cr
    nh, nc = (1 / expm1(GAP / (KB * t)) for t in (hot, TC))
    up, down = nh + leak * nc, 1 + nh + leak * (1 + nc)
    weights = (ar*c + ar*down + up*c, a*down + a*c + cr*down,
               cr*up + cr*ar + a*up)
    p0, pl, pr = (w / sum(weights) for w in weights)
    jl = scale * (p0*a - pl*ar)
    jr = scale * (pr*c - p0*cr)
    jh = scale * (pl*nh - pr*(1+nh))
    jc = scale * leak * (pl*nc - pr*(1+nc))
    assert max(abs(jl-jr), abs(jh+jc-jr)) < 1e-12
    external = jr - shunt*v
    qhot, qphonon = GAP*jh, -GAP*jc
    qleads = GAP/2*jl + (GAP/2-v)*jr
    qresistor = shunt*v*v
    cold = qphonon + qleads + qresistor
    assert abs(qhot - cold - v*external) < 1e-12
    assert cold/TC - qhot/hot >= -1e-14
    return external, qhot, qphonon, qleads, qresistor


def stall(**kwargs):
    lo, hi = -0.01, 0.08
    assert ledger(lo, **kwargs)[0] > 0 > ledger(hi, **kwargs)[0]
    for _ in range(60):
        mid = (lo + hi) / 2
        if ledger(mid, **kwargs)[0] > 0:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def main():
    print("r  stall_mV  Q_internal  Q_shunt_fixed  scale_fit  G_fit  "
          "Q_leads_fit  Q_resistor_fit  residual_SC_internal  residual_SC_fit")
    for r in (0.1, 1, 10):
        v = stall(leak=r)
        q = ledger(v, leak=r)[1]
        j0, q0, *_ = ledger(v)
        scale = q/q0
        fit = dict(scale=scale, shunt=scale*j0/v)
        assert isclose(stall(**fit), v, abs_tol=1e-12)
        _, qfit, _, leads, resistor = ledger(v, **fit)
        assert isclose(qfit, q, rel_tol=1e-12)
        residuals = []
        for params in (dict(leak=r), fit):
            jsc, hsc, *_ = ledger(0, **params)
            residuals.append(hsc-GAP*jsc)
            assert max(map(abs, ledger(0, hot=TC, **params))) < 1e-12
        assert residuals[0] > 0 and abs(residuals[1]) < 1e-12
        print(r, *(f"{x:.9g}" for x in (1000*v, q, q0, scale,
                                         fit["shunt"], leads, resistor, *residuals)))
    assert isclose(stall(), GAP*(1-TC/600), abs_tol=1e-12)
    print("PASS: current, energy, entropy, matched stalls and heat, "
          "short-circuit residuals, equilibrium and reversible stall")


if __name__ == "__main__":
    main()
