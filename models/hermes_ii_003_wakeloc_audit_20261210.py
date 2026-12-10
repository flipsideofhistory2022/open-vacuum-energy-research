"""Independent SQLite replay for HERMES-II-003; not executed in original iteration.
Download pinned DB from author's Git repository, e.g.
git clone https://github.com/ETH-PBL/WakeLoc.git
git -C WakeLoc cat-file blob c5fa85069e645c35763c95282509ab6146c4777d > solar.db3
python models/hermes_ii_003_wakeloc_audit_20261210.py solar.db3
"""
import hashlib, json, math, sqlite3, sys
from pathlib import Path
p=Path(sys.argv[1]).resolve()
b=p.read_bytes()
assert len(b)==61440
assert hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()=="c5fa85069e645c35763c95282509ab6146c4777d"
with sqlite3.connect(p.as_uri()+"?mode=ro", uri=True) as con:
    rows=con.execute("SELECT rowid, irradiance, v_solar, i_solar, v_bat, i_bat FROM data ORDER BY rowid").fetchall()
assert len(rows)==1000 and all(r[0]==i+1 and all(math.isfinite(x) for x in r[1:]) for i,r in enumerate(rows))
a=[(irr*117/1.1, -v*i*1e6, -vb*ib*1e6) for _,irr,v,i,vb,ib in rows]
def stats(a):
    n=len(a)
    return dict(n=n,meanIn_uW=sum(x[1] for x in a)/n,meanOut_uW=sum(x[2] for x in a)/n,positiveIn=sum(x[1]>0 for x in a),positiveOut=sum(x[2]>0 for x in a),negativeOut=sum(x[2]<0 for x in a),minOut_uW=min(x[2] for x in a),maxOut_uW=max(x[2] for x in a),outOverIn=sum(x[1]>0 and x[2]>x[1] for x in a))
f=[x for x in a if x[2]>-2.5]
lo=[x for x in a if x[0]<10]
lf=[x for x in f if x[0]<10]
assert len(f)==953 and len(lo)==396 and len(lf)==368
assert abs(stats(lo)["meanOut_uW"]-(-.5329468710396911))<1e-10
assert abs(stats(lf)["meanOut_uW"]-.012499622404373708)<1e-10
bounds=[0,1,10,50,100,200,500,1000,math.inf]
print(json.dumps(dict(all=stats(a),filtered=stats(f),excluded=stats([x for x in a if x[2]<=-2.5]),lowLuxAll=stats(lo),lowLuxFiltered=stats(lf),bins=[dict(lo=l,hi=h if math.isfinite(h) else None,**stats([x for x in a if l<=x[0]<h])) for l,h in zip(bounds,bounds[1:])]),indent=2))
