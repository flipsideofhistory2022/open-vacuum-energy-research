"""python warm.py. Approximate DOE chart readings, two presentations."""
import json
# rpm, Nm, (cold10,cold20,warm10,warm20) each reading
rows=[
(1300,50,[65,70,26,26],[65,70,25,25]),
(1750,60,[104,111,59,58],[105,110,55,55]),
(2000,65,[151,165,93,96],[150,165,90,95]),
(2250,75,[221,249,144,153],[220,250,145,155]),
(2500,80,[303,323,215,227],[305,325,215,225]),
(2750,80,[353,386,250,266],[355,385,250,265]),
(3000,105,[492,544,350,383],[495,545,350,380])]
net=lambda p:.84*p-1
out=[]
for rpm,nm,a,b in rows:
    cold=min(a[:2]+b[:2])
    warm=min(a[2:]+b[2:])
    out.append(dict(rpm=rpm,Nm=nm,cold_lower=net(cold),
        warm_lower=net(warm),warm_upper=net(max(a[2:]+b[2:])),
        pass_power=net(warm)>=100,shaft_parity_W=net(warm)/.70,
        conversion_required=101/warm))
q=10e-3/60
dp=.5/q
assert abs(q*dp/.5-1)<1e-8 and abs(2*q*4*dp/.5-8)<1e-8
low,high=[x['warm_lower'] for x in out[2:4]]
f=(100-low)/(high-low)
assert abs(f*high+(1-f)*low-100)<1e-8
assert all((x['conversion_required']<=.84)==x['pass_power'] for x in out)
print(json.dumps(dict(rows=out,high_fraction=f,dp10_Pa=dp,
    dp20_Pa=dp/2,dp10_for_both_Pa=dp/8,
    warm_pass_count=sum(x['pass_power'] for x in out)),indent=2))
