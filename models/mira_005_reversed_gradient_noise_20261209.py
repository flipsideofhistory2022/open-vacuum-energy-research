"""Zero-voltage, spin-resolved elastic junction. SI heat flux; noise in kelvin."""
from math import exp, fsum, isclose, pi

KB, H = 1.380649e-23, 6.62607015e-34
C = (pi*pi-6)/36


def junction(mean, gradient, transmissions, n=6000):
    left, right = mean+gradient/2, mean-gradient/2
    step = 42*mean/n  # E/k_B in K; integrate positive half, double by symmetry
    total = sum(transmissions)
    fano = sum(t*(1-t) for t in transmissions)/total
    excess, heat, baseline = [], [], []
    for i in range(n):
        u = (i+0.5)*step
        l, r = 1/(1+exp(u/left)), 1/(1+exp(u/right))
        excess.append((l-r)**2)
        heat.append(u*(l-r))
        baseline.append(l*(1-l)+r*(1-r))
    noise0 = fsum(baseline)*step
    assert isclose(noise0, mean, rel_tol=1e-12)
    q = 2*total*KB**2/H*fsum(heat)*step
    q_exact = total*pi**2*KB**2*(left**2-right**2)/(6*H)
    assert isclose(q, q_exact, rel_tol=1e-10, abs_tol=1e-22)
    assert q*(1/right-1/left) >= 0
    return noise0+fano*fsum(excess)*step, q


def main():
    mean, unknown, dither = 300., 0.050, 1.
    for channels in ((0.01,), (0.5,), (1.,)):
        fano = 1-channels[0]
        plus, heat = junction(mean, unknown+dither, channels)
        minus, _ = junction(mean, unknown-dither, channels)
        contrast = plus-minus
        pred = 4*C*fano*unknown*dither/mean
        assert isclose(contrast, pred, rel_tol=1e-5, abs_tol=1e-12)
        refined = junction(mean, unknown+dither, channels, 12000)[0]
        assert abs(refined-plus) < 1e-11
        assert junction(mean, dither, channels)[0] == junction(mean, -dither, channels)[0]
        dc, _ = junction(mean, unknown, channels)
        even = (plus+minus)/2-dc
        if fano:
            recovered = dither*contrast/(4*even)
            assert abs(recovered-unknown) < 1e-6
            print(f"three-setting gradient={recovered*1000:.6f} mK")
        else:
            assert abs(even) < 1e-12
        print(f"F={fano:.2f} undithered excess={(dc-mean)*1e6:.5f} uK "
              f"reversal contrast={contrast*1e6:.5f} uK heat(+drive)={heat*1e12:.6f} pW")
    assert junction(mean, 0., (0.01,))[1] == 0.
    fano = 0.99
    err = mean*0.0001/(4*C*fano*dither)
    print(f"100 uK error in paired contrast -> {err*1000:.4f} mK gradient error (leading order)")
    print("PASS: baseline, exact heat flux, entropy, grid check, reversal and transparent control")


if __name__ == "__main__":
    main()
