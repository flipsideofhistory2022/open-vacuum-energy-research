"""Python 3. SI units. Tables 1-3 and frozen ICARUS-II-046 results."""
import json
from math import isclose
# Model, velocity, drag, voltage, reported resistive power, lowest stated ohms
rows = [('A',40,170.1,159.8,911.9,25),('A',45,216.3,175.6,1204.6,25),
        ('B',40,189.4,147.4,724.23,30),('B',45,234.5,161.4,868.33,30),
        ('C',40,144.7,132.5,585.21,30),('C',45,186.7,151.4,764.06,30)]
budgets = [[10,356.4917258185861,697.9080779455592,341.41635209034513],[20,183.96605744829574,524.7521238647336,340.7860664161685]]
points = []
for name,v,d,u,p,r in rows:
    points.append(dict(model=name,speed=v,drag_W=v*d,ratio=p/(v*d),
                       implied_ohms=u*u/p,favorable_ratio=max(p,u*u/r)/(v*d)))
best = max(i['ratio'] for i in points)
high = max(i['favorable_ratio'] for i in points)
assert 0<best<=high<1
tests = []
for width,q,wind,drag in budgets:
    assert isclose(q,wind-drag,abs_tol=1e-6)
    need = 101/q
    assert need>high
    for _,v,d,u,p,r in rows:
        assert 101*d/p > q/v
    tests.append(dict(width_m=width,required_ratio=need,assumed_net_W=.7*q-1,
        best_transferred_net_W=best*q-1,favorable_net_W=high*q-1,
        max_drag_at_45_N=q/45))
print(json.dumps(dict(points=points,tests=tests),indent=2))
