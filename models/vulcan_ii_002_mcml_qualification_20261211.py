"""Replay independently with Python 3 and openpyxl; pass original pinned XLSX."""
import sys, hashlib, zipfile, json
from collections import Counter
from openpyxl import load_workbook
p=sys.argv[1]
b=open(p,"rb").read()
assert hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()=="e8f6a0437c499367c805562e9a59d12ed1a1b107"
with zipfile.ZipFile(p) as z:
    assert z.testzip() is None
    entries=len(z.namelist())
w=load_workbook(p,read_only=True,data_only=True)
assert w.sheetnames==["1"]
rows=[tuple(r[:6]) for r in w["1"].iter_rows(values_only=True) if any(x is not None and x!="" for x in r[:6])]
assert rows[0][:3]==("Compound","Property","Value")
rows=rows[1:]
missing=lambda x:x is None or x==""
out=dict(bytes=len(b),zip_entries=entries,records=len(rows),properties=dict(Counter(r[1] for r in rows)),missing_blank=[sum(missing(r[i]) for r in rows) for i in range(6)],missing_reference_including_dash=sum(missing(r[5]) or str(r[5]).strip()=="-" for r in rows))
assert out["records"]==1510
assert out["properties"]=={"Tc (K)":377,"RCP (J/Kg)":494,"ME (J/kg.K)":636,"Tc/Tn (K)":3}
print(json.dumps(out,indent=2))
