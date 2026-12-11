# Proposed independent replay; Python CLI not executed in III012.
# python this_file.py /path/to/pinned/noise_long_term.ods
import sys, zipfile, xml.etree.ElementTree as ET, statistics as st, json, math
ns={'table':'urn:oasis:names:tc:opendocument:xmlns:table:1.0','office':'urn:oasis:names:tc:opendocument:xmlns:office:1.0'}
def attr(prefix,name): return '{'+ns[prefix]+'}'+name
with zipfile.ZipFile(sys.argv[1]) as z:
    root=ET.fromstring(z.read('content.xml')) # zipfile checks this entry CRC
sheet=next(t for t in root.findall('.//table:table',ns) if t.get(attr('table','name'))=='Sheet2')
rows=[]
for row in sheet.findall('table:table-row',ns)[2:]:
    a=[]
    for c in row.findall('table:table-cell',ns):
        rep=int(c.get(attr('table','number-columns-repeated'),'1'))
        v=c.get(attr('office','value'))
        a.extend([float(v) if v is not None else None]*min(rep,5-len(a)))
        if len(a)==5: break
    assert len(a)==5 and all(x is not None and math.isfinite(x) for x in a)
    assert row.get(attr('table','number-rows-repeated'),'1')=='1'
    rows.append(a)
assert len(rows)==472
raw=[a[0]*1000 for a in rows]
corr=[a[2] for a in rows]
temp=[a[3] for a in rows]
off=st.mean(x-y for x,y in zip(raw,corr))
def stats(x):
    return dict(mean=st.mean(x),sd_population=st.pstdev(x),min=min(x),max=max(x),rms=math.sqrt(st.mean(y*y for y in x)))
n=225
roll=[st.mean(raw[i:i+n]) for i in range(len(raw)-n+1)]
m=st.mean(corr); t=st.mean(temp)
cov=st.mean((x-t)*(y-m) for x,y in zip(temp,corr))
print(json.dumps(dict(n=len(rows),nominal_hours=len(rows)*64/3600,raw_nV=stats(raw),corrected_nV=stats(corr),temp_C=stats(temp),offset_nV=off,max_offset_identity_error_nV=max(abs(x-y-off) for x,y in zip(raw,corr)),lag1_autocorr_estimate=st.mean((x-m)*(y-m) for x,y in zip(corr[1:],corr[:-1]))/st.pvariance(corr),temp_ols_slope_nV_K=cov/st.pvariance(temp),temp_pearson=cov/st.pstdev(temp)/st.pstdev(corr),rolling4h_windows=len(roll),rolling4h_raw_nV=stats(roll),rolling4h_corrected_nV=stats([x-off for x in roll]),conditional_load_offset_uV=[2e-3*r for r in [680,2200]],conditional_current_limit_nA=[2000/r for r in [680,2200]]),indent=2))
