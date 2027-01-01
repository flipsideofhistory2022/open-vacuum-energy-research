// Chen et al., Nat Commun 12:5935 (2021), DOI 10.1038/s41467-021-26034-z.
// Recalculate published Eq.40 and Eq.44 with stated parameters, not a loaded-model simulation.
// Fig.6b/c manually read peak envelope and calibration from PMC figure page screenshot.
// The plot values are approximate and normalized to passive maximum; no raw waveforms.
const source="https://pmc.ncbi.nlm.nih.gov/articles/PMC8511045/";
const H0=3,zeta=.48,f0_kHz=3,Pi=4.7e6;
function calc(f){
 const x=f/f0_kHz,a=1-x*x,b=2*zeta*x,den=a*a+b*b;
 const re=a/den,im=-b/den,mag=Math.hypot(re,im),phase=Math.atan2(im,re)*180/Math.PI;
 return {f_kHz:f,HRe:H0*re,HIm:H0*im,Hmag:H0*mag,phaseDeg:phase,PRe_N:Pi*H0*re,PIm_N:Pi*H0*im,
 normalizedReal:re,normalizedImag:im,normalizedMagnitude:mag,
 // Eq.44 W/(pi*P(0)*|s|*|b|). Stipulated phases only, not measured work.
 normalizedWorkMinus90Phase:re,normalizedWorkZeroPhase:-im};
}
function run(){
 const rows=Array.from({length:26},(_,i)=>calc((15+i)/10)), key=[0,1.5,2,3,4].map(calc);
 // Figure 6b/c screenshot, normalized velocity axis y0=155, y3=63, y-3=247.
 // Peak excursions visually bracketed conservatively by screen bounds rather than raw waveform.
 const graphical={axisZeroPx:155,axisThreePx:63,axisMinusThreePx:247,
   negativeDirectionMaxExcursionPixelRange:[7,11],positiveDirectionMaxExcursionPixelRange:[90,98]};
 const scale=3/92,velocityRightToLeftRange=graphical.negativeDirectionMaxExcursionPixelRange.map(x=>x*scale),velocityLeftToRightRange=graphical.positiveDirectionMaxExcursionPixelRange.map(x=>x*scale);
 const checks={grid:rows.length===26,dc:Math.abs(key[0].normalizedReal-1)<1e-12&&key[0].normalizedImag===0,
   below:rows.filter(x=>x.f_kHz<3).every(x=>x.normalizedReal>0&&x.phaseDeg>-90),
   cutoff:Math.abs(key[3].normalizedReal)<1e-12&&Math.abs(key[3].phaseDeg+90)<1e-12&&key[3].normalizedMagnitude>0,
   above:rows.filter(x=>x.f_kHz>3).every(x=>x.normalizedReal<0&&x.phaseDeg<-90),
   workPhaseControl:Math.abs(key[3].normalizedWorkMinus90Phase)<1e-12&&key[3].normalizedWorkZeroPhase>1,
   conjugateSymmetry:rows.every(x=>{const n=calc(-x.f_kHz);return Math.abs(n.HRe-x.HRe)<1e-12&&Math.abs(n.HIm+x.HIm)<1e-12}),
   plottedAmplitude:velocityRightToLeftRange[1]<1&&velocityLeftToRightRange[0]>2};
 if(!Object.values(checks).every(Boolean))throw Error(JSON.stringify(checks));
 return {source,parameters:{H0,zeta,f0_kHz,Pi},checks,key,rows,graphical:{...graphical,velocityRightToLeftRange,velocityLeftToRightRange},limitations:"Transfer-function predictions from reported circuit settings and simulation-derived Pi, not directly measured P or Icarus generalized stiffness. Graphical peak estimates are normalized motion, not force, energy flux, efficiency, or baseline-matched power. Neither normalized phase protocol is measured."};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
