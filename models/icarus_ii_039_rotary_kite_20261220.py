"""Python 3. Conditional moment bounds, SI except for Wh."""
import json
from math import hypot, isclose
mu, sd, load, aux = 150., 70., 100., 1.
d = load + aux
r = hypot(mu-d, sd)
lo, hi = d-r, d+r
p = (hi-mu)/(hi-lo)
assert lo >= aux and isclose(p*lo+(1-p)*hi,mu)
assert isclose(p*(lo-mu)**2+(1-p)*(hi-mu)**2,sd**2)
deficit = (r-(mu-d))/2
assert isclose(deficit,p*(d-lo))
surplus = (1-p)*(hi-d)
assert isclose(surplus-deficit,mu-d)
assert isclose((hypot(mu-d,0)-(mu-d))/2,0)
a,b = mu-sd/2,mu+2*sd
assert a>d and isclose(.8*a+.2*b,mu)
assert isclose(.8*(a-mu)**2+.2*(b-mu)**2,sd**2)
print(json.dumps(dict(low_W=lo,high_W=hi,low_fraction=p,
    worst_mean_unserved_W=deficit,direct_mean_delivered_W=load-deficit,
    other_trace_W=[a,b],flat_control_delivered_W=load,
    ideal_storage_Wh_per_grouped_hour=deficit,
    ideal_storage_Wh_60_repeats_per_hour=deficit/60,
    minimum_roundtrip_efficiency_unlimited_rate=deficit/surplus,
    mean_margin_W=mu-d),indent=2))
