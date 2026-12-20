"""Python 3, watts. Virginia Tech Table 2.4-1, test column."""
from math import isclose
import json
S=221.82119709354967
points=[(1,1.5,.587),(2,2,.660),(3,.5,.769),(4,.5,.797)]
def row(g,m,r,a):
    diverted=(S-m*a)/r
    assert isclose(diverted*r+a*m,S)
    cost=a+g*diverted
    delta=S/m-cost
    assert isclose(delta,(S/m-a)*(1-g*m/r),abs_tol=1e-10)
    return dict(ratio=r,assist_W=a,diverted_W=diverted,delta_W=delta)
def compare(e):
    choices=[row(e,e,r,a) for _,_,r in points for a in [0,1]]
    best=max(choices,key=lambda x:x['delta_W'])
    assert best['assist_W']==1 and best['ratio']==.797
    assert best['delta_W']<0
    assert abs(row(e,e,e**2,1)['delta_W'])<1e-9
    assert isclose(row(e,e,.797,S/e)['delta_W'],0,abs_tol=1e-9)
    return dict(stage_eff=e,break_even=e**2,best=best,
        no_assist_delta_W=[r['delta_W'] for r in choices if r['assist_W']==0],
        required_relative_gain=e**2/.797-1)
print(json.dumps([compare(.9),compare(.95)],indent=2))
