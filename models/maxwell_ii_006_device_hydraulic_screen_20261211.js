function experiment(j){
const q=.4e-3/60,P=j.figure6_output_W,peak=j.reported_peak.experiment_W;
const rows=[];for(const streams of [1,2])for(const eta of [1,.5,.25])for(const share of [0,.5]){const flow=q*streams;rows.push({streams,eta,other_aux_share:share,flow_m3_s:flow,max_mean_dissipative_pressure_Pa:eta*P*(1-share)/flow,optimistic_peak_pressure_Pa:eta*peak*(1-share)/flow});}
let checks=0;for(const a of rows){const v=a.max_mean_dissipative_pressure_Pa*a.flow_m3_s/a.eta+P*a.other_aux_share;if(Math.abs(v-P)>1e-15)throw Error("ledger");checks++;}
const one=rows[0],two=rows.find(x=>x.streams===2&&x.eta===1&&x.other_aux_share===0);if(Math.abs(one.max_mean_dissipative_pressure_Pa-69)>1e-10||Math.abs(two.max_mean_dissipative_pressure_Pa-34.5)>1e-10)throw Error("fixture");
return {status:"PASS",reported_flow_each_L_min:.4,figure6_output_W:P,reported_peak_W:peak,rows,checks,scope:"conditional flow duty and output alignment; not measured pump or net power"};
}
console.log(JSON.stringify(experiment(JSON.parse(require("fs").readFileSync(process.argv[2],"utf8"))),null,2));
