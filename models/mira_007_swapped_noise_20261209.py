"""Crossed partition-noise settings on two stationary thermal sites."""
from mira_005_reversed_gradient_noise_20261209 import C, junction

T = 300.
HI, LO = .99, .50
EPS = 2*C*(HI-LO)*.050/T


def data(d, a, common=0., loading=0.):
    # One endpoint per site feels a small fraction of the opposite lead's shift.
    g = d+a
    means = (T+common+EPS*g/2, T+common-EPS*g/2)
    rows = []
    for m in means:
        row = []
        for f in (HI, LO):
            # Optional mean-temperature backaction correlated with F setting.
            temp = m + loading*(f-LO)*a
            noise, _ = junction(temp, (1-EPS)*g, (1-f,))
            row.append(noise)
        rows.append(row)
    return rows


def product(yhi, ylo):
    b = (yhi-ylo)/(HI-LO)
    mean = (HI*ylo-LO*yhi)/(HI-LO)
    return mean*b


def estimate(d, amp, loading=0.):
    cross, swapped = [], []
    for a in (-amp, 0., amp):
        left, right = data(d, a, loading=loading)
        cross.append(product(left[0], right[1]))
        swapped.append((product(*left)+product(*right))/2)
    def ratio(y):
        return amp*(y[2]-y[0])/(4*((y[2]+y[0])/2-y[1]))
    return ratio(cross), ratio(swapped)


def main():
    for common in (-1., 0., 1.):
        for row in data(0.,0.,common):
            assert max(abs(y-(T+common)) for y in row) < 1e-10
    print(f"endpoint mixing={EPS*1e6:.5f} ppm")
    for d in (0., .05):
        for a in (.5, 1., 2.):
            diagonal, swapped = estimate(d,a)
            assert abs(diagonal-d-.05) < 5e-6
            assert abs(swapped-d) < 2e-6
            print(f"d={d*1000:.0f} mK A={a:g} K diagonal={1000*diagonal:.5f} "
                  f"crossed={1000*swapped:.5f} mK")
    loading = 2*C*.05/T
    _, residual = estimate(0.,1.,loading)
    assert abs(residual-.05) < 2e-6
    print(f"F-dependent heating: high-low mean shift at +1 K="
          f"{loading*(HI-LO)*1e6:.5f} uK; false crossed estimate={1000*residual:.5f} mK")


if __name__ == "__main__":
    main()
