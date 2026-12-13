import numpy as np
import json
from scipy.linalg import eigh
X=np.array([[0.,1.],[1.,0.]])
Z=np.diag([1.,-1.]); eye=np.eye(2)

def rotation(t):
    return np.array([[np.cos(t/2),-np.sin(t/2)],[np.sin(t/2),np.cos(t/2)]])

def model(a,b,k,f):
    H=a*np.kron(Z,eye)+b*np.kron(eye,Z)+2*k*np.kron(X,X)
    ev,u=eigh(H); g=u[:,0]; rho=np.outer(g,g); E=ev[0]
    def energy(r): return float(np.trace(H@r))
    def apply(r,U): return U@r@U.T
    def bob(r):
        def e(t): return energy(apply(r,np.kron(eye,rotation(t))))
        mid=(e(0)+e(np.pi))/2; c=e(0)-mid; s=e(np.pi/2)-mid
        beta=np.arctan2(-s,-c)
        final=apply(r,np.kron(eye,rotation(beta)))
        assert abs(energy(final)-(mid-np.hypot(c,s)))<1e-11
        return energy(r)-energy(final),final
    def measure(strength):
        inp=out=rec=0.; post=[]
        for sign in [-1,1]:
            vals,vecs=eigh((eye+sign*strength*X)/2)
            M=np.kron((vecs*np.sqrt(np.maximum(vals,0)))@vecs.T,eye)
            raw=M@rho@M.T; prob=np.trace(raw); r=raw/prob
            w,fin=bob(r); inp+=prob*(energy(r)-E); out+=prob*w; rec+=prob*(energy(fin)-E); post.append(fin)
        return inp,out,rec
    A=a*(a+b)/np.hypot(a+b,2*k); I=f*A
    U=(a*(a+b)+4*k*k)/np.hypot(a+b,2*k)
    theta=np.arccos(1-I/U)
    r=apply(rho,np.kron(rotation(theta),eye)); w,fin=bob(r)
    coherent=[energy(r)-E,w,energy(fin)-E]
    weak=measure(np.sqrt(f*(2-f)))
    random=[f*v for v in measure(1.)]
    for inp,out,rem in [coherent,weak,random]:
        assert abs(inp-I)<1e-11 and abs(inp-out-rem)<1e-11 and min(out,rem)>-1e-11
    return dict(coherent=coherent,weak=weak,random_projective=random)

nom=model(1,1,1,.1); I=nom['coherent'][0]; margin=nom['coherent'][1]-nom['weak'][1]
checks=0; wins=0; maxerr=0.
for a in [.2,1,3]:
 for b in [.2,1,3]:
  for k in [.1,1,3]:
   for f in [.01,.1,.5,1]:
    r=model(a,b,k,f); checks+=1; wins+=r['coherent'][1]>r['weak'][1]+1e-12
    for inp,out,rem in r.values(): maxerr=max(maxerr,abs(inp-out-rem))
# Match total resource E_total=I, let coherent additional costs consume part of it.
# Weak ideal overhead zero for sensitivity example only; coherent overhead assumed unrecoverable.
rows=[]
for cost in [0,.01,.03,.05]:
    result=model(1,1,1,(I-cost)/(1/np.sqrt(2)))['coherent']
    rows.append(dict(coherent_overhead=cost,total_input=I,coherent_system_injection=result[0],bob_output=result[1],weak_bob_output=nom['weak'][1],bob_margin=result[1]-nom['weak'][1],full_ideal_reset_net=result[1]+result[2]-I))
# invert coherent response at equal total budget, weak ideal
lo,hi=0.,I
for _ in range(60):
 mid=(lo+hi)/2
 if model(1,1,1,(I-mid)*np.sqrt(2))['coherent'][1]>nom['weak'][1]: lo=mid
 else: hi=mid
print(json.dumps(dict(numpy=np.__version__,nominal=nom,ratio=nom['coherent'][1]/nom['weak'][1],same_disturbance_margin=margin,grid_cases=checks,grid_wins=int(wins),max_closure_error=maxerr,equal_total_input_examples=rows,break_even_coherent_overhead=(lo+hi)/2),indent=2))
