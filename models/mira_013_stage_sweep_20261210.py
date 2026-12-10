"""Figure 11 graphical sensitivity only. Inputs are visual brackets, not raw data."""
from itertools import product
from math import isclose


def endpoint_models(left, right):
    """Temperatures in K relative to ambient, voltage in microvolts."""
    for x0, v0, x1, v1 in product(*left, *right):
        slope = (v1-v0)/(x1-x0)
        yield slope, v0-slope*x0


def span(values):
    return min(values), max(values)


left = ((-113., -108.), (6.7, 7.4))
right = ((25., 30.), (6.5, 7.2))
models = list(endpoint_models(left, right))
slopes = span([s for s, _ in models])
offsets = span([v for _, v in models])
print("endpoint secant (uV/K): %.6f to %.6f" % slopes)
print("affine zero-stage intercept (uV): %.4f to %.4f" % offsets)
# Pure odd response reverses; constant response survives the same calculation.
assert list(endpoint_models(([-100], [-5]), ([20], [1]))) == [(.05, 0.)]
assert list(endpoint_models(([-100], [7]), ([20], [7]))) == [(0., 7.)]
assert slopes[0] < 0 < slopes[1] and offsets[0] > 6.5
# At the warm endpoint only. Positive magnitudes of source intercepts.
for voc, isc in product(right[1], (2.7, 3.2)):
    r = voc*1e-6/(isc*1e-9)
    i = isc*1e-9/2
    work = voc*1e-6*i
    assert isclose(work, 2*r*i*i)
powers = [v*i/4 for v, i in product(right[1], (2.7, 3.2))]
print("warm endpoint conditional matched power (fW): %.4f to %.4f" % span(powers))
print("odd, constant and matched-load energy controls passed")
# Even if the graph reports magnitudes only, the ratio test survives.
odd_ratios = [abs(x/y) for x,y in product(left[0], right[0])]
observed_ratios = [v/w for v,w in product(left[1], right[1])]
assert min(odd_ratios) > max(observed_ratios)
print("pure stage magnitude ratio: %.3f to %.3f" % span(odd_ratios))
print("plotted magnitude ratio: %.3f to %.3f" % span(observed_ratios))
