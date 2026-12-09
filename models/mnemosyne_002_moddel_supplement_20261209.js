// Manually read APS Fig S5 p6 landmark pixel coordinates
const px=[[412,811],[448,811],[477,817],[512,810],[548,801],[583,816],[618,812],[654,816],[689,817],[712,805]];
const p=px.map(([x,y])=>[(x-406.5)/70.6,(1033.5-y)/12.85]);
const dt=p.at(-1)[0]-p[0][0];let q=0;
for(let i=1;i<p.length;i++)q+=(p[i][0]-p[i-1][0])*3600*(p[i][1]+p[i-1][1])/2/1000;
const currents=p.map(a=>a[1]);console.log(JSON.stringify({p,dt,q_microC:q,mean_nA:q*1000/(dt*3600),min:Math.min(...currents),max:Math.max(...currents),illustrative_q_error_uC:.35*dt*3.6,voltage_error_nA_200ohm:10e-6/200*1e9,burden_17nA_1uV_pW:17e-9*1e-6*1e12,reference_60nA_voltage_uV:60e-9*200*1e6}));
