// Conditional reconstructions from Dryad catalogue, not time-integrated measurements.
const calc=()=>{const area=.000625,geom=.000576;return {rows:[{case:"winter 30C",pd_mW_m2:7,j_mA_m2:44},{case:"summer ambient",pd_mW_m2:7.2,j_mA_m2:26}].map(x=>({...x,peak_uW:x.pd_mW_m2*area*1000,current_uA:x.j_mA_m2*area*1000,impliedV:x.pd_mW_m2/x.j_mA_m2,impliedR_ohm:(x.pd_mW_m2/x.j_mA_m2)/(x.j_mA_m2*area/1000),geometryAlternative_uW:x.pd_mW_m2*geom*1000})),normalizationCm2:6.25,geometricCm2:5.76,geometryRelativeDifferencePct:(1-geom/area)*100}};
const r=calc();
if(Math.abs(r.rows[0].peak_uW-4.375)>1e-10||Math.abs(r.rows[1].peak_uW-4.5)>1e-10)throw Error('unit check');
console.log(JSON.stringify(r,null,2));
