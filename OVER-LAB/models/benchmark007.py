"""MAXWELL-007: N=1 finite pump, two-photon temporal-mode collection bound."""
import cmath, hashlib, json, math, pathlib, platform, time


def pair_amplitude(t, g, kp, ks, ki):
    # No-jump propagator of [pump,pair], initially [1,0].
    a=kp/2; b=(ks+ki)/2; d=cmath.sqrt(((a-b)/2)**2-g*g)
    return (g*t*math.exp(-(a+b)*t/2) if abs(d)<1e-12 else
            (g*cmath.exp(-(a+b)*t/2)*cmath.sinh(d*t)/d).real)


def kernel(t,s,g,kp,ks,ki):
    # t=signal arrival, s=idler arrival; remaining photon decays after first jump.
    return math.sqrt(ks*ki)*pair_amplitude(min(t,s),g,kp,ks,ki)*math.exp(-((ki*(s-t)) if s>=t else (ks*(t-s)))/2)


def calculate(g,kp,ks,ki,T,n):
    dt=T/n; times=[(i+.5)*dt for i in range(n)]
    A=[[dt*kernel(t,s,g,kp,ks,ki) for s in times] for t in times]
    prob=sum(x*x for row in A for x in row)
    # Ordered first-jump integral is an independent continuum probability reference.
    m=8192; h=T/m
    def integrand(t):
        b=pair_amplitude(t,g,kp,ks,ki)
        return b*b*(ks*(-math.expm1(-ki*(T-t)))+ki*(-math.expm1(-ks*(T-t))))
    ref=h/3*(integrand(0)+integrand(T)+sum((4 if i%2 else 2)*integrand(i*h) for i in range(1,m)))
    if prob<1e-20:
        assert ref<1e-20
        return dict(probability=prob,reference=ref,purity=None,schmidt_lower=None,schmidt_upper=None)
    # Reduced conditional signal density = A A^T / probability.
    purity=sum(sum(x*y for x,y in zip(row,col))**2 for row in A for col in A)/prob**2
    # Power iteration on Gram matrix, with Rayleigh quotient as lower bound.
    v=[1/math.sqrt(n)]*n
    for _ in range(100):
        y=[sum(A[i][j]*v[i] for i in range(n)) for j in range(n)]
        z=[sum(x*yj for x,yj in zip(row,y)) for row in A]
        norm=math.sqrt(sum(x*x for x in z)); v=[x/norm for x in z]
    y=[sum(A[i][j]*v[i] for i in range(n)) for j in range(n)]
    rayleigh=sum(x*x for x in y)/prob
    # Any normalized product temporal mode captures at most lambda_max of conditional pair.
    # Rayleigh <= lambda_max <= sqrt(purity); purity also <= lambda_max.
    assert 1/n-1e-12<=purity<=1+1e-12
    assert rayleigh<=math.sqrt(purity)+1e-12
    assert rayleigh>=purity-1e-8
    return dict(probability=prob,reference=ref,purity=purity,schmidt_lower=rayleigh,schmidt_upper=math.sqrt(purity),single_pair_capture_lower=prob*rayleigh,single_pair_capture_upper=prob*math.sqrt(purity))


def main():
    start=time.perf_counter(); cases=[]
    for label,g,kp,ks,ki,T in [('vacuum_coupling_null',0,.1,1,1,8),('symmetric_weak',1,.1,.25,.25,8),('symmetric_mid',1,.1,1,1,8),('symmetric_strong',1,.1,4,4,8),('asymmetric',1,.1,.5,1.5,8),('short_deadline',1,.1,1,1,2)]:
        a=calculate(g,kp,ks,ki,T,160); b=calculate(g,kp,ks,ki,T,320)
        assert abs(b['probability']-b['reference'])<.0015
        assert abs(b['probability']-a['probability'])<.005
        if b['purity'] is not None: assert abs(b['purity']-a['purity'])<.005
        cases.append(dict(case=label,g=g,kp=kp,ks=ks,ki=ki,T=T,coarse=a,fine=b))
    assert cases[0]['fine']['probability']==0
    assert all(c['fine']['schmidt_upper']<.999 for c in cases[1:])
    out=dict(experiment='MAXWELL-007',python=platform.python_version(),units='hbar omega_s=1; tau normalized as TALOS-004 N=1',cases=cases,source_sha256=hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest(),elapsed_s=time.perf_counter()-start,status='PASS')
    print(json.dumps(out,indent=2))
if __name__=='__main__': main()
