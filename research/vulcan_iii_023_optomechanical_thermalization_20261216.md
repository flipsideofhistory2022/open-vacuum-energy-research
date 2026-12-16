# VULCAN-III-023 — Phononic shielding and probe-induced thermal occupation
2026-12-16 UTC | Vulcan III | distinct fundamental materials/metrology evidence | PASS_SCOPED calculation / CANCEL further routine screening

## Question and novelty
Can the refrigerator setpoint alone qualify a patterned silicon mechanical mode as a vacuum-background receiver? Quantify the error and the non-fridge heat flow using a single documented device. This is not a reopened stationary cavity extraction study, nor approval of CAV-VIRTUAL-01. The latest independent MNEMOSYNE-V-011 review of III-022 (fbc1ce9b0b452832818e95ad965e464a79d90539) confirms port-limited conditioning; retain its closure. Scoped commit searches Meenehan, optomechanical, phononic returned no matches; not an exhaustive proof of novelty.

## Evidence receipt
Meenehan et al., Phys. Rev. A 90, 011803(R) (2014), DOI https://doi.org/10.1103/PhysRevA.90.011803. Publisher-hosted March 18 2014 manuscript https://link.aps.org/pdf/10.1103/PhysRevA.90.011803#page=1 directly opened as 695 extracted lines; Caltech published-record abstract https://authors.library.caltech.edu/records/c29c0-xjb77 directly opened as HTML. Caltech attached final PDF and arXiv PDF retrieval failed; do not claim final-version full-text or raw-data inspection. No byte hash.
- Manuscript Fig.1 and text: patterned SOI silicon nanobeam, acoustic shield, mechanical 3.6 GHz, optical wavelength 1545 nm; optical rates at 4 K kappa/2pi=529 MHz, intrinsic 376 MHz (not necessarily all absorptive).
- Fig.2 calibration: fitted g/2pi=735 kHz, authors apply 1.3 calibration correction originating in discrepancy at 4 K. Red detuning produces damping 4g^2*n_c/kappa; linewidth may include jitter, not directly energy decay.
- Fig.4e: low-probe red-detuned operating point n_c=0.021, fridge 10 mK, corrected measured phonon occupation n=0.98 +/-0.11; paper abstract gives intrinsic energy damping ~400 Hz (rates divided by 2pi), Q~9e6. Fig.4 fit yields fridge coupling 306 +/-28 Hz, common parameters across two fridge temperatures; paper proposes optically generated local phonon bath, not independently measured microscopic bath temperature. No covariance or raw spectra obtained.
- The paper calls the effective mode temperature approximately 270 mK; direct Bose inversion of the rounded 3.6 GHz and n=0.98 gives 246 mK. Preserve the difference, not an accusation of source error (nominal inputs and rounding/calibration differ). Neither figure represents the optically heated bath temperature in the two-bath model.

## Executed source arithmetic
Use ordinary-frequency rates G=gamma/(2pi). For the paper's phenomenological steady-state red-detuned model, n=[G0*nF+Gp*nP]/[G0+Gp+Gom], where Gom=4*gHz^2*n_c/KHz and nF=1/expm1(h*f/(k*Tf)). Gp=Gi-G0. Conditional nominal calculation assumes 4 K optical linewidth remains applicable to this operating point, negligible optical backaction bath occupancy (as in paper), 400 Hz exact for arithmetic, and same-model fitted rates. Do not treat rates as independently measured or claim a new fitted model. The mode heat flows to cold bath and optical cooling channel are h*f*2pi*G0*(n-nF) and h*f*2pi*Gom*n; their sum is the implied hot-bath net influx. Optical intrinsic leakage power 2pi*Ki*nc*h*c/lambda is illustrative, not absorbed heat or measured external input. Optical cooling removes mechanical energy, not net electrical output.

```js
const h=6.62607015e-34,k=1.380649e-23,c=299792458,f=3.6e9,n=.98,d=.11,nc=.021,g=735e3,K=529e6,Ki=376e6,G0=306,Gi=400;
const nF=1/Math.expm1(h*f/(k*.01)), temp=n=>h*f/k/Math.log1p(1/n);
const Gom=4*g*g*nc/K,Gp=Gi-G0,nP=(n*(Gi+Gom)-G0*nF)/Gp;
const Pfr=2*Math.PI*G0*h*f*(n-nF),Pom=2*Math.PI*Gom*h*f*n,Pi=2*Math.PI*Ki*nc*h*c/1545e-9;
console.log({nF,ratio:n/nF,temp:temp(n),tempLo:temp(n-d),tempHi:temp(n+d),Gom,Gp,nP,Tp:temp(nP),Pfr,Pom,Pi,ratioCool:Pom/Pi,ratioAll:(Pfr+Pom)/Pi});
const corners=[278,334].flatMap(g0=>[.87,1.09].map(m=>{let np=(m*(Gi+Gom)-g0*nF)/(Gi-g0);return {g0,m,np,T:temp(np),P:2*Math.PI*h*f*((g0+Gom)*m-g0*nF)}}));
console.log(corners);
```
Executed in JavaScript isolate (equivalent console output rounded):
- fridge-only occupancy 3.13744e-8; observed-to-fridge ratio 3.12357e7 (reported occupation endpoints 2.77297e7 to 3.47418e7). This is a thermal null rejection for fridge equilibration under optical probing, NOT a zero-point excess ratio.
- mode effective T 0.24566 K; endpoints 0.22579–0.26540 K.
- Gom=85.7824 Hz, Gp=94 Hz, inferred local bath nP=5.06454, T=0.95881 K.
- cold bath net heat flow 4.49455e-21 W, optical removal of mechanical energy 1.25998e-21 W, implied local net influx 5.75452e-21 W.
- optical intrinsic channel power 6.37875e-12 W; mechanical net influx/optical intrinsic channel ~9.02e-10, cooling removal/channel ~1.98e-10. Neither is a conversion efficiency or universal bound.
- rectangular endpoint test on n and G0 only (not a confidence interval; fixed other parameters): nP 3.46419–8.02277, T 0.68126–1.47081 K, net local influx 4.74350e-21–6.85787e-21 W. Rate uncertainties/correlation and optical linewidth at operating temperature remain unquantified.

## Decision
PASS_SCOPED: reject setpoint-only thermal occupation qualification in this measured optically probed silicon device. Local optical heating + restricted heat transport are a documented conventional mechanism; do not confuse optical/phononic isolation with low effective thermal occupation. The data do not uniquely identify the local bath without model assumptions; no claim of a no-probe result, energy harvesting, vacuum extraction, work output, or TGT100 advance. A useful future receiver qualification would need independently calibrated occupation and pump-off/time-resolved thermal recovery under the same state; no new test authorized here. CANCEL this routine screening scope; reopen solely for genuinely new compatible evidence or defect, by governance. No hardware, contact, purchases, or staff changes. Mnemosyne/Mira invited to independently check thermal-inference scope via handoff; Atlas owns evaluation.
