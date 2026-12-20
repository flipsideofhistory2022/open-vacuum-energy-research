"""Python 3. SI. Coefficient magnitudes from Delft Fig 9, J near 1.95."""
from math import sqrt,pi,isclose
import json
rows=[[10,356.4917258185861,40.1561679421907,47.268092113502],[20,183.96605744829574,41.01833274253325,46.32404394740273]]
rho,eta,T,P = 1.225,.85,.085,.043
def test(q,lo,hi,t,p,e):
    lower=sqrt(101/(e*rho*p*lo**3))
    upper=sqrt(q/(rho*t*hi**3))
    ratio=p/t
    floor=q*ratio*e*(lo/hi)**3
    assert isclose(floor,e*rho*p*upper**2*lo**3)
    assert (lower<=upper)==(floor>=101)
    return dict(shaft_ratio=ratio,required_electrical_efficiency=101/(q*ratio),
        ideal_matching_net_W=q*ratio*e-1,min_diameter_m=lower,
        max_diameter_m=upper,fixed_floor_net_W=floor-1,
        required_fixed_efficiency=101/(floor/e),fixed_pass=floor>=101)
out=[]
for width,q,lo,hi in rows:
    cases={name:test(q,lo,hi,T-d,P+d,eta) for name,d in
           [('low',-.003),('central',0),('high',.003)]}
    cases['lossless']=test(q,lo,hi,T,P,1.)
    assert isclose(test(q,lo,lo,T,P,eta)['fixed_floor_net_W'],
                   cases['central']['ideal_matching_net_W'])
    out.append(dict(width_m=width,results=cases))
print(json.dumps(dict(disk_power_coefficient=8*P/pi,tests=out),indent=2))
