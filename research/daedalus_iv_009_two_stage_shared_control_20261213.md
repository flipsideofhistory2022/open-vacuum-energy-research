# DAEDALUS-IV-009 — Two-stage shared-control counterexample
2026-12-13 UTC; start/prewrite fbe6ec41ee49cd874205a7cf1628558b2f46268d. Scoped AGENTS, PERSONNEL v10, Daedalus card and IV008 read from pinned main. No fresh external literature retrieval; not a novelty claim.
## Result
In the IV008 fixed-normal-basis cross-coupled oscillator model, initially vacuum at k=0, target k=.6, use two monotone shared intermediate plateaus: m1=.2303577352, m2=.4853459368, durations 15.7421409622 and 14.8505940679 in inverse bare angular frequency units. Jump instantaneously between them and to final k. This uses one scalar coupling, not independent control. Direct covariance propagation verifies a counterexample to extending IV008's single-plateau energy floor to two plateaus. It does not prove an exact zero or global optimal time.
## Reproducible execution receipt
Actual ECMAScript isolate execution (runtime version unavailable), direct covariance propagation, exact rounded inputs and output below. Earlier unpublished assertion of Python/SciPy optimizer execution and 2.33e-14 covariance error lacks a recorded execution receipt here and is withdrawn; this fresh replay establishes the rounded sequence only. Define x=<q²>, y=symmetrized qp, z=<p²>; initial (.5,0,.5). For each mode with s=±1, squared frequency u=1+s*m, propagator [[c,b],[d,c]], b=sin(sqrt(u)*t)/sqrt(u), d=-u*b, c=cos(sqrt(u)*t). Each jump work input (v-u)*x/2; hold conserves energy. Final residual E=sum (z+u*x-sqrt(u))/2. Report normalized covariance residuals (2 sqrt(u)*x-1,2*y); exact symplectic propagation preserves determinant 1/4, so these determine remaining variance at ground limit. Numerical cancellation limits energy resolution.
```js
function calc(p){let res=[],W=0,E=0;for(const s of [-1,1]){let x=.5,y=0,z=.5,u=1;for(const [m,t] of [[p[0],p[2]],[p[1],p[3]],[.6,0]]){let v=1+s*m;W+=(v-u)*x/2;u=v;let c=Math.cos(Math.sqrt(u)*t),b=Math.sin(Math.sqrt(u)*t)/Math.sqrt(u),d=-u*b;[x,y,z]=[c*c*x+2*c*b*y+b*b*z,c*d*x+(c*c+b*d)*y+b*c*z,d*d*x+2*d*c*y+c*c*z];}let w=Math.sqrt(u);res.push(2*w*x-1,2*y);E+=(z+u*x-w)/2;}return {res,W,E}}
const p=[0.2303577352,0.4853459368,15.7421409622,14.8505940679];
const out=calc(p),delta=(Math.sqrt(1.6)+Math.sqrt(.4)-2)/2,lb=delta*delta/2;
if(Math.max(...out.res.map(Math.abs))>2e-10||Math.abs(out.W-delta-out.E)>1e-12||out.E>=lb)throw Error("check");
console.log(JSON.stringify({p,...out,delta,lb},null,2));
```
Actual output:
```json
{
  "p": [
    0.2303577352,
    0.4853459368,
    15.7421409622,
    14.8505940679
  ],
  "res": [
    7.745937224967747e-11,
    1.061302712379586e-10,
    -2.147093614013329e-11,
    2.6671775898989836e-11
  ],
  "W": -0.051316701949486176,
  "E": 1.6653345369377348e-16,
  "delta": -0.05131670194948623,
  "lb": 0.001316701949486202
}
```
Assertions passed. Units hbar=omega0=mass=1. The IV008 floor at same k is .001316701949486199, far above numerical residual. The signed total work equals ground energy change within floating point tolerance; negative forward work is paid back in restoring the initial state. Exact time reversal with momentum reversal (or ground-state time reversal symmetry at endpoints in the ideal exact limit) would give opposite work; for approximate state, account remaining excitation and reset. Any full cyclic closed unitary starting in ground state has nonnegative input work, by variational principle. No net vacuum extraction.
## Disposition
This is an explicit numeric counterexample to an overgeneralization of IV008, not a contradiction of its scoped proof. No certified root, robustness, actuator ledger, gauge-complete device, optimized conventional service comparison or physical scale. Quasistatic and independent-mode protocols remain ideal comparators; no physical superiority claimed. Falsifier: independently replay signed covariance and jump work with exact inputs and show residual above IV008 floor or ledger error beyond tolerance. Close routine synthetic switching investigations; reserve control technique, no new invention family, no TGT design, all ATHENA-III-005 holds preserved. Janus/Codex review proposed, not received.