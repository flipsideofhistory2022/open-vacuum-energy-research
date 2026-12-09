"""Identify mixed losses from three stationary bias measurements (standard Python)."""
from math import exp, expm1, isclose
from itertools import product
from codex_001_stall_shunt_20261209 import ledger, GAP, KB, TC

TH = 600
BIASES = (-0.04, 0.0, 0.04)
A = 1 / (1 + exp(-GAP/(2*KB*TC)))
NH, NC = (1/expm1(GAP/(KB*t)) for t in (TH, TC))


def occupation(v):
    return 1 / (1 + exp((GAP/2-v)/(KB*TC)))


def denominator(f, r):
    up = NH + r*NC
    down = 1 + NH + r*(1+NC)
    return 1 + down + (1+A)*up + (down-A)*f


def infer(heat, flux):
    f1, f2, f3 = map(occupation, BIASES)
    slope12 = (heat[1]-heat[0])/(f2-f1)
    slope23 = (heat[2]-heat[1])/(f3-f2)
    ratio = slope12/slope23
    z1, z3 = denominator(f1, 0), denominator(f3, 0)
    b1, b3 = denominator(f1, 1)-z1, denominator(f3, 1)-z3
    r = (z3-ratio*z1)/(ratio*b1-b3)
    ref = [ledger(v, leak=r) for v in BIASES]
    scale = (heat[2]-heat[0])/(ref[2][1]-ref[0][1])
    background = heat[1]-scale*ref[1][1]
    shunt = (scale*ref[2][0]-flux[2])/BIASES[2]
    return r, scale, background, shunt


def observations(r, scale, background, shunt):
    heat, flux = [], []
    for v in BIASES:
        j, q, phonon, leads, resistor = ledger(v, leak=r, scale=scale, shunt=shunt)
        heat.append(q + background)
        flux.append(j)
        cold = phonon + leads + resistor + background
        assert abs(heat[-1] - cold - v*j) < 1e-12
        assert cold/TC - heat[-1]/TH >= -1e-14
    return heat, flux


def main():
    print("bias_V", *BIASES)
    f1, _, f3 = map(occupation, BIASES)
    k0 = denominator(f3, 0)/denominator(f1, 0)
    kinf = (denominator(f3, 1)-denominator(f3, 0))/(denominator(f1, 1)-denominator(f1, 0))
    print(f"shape ratio r=0: {k0:.9f}, r->infinity: {kinf:.9f}")
    for params in product((0, 0.1, 1, 10), (0.5, 2), (0, 0.003), (0, 0.6)):
        heat, flux = observations(*params)
        fitted = infer(heat, flux)
        assert all(isclose(a, b, rel_tol=1e-8, abs_tol=1e-9) for a,b in zip(params, fitted))
    heat, flux = observations(1, 2, 0.003, 0.6)
    print("mixed case heat_eV/s", *(f"{q:.10f}" for q in heat))
    print("mixed case flux_electrons/s", *(f"{j:.10f}" for j in flux))
    print("heat error amplitude (eV/s); fitted r extrema among eight sign corners")
    for eps in (1e-7, 1e-6, 1e-5):
        estimates = [infer([q+eps*sign for q,sign in zip(heat, signs)], flux)[0]
                     for signs in product((-1, 1), repeat=3)]
        print(f"{eps:.1e} {min(estimates):.7f} {max(estimates):.7f}")
    print("PASS: 32 exact inverse cases; stationary energy and entropy checks")


if __name__ == "__main__":
    main()
