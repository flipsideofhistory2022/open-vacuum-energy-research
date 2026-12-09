// Data: Pappinisseri Puluckul & Weyn (2022), DOI 10.5281/zenodo.6687399, CC BY 4.0.
// Manually transcribed ordered numerical columns from aui_energy_simulated.csv
// and cde_number_of_packets_received.csv. No file-byte hash verified.
// Modeled Iceland energy is not measured work. Received packets are not transmitted counts.
const p=[0,0,2,1,0,0,0,1,4,6,6,0,1,1,0,1,0,10,5,0,12,18,8,9,9,6,2,6,0,0,0,0,1,1,0,0,0,0,0,3,1,5,13];
const e=[2.466277847,3.122714874,3.779976121,3.015466877,1.492983881,3.129980866,3.747756707,3.447070482,3.72341537,1.506362662,3.006907073,3.836798703,3.850009881,3.399681938,1.35634655,0.1,0.05,1.370959076,0.2,0.137830026,0.113,0.18,1.201203221,2.168616946,0.666722069];
function summarize(p,e){const sum=x=>x.reduce((a,b)=>a+b,0);let longest=0,run=0;for(const v of p){run=v===0?run+1:0;longest=Math.max(longest,run)}if(p.length!==43||e.length!==25||p.some(x=>!Number.isInteger(x)||x<0)||e.some(x=>!Number.isFinite(x)||x<0))throw Error("Unexpected data");return {packet_days:p.length,packets:sum(p),mean:sum(p)/p.length,zero:p.filter(x=>!x).length,atleast5:p.filter(x=>x>=5).length,longest,simulation_days:e.length,sim_total_J:sum(e),sim_mean_J:sum(e)/e.length,sim_mean_uW:sum(e)/e.length/86400*1e6,sim_29_calendar_subtotal_mean_uW:sum(e)/29/86400*1e6,reported_belgium_mean_uW:.17874/86400*1e6}}
console.log(JSON.stringify(summarize(p,e),null,2));
