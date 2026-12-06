// [key, visible label, default, min, max] or [key, label, options].
const num = (k, l, v, a, b) => [k, l, v, a, b],
  opt = (k, l, ...values) => [k, l, values];
const temp = num("T", "Temperature (K)", 298.15, 250, 375),
  count = num("n", "Electrons transferred", 1, 1, 8),
  area = num("A", "Area (cm²)", 0.196, 0.00001, 100),
  conc = num("C", "Bulk concentration (mM)", 1.2, 0.00001, 1000),
  diff = num("D", "Diffusivity (cm²/s)", 0.000019, 0.00000001, 0.001),
  eta = num("eta", "Overpotential (V)", 0.1, -0.5, 0.5),
  j0 = num("j0", "Exchange current (mA/cm²)", 0.01, 0.000001, 10),
  alpha = num("a", "Anodic transfer coefficient", 0.5, 0.01, 0.99);
const line = (lo, hi, fn, N = 65) =>
  Array.from({ length: N }, (_, i) => {
    let x = lo + ((hi - lo) * i) / (N - 1);
    return [x, fn(x)];
  });
const model = (id, title, question, eq, scope, fields, calc) => ({
  id,
  title,
  question,
  eq,
  scope,
  fields,
  calc,
});
const result = (label, value, unit, axes, points, note = "") => ({
  label,
  value,
  unit,
  axes,
  points,
  note,
});
const models = [
  model(
    "nernst",
    "Nernst equilibrium",
    "How far does a decade in activity shift a reversible potential?",
    "E = E° − (RT/nF) ln Q",
    "Use a dimensionless product/reactant activity quotient for the balanced reduction. Pure phases have unit activity.",
    [
      num("E", "Standard potential (V)", 0.4, -3, 3),
      num("Q", "Activity quotient", 10, 1e-10, 1e10),
      count,
      temp,
    ],
    (p) =>
      result(
        "Equilibrium potential",
        nernst(p.E, p.Q, p.n, p.T),
        "V",
        ["log₁₀ Q", "E (V)"],
        line(-5, 5, (x) => nernst(p.E, 10 ** x, p.n, p.T)),
      ),
  ),
  model(
    "reference",
    "Reference conversion",
    "How does the same potential read on the RHE scale?",
    "E(RHE) = E(ref) + Δref/SHE + ln(10) RT pH/F",
    "Enter the offset measured at the selected temperature. SHE uses zero offset. Junction potentials and hydrogen pressure affect calibration.",
    [
      num("E", "Input potential (V)", 0, -3, 3),
      num("off", "Reference offset vs SHE (V)", 0.21, -1, 1),
      num("ph", "pH", 1, -2, 16),
      temp,
      opt("dir", "Conversion", "Reference → RHE", "RHE → reference"),
    ],
    (p) => {
      let f = (x) =>
        p.dir.startsWith("RHE")
          ? p.E - ref(0, p.off, x, p.T)
          : ref(p.E, p.off, x, p.T);
      return result(
        "Converted potential",
        f(p.ph),
        "V",
        ["pH", "Potential (V)"],
        line(-1, 15, f),
      );
    },
  ),
  model(
    "kinetics",
    "Butler–Volmer kinetics",
    "Where does the reverse reaction matter?",
    "j = j₀ [exp(αFη/RT) − exp(−(1−α)Fη/RT)]",
    "One elementary electron, fixed surface activities, no concentration or ohmic losses. Positive current is oxidation.",
    [
      eta,
      j0,
      alpha,
      temp,
      opt(
        "view",
        "Plot",
        "Net current",
        "Anodic branch",
        "Cathodic branch",
        "Log magnitude",
      ),
    ],
    (p) => {
      let f = (x) => bv(x, p.j0, p.a, p.T),
        k = F / (R * p.T);
      let pts = line(-0.2, 0.2, (x) =>
        p.view === "Anodic branch"
          ? p.j0 * Math.exp(p.a * k * x)
          : p.view === "Cathodic branch"
            ? -p.j0 * Math.exp(-(1 - p.a) * k * x)
            : p.view === "Log magnitude"
              ? Math.log10(Math.abs(f(x)))
              : f(x),
      ).filter((v) => Number.isFinite(v[1]));
      return result(
        "Net current density",
        f(p.eta),
        "mA/cm²",
        [
          "η (V)",
          p.view === "Log magnitude" ? "log₁₀ |j / (mA/cm²)|" : "j (mA/cm²)",
        ],
        pts,
      );
    },
  ),
  model(
    "tafel",
    "Tafel curvature",
    "Why does a fitted slope depend on the current window?",
    "ηmeas = RT ln(jkin/j₀)/(αF) + j RΩ",
    "Anodic one-branch approximation. For a limiting density L, jkin = j/(1−j/L). Interpret only where jkin ≫ j₀. Area-specific resistance is used.",
    [
      j0,
      alpha,
      temp,
      num("lim", "Limiting density (mA/cm²)", 10, 0.01, 100),
      num("ru", "Area resistance (Ω cm²)", 5, 0, 500),
    ],
    (p) =>
      result(
        "Ideal asymptotic slope",
        (1000 * Math.LN10 * R * p.T) / (p.a * F),
        "mV/dec",
        ["log₁₀ j / (mA/cm²)", "Measured η (V)"],
        line(Math.log10(p.lim) - 3, Math.log10(0.98 * p.lim), (x) => {
          let j = 10 ** x;
          return (
            ((R * p.T) / (p.a * F)) * Math.log(j / (1 - j / p.lim) / p.j0) +
            (j * p.ru) / 1000
          );
        }),
      ),
  ),
  model(
    "screening",
    "Diffuse-layer screening",
    "How does salt concentration change a screening length?",
    "λD = [εRT/(2F²I)]½",
    "Dilute symmetric aqueous electrolyte. I in mol/m³ equals its numeric value in mM. Fixed relative permittivity 78.4. Exponential potential profile assumes weak potentials.",
    [num("c", "Ionic strength (mM)", 1, 0.001, 50)],
    (p) => {
      let d = debye(p.c, 298.15);
      return result(
        "Debye length",
        d,
        "nm",
        ["Distance (nm)", "Potential / surface potential"],
        line(0, 40, (x) => Math.exp(-x / d)),
      );
    },
  ),
  model(
    "cottrell",
    "Cottrell transient",
    "What happens when the diffusion layer grows?",
    "|I| = nFAC √(D/πt)",
    "Planar semi-infinite diffusion after a transport-limiting step. No charging, convection, migration or finite kinetics.",
    [num("t", "Time (s)", 1, 0.001, 100), area, conc, diff, count],
    (p) => {
      let f = (t) => cottrell(t, p.A, p.C, p.D, p.n);
      return result(
        "Current magnitude",
        f(p.t),
        "mA",
        ["Time (s)", "|I| (mA)"],
        line(p.t / 20, p.t * 3, f),
      );
    },
  ),
  model(
    "cv",
    "Reversible CV peak scaling",
    "How does scan rate change the peak current?",
    "|iₚ| = 0.4463 nFAC √(nFDv/RT)",
    "Analytical peak relation for a reversible soluble couple at a planar electrode. Equal diffusivities and sufficient switching excursion. This tool predicts peak metrics only.",
    [
      num("v", "Scan rate (V/s)", 0.1, 0.001, 10),
      area,
      conc,
      diff,
      count,
      temp,
    ],
    (p) =>
      result(
        "Peak magnitude",
        peak(p.v, p.A, p.C, p.D, p.n, p.T),
        "mA",
        ["Scan rate (V/s)", "|iₚ| (mA)"],
        line(0.001, p.v * 2, (v) => peak(v, p.A, p.C, p.D, p.n, p.T)),
        "Ideal separation ≈ " +
          ((2218 * R * p.T) / (p.n * F)).toFixed(1) +
          " mV.",
      ),
  ),
  model(
    "levich",
    "Rotating disk transport",
    "Can rotation distinguish a supply limit from kinetic control?",
    "|jL| = 0.62 nFD⅔ ν⁻¹⁄⁶ C √ω",
    "Smooth laminar disk, steady state, uniform reaction. Zero rpm means zero forced-convection term. A stationary electrode still supports diffusion.",
    [
      num("rpm", "Rotation (rpm)", 1600, 0, 6000),
      num("n", "Electrons transferred", 4, 1, 8),
      diff,
      num("nu", "Kinematic viscosity (cm²/s)", 0.01, 0.001, 0.1),
      conc,
      area,
      opt("view", "Horizontal axis", "rpm", "√ω"),
    ],
    (p) => {
      let f = (r) => levich(r, p.n, p.D, p.nu, p.C),
        j = f(p.rpm);
      return result(
        "Limiting density",
        j,
        "mA/cm²",
        [p.view === "rpm" ? "Rotation (rpm)" : "√ω (rad/s)½", "|jL| (mA/cm²)"],
        line(0, 3600, f).map(([x, y]) => [
          p.view === "rpm" ? x : Math.sqrt((x * Math.PI) / 30),
          y,
        ]),
        "Disk magnitude " +
          (j * p.A).toPrecision(4) +
          " mA." +
          (j
            ? " Effective diffusion thickness " +
              (((p.n * F * p.D * p.C * 0.001) / j) * 1e4).toPrecision(3) +
              " µm."
            : ""),
      );
    },
  ),
  model(
    "rrde",
    "Ring–disk selectivity",
    "What fraction of oxygen leaves the disk as peroxide?",
    "n = 4D/(D + R/N)    ·    peroxide % = 200(R/N)/(D + R/N)",
    "Background-corrected currents. Use the actual normalization area for each density. Quantitative ring oxidation, calibrated collection and only water/peroxide products are assumed.",
    [
      opt(
        "mode",
        "Input mode",
        "Currents",
        "Independent densities",
        "Disk density + ring current",
      ),
      num("disk", "Signed disk signal", -1, -1e6, 1e6),
      opt("du", "Disk unit (per cm² in density mode)", "mA", "µA", "A"),
      num("ad", "Disk normalization area (cm²)", 0.196, 0.00001, 100),
      num("ring", "Signed ring signal", 0.125, -1e6, 1e6),
      opt("ru", "Ring unit (per cm² in density mode)", "mA", "µA", "A"),
      num("ar", "Ring normalization area (cm²)", 0.11, 0.00001, 100),
      num("N", "Collection efficiency", 0.25, 0.00001, 100),
      opt("nuN", "Collection units", "Fraction", "Percent"),
    ],
    (p) => {
      let [d, r, N] = rrInputs(p),
        v = rrde(d, r, N);
      return result(
        "Apparent electron number",
        v.n,
        "e⁻/O₂",
        ["Collection fraction N", "Apparent n"],
        line(
          Math.max(0.000001, N * 0.8),
          Math.min(1, N * 1.2),
          (x) => rrde(d, r, x).n,
        ),
        "Apparent peroxide " +
          v.yield.toFixed(2) +
          "%. Reconstructed disk " +
          d.toPrecision(4) +
          " mA, ring " +
          r.toPrecision(4) +
          " mA." +
          (v.n < 2
            ? " Outside two-product bounds. Check areas, backgrounds, N and interfering ring reactions."
            : ""),
      );
    },
  ),
  model(
    "eis",
    "Impedance spectra",
    "Where does the interfacial relaxation appear?",
    "Z = Rₛ + Rct/(1 + iωRctCdl)",
    "Ideal, linear time-invariant lumped elements. Frequency increases through the data rows. Equivalent circuit agreement alone cannot establish a mechanism.",
    [
      opt("kind", "Circuit", "Rs + (R ∥ C)", "R ∥ C", "R", "C"),
      num("rs", "Series resistance (Ω)", 10, 0, 10000),
      num("r", "Resistance (Ω)", 100, 0.01, 1e6),
      num("c", "Capacitance (µF)", 10, 0.01, 1e6),
      num("f", "Probe frequency (Hz)", 100, 0.001, 1e6),
      opt("view", "Representation", "Nyquist", "Bode magnitude", "Bode phase"),
    ],
    (p) => {
      let z = (f) => impedance(f, p.rs, p.r, p.c, p.kind),
        pts = line(-2, 6, (x) => x).map(([x]) => {
          let [a, b] = z(10 ** x);
          return p.view === "Nyquist"
            ? [a, -b]
            : [
                x,
                p.view === "Bode phase"
                  ? (Math.atan2(b, a) * 180) / Math.PI
                  : Math.hypot(a, b),
              ];
        });
      return result(
        "Impedance magnitude at probe",
        Math.hypot(...z(p.f)),
        "Ω",
        p.view === "Nyquist"
          ? ["Re Z (Ω)", "−Im Z (Ω)"]
          : ["log₁₀ f / Hz", p.view === "Bode phase" ? "Phase (°)" : "|Z| (Ω)"],
        pts,
      );
    },
  ),
  model(
    "ir",
    "Signed iR correction",
    "Which direction does a cathodic trace move?",
    "Eint = Ereported − I Ru (1 − prior/100)",
    "Positive current is anodic. Prior is the percent already removed from the reported potential. Assumes a known constant Ru; dynamic feedback artifacts persist.",
    [
      num("E", "Reported E (V)", 0.8, -3, 3),
      num("I", "Signed current (mA)", -10, -500, 500),
      num("ru", "Uncompensated resistance (Ω)", 10, 0, 1000),
      num("prior", "Already corrected (%)", 0, 0, 150),
    ],
    (p) =>
      result(
        "Interfacial potential",
        ir(p.E, p.I, p.ru, p.prior),
        "V",
        ["Prior correction (%)", "Eint (V)"],
        line(0, 150, (x) => ir(p.E, p.I, p.ru, x)),
      ),
  ),
  model(
    "faraday",
    "Faradaic deposition",
    "How much metal can the passed charge account for?",
    "m = ε |I| t M/(nF)",
    "Constant deposition current and specified product current efficiency. Competing hydrogen evolution decreases metal yield.",
    [
      num("I", "Current magnitude (mA)", 10, 0, 1e5),
      num("t", "Duration (s)", 100, 1, 1e6),
      num("M", "Molar mass (g/mol)", 63.546, 1, 300),
      num("n", "Electrons per atom", 2, 1, 8),
      num("eff", "Current efficiency (%)", 90, 0, 100),
    ],
    (p) => {
      let f = (t) => mass((p.I * t) / 1000, p.M, p.n, p.eff) * 1000;
      return result(
        "Predicted product mass",
        f(p.t),
        "mg",
        ["Time (s)", "Mass (mg)"],
        line(0, 2 * p.t, f),
        "Passed charge " + ((p.t * p.I) / 1000).toPrecision(4) + " C.",
      );
    },
  ),
  model(
    "ecsa",
    "Electrochemical surface area",
    "Which area does a surface charge measure?",
    "AECSA = Qsurface / qref",
    "Illustrative charge density only. Establish a material-, electrolyte- and protocol-specific conversion and subtract background before integration.",
    [
      num("q", "Surface charge (mC)", 0.42, 0, 500),
      num("factor", "Reference density (mC/cm²)", 0.42, 0.001, 10),
      area,
    ],
    (p) =>
      result(
        "Accessible area",
        ecsa(p.q, p.factor),
        "cm²",
        ["Surface charge (mC)", "Area (cm²)"],
        line(0, Math.max(1, p.q * 2), (x) => ecsa(x, p.factor)),
        "Roughness factor " + (ecsa(p.q, p.factor) / p.A).toPrecision(4) + ".",
      ),
  ),
  model(
    "che",
    "ORR free energies",
    "Which proton–electron transfer becomes uphill first?",
    "G₀ = 0; G₄ = −4 × 1.229 + 4U (eV)",
    "Standard-state associative 4e reduction at 298 K. Adsorbate formation references: OH* from H₂O − ½H₂, O* from H₂O − H₂, OOH* from 2H₂O − 1½H₂, each on a bare site. Illustrative energies, no barriers.",
    [
      num("oh", "ΔG OH* (eV)", 1, -2, 4),
      num("o", "ΔG O* (eV)", 2, -2, 6),
      num("ooh", "ΔG OOH* (eV)", 4.2, 0, 7),
      num("U", "Potential vs RHE (V)", 0.8, -0.5, 2),
    ],
    (p) => {
      let g = che(p.oh, p.o, p.ooh, p.U);
      return result(
        "Largest step ΔG",
        Math.max(...g.slice(1).map((v, i) => v - g[i])),
        "eV",
        ["Step: O₂ → OOH* → O* → OH* → H₂O", "Relative G (eV)"],
        g.map((v, i) => [i, v]),
        "U shifts each one-electron reduction step by +U eV.",
      );
    },
  ),
];
const cvModel = models.find((m) => m.id === "cv");
cvModel.title = "Reversible cyclic voltammetry";
cvModel.fields.push(
  opt(
    "view",
    "Representation",
    "Cyclic voltammogram",
    "Potential waveform",
    "Peak scaling",
  ),
);
const peakModel = cvModel.calc;
cvModel.scope =
  "Reversible planar semi-infinite diffusion with equal D, initially equilibrated at +12 RT/nF relative to E½. One triangular sweep to −12 RT/nF and back. The Abel convolution integrates the Nernst surface boundary. Capacitive current, resistance and kinetic delays are omitted.";
