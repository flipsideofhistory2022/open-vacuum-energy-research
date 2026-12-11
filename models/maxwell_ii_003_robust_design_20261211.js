function run(config){
const {states,loads,designs,target_W}=config;
function point(s,R){const {b,x,c,X,g,F}=s;const a=c+R,dr=b*a-x*X+g*g,di=b*X+x*a,D=dr*dr+di*di;const i2=g*g*F*F/D,v2=F*F*(a*a+X*X)/D;return {gross:R*i2,source:F*F*(a*dr+X*di)/D,coil:c*i2,mechanical:b*v2};}
const candidates=[];let residual=0;
for(const d of designs){for(const R of d.adaptive?[null]:loads){const rows=states.map(s=>{const p= d.adaptive?loads.map(l=>({R:l,...point(s,l)})).reduce((a,b)=>a.gross>=b.gross?a:b):{R,...point(s,R)};residual=Math.max(residual,Math.abs(p.source-p.gross-p.coil-p.mechanical));return {state:s.id,...p,net:p.gross-d.aux_W,exergy_input:p.source+d.aux_W,heat_input:null};});const worst=Math.min(...rows.map(x=>x.net));candidates.push({id:d.id,R,area_m2:d.area_m2,volume_m3:d.volume_m3,cost:null,duty:1,worst_W:worst,feasible:worst>=target_W,rows});}}
const fixed=candidates.filter(x=>x.id==="fixed").reduce((a,b)=>a.worst_W>=b.worst_W?a:b);
for(const d of candidates)d.paired_lower_W=Math.min(...d.rows.map((x,i)=>x.net-fixed.rows[i].net));
const pareto=candidates.filter(a=>a.feasible&&!candidates.some(b=>b.feasible&&b.worst_W>=a.worst_W&&b.area_m2<=a.area_m2&&b.volume_m3<=a.volume_m3&&(b.worst_W>a.worst_W||b.area_m2<a.area_m2||b.volume_m3<a.volume_m3))).map(({id,R,worst_W,paired_lower_W})=>({id,R,worst_W,paired_lower_W}));
if(residual>1e-10)throw Error("energy ledger");
return {fixed,adaptive:candidates.filter(x=>x.id!=="fixed"),pareto,residual,candidate_count:candidates.length,any_feasible:candidates.some(x=>x.feasible)};
}
const config={
  "provenance": "synthetic joint scenario tuples, not empirical intervals or distribution",
  "units": {
    "b": "N s/m",
    "x": "N s/m",
    "c": "ohm",
    "X": "ohm",
    "g": "N/A",
    "F": "N RMS"
  },
  "states": [
    {
      "id": "A",
      "b": 1,
      "x": 0,
      "c": 1,
      "X": 0,
      "g": 1,
      "F": 1
    },
    {
      "id": "B",
      "b": 1,
      "x": 0,
      "c": 1,
      "X": 0,
      "g": 3,
      "F": 1
    }
  ],
  "loads": [
    0.2,
    0.4,
    0.6,
    0.8,
    1,
    1.2,
    1.4,
    1.6,
    1.8,
    2,
    2.2,
    2.4,
    2.6,
    2.8,
    3,
    3.2,
    3.4,
    3.6,
    3.8,
    4,
    4.2,
    4.4,
    4.6,
    4.8,
    5,
    5.2,
    5.4,
    5.6,
    5.8,
    6,
    6.2,
    6.4,
    6.6,
    6.8,
    7,
    7.2,
    7.4,
    7.6,
    7.8,
    8,
    8.2,
    8.4,
    8.6,
    8.8,
    9,
    9.2,
    9.4,
    9.6,
    9.8,
    10,
    10.2,
    10.4,
    10.6,
    10.8,
    11,
    11.2,
    11.4,
    11.6,
    11.8,
    12,
    12.2,
    12.4,
    12.6,
    12.8,
    13,
    13.2,
    13.4,
    13.6,
    13.8,
    14,
    14.2,
    14.4,
    14.6,
    14.8,
    15,
    15.2,
    15.4,
    15.6,
    15.8,
    16,
    16.2,
    16.4,
    16.6,
    16.8,
    17,
    17.2,
    17.4,
    17.6,
    17.8,
    18,
    18.2,
    18.4,
    18.6,
    18.8,
    19,
    19.2,
    19.4,
    19.6,
    19.8,
    20
  ],
  "designs": [
    {
      "id": "fixed",
      "adaptive": false,
      "aux_W": 0,
      "area_m2": 1,
      "volume_m3": 1
    },
    {
      "id": "adaptive_low",
      "adaptive": true,
      "aux_W": 0.005,
      "area_m2": 1.1,
      "volume_m3": 1.1
    },
    {
      "id": "adaptive_high",
      "adaptive": true,
      "aux_W": 0.05,
      "area_m2": 1.1,
      "volume_m3": 1.1
    }
  ],
  "target_W": 0.115
};
const out=run(config),single=run({...config,states:[config.states[0]],target_W:.125}),impossible=run({...config,target_W:.26});if(single.fixed.R!==2||Math.abs(single.fixed.worst_W-.125)>1e-12||impossible.any_feasible)throw Error("fixture");console.log(JSON.stringify({status:"PASS",...out,controls:{single_optimum_R:single.fixed.R,single_optimum_W:single.fixed.worst_W,infeasible_target_W:.26,infeasible_detected:!impossible.any_feasible}},null,2));
