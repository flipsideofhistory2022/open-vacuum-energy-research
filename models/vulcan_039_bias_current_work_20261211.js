// VULCAN-039, source: Hadi Afshari, Zenodo record 16513826 (CC BY 4.0).
// Transcribed signed CurrentDensity values from rows 50,51,52,129,131 of 4 original files.
// Header provides no units for current density; ratios dimensionless; products V*file-unit.
const input=[
["20230105",-12.979893442623,-13.0550196721311,-13.1781163934426,-14.2684360655738,-14.245562295082],
["20230106",-12.9725442622951,-13.0714081967213,-13.1799540983607,-14.1836426229508,-14.154268852459],
["20230109",-13.3104754098361,-13.3466327868852,-13.4455344262295,-14.2155721311475,-14.1776442622951],
["20230110",-13.4099918032787,-13.474306557377,-13.5834803278689,-14.2672508196721,-14.3483180327869]];
function run(){
 const rows=input.map(([date,j81,j80,j79,j02,j00])=>{
 const p80=-.8*j80,p02=-.02*j02,ratio=j80/j02,dp=(-.81*j81+.79*j79)/.02;
 const currentGradient=(j81-j79)/.02;
 const localSlope=-j80-.8*currentGradient;
 const x={date,j80,j02,j00,currentRatio_80_to_02:ratio,nearShortRatio_02_to_00:j02/j00,p80,p02,powerRatio_80_to_02:p80/p02,secantPowerSlope:dp,centralProductRuleSlope:localSlope};
 if(Math.abs(x.powerRatio_80_to_02-40*ratio)>1e-12||Math.abs(dp-localSlope+(j81+j79-2*j80)/2)>1e-10)throw Error("identity");
 return x;
 });
 return {rows,currentRatioRange:[Math.min(...rows.map(x=>x.currentRatio_80_to_02)),Math.max(...rows.map(x=>x.currentRatio_80_to_02))],powerRatioRange:[Math.min(...rows.map(x=>x.powerRatio_80_to_02)),Math.max(...rows.map(x=>x.powerRatio_80_to_02))],nearShortRatioRange:[Math.min(...rows.map(x=>x.nearShortRatio_02_to_00)),Math.max(...rows.map(x=>x.nearShortRatio_02_to_00))]};
}

console.log(JSON.stringify(run(),null,2));
