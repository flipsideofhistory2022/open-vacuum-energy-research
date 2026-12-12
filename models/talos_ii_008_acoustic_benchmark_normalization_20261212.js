function experiment(){
const t=Date.now();let checks=0;const ck=(v,m)=>{checks++;if(!v)throw Error(m)};
const raw=[[44,2,217,27.2,200,.034],[11,6.3,5545,429,3027.6,.036],[45,2,146,2.2,1160,.000046],[46,63.24,2100,49,21.2,.00057],[47,2,1324,7.5,735,.0025],[4,2,183,7.3,251,.0072],[48,9,199,12700,840,.185],["new",2,360,250,108,.5775]];
const rows=raw.map(([ref,p,f,uW,cm3,printed])=>{const density=uW/cm3,norm=density/p**2;ck(Math.abs(norm*cm3*p*p-uW)<1e-8,"normalize");return {ref,p_Pa:p,frequency_Hz:f,power_uW:uW,volume_cm3:cm3,printed_normalized:printed,recomputed_normalized:norm,printed_over_recomputed:printed/norm,large_mismatch_factor_gt_2:Math.max(printed/norm,norm/printed)>2}});
ck(rows.filter(x=>x.large_mismatch_factor_gt_2).map(x=>x.ref).join(",")==="11,45","table discrepancy");
const pressure=spl=>20e-6*10**(spl/20),p100=pressure(100),p110=pressure(110);
ck(Math.abs(p100-2)<1e-12,"SPL");ck(Math.abs(p110**2-40)<1e-10,"SPL 110");
const newNorm=250/(108*p100**2),oldNorm=12697/(840*p110**2);const pOldPeak=Math.sqrt(2)*p110;
const comparison={new_norm_uW_Pa2_cm3:newNorm,old_norm_if_110dB_rms_uW_Pa2_cm3:oldNorm,new_to_old_if_common_rms:newNorm/oldNorm,new_to_old_printed: .5775/.185,old_peak_pressure_if_sine_Pa:pOldPeak,old_reported_pressure_Pa:9,conditional_not_matched_experiment:true};
const target=100,unitW=250e-6,N=Math.ceil(target/unitW),rho=1.2,c=343,I=p100**2/(rho*c),area=target/I;
ck(N===400000,"replication");ck(Math.abs(N*unitW-target)<1e-10,"target");ck(Math.abs(I*area-target)<1e-10,"plane wave");ck(Math.abs(100*unitW-.025)<1e-12,"author array");
const scale={reported_peak_W:unitW,ideal_linear_units:N,sum_reported_device_volume_m3:N*108e-6,per_unit_operating_electricity_cap_W:1/N,ideal_100unit_peak_W:100*unitW,assumed_air_rho_kg_m3:rho,assumed_sound_speed_m_s:c,progressive_plane_wave_intensity_W_m2:I,min_independent_intercepted_wavefront_area_m2_at_100dB:area,unit_effective_capture_area_m2_at_ideal_conversion:unitW/I,not_geometric_area:true};
const Vpp=5.5,vrms=Vpp/(2*Math.sqrt(2)),r=vrms**2/unitW;ck(Math.abs(vrms**2/r-unitW)<1e-12,"power identity");
return {status:"PASS",environment:"ECMAScript isolate",runtime_ms:Date.now()-t,checks,rows,comparison,scale,waveform_diagnostic:{Vpp,conditional_sinusoidal_Vrms:vrms,implied_resistive_load_ohm_if_same_state:r,if_Vpp_misused_as_RMS_implied_load_ohm:Vpp**2/unitW,ratio:8,actual_load_unverified:true},physical_decision:"HOLD; no matched damping service, incident active power, actual duty or electrical wall ledger"};
}
console.log(JSON.stringify(experiment(),null,2));
