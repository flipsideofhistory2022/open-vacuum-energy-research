"""Python 3. Richardson Eq. 4 plus constant mean generator drag."""
from math import pi, sqrt, hypot, isclose
import json
mph, g = .44704, 9.80665
v, vc, ld = 200*mph, 45*mph, 30.
mass, eff, aux, wind = 5., .70, 1., 25*mph
a = g*((v/vc)**2+(vc/v)**2)/(4*ld)
b = (2*pi*vc)**2/(4*g*ld)
def run(load,cap):
    k = a+load/(2*eff*mass*v)
    floor = 2*pi*v/(g*sqrt(cap**2-1)) if cap else 0
    t = max(sqrt(b/k),floor)
    def step(p):
        n = hypot(1,2*pi*v/(g*p))
        drag = mass*g*((v/vc)**2+(vc/v)**2*n*n)/(2*ld)
        return (drag*v+load/eff)*p/(2*mass*v)
    lo,hi = max(floor,.1),30.
    for _ in range(95):
        x,y = (2*lo+hi)/3,(lo+2*hi)/3
        if step(x)<step(y):
            hi=y
        else:
            lo=x
    w = k*t+b/t
    assert isclose(step((lo+hi)/2),w,rel_tol=1e-10)
    n = hypot(1,2*pi*v/(g*t))
    assert not cap or n<=cap+1e-10
    return dict(gross_W=load,cap_g=cap,period_s=t,load_factor=n,
        required_mph=w/mph,passes=w<=wind,
        signed_surplus_electric_equivalent_W=eff*2*mass*v*(wind-step_no_load(t))/t-aux)
def step_no_load(t):
    return a*t+b/t
rows = [run(p,cap) for cap in (None,10) for p in (0,100+aux)]
assert abs(rows[0]['period_s']-2.9)<.1
assert abs(rows[0]['required_mph']-20)<1.1
assert abs(rows[0]['load_factor']-20)<1
k = a+(100+aux)/(2*eff*mass*v)
longest = (wind+sqrt(wind**2-4*k*b))/(2*k)
limit = hypot(1,2*pi*v/(g*longest))
assert isclose(run(101,limit)['required_mph'],25)
assert not run(101,limit-.01)['passes']
print(json.dumps(dict(min_load_factor=limit,longest_period_s=longest,cases=rows),indent=2))
