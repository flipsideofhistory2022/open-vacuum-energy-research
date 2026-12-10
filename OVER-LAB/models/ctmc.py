"""Finite-state, reservoir-tagged CTMC; row probabilities; standard library."""
import math
from dataclasses import dataclass

@dataclass(frozen=True)
class Edge:
    i: int
    j: int
    a: float
    b: float
    heat: float
    temp: float
    work: float


def generator(n, edges):
    q = [[0.0]*n for _ in range(n)]
    for e in edges:
        assert e.i != e.j and e.a > 0 and e.b > 0 and e.temp > 0
        q[e.i][e.j] += e.a
        q[e.j][e.i] += e.b
        q[e.i][e.i] -= e.a
        q[e.j][e.j] -= e.b
    return q


def stationary_linear(q):
    n = len(q)
    a = [[q[j][i] for j in range(n)]+[0.] for i in range(n-1)]+[[1.]*n+[1.]]
    for i in range(n):
        k = max(range(i,n), key=lambda k: abs(a[k][i]))
        a[i],a[k] = a[k],a[i]
        assert abs(a[i][i]) > 1e-15
        v = a[i][i]; a[i] = [x/v for x in a[i]]
        for j in range(n):
            if j != i:
                v = a[j][i]; a[j] = [x-v*y for x,y in zip(a[j],a[i])]
    return [row[-1] for row in a]


def evolve(q, p0, duration, terms=48):
    """Poisson uniformization of p'=pQ and integrated occupancy z'=p."""
    n=len(q); lam=max(-q[i][i] for i in range(n))
    assert lam>0 and duration>=0 and terms>=16
    pieces=max(1,math.ceil(lam*duration/4)); dt=duration/pieces; x=lam*dt
    P=[[float(i==j)+q[i][j]/lam for j in range(n)] for i in range(n)]
    p=list(p0); z=[0.]*n
    for _ in range(pieces):
        w=math.exp(-x); v=p[:]; occ=[0.]*n
        pp=[w*t for t in v]; zz=[0.]*n
        for k in range(1,terms+1):
            occ=[a+b/lam for a,b in zip(occ,v)]
            v=[sum(v[i]*P[i][j] for i in range(n)) for j in range(n)]
            w*=x/k
            pp=[a+w*b for a,b in zip(pp,v)]
            zz=[a+w*b for a,b in zip(zz,occ)]
        p=pp; z=[a+b for a,b in zip(z,zz)]
    return p,z


def entropy(p):
    return -sum(x*math.log(x) for x in p if x>0)


def audit(edges, energies, kb, tol=1e-12):
    for e in edges:
        if abs(e.heat-e.work-(energies[e.j]-energies[e.i]))>tol:
            raise ValueError('edge first law')
        if abs(math.log(e.a/e.b)+e.heat/(kb*e.temp))>tol:
            raise ValueError('edge local detailed balance')


def ledger(edges, energies, p0, p, z, kb):
    net=[z[e.i]*e.a-z[e.j]*e.b for e in edges]
    heat=sum(j*e.heat for j,e in zip(net,edges))
    work=sum(j*e.work for j,e in zip(net,edges))
    du=sum(e*(b-a) for e,a,b in zip(energies,p0,p))
    env=-sum(j*e.heat/(kb*e.temp) for j,e in zip(net,edges))
    rate_env=sum(j*math.log(e.a/e.b) for j,e in zip(net,edges))
    ds=entropy(p)-entropy(p0)
    return dict(heat_eV=heat,work_eV=work,delta_energy_eV=du,
                energy_residual_eV=heat-work-du,physical_entropy_kB=ds+env,
                rate_entropy_kB=ds+rate_env,net_edges=net)
