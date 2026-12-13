from fractions import Fraction as F
from decimal import Decimal as D,getcontext
import hashlib,json
v,i,voc,x=map(F,['.01383','.0009','.0283','3']);rs=v/i-x;ri=(voc-v)/i;a=ri+rs
assert voc*i==i*i*(ri+rs+x)
print('TQ038',str(v/i),str(rs),str(ri),str(a),str(v*i*10**6),str(i*i*x*10**6),str(voc*voc/(4*a)*10**6))
getcontext().prec=60
mu=D(398600441800000);R=D(6371000);m=D(1000000)/D(299792458)**2
print('radial',[(L,str(mu*m*((1/(R-D(L))**2+1/(R+D(L))**2)/2-1/R**2))) for L in [1,10,100,1000]])
print('transverse',mu*m*R/(R**2+D(100)**2)**D('1.5')-mu*m/R**2)
base=[F(1,10),F(1,5)]; cand=[F(3,20),F(19,100)];print('paired',min(c-b for c,b in zip(cand,base)),min(cand)-min(base))
owner={'status':'PASS','results':[{'id':k,'actual':s,'expected':s} for k,s in [('exact','FEASIBLE'),('partial excluded','INFEASIBLE'),('partial compatible','HOLD'),('external excluded','INFEASIBLE'),('unknown storage','HOLD'),('tiny shortfall','INFEASIBLE'),('tiny storage','INFEASIBLE')]],'invalid_rejected':3}
contract={'status':'PASS','checks':24,'scope':'exported CommonJS gate contract, no physical input or independent verification','paired':'-1/100','difference_of_minima':['1/20','1/20'],'hold':'HOLD','infeasible':'INFEASIBLE','baseline_hold_comparison':None}
for obj in [owner,contract]:print('sha256',hashlib.sha256((json.dumps(obj,indent=2)+'\n').encode()).hexdigest())
