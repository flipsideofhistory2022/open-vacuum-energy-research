"""Python 3. Uniform cold inflow. All rates in SI unless labeled."""
from math import isclose
import json

v, f, c = 7800., .175, .0154e-6

def budget(m, x, cath=c):
    total = (m+cath)/f
    bypass = total-m-cath
    u = v*(1+(cath+bypass*(1-x))/m)
    assert isclose(m*u+bypass*x*v,total*v)
    recovered = .5*(total-bypass*x*x)*v*v
    jet = .5*m*u*u
    loss = .5*(m*(u-v)**2+bypass*((x-1)*v)**2+cath*v*v)
    assert isclose(jet-recovered,loss,abs_tol=1e-11)
    return dict(bypass_speed_ratio=x,required_mN=1000*m*u,
                available_W=recovered,jet_W=jet,external_min_W=loss)

rows = []
for m, ref in [(0.197e-6,190.55),(0.307e-6,280.26)]:
    stop, free = budget(m,0), budget(m,1)
    assert abs(stop['external_min_W']-ref)<.01
    assert budget(m,1,0)['external_min_W']==0
    assert isclose(free['external_min_W'],.5*c*v*v*(1+c/m))
    # Allow powered bypass as well. All moving streams share one speed.
    opt = budget(m,1+c/((m+c)/f-c))
    assert 0 < opt['external_min_W'] < free['external_min_W']
    assert stop['available_W'] < 100
    rows.append(dict(feed_mg_s=m*1e6,stopped=stop,transparent=free,
                     ideal_redistribution=opt))
print(json.dumps(rows,indent=2))
