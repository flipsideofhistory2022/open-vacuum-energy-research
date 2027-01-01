// Godfrin et al., Phys. Rev. B 103, 104516 (2021), DOI 10.1103/PhysRevB.103.104516.
// Author-disseminated zero-pressure tabulated dispersion excerpt; not event-level data.
// https://arxiv.org/src/2012.09067v1/anc/DispersionP0allRange.txt
// k (angstrom^-1), E (meV), reported error (meV; -- means absent).
const excerpt = "1.818,0.7760,--;1.820,0.7738,--;1.822,0.7727,--;1.824,0.7716,--;1.826,0.7701,--;1.828,0.7689,--;1.830,0.7674,--;1.832,0.7665,--;1.834,0.7652,--;1.836,0.7638,--;1.838,0.7625,--;1.840,0.7619,--;1.842,0.7610,--;1.844,0.7607,--;1.846,0.7597,--;1.848,0.7596,--;1.850,0.7584,--;1.852,0.7580,--;1.854,0.7574,--;1.856,0.7576,--;1.858,0.7563,--;1.860,0.7554,--;1.862,0.7537,--;1.864,0.7536,--;1.866,0.7529,--;1.868,0.7524,--;1.870,0.7511,--;1.872,0.7493,--;1.874,0.7479,--;1.876,0.7470,--;1.878,0.7460,--;1.880,0.7456,--;1.882,0.7446,--;1.884,0.7445,--;1.886,0.7431,--;1.888,0.7439,--;1.890,0.7434,--;1.892,0.7438,--;1.894,0.7438,--;1.896,0.7433,--;1.898,0.7427,--;1.900,0.7427,0.0013;1.902,0.7430,--;1.904,0.7428,--;1.906,0.7426,--;1.908,0.7420,--;1.910,0.7423,--;1.912,0.7417,--;1.914,0.7420,--;1.916,0.7421,--;1.918,0.7417,--;1.920,0.7413,--;1.922,0.7416,--;1.924,0.7416,--;1.926,0.7424,--;1.928,0.7422,--;1.930,0.7422,--;1.932,0.7425,--;1.934,0.7429,--;1.936,0.7433,--;1.938,0.7432,--;1.940,0.7438,--;1.942,0.7441,--;1.944,0.7452,--;1.946,0.7461,--;1.948,0.7462,--;1.950,0.7459,--;1.952,0.7466,--;1.954,0.7461,--;1.956,0.7467,--;1.958,0.7477,--;1.960,0.7469,--;1.962,0.7482,--;1.964,0.7491,--;1.966,0.7491,--;1.968,0.7501,--;1.970,0.7512,--;1.972,0.7519,--;1.974,0.7540,--;1.976,0.7545,--;1.978,0.7555,--;1.980,0.7559,--;1.982,0.7566,--;1.984,0.7574,--;1.986,0.7590,--;1.988,0.7603,--;1.990,0.7612,--;1.992,0.7632,--;1.994,0.7643,--;1.996,0.7651,--;1.998,0.7668,--;2.000,0.7681,0.0013;2.002,0.7685,--;2.004,0.7698,--;2.006,0.7715,--;2.008,0.7723,--;2.010,0.7735,--;2.012,0.7753,--;2.014,0.7761,--;2.016,0.7789,--;2.018,0.7805,--";
function run(){
  const rows=excerpt.split(';').map(s=>{const [k,e,err]=s.split(',');return {k:+k,e:+e,err:err==='--'?null:+err};});
  const checks={};
  checks.count=rows.length===101;
  checks.uniformGrid=rows.every((r,i)=>Math.abs(r.k-(1.818+0.002*i))<1e-9);
  checks.valid=rows.every(r=>Number.isFinite(r.e)&&r.e>0&&(r.err===null||r.err>0));
  const hbar=1.054571817e-34, mHe=6.646476989e-27, joulePerMeV=1.602176634e-22;
  const k0=1.918, gap=0.7418, mu=0.141;
  const coefficient=hbar*hbar*1e20/(2*mu*mHe*joulePerMeV);
  const model=k=>gap+coefficient*(k-k0)**2;
  const residuals=rows.map(r=>({k:r.k,residual:r.e-model(r.k)}));
  const find=k=>rows.find(r=>Math.abs(r.k-k)<1e-9);
  const frac=e=>100*(e-gap)/e;
  const symmetric=[0.01,0.05,0.1].map(q=>{
    const minus=find(k0-q),plus=find(k0+q);
    return {q,minus,plus,modelEnergy:model(k0+q),plusMinusEnergy:plus.e-minus.e,
      fractionalGapReferencedEnergyMinusPct:frac(minus.e),fractionalGapReferencedEnergyPlusPct:frac(plus.e),
      plusMinusGapReferencedEnergyPercentagePoints:frac(plus.e)-frac(minus.e)};
  });
  checks.pairs= symmetric.every(p=>p.minus&&p.plus&&Math.abs(model(p.minus.k)-model(p.plus.k))<1e-12);
  const availableErrors=rows.filter(r=>r.err!==null);
  checks.sparseErrorCount=availableErrors.length===2;
  checks.noPairErrors=symmetric.every(p=>p.minus.err===null&&p.plus.err===null);
  if(!Object.values(checks).every(Boolean))throw Error(JSON.stringify(checks));
  return {source:"https://arxiv.org/src/2012.09067v1/anc/DispersionP0allRange.txt",
    n:rows.length,checks,constants:{k0,gap,mu,coefficient},availableErrors,missingErrors:rows.length-availableErrors.length,
    rmseMeV:Math.sqrt(residuals.reduce((s,r)=>s+r.residual**2,0)/rows.length),
    maeMeV:residuals.reduce((s,r)=>s+Math.abs(r.residual),0)/rows.length,
    largestAbsResidual:residuals.reduce((a,b)=>Math.abs(a.residual)>Math.abs(b.residual)?a:b),
    tableAtK0:find(k0),tableMinimum:rows.reduce((a,b)=>a.e<b.e?a:b),symmetric,
    limitation:"Gap-referenced energy is an input-energy diagnostic, not delivered work or a branch-efficiency measurement. Equal offsets are not equal energies in the tabulated data; no paired uncertainty or covariance is given. No significance test."};
}
if(typeof require!=="undefined"&&require.main===module) console.log(JSON.stringify(run(),null,2));
