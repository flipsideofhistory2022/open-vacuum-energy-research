# Proposed independent replay; not executed during III013.
# python this_file.py /path/to/pinned/data.zip
# Dependencies: scipy, numpy
import sys, zipfile, io, hashlib, json
import numpy as np
from scipy.io import loadmat
p=sys.argv[1]
raw=open(p,'rb').read()
names=['0917-4.mat','0917-4_r1.mat','0917-4_r2.mat']
keys=['T'+str(i) for i in range(1,11)]
with zipfile.ZipFile(io.BytesIO(raw)) as z:
    assert z.testzip() is None
    d=[loadmat(io.BytesIO(z.read(n)),variable_names=keys) for n in names]
    print('members',[(n,z.getinfo(n).file_size,z.getinfo(n).CRC) for n in names])
checks=[bool(np.array_equal(d[0][k],r[k])) for r in d[1:] for k in keys]
assert all(checks)
assert all(d[0][k].ndim==2 and d[0][k].shape[1]==8 and np.isfinite(d[0][k]).all() for k in keys)
rows={k:int(d[0][k].shape[0]) for k in keys}
print(json.dumps(dict(git_blob_sha1=hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\x00'+raw).hexdigest(),sha256=hashlib.sha256(raw).hexdigest(),rows=rows,unique_named_matrix_rows=sum(rows.values()),values=sum(rows.values())*8,numerical_comparisons=len(checks),all_equal=all(checks),native_min=min(float(d[0][k].min()) for k in keys),native_max=max(float(d[0][k].max()) for k in keys)),indent=2))
# Numerical equality replay differs from executed compressed-block byte comparisons.
