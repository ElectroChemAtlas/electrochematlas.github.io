import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const env = vm.createContext({});
for (const file of ["science", "models", "content", "field", "home", "library", "advanced", "render"])
  vm.runInContext(readFileSync("src/" + file + ".js", "utf8"), env);
const {
  F,
  R,
  nernst,
  ref,
  bv,
  cottrell,
  peak,
  reversibleSweep,
  levich,
  rrde,
  rrInputs,
  impedance,
  ir,
  mass,
  ecsa,
  diameter,
  debye,
  che,
  models,
  topics,
} = vm.runInContext(
  "({F,R,nernst,ref,bv,cottrell,peak,reversibleSweep,levich,rrde,rrInputs,impedance,ir,mass,ecsa,diameter,debye,che,models,topics})",
  env,
);
function near(actual, want, tol = 1e-8) {
  assert.ok(
    Math.abs(actual - want) <= tol,
    actual + " vs " + want + " tolerance " + tol,
  );
}
test("Nernst equilibrium, decade slope and domain", () => {
  near(nernst(0.4, 1, 1, 298), 0.4);
  near(nernst(0, 10, 2, 298.15), -0.02958, 1e-6);
  assert.throws(() => nernst(0, 0, 1, 298));
  assert.throws(() => nernst(0, 1, 1, 0));
  assert.throws(() => nernst(0, 1, 0.5, 298));
});
test("Reference conversion, temperature and round trip", () => {
  near(ref(0, 0.21, 1, 298.15), 0.26916, 1e-6);
  near(ref(0.4, 0.21, 7, 310) - ref(0, 0.21, 7, 310), 0.4);
  assert.ok(ref(0, 0, 7, 310) > ref(0, 0, 7, 298));
});
test("Elementary kinetics symmetry, scale and asymptote", () => {
  let f = (x) => bv(x, 0.1, 0.5, 298.15);
  near(f(0), 0);
  near(f(-0.09), -f(0.09));
  near(bv(0.1, 0.2, 0.5, 298.15), 2 * f(0.1));
  near(0.05 / Math.log10(f(0.45) / f(0.4)), 0.11832, 0.00002);
  assert.throws(() => bv(0.1, 1, 0, 298));
});
test("Cottrell units, scaling and domain", () => {
  let f = (t, A = 1, C = 1, n = 1) => cottrell(t, A, C, 1e-5, n);
  near(f(1), 0.17214, 0.00005);
  near(f(4), f(1) / 2);
  near(f(1, 2), 2 * f(1));
  near(f(1, 1, 2), 2 * f(1));
  near(f(1, 1, 1, 2), 2 * f(1));
  assert.throws(() => f(0));
});
test("Reversible CV analytical peak and numerical refinement", () => {
  let p = peak(0.1, 0.196, 1.2, 0.000019, 1, 298.15);
  near(peak(0.4, 0.196, 1.2, 0.000019, 1, 298.15), 2 * p);
  let errs = [];
  for (let steps of [200, 400, 800]) {
    let rows = reversibleSweep(0.1, 0.196, 1.2, 0.000019, 1, 298.15, steps),
      c = rows.reduce((a, b) => (a[2] < b[2] ? a : b)),
      a = rows.reduce((a, b) => (a[2] > b[2] ? a : b));
    errs.push(Math.abs(-c[2] - p));
    near(a[1] - c[1], (2.218 * R * 298.15) / F, 0.003);
    assert.ok(c[2] < 0 && a[2] > 0);
    near(-c[2] / p, 1, 0.002);
    // Independent analytical inventory from the half-space Dirichlet solution:
    // Γ(T)=C√(D/π) ∫[θ(s)−θ(0)]/√(T−s) ds.
    let end = rows.at(-1)[0],
      initial = 1 / (1 + Math.exp((rows[0][1] * F) / (R * 298.15))),
      inventory = 0,
      charge = 0;
    for (let i = 1; i < rows.length; i++) {
      let [t, e, I] = rows[i],
        [t0, e0, I0] = rows[i - 1];
      let th =
        1 / (1 + Math.exp(((e + e0) * 0.5 * F) / (R * 298.15))) - initial;
      inventory += 2 * th * (Math.sqrt(end - t0) - Math.sqrt(end - t));
      charge += (I + I0) * 0.5 * (t - t0);
    }
    near(
      -charge,
      inventory * 0.196 * F * 1.2e-3 * Math.sqrt(0.000019 / Math.PI),
      0.0004,
    );
  }
  assert.ok(errs[2] < errs[1] && errs[1] < errs[0]);
});
test("Levich benchmark from SI and hydrodynamic scaling", () => {
  let f = (r, n = 4) => levich(r, n, 1.9e-5, 0.01, 1.2);
  let SI =
    0.62 *
    4 *
    F *
    1.9e-9 ** (2 / 3) *
    1e-6 ** (-1 / 6) *
    1.2 *
    Math.sqrt((1600 * Math.PI) / 30);
  near(f(1600), SI * 0.1);
  near(f(1600) * 0.196, 1.11753, 0.00002);
  near(f(1600), 2 * f(400));
  near(f(1600, 2), f(1600) / 2);
  near(f(0), 0);
});
test("RRDE endpoints, intermediate, raw excess and invalid signs", () => {
  for (const [r, n, y] of [
    [0, 4, 0],
    [0.125, 8 / 3, 200 / 3],
    [0.25, 2, 100],
    [0.5, 4 / 3, 400 / 3],
  ]) {
    let a = rrde(-1, r, 0.25);
    near(a.n, n);
    near(a.yield, y);
    near(rrde(-7, 7 * r, 0.25).n, n);
  }
  for (let args of [
    [0, 0, 0.25],
    [-1, -1, 0.25],
    [1, 1, 0.25],
    [-1, 1, 0],
    [-1, 1, 1.1],
  ])
    assert.throws(() => rrde(...args));
});
test("RRDE original areas, independent units, mixed mode and percentages", () => {
  let p = {
    mode: "Independent densities",
    du: "mA",
    ru: "µA",
    disk: -3,
    ring: 1000,
    ad: 0.196,
    ar: 0.11,
    N: 25,
    nuN: "Percent",
  };
  let a = rrde(...rrInputs(p));
  near(a.n, 2.28794, 0.00001);
  near(a.yield, 85.603, 0.001);
  near(rrde(-3, 1, 0.25).n, 12 / 7);
  near(
    rrde(
      ...rrInputs({
        ...p,
        mode: "Disk density + ring current",
        ru: "A",
        ring: 0.00011,
      }),
    ).n,
    a.n,
  );
});
test("Ideal impedance sign, endpoints, vertex and phase", () => {
  const f = 1 / (2 * Math.PI * 100 * 0.00001);
  let calc = (fr, k) => impedance(fr, 10, 100, 10, k);
  near(calc(40, "R")[0], 100);
  near(calc(40, "R")[1], 0);
  near(calc(f, "C")[1], -100);
  near(calc(f, "C")[0], 0);
  let [a, b] = calc(f, "Rs + (R ∥ C)");
  near(a, 60);
  near(b, -50);
  near(Math.atan2(...calc(f, "R ∥ C").reverse()), -Math.PI / 4);
  near(calc(1e9, "Rs + (R ∥ C)")[0], 10, 1e-6);
  near(calc(1e-6, "Rs + (R ∥ C)")[0], 110);
  assert.throws(() => calc(0, "C"));
});
test("Signed resistance and prior correction", () => {
  near(ir(0.8, -10, 10, 0), 0.9);
  near(ir(0.8, 10, 10, 0), 0.7);
  near(ir(0.8, -10, 10, 50), 0.85);
  near(ir(0.8, -10, 10, 100), 0.8);
});
test("Faraday efficiency and ECSA dimensions", () => {
  near(mass(2 * F, 63.546, 2, 100), 63.546);
  near(mass(2 * F, 63.546, 2, 50), 31.773);
  near(ecsa(0.42, 0.42), 1);
  near(diameter(1e-7, 1), 6);
  assert.throws(() => ecsa(1, 0));
});
test("Screening concentration law and water benchmark", () => {
  near(debye(1, 298.15), 9.61, 0.03);
  near(debye(10, 298.15) * Math.sqrt(10), debye(1, 298.15));
});
test("CHE overall energy, equilibrium and four reduction-step signs", () => {
  let f = (u) => che(0.9, 2, 4.2, u),
    a = f(0.4),
    b = f(0.6);
  for (let i = 1; i < 5; i++) near(b[i] - b[i - 1] - (a[i] - a[i - 1]), 0.2);
  near(f(1.229)[4], 0);
  near(f(0)[4], -4.916);
});
test("Catalog crosslinks and model defaults", () => {
  let ids = new Set(topics.map((t) => t.id)),
    tools = new Set(models.map((m) => m.id));
  assert.equal(ids.size, topics.length);
  for (let t of topics) {
    for (let id of t.related) assert.ok(ids.has(id));
    if (t.tool) assert.ok(tools.has(t.tool));
  }
  for (let m of models) {
    let p = Object.fromEntries(
      m.fields.map(([k, , v]) => [k, Array.isArray(v) ? v[0] : v]),
    );
    let r = m.calc(p);
    assert.ok(Number.isFinite(r.value));
    assert.ok(r.points.every((row) => row.every(Number.isFinite)));
  }
});
test("Peroxide branching, conservation and independently detected product", () => {
  const flux = vm.runInContext("peroxideFlux", env);
  let half = flux(100, 100, 50, 0, 1);
  near(half.escape, 50);
  near(rrde(-half.disk, half.ringEquivalent, 1).n, 3);
  for (let primary of [0, 50, 100])
    for (let secondary of [0, 50, 100])
      for (let loss of [0, 50, 100]) {
        let r = flux(100, primary, secondary, loss, 1);
        near(r.r1 + r.r2, 100);
        near(r.r3 + r.r4 + r.escape, r.r2);
        assert.ok(r.escape >= 0);
      }
  assert.throws(() => flux(1, 110, 0, 0, 1));
});

