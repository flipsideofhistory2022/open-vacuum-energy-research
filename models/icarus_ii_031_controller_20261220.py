"""python controller.py. J, W, seconds. Standard library only."""
import json,itertools
def run(n,r,p=.051,eta=.90):
    load=[a/(b-1) for a,b in zip(n,r)]
    gen=[a+b for a,b in zip(load,n)]
    assert all(abs(e/w-ratio)<1e-12 for e,w,ratio in zip(gen,load,r))
    tot=lambda a:a[0]+a[1]+6*a[2]
    t=2*1000/.25
    save=(.280-p)*t
    bal=[eta*e-w for e,w in zip(gen,load)]
    bal[2]+=save
    margin=tot(bal)
    assert abs(margin-(eta*tot(gen)-tot(load)+6*save))<1e-7
    cutoff=.280+(eta*tot(gen)-tot(load))/(6*t)
    assert abs(margin-(cutoff-p)*6*t)<1e-7
    return dict(service_J=tot(load)-6*save,generated_J=tot(gen),
        saved_J=6*save,margin_J=margin,max_controller_W=cutoff,
        min_efficiency=(tot(load)-6*save)/tot(gen),profile_net_J=bal,
        shallow_first_reserve_J=-sum(bal[:2]))
n=[-1391,-203,310]
r=[.8811,.9818,1.028]
assert abs(run(n,r,.28,1)['margin_J']-266)<1e-7
assert run(n,r,.28)['saved_J']==0
cases=[]
for z in itertools.product((-1,1),repeat=6):
    cases.append(run([a+.5*b for a,b in zip(n,z)],
                     [a+b*c for a,b,c in zip(r,z[3:],[.00005,.00005,.0005])]))
print(json.dumps(dict(original=run(n,r,.28),reference=run(n,r),
    corners=len(cases),worst=min(cases,key=lambda x:x['margin_J'])),indent=2))
