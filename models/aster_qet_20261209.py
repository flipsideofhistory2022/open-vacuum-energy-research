"""ASTER-001, 2026-12-09. Requires Python 3 and NumPy. No network/data."""
import numpy as np

X=np.array([[0.,1],[1,0]])
Z=np.diag([1.,-1])
I=np.eye(2)
mx=0
count=0
maxratio=0
for a in [.1,1,10]:
    for b in [.01,.1,1,10]:
        for k in [.01,.1,1,10,100]:
            H=a*np.kron(Z,I)+b*np.kron(I,Z)+2*k*np.kron(X,X)
            es,vs=np.linalg.eigh(H)
            g=vs[:,0]
            R=np.hypot(a+b,2*k)
            A=(b*(a+b)+4*k*k)/R
            D=2*k*a/R
            EA=a*(a+b)/R
            for p in [0,.1,.25,.49,.5]:
                m=1-2*p
                t=np.arctan2(m*D,A)
                E=0
                Epre=0
                for s in [-1,1]:
                    v=np.kron((I+s*X)/2,I)@g
                    Epre+=v@H@v
                    for y,w in [(s,1-p),(-s,p)]:
                        c=np.cos(y*t/2)
                        d=np.sin(y*t/2)
                        u=np.kron(I,[[c,-d],[d,c]])@v
                        E+=w*(u@H@u)
                W=(m*D)**2/(np.hypot(A,m*D)+A)
                error=max(abs(Epre-E-W),abs(Epre-es[0]-EA))
                mx=max(mx,error)
                assert error < 1e-10
                assert E>=es[0]-1e-10
                assert W/EA<=m*m*a/(2*(a+b))+1e-12
                count+=1
                maxratio=max(maxratio,W/EA)
print('numpy',np.__version__,'cases',count,'max abs error',mx,'max ratio',maxratio)
for a,b,k in [(1,1,1),(1,.1,1),(1,.01,10),(1,1,10)]:
    R=np.hypot(a+b,2*k)
    A=(b*(a+b)+4*k*k)/R
    D=2*k*a/R
    EA=a*(a+b)/R
    print(a,b,k,EA,*[(1-2*p)**2*D**2/(np.hypot(A,(1-2*p)*D)+A)/EA for p in [0,.1,.25,.5]])
