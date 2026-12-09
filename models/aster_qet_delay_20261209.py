"""ASTER-002: exact local-unitary feedback benchmark; Python 3 + NumPy."""
import numpy as np
X=np.array([[0,1],[1,0]],complex)
Y=np.array([[0,-1j],[1j,0]],complex)
Z=np.diag([1,-1]).astype(complex)
I=np.eye(2); P=[X,Y,Z]
K=np.kron

def opt(rho,b,k):
    # Rows correspond to output Pauli axes x,y,z; rho may be unnormalized.
    M=np.array([[2*k*np.trace(rho@K(X,q)).real for q in P],
                [0.,0.,0.],
                [b*np.trace(rho@K(I,q)).real for q in P]])
    u,s,v=np.linalg.svd(M)
    R=u@np.diag([-1.,-1.,np.linalg.det(u@v)])@v
    # Rank <=2: sign on the third singular direction enforces SO(3).
    assert abs(np.linalg.det(R)-1)<1e-12
    assert abs(np.sum(M*R)+sum(s))<1e-10
    return np.trace(M)+sum(s)

def scan(a,b,k):
    H=a*K(Z,I)+b*K(I,Z)+2*k*K(X,X)
    e,v=np.linalg.eigh(H); g=v[:,0]; G=np.outer(g,g.conj())
    branches=[]
    for sign in [1,-1]:
        A=K((I+sign*X)/2,I); branches.append(A@G@A)
    EA=np.trace(H@sum(branches)).real-e[0]
    rows=[]
    for t in np.linspace(0,10,401):
        U=(v*np.exp(-1j*e*t))@v.conj().T
        r,s=[U@q@U.conj().T for q in branches]
        blind=opt(r+s,b,k)
        assert abs(np.trace(H@(r+s)).real-e[0]-EA)<1e-10
        values=[]
        for p in [0,.1,.25,.5]:
            w=opt((1-p)*r+p*s,b,k)+opt(p*r+(1-p)*s,b,k)
            assert -1e-10<=blind<=w+1e-10 and w<=EA+1e-10
            values.append(w/EA)
        assert abs(values[-1]-blind/EA)<1e-10
        assert all(x>=y-1e-10 for x,y in zip(values,values[1:]))
        rows.append([t,blind/EA,*values])
    out=np.array(rows)
    C=(b*(a+b)+4*k*k)/np.hypot(a+b,2*k)
    D=2*k*a/np.hypot(a+b,2*k)
    assert abs(out[0,1])<1e-10
    for p,w in zip([0,.1,.25,.5],out[0,2:]):
        assert abs(w-(np.hypot(C,(1-2*p)*D)-C)/EA)<1e-10
    return EA,out

if __name__=='__main__':
    print('NumPy',np.__version__,'; fractions of injected energy; hbar=1')
    print('a b k | EA | initial informed | peak blind (t) | peak informed (t) | min/peak advantage')
    for a,b,k in [(1,1,1),(1,.1,1),(1,1,.1),(1,.1,10)]:
        E,d=scan(a,b,k); i=np.argmax(d[:,1]); j=np.argmax(d[:,2]); delta=d[:,2]-d[:,1]
        print(f'{a:g} {b:g} {k:g} | {E:.8f} | {d[0,2]:.8f} | {d[i,1]:.8f} ({d[i,0]:.3f}) | {d[j,2]:.8f} ({d[j,0]:.3f}) | {min(delta):.8f}/{max(delta):.8f}')
        print('at informed peak: t blind perfect p=.1 p=.25 p=.5:', ' '.join(f'{x:.8f}' for x in d[j]))
        if (a,b,k)==(1,1,1):
            print('t blind perfect p=.1 p=.25 p=.5')
            for n in [0,10,20,40,80,120,200,400]:
                print(' '.join(f'{x:.8f}' for x in d[n]))
    print('PASS: 6416 feedback cases, 1604 blind controls; energy, SO(3), noise monotonicity, zero-delay cross-check.')
