// Inputs use the units in the public parameter names and the model catalog.
// Common transport calculations use cm, seconds, mol/cm³, and amperes.
const ATLAS_VERSION = "0.7.1";
const F = 96485.33212,
  R = 8.314462618;
function positive(x, label) {
  if (!Number.isFinite(x) || x <= 0) throw Error(label + " must be positive.");
  return x;
}
function electrons(n) {
  if (!Number.isInteger(n) || n < 1)
    throw Error("Use a positive integer electron count.");
  return n;
}
function nernst(E, Q, n, T) {
  return (
    E -
    ((R * positive(T, "Temperature")) / (electrons(n) * F)) *
      Math.log(positive(Q, "Activity quotient"))
  );
}
function ref(E, offset, pH, T) {
  return E + offset + ((Math.LN10 * R * positive(T, "Temperature")) / F) * pH;
}
function bv(eta, j0, a, T) {
  if (!(a > 0 && a < 1))
    throw Error("Transfer coefficient must lie between 0 and 1.");
  let x = (F * eta) / (R * positive(T, "Temperature"));
  return (
    positive(j0, "Exchange current density") *
    (Math.expm1(a * x) - Math.expm1(-(1 - a) * x))
  );
}
function cottrell(t, A, C, D, n) {
  return (
    electrons(n) *
    F *
    positive(A, "Area") *
    positive(C, "Concentration") *
    1e-6 *
    Math.sqrt(positive(D, "Diffusivity") / (Math.PI * positive(t, "Time"))) *
    1000
  );
}
function peak(v, A, C, D, n, T) {
  return (
    0.4463 *
    electrons(n) *
    F *
    positive(A, "Area") *
    positive(C, "Concentration") *
    1e-6 *
    Math.sqrt(
      (n * F * positive(v, "Scan rate") * positive(D, "Diffusivity")) /
        (R * positive(T, "Temperature")),
    ) *
    1000
  );
}
function levich(rpm, n, D, nu, C) {
  if (!Number.isFinite(rpm)||rpm < 0) throw Error("Rotation speed must be finite and nonnegative.");
  return (
    0.62 *
    electrons(n) *
    F *
    positive(D, "Diffusivity") ** (2 / 3) *
    positive(nu, "Viscosity") ** (-1 / 6) *
    positive(C, "Concentration") *
    1e-3 *
    Math.sqrt((2 * Math.PI * rpm) / 60)
  );
}
// Absolute numerical denominator guard in mA; not an instrument detection limit.
const RRDE_NUMERICAL_FLOOR_MA = 1e-12;
function rrde(disk, ring, N, floor = RRDE_NUMERICAL_FLOOR_MA) {
  if (![disk,ring,N,floor].every(Number.isFinite)||floor<0) throw Error("Require finite RRDE currents, collection fraction and nonnegative numerical floor.");
  if (disk > 0 || ring < 0)
    throw Error(
      "Expected cathodic disk ≤ 0 and anodic ring ≥ 0 after background correction.",
    );
  if (!(N > 0 && N <= 1))
    throw Error("Collection fraction must be above zero and at most one.");
  let D = -disk,
    r = ring / N;
  if (!Number.isFinite(D+r)) throw Error("RRDE denominator overflow; check units and collection fraction.");
  if (D + r <= floor)
    throw Error(
      "Undefined near zero signal. Compare both channels with measured blank noise.",
    );
  return { n: 4 * (D / (D + r)), yield: 200 * (r / (D + r)) };
}
function rrInputs(p) {
  const scale = (u) => ({ A: 1000, mA: 1, µA: 0.001 })[u];
  return [
    p.disk * scale(p.du) * (p.mode === "Currents" ? 1 : p.ad),
    p.ring * scale(p.ru) * (p.mode === "Independent densities" ? p.ar : 1),
    p.N / (p.nuN === "Percent" ? 100 : 1),
  ];
}
function impedance(f, rs, r, c, kind) {
  let w = 2 * Math.PI * positive(f, "Frequency"),
    C = positive(c, "Capacitance") * 1e-6,
    k = w * positive(r, "Resistance") * C;
  if (kind === "R") return [r, 0];
  if (kind === "C") return [0, -1 / (w * C)];
  return [
    (kind === "R ∥ C" ? 0 : rs) + r / (1 + k * k),
    (-r * k) / (1 + k * k),
  ];
}
function ir(E, I, ru, prior) {
  return E - I * 0.001 * ru * (1 - prior / 100);
}
function mass(q, M, n, eff) {
  return (((q * M) / (electrons(n) * F)) * eff) / 100;
}
function ecsa(q, factor) {
  return q / positive(factor, "Surface charge density");
}
function diameter(volume, area) {
  return ((6 * volume) / positive(area, "Area")) * 1e7;
}
function debye(c, T) {
  return (
    Math.sqrt(
      (78.4 * 8.8541878128e-12 * R * positive(T, "Temperature")) /
        (2 * F * F * positive(c, "Ionic strength")),
    ) * 1e9
  );
}
function che(oh, o, ooh, U) {
  return [
    0,
    ooh - 4 * 1.229 + U,
    o - 4 * 1.229 + 2 * U,
    oh - 4 * 1.229 + 3 * U,
    -4 * 1.229 + 4 * U,
  ];
}
// Planar, semi-infinite, reversible Ox + ne ⇌ Red with equal diffusivities.
// The Abel integral of dθ/dt gives the surface flux. Over each time bin
// the Nernst boundary fraction is linearly interpolated and integrated exactly.
function reversibleSweep(v, A, C, D, n, T, halfSteps = 400) {
  const thermal = (R * T) / (electrons(n) * F),
    span = 24 * thermal,
    dt = span / (v * halfSteps);
  const steps = halfSteps * 2,
    theta = (E) => 1 / (1 + Math.exp(E / thermal)),
    weights = Array.from(
      { length: steps },
      (_, i) => 2 / (Math.sqrt(i + 1) + Math.sqrt(i)),
    );
  let prev = theta(span / 2),
    changes = [],
    series = [[0, span / 2, 0]];
  const scale = -n * F * A * C * 1e-3 * Math.sqrt(D / (Math.PI * dt));
  for (let i = 1; i <= steps; i++) {
    let E = span * (Math.abs(1 - i / halfSteps) - 0.5),
      next = theta(E);
    changes.push(next - prev);
    prev = next;
    let sum = 0;
    for (let j = 0; j < i; j++) sum += changes[j] * weights[i - 1 - j];
    series.push([i * dt, E, scale * sum]);
  }
  return series;
}

