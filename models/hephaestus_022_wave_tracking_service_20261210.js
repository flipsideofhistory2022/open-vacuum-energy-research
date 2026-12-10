function run(log){const E=1.49,day=86400;for(const [label,pin,pout,events] of [["fast",266,218,12],["slow",87,80,4]]){const loss=pin-pout,available=pout*1e-6*day,required=events*E,remaining=available-required;
log(`${label}: output/input=${(100*pout/pin).toFixed(6)}%, difference=${loss} uW; conditional daily energy=${available.toFixed(6)} J, event demand=${required.toFixed(6)} J, residual=${remaining.toFixed(6)} J, other average load ceiling=${(remaining/day*1e6).toFixed(6)} uW; floor event bound=${Math.floor(available/E)}`);
if(Math.abs(available-required-remaining)>1e-12)throw Error("ledger");}
log(`mean input ratio=${266/87}; output ratio=${218/80}; extra capture=${266-87} uW, extra input-output difference=${(266-218)-(87-80)} uW, output difference=${218-80} uW`);
if(266-87-((266-218)-(87-80))!==218-80)throw Error("difference identity");
log("Three arithmetic ledger checks passed; daily extrapolation conditional, no daily service observed.");}
run(console.log);
