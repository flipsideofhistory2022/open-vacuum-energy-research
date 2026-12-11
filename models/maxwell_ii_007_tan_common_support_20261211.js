function experiment(a,b){
const points=a.matched_7ohm.map(x=>{const y=b.rows.find(y=>y.hot_label_C===x.hot_C);if(!y)throw Error("missing label");return {label:x.hot_C,core:x.core_uW,bg:x.background_uW,qc:y.core_heat_proxy_W,qb:y.bg_heat_proxy_W};});
for(let i=1;i<points.length;i++)if(!(points[i].qb>points[i-1].qb&&points[i].bg>=points[i-1].bg))throw Error("monotone control");
const rows=points.map(x=>{const lo=points.filter(y=>y.qb<=x.qc).at(-1),hi=points.find(y=>y.qb>=x.qc);if(!lo||!hi)return {...x,status:"OUT_OF_SUPPORT"};return {...x,status:"CONDITIONAL",bracket_labels:[lo.label,hi.label],bg_lower_uW:lo.bg,bg_upper_uW:hi.bg,core_minus_bg_lower_uW:x.core-hi.bg,core_minus_bg_upper_uW:x.core-lo.bg,relative_lower_pct:100*(x.core/hi.bg-1)};});
const supported=rows.filter(x=>x.status==="CONDITIONAL");if(supported.length!==4||rows[4].status!=="OUT_OF_SUPPORT"||supported.some(x=>x.core_minus_bg_lower_uW<=0))throw Error("expected fixture");
return {status:"PASS",supported:4,out_of_support:1,min_conditional_margin_uW:Math.min(...supported.map(x=>x.core_minus_bg_lower_uW)),rows,scope:"monotonic scalar bracket-heat proxy only; not physically matched heat or measured net output"};
}
const fs=require("fs");const [a,b]=process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,"utf8")));console.log(JSON.stringify(experiment(a,b),null,2));
