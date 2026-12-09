import math
h=6.62607015e-34
k=1.380649e-23
def n(f,T):
    x=h*f/(k*T)
    return 0 if x>700 else 1/math.expm1(x)
def tmax(f,eps=.1):return h*f/(k*math.log1p(1/eps))
for F,f in [(700,1181),(643,1181),(900,900)]:
    d=2*F-f
    print(f"F={F} f={f} delta={d} eta={f/(2*F):.9f} n_lab_300K={n(f,300):.6g} n_rot_300K={n(d,300):.6g} T_joint_K={tmax(min(f,d)):.6g}")
for T in [.01,.1,300]:
    m=math.ceil(2*k*T*math.log(11)/(h*900))
    print(f"T={T:g} K F=900 Hz m_min={m} f_balanced_Hz={m*900/2:.9g}")
import random
r=random.Random(1)
for _ in range(10000):
    m=r.randrange(1,1000);F=r.uniform(1,1e5);f=m*F*r.uniform(.001,.999)
    assert math.isclose(h*m*F,h*f+h*(m*F-f),rel_tol=1e-12)
    assert tmax(min(f,m*F-f))<=tmax(m*F/2)*(1+1e-12)
print("10000 energy identity and common-temperature optimality checks passed")
