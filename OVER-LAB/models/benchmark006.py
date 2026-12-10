"""MAXWELL-006: hidden thermal-marginal correlations and unitary work."""
import hashlib, itertools, json, math, pathlib, platform, time


def entropy(p):
    return -sum(x*math.log(x) for x in p if x>0)


def case(n,q,f):
    # Identical gaps E=1, kB=1, positive T; q is Gibbs excitation probability.
    T=1/math.log((1-q)/q)
    energy=[i.bit_count() for i in range(1<<n)]
    base=[q**k*(1-q)**(n-k) for k in energy]
    signs=[(-1)**k for k in energy]
    lo=-min(p for p,s in zip(base,signs) if s==1)
    hi=min(p for p,s in zip(base,signs) if s==-1)
    d=f*(hi if f>=0 else -lo)
    p=[b+d*s for b,s in zip(base,signs)]
    assert min(p)>=-1e-15 and abs(sum(p)-1)<1e-12
    # Equality of every (n-1)-bit marginal implies all smaller marginals equal.
    marginal=max(abs(p[i]+p[i|(1<<j)]-base[i]-base[i|(1<<j)])
                 for j in range(n) for i in range(1<<n) if not i&(1<<j))
    assert marginal<1e-12
    mean=sum(e*x for e,x in zip(energy,p))
    assert abs(mean-n*q)<1e-12
    passive=sum(e*x for e,x in zip(sorted(energy),sorted(p,reverse=True)))
    W=mean-passive
    D=sum(x*math.log(x/b) for x,b in zip(p,base) if x>0)
    F=T*D
    assert abs(F-T*(entropy(base)-entropy(p)))<1e-11
    assert -1e-12<=W<=F+1e-12
    # Independent adjacent-shell population ordering criterion.
    diffs=[q**k*(1-q)**(n-k)-q**(k+1)*(1-q)**(n-k-1) for k in range(n)]
    lower=max(-diffs[k]/2 for k in range(0,n,2))
    upper=min(diffs[k]/2 for k in range(1,n,2))
    predicted=lower-1e-13<=d<=upper+1e-13
    assert (W<1e-12)==predicted
    return dict(n=n,q=q,T=T,f=f,delta=d,passivity_lower=lower,passivity_upper=upper,marginal_error=marginal,mean_energy=mean,ergotropy=W,free_energy_excess=F,passive=predicted)


def main():
    start=time.perf_counter()
    cases=[case(n,q,f) for n,q,f in itertools.product(range(2,9),(.15,.3,.4,.48),(-1.,-.9,-.5,-.1,0.,.1,.5,.9,1.))]
    active=next(c for c in cases if c['n']==3 and c['q']==.4 and c['f']==.9)
    hidden=next(c for c in cases if c['n']==3 and c['q']==.4 and c['f']==.1)
    assert active['ergotropy']>1e-3 and hidden['passive'] and hidden['free_energy_excess']>1e-4
    # No local marginals change; product Gibbs is the zero-resource control.
    assert all(abs(c['ergotropy'])<1e-12 and abs(c['free_energy_excess'])<1e-12 for c in cases if c['f']==0)
    out=dict(experiment='MAXWELL-006',python=platform.python_version(),units='E=kB=1',cases=cases,case_count=len(cases),active_count=sum(not c['passive'] for c in cases),max_marginal_error=max(c['marginal_error'] for c in cases),active_witness=active,passive_witness=hidden,source_sha256=hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest(),elapsed_s=time.perf_counter()-start,status='PASS')
    print(json.dumps(out,indent=2))
if __name__=='__main__': main()
