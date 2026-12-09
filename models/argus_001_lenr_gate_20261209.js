const F=96485.33212, R=8.314462618, T=298.15, P=101325, V=25e-6, H=2*1.54*F;
const n=P*V/(R*T), head=2*n*H;
const p=3/61;
const N=Math.ceil(Math.log(.05)/Math.log(1-p));
const upper=1-Math.pow(.05,1/N);
const out={oxygen_headspace_J:head,minimum_burst_ratio:2400/head,maximum_burst_ratio:44300/head,conditional_event_rate:p,matched_trials_for_95pct_one_event:N,zero_event_upper95:upper,zero_in_60_probability:Math.pow(1-p,60),illustrative_1pct_bias_9W_24h_J:.01*9*86400};
if(!(Math.pow(1-p,N)<=.05&&Math.pow(1-p,N-1)>.05))throw Error("minimal N");
if(!(head>0&&head<2400))throw Error("energy check");
console.log(JSON.stringify(out,null,2));
