"""ICARUS-II-038. SI units. Run with Python 3."""
import json
from math import pi, isclose
b, d, u, rho = 1.68, 2.55*.24, 1.99, 999
m, low, high = 1290, -2700, 5400
flux = .5*rho*u**3
area = b*d
q = (high-m)/(high-low)
reverse = -low*q
assert isclose(low*q + high*(1-q), m)
def net(r, eta):
    return eta*(m+r)-r/eta-1
assert isclose(net(reverse,1),m-1)
assert isclose(net(reverse,.9),.9*high*(1-q)+low*q/.9-1)
cases = {"equal_area":area, "two":2*pi*(d/2)**2, "three":3*pi*(b/6)**2}
assert 2*d<=b and b/3<=d
print(json.dumps(dict(area_m2=area,flux_W_m2=flux,foil_cp=m/(flux*area),
    max_mean_reverse_W=reverse,net_W_bounds=[net(reverse,.9),net(0,.9)],
    controls={k:dict(area_m2=a,shaft_W=.46*flux*a,break_even_cp=m/(flux*a),
                     net_W=.9*.46*flux*a-1) for k,a in cases.items()},
    min_tow_equivalent_N=m/u),indent=2))
