"""Python 3. SI internally. Reproduce 044 and optimize the mean loop."""
import json
from math import pi, sqrt, hypot, isclose
mph,g,m,R,eta = .44704,9.80665,5.,30.,.7
C,W,Q = 45*mph,25*mph,101/.7
def point(n,v,w=W):
    t = 2*pi*v/(g*sqrt(n*n-1))
    D = m*g*((v/C)**2+n*n*(C/v)**2)/(2*R)
    req = (D*v+Q)*t/(2*m*v)
    peak = hypot(1,sqrt(n*n-1)*(1+w/(2*v))**2)
    return dict(mean_g=n,mph=v/mph,seconds=t,required_mph=req/mph,
        mean_CL_ratio=n*(C/v)**2,peak_g_est=peak,
        net_W=eta*(2*m*v*w/t-D*v)-1)
def minimize(fn,a,b):
    for _ in range(85):
        x,y=(2*a+b)/3,(a+2*b)/3
        if fn(x)<fn(y): b=y
        else: a=x
    return (a+b)/2
def solve(r):
    A=m*g*C*(r**3+1/r)/(2*R)
    def req(n):
        return pi*(A*n**1.5+Q)/(m*g*sqrt(n*n-1))
    lo,hi=1.,10.
    def slope(n): return n*n-3-2*Q*sqrt(n)/A
    assert slope(lo)<0<slope(hi)
    for _ in range(70):
        mid=(lo+hi)/2
        if slope(mid)<0:lo=mid
        else:hi=mid
    opt=hi
    def numerical(n):
        fn=lambda v:point(n,v)['required_mph']
        return fn(minimize(fn,C*sqrt(n) if r==1 else .1,150))
    assert isclose(req(opt)/mph,numerical(minimize(numerical,1.001,10)),rel_tol=1e-9)
    lo,hi=1.,opt
    assert req(opt)<W
    for _ in range(70):
        mid=(lo+hi)/2
        if req(mid)>W:lo=mid
        else:hi=mid
    p=point(hi,C*r*sqrt(hi))
    assert isclose(p['net_W'],100)
    return dict(min_shear=point(opt,C*r*sqrt(opt)),min_mean_load=p)
fixed=point(10,200*mph)
assert isclose(fixed['required_mph'],28.19608746,abs_tol=1e-7)
witness=point(6,C*sqrt(6))
assert point(6,C*sqrt(6),0)['net_W']<0
assert witness['peak_g_est']<10 and witness['net_W']>=100
print(json.dumps(dict(fixed=fixed,free=solve(3**(-.25)),limited=solve(1),
    witness=witness),indent=2))
