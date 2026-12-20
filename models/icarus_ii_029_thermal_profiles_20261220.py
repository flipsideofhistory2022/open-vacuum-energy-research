"""python profiles.py. Energy in J at the service bus."""
import json,math
d=[600,800,1000]
net=[-1391,-203,310]
ratio=[.8811,.9818,1.028]
load=[n/(r-1) for n,r in zip(net,ratio)]
gen=[w+n for w,n in zip(load,net)]
assert all(abs(e/w-r)<1e-10 for e,w,r in zip(gen,load,ratio))
def run(eta,f):
    direct=[f*min(e,w) for e,w in zip(gen,load)]
    # f is the fraction of the smaller energy that bypasses the battery
    balance=[eta*(e-b)-(w-b) for e,w,b in zip(gen,load,direct)]
    reserve=-sum(balance[:2])
    result=dict(delta=balance,shallow_reserve=reserve)
    if balance[2]<=0:
        return dict(result,deep_count=None)
    m=math.ceil(reserve/balance[2])
    residual=m*balance[2]-reserve
    assert -1e-8<=residual<balance[2]+1e-8
    battery_only=sum(load[:2])+m*load[2]
    assert abs(residual-(sum(balance)+(m-1)*balance[2]))<1e-8
    return dict(result,deep_count=m,margin=residual,battery_only_J=battery_only)
assert all(abs(a-b)<1e-8 for a,b in zip(run(1,0)['delta'],net))
assert run(1,0)==run(1,1)
crit=(load[2]-.9*gen[2])/(.1*load[2])
assert abs(run(.9,crit)['delta'][2])<1e-8
def six(f):
    a,b,c=run(.9,f)['delta']
    return a+b+6*c
six_min=-six(0)/(six(1)-six(0))
assert abs(six(six_min))<1e-8
print(json.dumps(dict(six_min_fraction=six_min,depth_m=d,load=load,generation=gen,
    ideal=run(1,0),buffered=run(.9,0),best_overlap=run(.9,1),
    partial_overlap=run(.9,.8),required_direct_fraction=crit,
    required_buffer_efficiency=1/ratio[2]),indent=2))
