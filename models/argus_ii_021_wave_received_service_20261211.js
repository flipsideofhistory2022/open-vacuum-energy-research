// WECDA 2025 CC BY 4.0, DOI 10.5281/zenodo.17609900, LongTestMessages.csv first 52 rows, selected fields manually transcribed.
const rows=[
  [
    2395,
    "10 07:25:34",
    "7b",
    null
  ],
  [
    2397,
    "10 09:25:33",
    "78",
    null
  ],
  [
    2398,
    "10 10:25:56",
    "79",
    1.815
  ],
  [
    2399,
    "10 11:26:01",
    "79",
    1.815
  ],
  [
    2400,
    "10 12:25:57",
    "79",
    1.815
  ],
  [
    2402,
    "10 14:25:58",
    "78",
    1.8
  ],
  [
    2419,
    "11 07:26:02",
    "79",
    1.815
  ],
  [
    2427,
    "11 15:26:03",
    "79",
    1.815
  ],
  [
    2428,
    "11 16:26:05",
    "79",
    1.815
  ],
  [
    2429,
    "11 17:26:03",
    "79",
    1.815
  ],
  [
    2430,
    "11 18:26:05",
    "79",
    1.815
  ],
  [
    2433,
    "11 21:26:06",
    "7a",
    1.83
  ],
  [
    2434,
    "11 22:26:03",
    "79",
    1.815
  ],
  [
    2438,
    "12 02:26:06",
    "79",
    1.815
  ],
  [
    2439,
    "12 03:26:02",
    "7a",
    1.83
  ],
  [
    2441,
    "12 05:26:04",
    "79",
    1.815
  ],
  [
    2443,
    "12 07:26:05",
    "79",
    1.815
  ],
  [
    2444,
    "12 08:26:02",
    "79",
    1.815
  ],
  [
    2445,
    "12 09:26:03",
    "79",
    1.815
  ],
  [
    2446,
    "12 10:25:57",
    "78",
    null
  ],
  [
    2447,
    "12 11:26:03",
    "78",
    1.8
  ],
  [
    2448,
    "12 12:26:03",
    "78",
    1.8
  ],
  [
    2449,
    "12 13:26:06",
    "79",
    1.815
  ],
  [
    2450,
    "12 14:26:04",
    "79",
    1.815
  ],
  [
    2452,
    "12 16:26:05",
    "78",
    1.8
  ],
  [
    2453,
    "12 17:26:06",
    "78",
    1.8
  ],
  [
    2460,
    "13 00:26:07",
    "79",
    1.815
  ],
  [
    2461,
    "13 01:26:05",
    "79",
    1.815
  ],
  [
    2462,
    "13 02:26:07",
    "79",
    1.815
  ],
  [
    2464,
    "13 04:26:07",
    "79",
    1.815
  ],
  [
    2465,
    "13 05:26:10",
    "79",
    1.815
  ],
  [
    2470,
    "13 10:26:10",
    "79",
    1.815
  ],
  [
    2476,
    "13 16:26:08",
    "79",
    1.815
  ],
  [
    2478,
    "13 18:25:37",
    "79",
    null
  ],
  [
    2480,
    "13 20:25:34",
    "79",
    null
  ],
  [
    2481,
    "13 21:26:11",
    "79",
    1.815
  ],
  [
    2482,
    "13 22:26:09",
    "77",
    1.785
  ],
  [
    2485,
    "14 01:26:10",
    "78",
    1.8
  ],
  [
    2486,
    "14 02:26:08",
    "79",
    1.815
  ],
  [
    2487,
    "14 03:26:10",
    "79",
    1.815
  ],
  [
    2489,
    "14 05:26:10",
    "79",
    1.815
  ],
  [
    2490,
    "14 06:26:11",
    "79",
    1.815
  ],
  [
    2491,
    "14 07:26:13",
    "79",
    1.815
  ],
  [
    2493,
    "14 09:26:11",
    "78",
    1.8
  ],
  [
    2494,
    "14 10:26:09",
    "78",
    1.8
  ],
  [
    2495,
    "14 11:26:09",
    "78",
    1.8
  ],
  [
    2496,
    "14 12:26:09",
    "78",
    1.8
  ],
  [
    2497,
    "14 13:26:13",
    "78",
    1.8
  ],
  [
    2498,
    "14 14:25:34",
    "79",
    null
  ],
  [
    2500,
    "14 16:26:14",
    "79",
    1.815
  ],
  [
    2502,
    "14 18:25:33",
    "79",
    null
  ],
  [
    2504,
    "14 20:25:33",
    "78",
    null
  ]
];
function calc(rows){const d=rows.map(([seq,dt,byte,converted])=>({seq,t:Date.parse("2025-09-"+dt.replace(" ","T")+"Z")/1000,b:parseInt(byte,16),converted}));const gaps=d.slice(1).map((r,i)=>({from:d[i].seq,to:r.seq,h:(r.t-d[i].t)/3600,delta:r.seq-d[i].seq}));if(d.length!==52||gaps.some(g=>g.delta<=0||Math.abs(g.h-g.delta)>.02))throw Error("sequence cadence");const slot=d.at(-1).seq-d[0].seq+1,missing=gaps.reduce((a,g)=>a+g.delta-1,0);if(slot!==d.length+missing||d.some(r=>r.converted!==null&&Math.abs(r.converted-r.b*.015)>1e-10))throw Error("identity");const hist={};for(const r of d)hist[r.b]=(hist[r.b]||0)+1;return{rows:d.length,first_seq:d[0].seq,last_seq:d.at(-1).seq,span_h:(d.at(-1).t-d[0].t)/3600,conditional_expected_sequence_slots:slot,unrepresented_sequence_values:missing,received_fraction_conditional:d.length/slot,longest_gap:gaps.reduce((a,g)=>a.h>g.h?a:g),max_clock_vs_counter_deviation_s:Math.max(...gaps.map(g=>Math.abs(g.h-g.delta)*3600)),payload_byte_histogram:hist,converted_numeric_rows:d.filter(r=>r.converted!==null).length,missing_converted_rows:d.filter(r=>r.converted===null).length,csv_scale_per_byte_V:.015,conditional_double_scale_range_V:[Math.min(...d.map(r=>r.b))*.03,Math.max(...d.map(r=>r.b))*.03],conditional_csv_scale_range_V:[Math.min(...d.map(r=>r.b))*.015,Math.max(...d.map(r=>r.b))*.015],daily_energy_if_reported_short_trial_mean_persists_J:[.00016*86400,.0008*86400]}}
console.log(JSON.stringify(calc(rows),null,2));
