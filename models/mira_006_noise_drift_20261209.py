"""Synthetic paired junction noise thermometry. Temperatures and contrasts in K."""
from math import isclose
from mira_005_reversed_gradient_noise_20261209 import C, junction

T = 300.
F1, F2 = .99, .50


def signals(d, slope, a):
    mean, g = T+slope*a, d+a
    return tuple(junction(mean, g, (1-f,))[0] for f in (F1, F2))


def estimate(d, slope, amp):
    rows = [signals(d, slope, a) for a in (-amp, 0., amp)]
    def three(y):
        minus, zero, plus = y
        return amp*(plus-minus)/(4*((plus+minus)/2-zero))
    single = three([row[0] for row in rows])
    # Separate the exact common thermal baseline and the partition noise.
    partition = [(a-b)/(F1-F2) for a,b in rows]
    means = [(F1*b-F2*a)/(F1-F2) for a,b in rows]
    for m,a in zip(means,(-amp,0.,amp)):
        assert abs(m-(T+slope*a)) < 1e-10
    # Multiplying by mean removes the leading 1/T in the partition term.
    paired = three([m*p for m,p in zip(means,partition)])
    return single, paired


def main():
    target = .050
    slope = 2*C*F1*target/T
    print(f"mimic mean slope={slope*1e6:.6f} uK per K of signed drive")
    for d,b,label in ((target,0.,'real'),(0.,slope,'drift'),(target,slope,'both')):
        for a in (.5,1.,2.):
            one,two = estimate(d,b,a)
            assert abs(one-(d+b*T/(2*C*F1))) < 2e-6
            assert abs(two-d) < 2e-6
            print(f"{label:5} A={a:.1f} K single={one*1000:.6f} paired={two*1000:.6f} mK")
    # Each +/- channel difference carries (signed) mean mismatch if not co-thermal.
    mismatch = 1e-5
    bias = T*mismatch/(4*C*(F1-F2))
    print(f"10 uK differential mismatch in reversal contrast at A=1 K: {bias*1000:.4f} mK bias")
    assert isclose(signals(0.,0.,0.)[0],T)
    print("PASS: common mean, equilibrium, real/drift/mixed cases and amplitude holdouts")


if __name__ == "__main__":
    main()