// Fluxes are nmol/(cm² s) and F converts mol of electrons to coulombs.
function peroxideFlux(total, primaryPct, secondaryPct, lossPct, areaCm2) {
  positive(total, "Oxygen flux");
  positive(areaCm2, "Area");
  for (const fraction of [primaryPct, secondaryPct, lossPct]) {
    if (!(fraction >= 0 && fraction <= 100))
      throw Error("Fractions must lie between 0 and 100%.");
  }
  const r2 = (total * primaryPct) / 100;
  const r1 = total - r2;
  const r3 = (r2 * secondaryPct) / 100;
  const r4 = ((r2 - r3) * lossPct) / 100;
  const escape = r2 - r3 - r4;
  const factor = F * areaCm2 * 1e-6;
  return {
    disk: factor * (4 * r1 + 2 * r2 + 2 * r3),
    ringEquivalent: factor * 2 * escape,
    escape,
    r1,
    r2,
    r3,
    r4,
  };
}


// Additional teaching models. Unit conventions are explicit in public labels.
function fraction01(x, name) {
  if (!Number.isFinite(x) || x < 0 || x > 1) throw Error(name + " must be between 0 and 1.");
  return x;
}
function langmuir(K, a) {
  positive(K,"Equilibrium constant");
  if (!Number.isFinite(a) || a < 0) throw Error("Activity must be nonnegative.");
  const x = K*a;
  return x===Infinity?1:x/(1+x);
}
function waterWindow(pH,T) {
  const shift = Math.LN10*R*positive(T,"Temperature")*pH/F;
  if(Math.abs(T-298.15)>1e-6)throw Error("Water equilibrium window uses the 298.15 K standard-state potential only.");
  return [-shift,1.229-shift];
}
function microdisk(n,D,C,rMicron) {
  return 4*electrons(n)*F*positive(D,"Diffusivity")*positive(C,"Concentration")*1e-6*positive(rMicron,"Radius")*1e-4*1e6;
}
function erfApprox(x) {
  // Abramowitz-Stegun 7.1.26; absolute error < 1.5e-7.
  const a=Math.abs(x),t=1/(1+0.3275911*a);
  return Math.sign(x)*(1-(((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t)*Math.exp(-a*a));
}
function diffusionFraction(xMicron,D,t) {
  if (!Number.isFinite(xMicron)||xMicron<0) throw Error("Distance must be nonnegative.");
  return erfApprox(xMicron*1e-4/(2*Math.sqrt(positive(D,"Diffusivity")*positive(t,"Time"))));
}
function capCurrent(Cmicro,v) {
  return positive(Cmicro,"Capacitance")*v/1000; // µF/cm² * V/s -> mA/cm²
}
function productMoles(q,n,eff) {
  if (!Number.isFinite(q) || q<0) throw Error("Use nonnegative charge magnitude.");
  return q*fraction01(eff,"Efficiency")/(electrons(n)*F);
}
function faradaicPercent(q,n,moles) {
  if (!Number.isFinite(moles)||moles<0) throw Error("Product amount must be nonnegative.");
  return 100*electrons(n)*F*moles/positive(q,"Charge magnitude");
}
function oerCHE(oh,o,ooh,U) {
  return [0,oh-U,o-2*U,ooh-3*U,4*1.229-4*U];
}
function herCHE(h,U) { return [0,h+U,2*U]; }
function batteryTime(cap,current) {return positive(cap,"Capacity")/positive(current,"Current");}
function beer(epsilon,c,l) {
  if(!Number.isFinite(epsilon)||epsilon<0||!Number.isFinite(c)||c<0)throw Error("Absorptivity and concentration must be finite and nonnegative.");
  return epsilon*c*positive(l,"Path length");
}
function atrDepth(wavelength,n1,n2,angle) {
  positive(wavelength,"Wavelength");positive(n1,"Prism index");positive(n2,"Sample index");
  const x=Math.sin(angle*Math.PI/180)**2-(n2/n1)**2;
  if (!(n1>n2 && angle>0 && angle<90 && x>0)) throw Error("Total internal reflection requires n₁ > n₂ and angle above the critical angle.");
  return wavelength/(2*Math.PI*n1*Math.sqrt(x));
}
function ratioUncertainty(a,b,sa,sb) {
  positive(a,"Numerator");positive(b,"Denominator");
  if (!(sa>=0&&sb>=0)) throw Error("Uncertainties must be nonnegative.");
  return (a/b)*Math.hypot(sa/a,sb/b);
}
function adsorptionRC(Rohm,Cmicro,t) {
  return Math.exp(-Math.max(0,t)/(positive(Rohm,"Resistance")*positive(Cmicro,"Capacitance")*1e-6));
}

function gcsCap(c,T,psi,compact){const eps=78.4*8.8541878128e-12,d=debye(c,T)*1e-9;const diffuse=eps/d*Math.cosh(F*psi/(2*R*T))*100;return 1/(1/diffuse+1/positive(compact,"Compact capacitance"));}
function klCurrent(jk,jl){return 1/(1/positive(jk,"Kinetic current")+1/positive(jl,"Limiting current"));}
function cpeImpedance(f,rs,r,q,a){const w=2*Math.PI*positive(f,"Frequency"),p=positive(q,"CPE coefficient")*w**a;if(!(a>0&&a<=1)||rs<0)throw Error("Invalid circuit parameter");const x=1/positive(r,"Resistance")+p*Math.cos(a*Math.PI/2),y=p*Math.sin(a*Math.PI/2),d=x*x+y*y;return [rs+x/d,-y/d];}
function warburgImpedance(f,rs,sigma){const x=positive(sigma,"Warburg coefficient")/Math.sqrt(2*Math.PI*positive(f,"Frequency"));if(rs<0)throw Error("Invalid resistance");return [rs+x,-x];}
function xpsBinding(hv,ke,phi){const b=hv-ke-phi;if(!(hv>0&&ke>=0&&phi>=0&&b>=0))throw Error("Check the energy reference and values");return b;}
function braggSpacing(lambda,twoTheta,n){if(!(twoTheta>0&&twoTheta<180))throw Error("2θ must be between 0 and 180 degrees");return electrons(n)*positive(lambda,"Wavelength")/(2*Math.sin(twoTheta*Math.PI/360));}
function sauerbrey(df,n,cf){return -positive(cf,"Mass sensitivity")*df/electrons(n);}