test("Core scientific domain guards and zero-absorber limit",()=>{
 const {beer,langmuir}=vm.runInContext("({beer,langmuir})",env);
 near(beer(1000,.0002,1),.2);near(beer(1000,0,1),0);near(beer(0,1,1),0);
 assert.throws(()=>beer(1000,-1,1));assert.throws(()=>beer(1000,1,0));
 near(langmuir(1e200,1e200),1);assert.throws(()=>levich(NaN,4,1e-5,.01,1));
 for(const a of [[NaN,1,.25],[-1,Infinity,.25],[-1,1,.25,NaN],[-1,1,.25,-1],[-1e308,1e308,.25]])assert.throws(()=>rrde(...a));
 const ratio=rrde(-1e307,2.5e306,.25);near(ratio.n,2);near(ratio.yield,100);
});

test("Ideal SHE/RHE water boundaries and CHE forward/reverse thermodynamic consistency",()=>{
 const {waterWindow,oerCHE,herCHE}=vm.runInContext("({waterWindow,oerCHE,herCHE})",env);
 for(const pH of [0,7,14]){const [h,o]=waterWindow(pH,298.15);near(ref(h,0,pH,298.15),0);near(ref(o,0,pH,298.15),1.229);}
 assert.throws(()=>waterWindow(7,310),/298.15/);
 for(const u of [0,.5,1.229,2]){const red=che(1,2.6,4.2,u),ox=oerCHE(1,2.6,4.2,u);for(let i=0;i<5;i++)near(red[i],ox[4-i]-ox[4]);}
 const g=herCHE(.2,-.2);near(g[1],0);near(g[2],-.4);
});
