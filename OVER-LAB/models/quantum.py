"""Small dense GKSL reference implementation; dimensionless hbar=1."""
import math

def add(a,b,k=1):
    return [[x+k*y for x,y in zip(u,v)] for u,v in zip(a,b)]
def scale(a,k): return [[k*x for x in row] for row in a]
def mul(a,b):
    return [[sum(x*y for x,y in zip(row,col)) for col in zip(*b)] for row in a]
def dagger(a): return [[x.conjugate() for x in row] for row in zip(*a)]
def trace(a): return sum(a[i][i] for i in range(len(a)))
def dissipator(r,c):
    d=mul(dagger(c),c)
    return add(mul(mul(c,r),dagger(c)),add(mul(d,r),mul(r,d)),-.5)
def rhs(r,h,collapse):
    out=scale(add(mul(h,r),mul(r,h),-1),-1j)
    for c in collapse: out=add(out,dissipator(r,c))
    return out
def distance(a,b): return max(abs(x-y) for u,v in zip(a,b) for x,y in zip(u,v))
def rk4(r,h,collapse,t,n):
    assert n>0 and t>=0
    dt=t/n
    for _ in range(n):
        a=rhs(r,h,collapse); b=rhs(add(r,a,dt/2),h,collapse)
        c=rhs(add(r,b,dt/2),h,collapse); d=rhs(add(r,c,dt),h,collapse)
        r=add(r,add(add(a,b,2),add(scale(c,2),d)),dt/6)
    return r
def eig2(r):
    assert len(r)==2 and distance(r,dagger(r))<1e-9
    a=r[0][0].real; d=r[1][1].real
    root=math.sqrt((a-d)**2+4*abs(r[0][1])**2)
    return ((a+d-root)/2,(a+d+root)/2)
def entropy(r):
    ev=eig2(r)
    assert min(ev)>=-1e-10
    return -sum(x*math.log(x) for x in ev if x>0)
def energy(r,h): return trace(mul(r,h)).real
def rotation_y(theta):
    c=math.cos(theta/2); s=math.sin(theta/2)
    return [[c,-s],[s,c]]
def rotate(r,u): return mul(mul(u,r),dagger(u))
def ergotropy(r,gap=1.):
    """Qubit maximum work under arbitrary unitary, fixed diagonal H=(0,gap)."""
    return gap*(r[1][1].real-eig2(r)[0])
def qubit_exact(r,t,down,up,dephase,gap=1.):
    import cmath
    rate=down+up
    p=up/rate; a=p+(r[1][1].real-p)*math.exp(-rate*t)
    c=r[0][1]*cmath.exp((1j*gap-rate/2-dephase)*t)
    return [[1-a,c],[c.conjugate(),a]]
def choi_min_eigenvalue(t,down,up,dephase):
    """Normalized Choi eigenminimum for this phase-covariant qubit map."""
    rate=down+up; p=up/rate; z=math.exp(-rate*t)
    b=p*(1-z); c=(1-p)*(1-z); f=math.exp(-(rate/2+dephase)*t)
    # Choi diagonals (1-b,b,c,1-c) and corner coherence f; divide by two.
    ev=((2-b-c)-math.sqrt((c-b)**2+4*f*f))/4
    return min(b/2,c/2,ev)
