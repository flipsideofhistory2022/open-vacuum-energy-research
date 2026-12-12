// DAEDALUS-III-010; node models/daedalus_iii_010_regenerative_quantum_transduction_20261212.js
function run(){
 const h=6.62607015e-34,k=1.380649e-23;
 const sources=[{id:"Arnold2026_1D_CW",nu_o:192.81e12,nu_m:5.213e9,eta:.1066,pump_W:2e-6,B_Hz:3.22e6},{id:"Arnold2026_2D_CW",nu_o:197.75e12,nu_m:6.4607e9,eta:.0837,pump_W:2e-6,B_Hz:.229e6},{id:"HBAR2024_CW",nu_o:193e12,nu_m:3.48e9,eta:1.6e-5,pump_W:1e-3*10**2.1,B_Hz:25e6}];
 const target=100,aux=1,assert=(x,m)=>{if(!x)throw Error(m)};
 const results=sources.map(s=>{
  const d=s.nu_m/s.nu_o,K=(1-d)/d;
  const min_return=1-d,aux_r=1/(1+aux/(target*K));
  const row={...s,delta:d,pump_to_signal_event_energy_ratio:K,apparent_small_signal_optical_power_ratio:s.eta/d,minimum_return_for_positive_ideal_net:min_return,max_return_loss_ppm_positive:1e6*d,minimum_return_for_1W_at_100W:aux_r,max_return_loss_ppm_1W:1e6*(1-aux_r),minimum_recycled_pump_event_power_W_at_100W:target*K,photon_flux_for_100W:target/(h*s.nu_m),max_ideal_direct_matched_efficiency_beatable:s.eta,roundtrip_microwave_photon_efficiency_if_two_identical_ports:s.eta**2};
  const modes=[1,1-d/2,1-d,aux_r,s.eta].map(r=>({r,net_per_forward_microwave_energy:r-(1-r)*K,pump_makeup_W_at_100W_gross:target*(1-r)/r*K}));
  const baselines=[0,.01,.05,.1,.5,.9].map(b=>({eta_direct:b,strict_return_threshold:1-d*(1-b/s.eta),feasible:b<s.eta}));
  const thermal=[.01,4,300].map(T=>({T_K:T,ideal_one_mode_matched_band_power_W:h*s.nu_m/Math.expm1(h*s.nu_m/(k*T))*s.B_Hz}));
  assert(Math.abs((1-aux_r)/aux_r*target*K-aux)<1e-8,"aux boundary");
  assert(Math.abs(min_return-(1-min_return)*K)<1e-10,"zero net");
  return {...row,modes,baselines,thermal};
 });
 let checks=0,maxResidual=0,seed=1891;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return(seed+.5)/4294967296};
 for(let i=0;i<1000;i++){const d=.00001+.99998*rand(),f=rand(),r=rand(),A=rand(),out=f*r*d,pump=f*(1-r)*(1-d),unreturned=f*(1-r),unconverted=(1-f)*d,net=out-pump-A;
 const residual=Math.abs(d+pump-out-unreturned-unconverted);maxResidual=Math.max(maxResidual,residual);
 assert(residual<1e-12&&net<=d+1e-12,"full ledger");checks++}
 return{results,checks:{cases:checks,maxResidual,seed_initial:1891},target_W:target,aux_W:aux};
}
console.log(JSON.stringify(run(),null,2));
