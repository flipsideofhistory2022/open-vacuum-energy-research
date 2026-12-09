import numpy as np
from math import exp, log, ceil
kT=1.380649e-23*300
# q=-1,0,+1; energies in kT. Rates in s^-1; columns are sources.
E=np.array([1.,0.,1.]); q=np.array([-1.,0.,1.]); pi=np.exp(-E); pi/=pi.sum()
p0=np.array([0.,1.,0.]); D=np.sqrt(pi)
M=np.zeros((3,3))
for j,down in [(0,1e-8),(2,1.)]:
    M[1,j]=down; M[j,1]=down*exp(-1)
M-=np.diag(M.sum(axis=0))
S=M*D[None,:]/D[:,None]
assert np.allclose(S,S.T,atol=1e-14)
a,b=1e-8,1.; u=exp(-1)
A=np.array([[-a*(1+u),-a*u],[-b*u,-b*(1+u)]])
fast=(np.trace(A)-np.sqrt(np.trace(A)**2-4*np.linalg.det(A)))/2
slow=np.linalg.det(A)/fast
w=np.array([fast,slow,0.])
P=(A-slow*np.eye(2))/(fast-slow)
peq=pi[[0,2]]
def p(t):
    y=peq-(np.exp(fast*t)*P+np.exp(slow*t)*(np.eye(2)-P))@peq
    x=np.array([y[0],1-y.sum(),y[1]])
    assert min(x)>-1e-10 and abs(x.sum()-1)<1e-10
    return np.maximum(x,0)
def kl(x):
    m=x>0; return np.sum(x[m]*np.log(x[m]/pi[m]))
print('pi',pi,'relaxation rates',w)
for t in [0,1,10,100,14400,1e7,1e8,1e9,1e10]:
    x=p(t);print(f'{t:12g} s mean_q={q@x:.9f} energy_kT={E@x:.9f} excess_F_kT={kl(x):.9f}')
prev=kl(p(0))
for t in np.geomspace(1e-6,1e10,1000):
    x=p(t); f=kl(x); assert f<=prev+1e-10; prev=f
    # fixed energy, no work: heat in equals change in system energy.
    s=-sum(y*log(y) for y in x if y>0)
    assert abs(kl(p0)-f-(s-E@x))<1e-10
print('1000 monotonic free-energy and entropy-balance checks passed')
print('relative mean charge decline 100s to 14500s',1-(q@p(14500))/(q@p(100)))
W=1.4e-12*14400
print('illustrative 4 h 1.4 pW work J',W,'in kT',W/kT)
print('independent three-state preparations needed (ideal lower bound)',ceil(W/(kT*kl(p0))))
for r in [1e-2,1e-6,1e-12]:
    f=.5*(r-1-log(r));print('Gaussian variance ratio',r,'F/kT',f,'min independent modes',ceil(W/(kT*f)))
