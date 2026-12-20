"""python sail.py. SI units."""
import math,json
A=math.pi*.24**2/4
def solve(area,angle,wind):
    s=math.sin(math.radians(angle))
    c=math.cos(math.radians(angle))
    def point(a):
        k=2*1000*A*a*(1-a)
        lo,hi=0.,3.
        def thrust(x):
            return .5*1.225*area*math.hypot(x+c,s)*(1.5*s-.5*(x+c))
        for _ in range(55):
            x=(lo+hi)/2
            if thrust(x)>(18+k)*x*x: lo=x
            else: hi=x
        u=x*wind
        drag=k*u*u
        shaft=drag*(1-a)*u
        assert abs(thrust(x)*wind**2-18*u*u-drag)<1e-6
        assert abs(thrust(x)*wind**2*u-18*u**3-shaft-drag*a*u)<1e-6
        return dict(a=a,speed=u,drag=drag,shaft=shaft,net=min(600,.75*shaft)-1,ideal_net=min(600,shaft)-1)
    base=point(0)
    assert base['shaft']==0
    def best(frac):
        l,h=0.,.5
        for _ in range(55):
            m=(l+h)/2
            if point(m)['speed']>=frac*base['speed']: l=m
            else: h=m
        cap=l
        l,h=0.,cap
        for _ in range(60):
            i,j=(2*l+h)/3,(l+2*h)/3
            if point(i)['shaft']<point(j)['shaft']: l=i
            else: h=j
        b=point((l+h)/2)
        check=max(point(cap*z/2000)['shaft'] for z in range(2001))
        assert abs(check-b['shaft'])<.01
        b.update(retained=b['speed']/base['speed'],
                 wind_for_target=wind*(101/(.75*b['shaft']))**(1/3),
                 minimum_efficiency=101/b['shaft'])
        return b
    free=best(0)
    target=None
    if free['net']>=100:
        low,high=0.,free['a']
        for _ in range(55):
            m=(low+high)/2
            if point(m)['net']<100: low=m
            else: high=m
        target=point(high)
        assert abs(target['net']-100)<1e-6
        target['speed_loss']=1-target['speed']/base['speed']
    return dict(unloaded=base,fixed=point(1/3),free=free,limited=best(.9),target=target)
W=10*1852/3600
print(json.dumps(dict(beam=solve(20.45,90,W),all_area=solve(39.45,90,W),
    trial_geometry=solve(20.45,85.3,2.79),estimated_net_from_reported_shaft_at_75pct=63*.75-1),indent=2))
