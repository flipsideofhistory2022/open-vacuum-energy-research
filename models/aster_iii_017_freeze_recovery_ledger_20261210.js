function main(){
const pw=300e-6,pc=10e-6,pr=590e-6,ps=370e-6,Vw=.367,Vc=.145,Rw=7+28.2,Rc=105+9.8,vol=.070,f=x=>x.toFixed(6),day=86400,diag=6*3600;
const pm=(v,r)=>v*v/(4*r);
const lines=["ASTER-III-017: published summary arithmetic, conditional stationary model and missing-integral test; no new measured trace.",
`3D cold/warm power ratio ${f(pc/pw)}; reduction ${f(100*(1-pc/pw))}%; temporary warm peak / initial warm ${f(pr/pw)}; stable warm / initial warm ${f(ps/pw)}. Not simultaneous conditions.`,
`EEC quoted ohmic R ratio ${f(105/7)}; activation R ratio ${f(9.8/28.2)}; summed R ratio ${f(Rc/Rw)}; voltage ratio ${f(Vc/Vw)}. Nominal affine proxy warm ${f(pm(Vw,Rw)*1e6)}uW, cold ${f(pm(Vc,Rc)*1e6)}uW; cold/warm ${f(pm(Vc,Rc)/pm(Vw,Rw))}, observed descriptive ratio ${f(pc/pw)}. Inputs not established simultaneous; neither actual MPP nor validation of EEC.`,
`For illustrative one day at reported 4C power instead of initial warm point, gross deficit ${f((pw-pc)*day)}J. If recovery peak .59mW were held, incremental .29mW would need ${f((pw-pc)*day/(pr-pw)/3600)}h to match lost gross work against .30mW reference. Actual peak duration not given, .37mW stabilized different state; no inferred recovered energy.`,
`At 4C reported gross, all-in control overhead must be below ${f(pc*1e6)}uW for any positive remaining output, even without converter losses. Six-hour diagnostic interval yields nominal gross ${f(pc*diag)}J; not measured diagnostic energy or continuous availability. Paper uses PC/MATLAB and relay control; autonomous control not established.`,
`2D separate freeze-thaw test: reported ~1.1mW/L x .070L = ${f(1.1e-3*vol*1e6)}uW peak if anode-volume convention applies; R 294->315ohm change ${f(100*(315/294-1))}%; OCV ~352mV. No measured frozen load power or cumulative outage energy.`,
`2024 Lin et al. reported small reactor pre/post 194.30/195.57mW/m2: descriptive relative change ${f(100*(195.57/194.30-1))}%; large reactor 1.79->173.90mW/m2 ratio ${f(173.90/1.79)}. Abstract only; error meaning, paired covariance, timing and denominator unavailable; no statistical claim or causal freeze-enhancement.`,
`388-day solid anolyte test: initial reported peak up to1.6mW versus ~.1mW late output, ratio ${f(.1/1.6)}, NOT integrated yield or same-condition degradation measurement. Refuelled run changes composition.`,
];
let n=0;function ck(a,b){if(Math.abs(a-b)>1e-10*Math.max(1,Math.abs(b)))throw Error("identity");n++}ck(pc/pw*pw,pc);ck(pm(Vc,Rc)/pm(Vw,Rw),(Vc/Vw)**2*Rw/Rc);ck((pw-pc)*day/(pr-pw)*(pr-pw),(pw-pc)*day);ck(pc*diag/diag,pc);ck(315/294*294,315);ck(195.57/194.30*194.30,195.57);ck(173.90/1.79*1.79,173.90);ck(1.1e-3*vol/vol,1.1e-3);
lines.push(`PASS ${n} arithmetic identities, not empirical validation.`);return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
