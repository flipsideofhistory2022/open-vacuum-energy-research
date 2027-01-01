"""Source-parameter reconstruction of Huang et al., arXiv:2601.00198v2.
No raw experimental data are used. Energies in gap units, kB=1.
"""
import json
import numpy as np

N=3
bits=np.array([list(map(int,format(i,'04b'))) for i in range(16)])
theta=20*0.01
def thermal(T):
    b=1/(1+np.exp(1/T))
    return np.array([1-b,b])
def source(T,c):
    p=thermal(T)
    rho=np.diag(np.kron(np.kron(p,p),p)).astype(complex)
    for i in range(8):
        x=list(map(int,format(i,'03b')))
        for a in range(3):
            for b in range(a+1,3):
                if (x[a],x[b])!=(0,1): continue
                y=x.copy(); y[a],y[b]=1,0
                j=int(''.join(map(str,y)),2)
                spectator=3-a-b
                v=c*p[0]*p[1]*p[x[spectator]]
                rho[i,j]+=v; rho[j,i]+=np.conj(v)
    return rho
def U_pair(a,r=3):
    U=np.eye(16,dtype=complex)
    for i,x in enumerate(bits):
        if (x[a],x[r])!=(0,1): continue
        y=x.copy(); y[a],y[r]=1,0
        j=int(''.join(map(str,y)),2)
        U[i,i]=U[j,j]=np.cos(theta)
        U[i,j]=U[j,i]=-1j*np.sin(theta)
    return U
U=U_pair(2)@U_pair(1)@U_pair(0)
def energy(rho):
    return np.real(np.diag(rho))@bits
def reduction(rho):
    return np.trace(rho.reshape(8,2,8,2),axis1=1,axis2=3)
def ent(rho):
    w=np.linalg.eigvalsh(rho); assert w.min()>-1e-12
    w=w[w>0]
    return float(-np.sum(w*np.log(w)))
def relative_uniform(rho):
    # Stable near maximally mixed: sum [(1+x)ln(1+x)-x]/d.
    d=len(rho); x=d*np.linalg.eigvalsh(rho)-1
    assert x.min()>-1
    return float(np.sum(np.where(abs(x)<1e-3,x*x/2-x**3/6+x**4/12-x**5/20,(1+x)*np.log1p(x)-x))/d)
def coherence(rho):
    # D(rho || dephased rho), stable near identity.
    return relative_uniform(rho)-relative_uniform(np.diag(np.diag(rho)))
def mix(rho,eps):
    return (1-eps)*np.eye(len(rho))/len(rho)+eps*rho
def scenario(c,Ts=1.,Tr=.9):
    s=source(Ts,c); initial=s.copy()
    bath=np.diag(thermal(Tr)); e=energy(np.kron(s,bath))
    joint=np.kron(s,bath); after=U@joint@U.conj().T
    d=energy(after)-e
    assert abs(sum(d))<1e-13
    eps=1e-5
    dp=energy(U@mix(joint,eps)@U.conj().T)-energy(mix(joint,eps))
    assert np.max(abs(dp-eps*d))<1e-14
    # Repeated collisions are ideal fresh-bath operations, not physical apparatus cycle.
    q=0.; sig=0.; max_closure=0.
    for k in range(100):
        before=np.kron(s,bath)
        new=U@before@U.conj().T
        dx=energy(new)-energy(before)
        max_closure=max(max_closure,abs(sum(dx)))
        q+=sum(dx[:3]); s=reduction(new)
        sig=ent(s)-ent(initial)-q/Tr
        assert sig>-1e-12
    ce=coherence(initial); cp=coherence(mix(initial,eps))
    return {'c_real':float(np.real(c)),'c_imag':float(np.imag(c)),
      'system_temperature_gap_over_kB':Ts,'bath_temperature_gap_over_kB':Tr,
      'source_min_eigenvalue':float(np.linalg.eigvalsh(initial).min()),
      'first_collision_delta_E_S1_S2_S3_R_over_gap':d.tolist(),
      'first_collision_system_heat_over_gap':float(sum(d[:3])),
      'physical_scaled_first_collision_system_heat_over_gap':float(sum(dp[:3])),
      'source_effective_coherence_relative_entropy_nats':ce,
      'source_PPS_mixture_coherence_relative_entropy_nats':cp,
      'PPS_to_effective_coherence_ratio':cp/ce if ce>1e-14 else None,
      'after_100_ideal_collisions_system_heat_over_gap':float(q),
      'after_100_ideal_collisions_entropy_production_nats':sig,
      'maximum_100_collision_energy_closure_error':max_closure}
def main():
    cases=[scenario(c) for c in (0.,.5,-.5,.5j,-.5j)]
    same=[scenario(c,1.,1.) for c in (0.,.5,-.5)]
    assert cases[0]['first_collision_system_heat_over_gap']<0
    assert cases[1]['first_collision_system_heat_over_gap']<0
    assert cases[2]['first_collision_system_heat_over_gap']>0
    assert abs(same[0]['first_collision_system_heat_over_gap'])<1e-14
    print(json.dumps({'classification':'ideal source-parameter simulation, not raw NMR reproduction',
        'source':'https://arxiv.org/html/2601.00198v2',
        'theta':theta,'illustrative_PPS_polarization':1e-5,'numpy_version':np.__version__,
        'gradient_cases':cases,'equal_temperature_model_controls':same},indent=2))
if __name__=='__main__':main()
