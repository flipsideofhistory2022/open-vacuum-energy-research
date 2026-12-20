"""python support.py. SI. Input columns wind, angle, GPS speed, voltage, CT, CPwind."""
import math,json
rows=[[3.77,82.2,2.56,18,0.59,0.138],[2.57,85,1.97,30,0.469,0.272],[2.79,85.3,2.01,30,0.474,0.238],[3.65,85.4,2.58,24,0.573,0.221],[2.77,90,1.92,24,0.522,0.226],[2.9,90.8,1.84,18,0.567,0.143],[4.1,92.2,2.64,36,0.509,0.195],[2.67,92.5,1.98,24,0.488,0.224],[3.49,92.8,2.46,30,0.483,0.224],[4.7,93,2.98,30,0.576,0.186],[4.63,95.5,2.99,26,0.592,0.18],[4.51,95.8,2.76,24,0.593,0.142],[3.76,99.1,2.43,18,0.575,0.12]]
rho=1000
K=.5*rho*math.pi*.24**2/4
C=.5*1.225*20.45
W=10*1852/3600
def available(u):
    return C*math.hypot(W,u)*(1.5*W-.5*u)-18*u*u
def speed(ct):
    l,h=0,2*W
    for _ in range(60):
        u=(l+h)/2
        if available(u)>K*ct*u*u: l=u
        else: h=u
    assert abs(available(u)-K*ct*u*u)<1e-8
    return u
u0=speed(0)
assert abs(u0-5.103377737886372)<1e-8
def limit(loss):
    u=u0*(1-loss)
    ct=available(u)/(K*u*u)
    assert abs(speed(ct)-u)<1e-8
    return ct
cases=[]
for i,(w,angle,u,V,ct,cp) in enumerate(rows,1):
    shaft=cp*C*w**3
    tow=K*ct*u**3
    assert 0<shaft<tow
    cases.append(dict(passage=i,ct=ct,shaft_proxy=shaft,drag_work_W=tow,
        shaft_over_drag_work=shaft/tow,net_proxy=.75*shaft-1,
        beam_speed_loss=1-speed(ct)/u0))
assert len(cases)==13 and abs(cases[2]['shaft_proxy']/63-1)<.05

cap=.9*u0
def support(u):
    return .5*rho*u*u*2*.4*.05*1.328/math.sqrt(.05*u/1e-6)
def solve(mode,d,scale=1):
    result=[]
    for row,c in zip(rows,cases):
        _,_,ug,_,ct,_=row
        f=(d/240)**2
        # Subtract support at original GPS speed only for whole-unit CT
        kr=K*ct-(scale*support(ug)/ug**2 if mode=='whole' else 0)
        ks=K*ct*c['shaft_over_drag_work']
        assert 0<ks<=kr
        l,h=0,u0
        for _ in range(55):
            u=(l+h)/2
            if available(u)>kr*f*u*u+scale*support(u): l=u
            else: h=u
        shaft=ks*f*u**3
        assert abs(available(u)*u-shaft-(kr-ks)*f*u**3-scale*support(u)*u)<1e-6
        result.append((1-u/u0,.75*shaft-1,101/shaft))
    return dict(mm=d,worst_loss=max(x[0] for x in result),
                min_net=min(x[1] for x in result),eta_needed=max(x[2] for x in result),
                joint_pass=sum(x[0]<=.10000000001 and x[1]>=100 for x in result))
null=solve('rotor',134,0)
assert abs(null['min_net']-124.35293787260294)<1e-6
assert abs(null['worst_loss']-.09974089002594211)<1e-6
def analyze(mode):
    sizes=[]
    budgets=[]
    f=(134/240)**2
    for _,_,ug,_,ct,_ in rows:
        correction=support(ug)/ug**2 if mode=='whole' else 0
        sizes.append(240*math.sqrt((available(cap)-support(cap))/((K*ct-correction)*cap**2)))
        budgets.append((available(cap)-K*ct*f*cap**2)/(1-f*correction*cap**2/support(cap)))
    d=min(sizes)
    ret=solve(mode,d)
    assert abs(ret['worst_loss']-.1)<1e-8
    return dict(allowed_support_N_at_cap=min(budgets),candidate=solve(mode,134),
                max_size=ret,integer=solve(mode,math.floor(d)))

# Additional housing load modeled separately as quadratic, rotor-only CT
def housing(d):
    f=(d/240)**2
    room=available(cap)-max(c['ct'] for c in cases)*K*f*cap**2-support(cap)
    if room<0: return None
    # At speed boundary worst net is above this lower bound
    guaranteed=.75*min(c['ct']*c['shaft_over_drag_work'] for c in cases)*K*f*cap**3-1
    def net(c):
        l,h=0,u0
        for _ in range(55):
            u=(l+h)/2
            if available(u)>K*c['ct']*f*u*u+support(u)+room*(u/cap)**2:l=u
            else:h=u
        assert u>=cap-1e-8
        return .75*K*c['ct']*c['shaft_over_drag_work']*f*u**3-1
    p=min(map(net,cases))
    assert p>=guaranteed-1e-8
    return dict(mm=d,housing_N=room,minimum_net=p,floor_W=guaranteed)
options=[housing(d) for d in range(100,134)]
print(json.dumps(dict(speed_cap=cap,support_N=support(cap),null=null,
    rotor=analyze('rotor'),whole=analyze('whole'),housing_133=housing(133),
    best_integer_at_speed_limit=max((x for x in options if x['minimum_net']>=100),
                                     key=lambda x:x['housing_N'])),indent=2))
