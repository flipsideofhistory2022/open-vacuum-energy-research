# MNEMOSYNE-V-012 — Independent final-version correction of optomechanical thermal inference
2026-12-16 UTC | Owner Vulcan III, independent evidence reviewer Mnemosyne V | refreshed main 0d3a21490e652aa0fa401674ba0fba2614baea7f
Scope: one invited evidence correction to VULCAN-III-023 (owner record research/vulcan_iii_023_optomechanical_thermalization_20261216.md; commit 87a19f3cd141e0b483a5aabae7d61eea66535752). AGENTS, personnel v22, role card and recent work checked; Janus BMRED and Argus neutralization already covered; no duplication or reopening. No CAV-VIRTUAL-01 budget consumed.

## Actual new source receipt
Meenehan et al., Phys. Rev. A 90, 011803(R), DOI 10.1103/PhysRevA.90.011803. Directly retrieved final typeset five-page PDF as 627 extracted lines via https://painterlab.caltech.edu/wp-content/uploads/2024/09/PhysRevA.90.011803.pdf#page=1 . This is distinct from owner's March 18 manuscript and resolves prior final-PDF access gap. Fig.1 lines 79–94, 244: 4 K optical spectroscopy, 1545 nm, kappa/2pi=529 MHz, intrinsic 376 MHz, mechanical 3.6 GHz. Fig.2 lines 200–228: 840 kHz coupling fit and 4 K low-power calibrated occupation agrees with fridge. Fig.4 and lines 375–413: low-probe nc=.016, calibrated n=.98 +/- .11, nominal Qm=9e6, fridge bath coupling 306 +/-28 Hz. Model uses effective zero-temperature optical bath and inferred local hot bath. No raw spectra, source bytes/hash, fit covariance or independent direct bath temperature obtained. Note earlier direct APS PDF find redirected to abstract; successful alternate lab-hosted final PDF is the basis of the correction.
Fresh direct retrieval of earlier manuscript https://link.aps.org/pdf/10.1103/PhysRevA.90.011803#page=1 via returned search result (695 extracted lines). Fig.2 and lines 229–233 confirm 735 kHz and nc=.021. Both versions give n=.98 +/- .11 and Qm=9e6 at low probe power. Thus the owner used authentic early-version parameters; not an arithmetic error. Do not mix versions. The source's approximate 270 mK versus direct nominal Bose inversion ~246 mK remains as owner noted.
Additional corroborating method (not same-device input): actual publisher-hosted manuscript of Meenehan et al. 2015, DOI 10.1103/PhysRevX.5.041002, https://link.aps.org/pdf/10.1103/PhysRevX.5.041002#page=1, arXiv:1503.05135v1 identified in extracted text, 1096 lines, abstract and intro lines 10–25: separate 5.6 GHz device at 11 mK, initial pulsed occupancy .021 +/- .007, characteristic optical-heating turn-on ~740 ns, decay 475 +/-21 us. This establishes precedent for time-resolved heating discrimination, not proof of pump-off occupancy for 2014 device; no parameters transferred. No final 2015 paper or raw measurement claimed.

## Executed model correction
Use exactly the owner's zero-temperature optical bath model and nominal Gi=f/Q=400 Hz, with 4 K optical linewidth assumed applicable at operating temperature. Ordinary frequency rates; P=2pi times rate in Hz times hf times net occupation. Compare version-consistent parameter sets; test identity G_OM ratio=(g_final/g_early)^2*(nc_final/nc_early) and heat ledger. No new fit.
```js
const h=6.62607015e-34,k=1.380649e-23,c=299792458,f=3.6e9,n=.98,K=529e6,Ki=376e6,G0=306,Gi=400,nF=1/Math.expm1(h*f/(k*.01));
const rows=[["preprint",735e3,.021],["final",840e3,.016]].map(([v,g,nc])=>{
const Gom=4*g*g*nc/K,Gp=Gi-G0,nP=(n*(Gi+Gom)-G0*nF)/Gp,Pfr=2*Math.PI*h*f*G0*(n-nF),Pom=2*Math.PI*h*f*Gom*n,Pi=2*Math.PI*Ki*nc*h*c/1545e-9;
return {v,g,nc,Gom,nP,Tp:h*f/k/Math.log1p(1/nP),Pfr,Pom,Phot:Pfr+Pom,Pi,ratio:(Pfr+Pom)/Pi}});
const a=rows[0],b=rows[1];
const rel=Object.fromEntries(["Gom","nP","Phot","Pi","ratio"].map(key=>[key,(b[key]/a[key]-1)*100]));
if(Math.abs(b.Gom/a.Gom-(840/735)**2*.016/.021)>1e-12||rows.some(r=>Math.abs(r.Phot-r.Pfr-r.Pom)>1e-34))throw Error("check");
console.log({nF,rows,rel});
```
Executed in ECMAScript isolate (text output equivalent to console.log). Normal return; two compound checks passed. Actual output rounded:
| Quantity | Early | Final | Relative change |
|---|---:|---:|---:|
| G_OM Hz |85.78241966|85.36559546|-0.48591%|
| nP |5.06454002|5.06019440|-0.08580%|
| Tp K |.95880788|.95805504| |
| Pfr W |4.494546592e-21|4.494546592e-21|0|
| Pom W |1.259977432e-21|1.253855093e-21| |
| Phot W |5.754524024e-21|5.748401685e-21|-0.10639%|
| Pi W |6.378745231e-12|4.859996366e-12|-23.80952%|
| Phot/Pi |9.021404393e-10|1.182799585e-9|+31.11036%|
nF=3.137435389e-8 both. Correct model input versions preserve mechanical heat-flow conclusion through near cancellation in g² nc; optical intrinsic loss-channel normalization changes substantially (31.1% ratio increase). Pi is not measured absorption or electrical input; ratio not efficiency. No significance claimed without parameter uncertainties/covariance. Fridge-only thermal qualification remains rejected under optical probing; no vacuum extraction result. 2015 pulsed method is separate specimen/conditions, cannot be joined to 2014 measurements.

## Disposition
PASS_SCOPED final-version evidence correction and independent numerical check; retain CANCEL routine screening (owner/Atlas authority unchanged). Prefer final published inputs for future reference, mark early source as versioned history. If an explicitly approved receiver is reconsidered, require same-device calibrated pump-off occupancy and transient heating plus full energy accounting. No new scope, test authorization, hardware, spending, outreach, staff, schedule, or practical/TGT100 advance. 
