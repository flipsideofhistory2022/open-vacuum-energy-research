"""Independent replay, NOT executed in original iteration (requires pyarrow).
git clone https://github.com/watertap-org/Electrodialysis_Experiment.git
git -C Electrodialysis_Experiment cat-file blob 37df4a77821cd7bb1cfa538d3481acc21fa198c9 > sedv6.parquet
python models/hermes_ii_006_sedv6_audit_20261211.py sedv6.parquet
"""
import hashlib, json, sys
from pathlib import Path
import pyarrow.parquet as pq
p=Path(sys.argv[1]); b=p.read_bytes()
assert len(b)==9630
assert hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()=="37df4a77821cd7bb1cfa538d3481acc21fa198c9"
f=pq.ParquetFile(p); a=f.read().to_pylist()
assert len(a)==10 and len(a[0])==16 and f.metadata.num_row_groups==1
for j,k in enumerate(f.schema.names):
    s=f.metadata.row_group(0).column(j).statistics
    v=[r[k] for r in a]
    assert s.null_count==0 and min(v)==s.min and max(v)==s.max
rows=[]
for idx,r in enumerate(a,1):
    q=r["fl"]; v=r["Volt"]; i=r["Curr"]
    d=dict(row=idx,flow_Lmin=q*60000,power_W=v*i,feed_basis_kWh_m3=v*i/q/3600000,current_density_ratio_m2=i/r["CurrD"])
    for k in ("Na","Ca","Mg"):
        d[k+"_conc_reduction_pct"]=100*(1-r["Cp"+k]/r["Cf"+k])
    rows.append(d)
assert abs(rows[4]["power_W"]-5.467)<1e-10 and abs(rows[5]["power_W"]-11.052)<1e-10
assert all(rows[4][k+"_conc_reduction_pct"]>rows[5][k+"_conc_reduction_pct"] for k in ("Na","Ca","Mg"))
print(json.dumps(rows,indent=2))
