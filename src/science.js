// Inputs use the units in the public parameter names and the model catalog.
// Common transport calculations use cm, seconds, mol/cm³, and amperes.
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
  if (rpm < 0) throw Error("Negative rotation speed.");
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
function rrde(disk, ring, N, floor = 1e-12) {
  if (disk > 0 || ring < 0)
    throw Error(
      "Expected cathodic disk ≤ 0 and anodic ring ≥ 0 after background correction.",
    );
  if (!(N > 0 && N <= 1))
    throw Error("Collection fraction must be above zero and at most one.");
  let D = -disk,
    r = ring / N;
  if (D + r <= floor)
    throw Error(
      "Undefined near zero signal. Compare both channels with measured blank noise.",
    );
  return { n: (4 * D) / (D + r), yield: (200 * r) / (D + r) };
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
