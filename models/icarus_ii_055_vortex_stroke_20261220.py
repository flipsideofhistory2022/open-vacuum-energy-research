"""Python 3. SI, sinusoidal damper model, no clearance."""
from math import pi,sqrt,isclose
import json
D,L,K,m,ma,zeta=.0889,.895,1000.,7.286,5.425,.24
c=2*zeta*sqrt((m+ma)*K)
wet=sqrt(K/(m+ma))/(2*pi)
dry=sqrt(K/m)/(2*pi)
window=101/(.22*500*.84**3)
p=13.92
def cap(a,f):
    return 1.5*c*(2*pi*f*a)**2
def amp(power,f):
    return sqrt(power/(1.5*c))/(2*pi*f)
assert cap(0,wet)==0
def case(n):
    a=(window/(L*n)-D)/2
    def threshold(power):
        f=amp(power,1)/a
        assert isclose(cap(a,f),power)
        return f
    out=[]
    for f in (wet,dry):
        b=amp(p,f)
        assert isclose(cap(b,f),p)
        out.append(dict(hz=f,min_amplitude_mm=1000*b,min_area_m2=n*L*(D+2*b),
                        area_limited_net_W=.8*.9*n*cap(a,f)-1))
    return dict(trios=n,stroke_amplitude_limit_mm=1000*a,
        full_power_min_Hz=threshold(p),target_after_damper_loss_Hz=threshold(101/(.8*.9*n)),
        target_before_damper_loss_Hz=threshold(101/(.8*n)),
        net_without_area_test_W=n*p*.8*.9-1,scenarios=out)
print(json.dumps(dict(damping_Ns_m=c,window_m2=window,cases=[case(10),case(11)]),indent=2))