cvModel.calc = (p) => {
  let base = peakModel(p);
  if (p.view === "Peak scaling") return base;
  let series = reversibleSweep(p.v, p.A, p.C, p.D, p.n, p.T);
  return {
    ...base,
    axes:
      p.view === "Potential waveform"
        ? ["Time (s)", "E − E½ (V)"]
        : ["E − E½ (V)", "Current (mA)"],
    points: series.map(([t, e, i]) =>
      p.view === "Potential waveform" ? [t, e] : [e, i],
    ),
    note:
      base.note +
      " Negative current is reduction; the return branch retains the forward diffusion history.",
  };
};
const refModel = models.find((m) => m.id === "reference");
const offsets = {
  SHE: 0,
  "Ag/AgCl · 3 M KCl": 0.21,
  "Ag/AgCl · saturated KCl": 0.197,
  "SCE · saturated KCl": 0.24,
};
refModel.fields.unshift(
  opt(
    "refkind",
    "Reference electrode",
    "Measured offset",
    ...Object.keys(offsets),
  ),
);
const customRef = refModel.calc;
refModel.calc = (p) => {
  let manual = p.refkind === "Measured offset";
  if (!manual && p.refkind !== "SHE" && Math.abs(p.T - 298.15) > 0.001)
    throw Error(
      "Tabulated reference offsets apply at 298.15 K. Select Measured offset for other temperatures.",
    );
  let r = customRef({ ...p, off: manual ? p.off : offsets[p.refkind] });
  r.note =
    "Offset used: " +
    (manual ? p.off : offsets[p.refkind]) +
    " V vs SHE. Nominal values exclude the liquid-junction contribution.";
  return r;
};
models.push(
  model(
    "peroxide-flux",
    "Peroxide production and escape",
    "Can secondary reduction hide a two-electron primary pathway?",
    "D/F A = 4r₁ + 2r₂ + 2r₃   ·   Jescape = r₂ − r₃ − r₄",
    "Steady primary oxygen flux. A chosen fraction of primary peroxide is reduced further; chemical loss removes a fraction of what remains. Regenerated oxygen leaves the model without recycling. Collection is quantitative after correcting for N.",
    [
      num("total", "Primary O₂ flux (nmol/cm²/s)", 10, 0.001, 1000),
      num("primary", "Primary O₂ entering 2e route (%)", 100, 0, 100),
      num("secondary", "Primary peroxide reduced further (%)", 50, 0, 100),
      num("loss", "Chemical loss of remaining peroxide (%)", 0, 0, 100),
      area,
    ],
    (p) => {
      let predict = (x) => peroxideFlux(p.total, p.primary, x, p.loss, p.A);
      let obs = (x) => {
        let f = predict(x);
        return rrde(-f.disk, f.ringEquivalent, 1);
      };
      let f = predict(p.secondary),
        o = obs(p.secondary);
      return result(
        "Escaping peroxide flux",
        f.escape,
        "nmol/cm²/s",
        ["Secondary HPRR fraction (%)", "Apparent peroxide (%)"],
        line(0, 100, (x) => obs(x).yield),
        "Disk magnitude " +
          f.disk.toPrecision(4) +
          " mA. Conventional RRDE inference: n = " +
          o.n.toFixed(3) +
          ", peroxide " +
          o.yield.toFixed(2) +
          "%. With chemical loss, inferred yield can differ from actual escape per incoming O₂.",
      );
    },
  ),
);
