// Sugimoto et al. 2026, doi:10.1016/j.memlet.2026.100132.
// Arithmetic on indexed published summary values, NOT measured full-system export.
function calc(){const A=.352,net=1.4*A,corr=2*A,corrStack=2.1*A,individual=2.4*A,eta=.85,frac=.18;
const scenario=[{label:"18% refers to all feed pump deductions",gross:net/(1-frac),external:0},{label:"18% refers to stack-only feed pumping; same-peak external correction assumed",gross:(net+corrStack-corr)/(1-frac),external:corrStack-corr}].map(({label,gross,external})=>{const pump=frac*gross+external;return {label,gross,pump,hydraulic:eta*pump,reportedNet:gross-pump,zeroOtherCostBreakEvenPumpEfficiency:eta*pump/gross}});
return {A,net,corr,corrStack,individual,electrodeCorrectionAtCommonPeak:corr-net,conditionalExternalCorrectionAtCommonPeak:corrStack-corr,netToHeadline:net/corrStack,headlineToNet:corrStack/net,netToCorrected:net/corr,maximumRemainingAuxiliaryW:net,averageVsBestIndividual:individual/corr,relativeGeometryAreaIncrease:88.5/88-1,channelGapReduction:1-180/380,scenario}}
console.log(JSON.stringify(calc(),null,2));
