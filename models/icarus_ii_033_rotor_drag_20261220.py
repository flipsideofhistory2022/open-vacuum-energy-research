"""python drag.py. SI. Input columns wind, angle, GPS speed, voltage, CT, CPwind."""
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
# Post-screen similarity diagnostic, no new rotor measurements
for c in cases:
    u=.9*u0
    q=c['shaft_over_drag_work']
    c['diameter_mm_at_cap']=240*math.sqrt(limit(.1)/c['ct'])
    c['net_at_cap_similarity']=.75*q*available(u)*u-1
    c['net_at_3_similarity']=.75*q*available(.97*u0)*.97*u0-1
    ct_eff=c['ct']*(134/240)**2
    u=speed(ct_eff)
    c['loss_134']=1-u/u0
    c['net_134']=.75*q*available(u)*u-1
print(json.dumps(dict(CT_3=limit(.03),CT_10=limit(.10),
    low_CT=min(x['ct'] for x in cases),
    net100=[c['passage'] for c in cases if c['net_proxy']>=100],
    speed_pass=[c['passage'] for c in cases if c['beam_speed_loss']<=.10],
    loss_range=[op(c['beam_speed_loss'] for c in cases) for op in (min,max)],
    cases=cases),indent=2))
