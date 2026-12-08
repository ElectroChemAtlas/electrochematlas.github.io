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
        line(-10, 10, (x) => nernst(p.E, 10 ** x, p.n, p.T)),
      ),
  ),
  model(
    "reference",
    "Reference conversion",
    "How does the same potential read on the RHE scale?",
    "E(RHE) = E(ref) + Δref/SHE + ln(10) RT pH/F",
    "Enter the offset measured at the selected temperature. SHE uses zero offset. The ideal RHE conversion assumes unit hydrogen fugacity and the stated hydrogen-ion activity; junction potentials and nonstandard hydrogen fugacity require separate correction.",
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
        line(-2, 16, f),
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
      const extent=Math.max(0.2,Math.abs(p.eta));
      let pts = line(-extent, extent, (x) =>
        p.view === "Anodic branch"
          ? p.j0 * Math.exp(p.a * k * x)
          : p.view === "Cathodic branch"
            ? -p.j0 * Math.exp(-(1 - p.a) * k * x)
            : p.view === "Log magnitude"
              ? Math.log10(Math.abs(f(x)))
              : f(x),
      ).filter((v) => Number.isFinite(v[1]));
      return {...result(
        "Net current density",
        f(p.eta),
        "mA/cm²",
        [
          "η (V)",
          p.view === "Log magnitude" ? "log₁₀ |j / (mA/cm²)|" : "j (mA/cm²)",
        ],
        pts,
        p.view === "Log magnitude" ? "At η = 0 the net current is zero and its logarithm is undefined; separate samples are shown without connecting across equilibrium." : "",
      ),scatter:p.view === "Log magnitude"};
    },
  ),
  model(
    "tafel",
    "Tafel curvature",
    "Why does a fitted slope depend on the current window?",
    "ηmeas = RT ln(jkin/j₀)/(αF) + j RΩ",
    "Anodic one-branch approximation. For a limiting density L, jkin = j/(1−j/L). Interpret only where jkin ≫ j₀. Area-specific resistance is used. Convert current density from mA/cm² to A/cm² before evaluating the jRΩ term.",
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
        line(0, Math.max(3600,p.rpm), f).map(([x, y]) => [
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
      num("diskThreshold", "Minimum disk magnitude from blank noise (mA; 0 = not set)", 0, 0, 1e6),
    ],
    (p) => {
      let [d, r, N] = rrInputs(p),
        v = rrde(d, r, N);
      const uninterpretable = -d <= RRDE_NUMERICAL_FLOOR_MA || (p.diskThreshold>0 && -d<p.diskThreshold) || v.n<2 || v.n>4;
      const prediction = result(
        "Apparent electron number",
        v.n,
        "e⁻/O₂",
        ["Collection fraction N", "Apparent n"],
        line(
          N * 0.8,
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
            : "") + (uninterpretable ? " Diagnostic arithmetic only; the two-product selectivity inference is not interpretable." : "") + " Numerical denominator guard: 10⁻¹² mA (not a detection limit). " + (p.diskThreshold>0?"User-specified disk threshold: "+p.diskThreshold+" mA.":"No blank-noise threshold specified."),
      );
      return {...prediction, uninterpretable, ...(uninterpretable?{label:"Selectivity — not interpretable",note:"Raw diagnostic ratios: n = "+v.n.toFixed(4)+"; 200(R/N)/(D+R/N) = "+v.yield.toFixed(2)+"%. "+prediction.note.replace(/^Apparent peroxide [0-9.]+%\. /,"")}:{})};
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
        grid = line(-2, 6, (x) => 10 ** x),
        complex = grid.map(([,f])=>[f,...z(f)]),
        pts = complex.map(([f,a,b],i) => {
          const x=grid[i][0];
          return p.view === "Nyquist"
            ? [a, -b]
            : [
                x,
                p.view === "Bode phase"
                  ? (Math.atan2(b, a) * 180) / Math.PI
                  : Math.hypot(a, b),
              ];
        });
      return {...result(
        "Impedance magnitude at probe",
        Math.hypot(...z(p.f)),
        "Ω",
        p.view === "Nyquist"
          ? ["Re Z (Ω)", "−Im Z (Ω)"]
          : ["log₁₀ f / Hz", p.view === "Bode phase" ? "Phase (°)" : "|Z| (Ω)"],
        pts,
        "Frequency increases through the numerical rows. Export includes frequency and signed complex impedance for every plotted sample.",
      ),exportColumns:["frequency_Hz","real_ohm","imag_ohm"],exportRows:complex};
    },
  ),
  model(
    "ir",
    "Signed iR correction",
    "Which direction does a cathodic trace move?",
    "Eint = Ereported − I Ru (1 − prior/100)",
    "Positive current is anodic. Prior is the percent already removed from the reported potential. Assumes a known constant Ru; dynamic feedback artifacts persist. Values above 100% illustrate prior overcompensation, not a recommended setting.",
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


models.push(
  model("langmuir","Langmuir adsorption","How does site occupancy depend on activity and affinity?","θ = Ka/(1 + Ka)","Independent equivalent sites, one adsorbate per site, ideal activity, no lateral interactions. K is dimensionless for dimensionless activity.",[num("K","Equilibrium constant K",10,0.001,1000),num("a","Activity",0.1,0,10)],p=>result("Occupied sites",100*langmuir(p.K,p.a),"%",["Activity","Coverage (%)"],line(0,Math.max(1,p.a*1.2),x=>100*langmuir(p.K,x)),"Half occupancy at a = 1/K; no statement about reaction rate.")),
  model("water-window","Water equilibrium window","How do hydrogen and oxygen equilibrium potentials shift with pH?","E(H₂/H⁺) = −2.303RT pH/F; E(O₂/H₂O) = 1.229 V + E(H₂/H⁺)","Unit water activity and standard H₂/O₂ fugacities, 298.15 K. Only thermodynamic lines, not kinetic decomposition limits.",[num("pH","Bulk pH",7,0,14),opt("couple","Displayed boundary","Hydrogen","Oxygen")],p=>{const i=p.couple==="Hydrogen"?0:1;return result("Equilibrium potential vs SHE",waterWindow(p.pH,298.15)[i],"V",["pH","E vs SHE (V)"],line(0,14,x=>waterWindow(x,298.15)[i]),"On the ideal RHE scale these boundaries are 0 and 1.229 V. Water window width is 1.229 V.");}),
  model("microdisk","Steady-state microdisk","How does radial transport change limiting current with disk radius?","Ilim = 4nFDCa","Inlaid isolated disk in an insulating plane, steady diffusion, negligible migration and convection; radius in µm, D in cm²/s, C in mM.",[count,diff,conc,num("r","Disk radius (µm)",10,0.1,1000)],p=>result("Limiting current magnitude",microdisk(p.n,p.D,p.C,p.r),"µA",["Radius (µm)","Current (µA)"],line(0.1,Math.max(50,p.r*1.2),x=>microdisk(p.n,p.D,p.C,x)),"Total current scales with radius, not geometric area, under this model.")),
  model("diffusion-profile","Planar diffusion profile","How far does a depleted concentration layer extend?","C(x,t)/Cbulk = erf[x/(2√Dt)]","Initially uniform concentration, planar semi-infinite diffusion, perfectly absorbing surface, no convection or migration.",[diff,num("t","Time (s)",1,0.001,1000),num("x","Distance (µm)",50,0,5000)],p=>result("Local concentration fraction",diffusionFraction(p.x,p.D,p.t), "",["Distance (µm)","C/Cbulk"],line(0,Math.max(p.x,4*Math.sqrt(p.D*p.t)*1e4),x=>diffusionFraction(x,p.D,p.t)),"Diffusion length scales with the square root of time.")),
  model("capacitive-cv","Ideal capacitive voltammogram","What is the scan-rate effect of a constant double-layer capacitance?","j = Cdl v","Ideal constant areal capacitance, triangular potential ramp, no Faradaic reaction or resistance. Instantaneous current reversal is an idealization.",[num("C","Areal capacitance (µF/cm²)",30,0.1,10000),num("v","Scan rate (V/s)",0.05,0.001,5),num("span","Potential span (V)",0.8,0.1,2)],p=>{const j=capCurrent(p.C,p.v);return result("Forward charging current",j,"mA/cm²",["Potential relative to lower vertex (V)","Current density (mA/cm²)"],[[0,j],[p.span,j],[p.span,-j],[0,-j],[0,j]],"Opposite sweep gives −j. Real Cdl varies with potential and surface state.");}),
  model("faradaic-efficiency","Product Faradaic efficiency","Does the measured product close the electron balance?","FE = 100 n F Nproduct / |Q|","Measured amount attributable to the electrolysis interval, corrected for blanks and recovery. No clipping above 100%; excess indicates inconsistent balance or additional product sources.",[num("q","Charge magnitude (C)",10,0.001,100000),count,num("amount","Product amount (µmol)",40,0,100000)],p=>{let y=faradaicPercent(p.q,p.n,p.amount*1e-6);return result("Apparent Faradaic efficiency",y,"%",["Product (µmol)","FE (%)"],line(0,Math.max(p.amount*1.2,productMoles(p.q,p.n,1)*1.2e6),x=>faradaicPercent(p.q,p.n,x*1e-6)),y>100?"Above 100%: check blank, recovery, units, charge and non-electrochemical sources.":"100% corresponds to "+(productMoles(p.q,p.n,1)*1e6).toPrecision(5)+" µmol.");}),
  model("gas-yield","Gas product inventory","How much hydrogen or oxygen is expected from charge?","N = |Q| FE/(nF)","Assumes a chosen constant Faradaic efficiency and product stoichiometry. Amount in µmol, no gas-volume or dissolution correction.",[num("q","Charge magnitude (C)",100,0.01,100000),opt("gas","Product","H₂ (2 e⁻)","O₂ (4 e⁻)"),num("eff","Faradaic efficiency (%)",90,0,100)],p=>{const n=p.gas.startsWith("H₂")?2:4;return result("Product amount",productMoles(p.q,n,p.eff/100)*1e6,"µmol",["Charge (C)","Product (µmol)"],line(0,p.q,x=>productMoles(x,n,p.eff/100)*1e6),"Measure dissolved and headspace gas, crossover and collection efficiency separately.");}),
  model("oer-che","OER free-energy steps","Which oxidation step sets the thermodynamic limiting potential?","G₄ = 4 × 1.229 − 4U (eV)","Conventional single-site adsorbate evolution CHE, 298.15 K standard states, OH*, O*, OOH* adsorption energies relative to H₂O/H₂. Each oxidation step changes by −U eV. Not activation barriers.",[num("oh","ΔG OH* (eV)",1,-2,4),num("o","ΔG O* (eV)",2.6,-2,6),num("ooh","ΔG OOH* (eV)",4.2,0,7),num("U","Potential vs RHE (V)",1.5,0,3)],p=>{const g=oerCHE(p.oh,p.o,p.ooh,p.U),z=oerCHE(p.oh,p.o,p.ooh,0),lim=Math.max(...z.slice(1).map((v,i)=>v-z[i]));return result("Largest uphill step",Math.max(...g.slice(1).map((v,i)=>v-g[i])),"eV",["Step (*, OH*, O*, OOH*, O₂ + *)","Relative G (eV)"],g.map((v,i)=>[i,v]),"Limiting potential "+lim.toFixed(3)+" V vs RHE; thermodynamic overpotential "+(lim-1.229).toFixed(3)+" V. Does not determine reaction rate.");}),
  model("her-che","Hydrogen adsorption energetics","How does adsorption energy affect the two formal HER electron-transfer steps?","G(H*) = ΔGH* + U; G(H₂) = 2U","Acidic formal Volmer–Heyrovsky CHE, 298 K standard H₂ fugacity, H* energy referenced to ½H₂. Not a kinetic model; water dissociation and Tafel pair interactions omitted.",[num("h","Hydrogen adsorption ΔG (eV)",0.1,-2,2),num("U","Potential vs RHE (V)",-0.1,-1,1)],p=>{const g=herCHE(p.h,p.U);return result("Largest uphill step",Math.max(g[1],g[2]-g[1]),"eV",["Step (*, H*, H₂ + *)","Relative G (eV)"],g.map((v,i)=>[i,v]),"Both formal steps downhill for U ≤ −|ΔGH*| in this model.");}),
  model("battery-rate","Capacity and discharge time","How do current and accessible capacity set ideal discharge time?","t = Q/I; C-rate = I/Q","Constant current and fixed accessible capacity, ignores cutoff voltage, rate dependence and aging.",[num("Q","Capacity (Ah)",2,0.001,1000),num("I","Current (A)",1,0.001,1000)],p=>result("Ideal discharge duration",batteryTime(p.Q,p.I),"h",["Current (A)","Time (h)"],line(Math.max(0.001,p.I/10),Math.max(0.01,p.I*3),x=>batteryTime(p.Q,x)),"C-rate = "+(p.I/p.Q).toPrecision(4)+" h⁻¹.")),
  model("beer-lambert","Absorption and concentration","When does optical absorbance scale linearly with concentration?","A = ε c l","Homogeneous non-scattering sample, fixed absorptivity and path. Absorbance is dimensionless; not a surface-sensitive IR intensity model.",[num("eps","Molar absorptivity (L/mol/cm)",1000,0,100000),num("c","Concentration (mM)",0.2,0,10),num("l","Path length (cm)",1,0.001,10)],p=>result("Absorbance",beer(p.eps,p.c/1000,p.l),"",["Concentration (mM)","Absorbance"],line(0,Math.max(1,p.c*1.2),x=>p.eps*x/1000*p.l),"Large absorbance may exceed a practical instrument’s linear range.")),
  model("atr-depth","ATR evanescent field","How does incidence angle change the ideal penetration depth?","dp = λ/[2π n₁ √(sin²θ − (n₂/n₁)²)]","Lossless dielectric approximation, vacuum wavelength, field-amplitude 1/e penetration depth. Metal-film SEIRAS enhancement and absorbing media require other optics.",[num("lambda","Vacuum wavelength (µm)",6,0.5,20),num("n1","Prism refractive index",2.4,1.01,4),num("n2","Sample refractive index",1.33,1,3.9),num("angle","Incidence angle (°)",55,1,89.9)],p=>{let d=atrDepth(p.lambda,p.n1,p.n2,p.angle),critical=Math.asin(p.n2/p.n1)*180/Math.PI;return result("Field penetration depth",d,"µm",["Incidence angle (°)","Depth (µm)"],line(Math.min(p.angle,critical+(90-critical)*0.01),Math.max(p.angle,89.99),x=>atrDepth(p.lambda,p.n1,p.n2,x)),"Critical angle "+critical.toFixed(2)+"°. Actual multilayer field differs.");}),
  model("ratio-uncertainty","Uncertainty in a ratio","How does denominator precision affect a derived ratio?","σr ≈ |a/b| √[(σa/a)² + (σb/b)²]","First-order uncertainty propagation for independent positive quantities. Not valid for near-zero denominators, strongly non-Gaussian errors or correlated channels.",[num("a","Numerator a",1,0.00001,1000),num("b","Denominator b",0.5,0.00001,1000),num("sa","Standard uncertainty of a",0.02,0,1000),num("sb","Standard uncertainty of b",0.02,0,1000)],p=>result("Approximate standard uncertainty",ratioUncertainty(p.a,p.b,p.sa,p.sb),"",["Denominator standard uncertainty","Ratio standard uncertainty"],line(0,Math.max(p.sb*2,p.b*0.1),x=>ratioUncertainty(p.a,p.b,p.sa,x)),p.sa/p.a>0.2||p.sb/p.b>0.2?"Large relative uncertainty: first-order approximation may be unreliable.":"Central ratio = "+(p.a/p.b).toPrecision(5))),
  model("rc-transient","Ideal RC charging transient","How do resistance and capacitance determine charging time?","I(t)/I(0) = exp[−t/(RC)]","Ideal series RC after a voltage step, constant R and C; no Faradaic pathway or distributed impedance.",[num("R","Series resistance (Ω)",100,0.01,100000),num("C","Capacitance (µF)",100,0.01,100000),num("t","Time (s)",0.01,0,100)],p=>result("Remaining current fraction",adsorptionRC(p.R,p.C,p.t),"",["Time (s)","I/I(0)"],line(0,Math.max(p.t,5*p.R*p.C*1e-6),x=>adsorptionRC(p.R,p.C,x)),"Time constant "+(p.R*p.C*1e-6).toPrecision(5)+" s."))
);

models.push(
model("gcs","Gouy–Chapman–Stern capacitance","How does ionic strength change ideal double-layer capacitance?","1/C = 1/CH + 1/CD; CD = ε/λD cosh(Fψ/2RT)","Planar diffuse layer, symmetric monovalent dilute electrolyte, water εr=78.4, constant compact capacitance. ψ is diffuse-layer potential, not electrode potential. High fields and concentrations violate ideal assumptions.",[num("c","Ionic strength (mM)",10,.01,1000),temp,num("psi","Diffuse potential (V)",.025,-.15,.15),num("ch","Compact capacitance (µF/cm²)",20,1,100)],p=>result("Series capacitance",gcsCap(p.c,p.T,p.psi,p.ch),"µF/cm²",["Diffuse potential (V)","Capacitance (µF/cm²)"],line(-.15,.15,x=>gcsCap(p.c,p.T,x,p.ch)),"Compact capacitance bounds the total.")),
model("kl","Kinetic–transport current","How does finite transport reduce kinetic current?","1/|j| = 1/|jk| + 1/|jL|","Independent first-order kinetic and mass-transfer contributions at one potential; common geometric normalization and current sign. Not proof of a reaction mechanism.",[num("jk","Kinetic magnitude (mA/cm²)",10,.01,100),num("jl","Limiting magnitude (mA/cm²)",5,.01,100)],p=>result("Observed magnitude",klCurrent(p.jk,p.jl),"mA/cm²",["Limiting magnitude (mA/cm²)","Observed magnitude (mA/cm²)"],line(.01,Math.max(20,p.jl*1.2),x=>klCurrent(p.jk,x)),"The observed magnitude is smaller than either component.")),
model("cpe","Constant phase element circuit","How does an empirical exponent distort an impedance arc?","Z = Rs + [1/Rct + Q(iω)^α]⁻¹","Series Rs with parallel Rct and CPE; Q units S s^α. α=1 reduces to an ideal capacitance. A depressed arc alone cannot identify roughness or a microscopic process.",[num("rs","Series resistance (Ω)",10,0,1000),num("r","Parallel resistance (Ω)",100,1,10000),num("q","CPE coefficient (10⁻⁶ S s^α)",100,1,10000),num("a","Exponent α",.85,.1,1)],p=>{let z=cpeImpedance(1,p.rs,p.r,p.q*1e-6,p.a);const complex=line(-2,5,x=>10**x).map(([,hz])=>[hz,...cpeImpedance(hz,p.rs,p.r,p.q*1e-6,p.a)]);return {...result("|Z| at 1 Hz",Math.hypot(...z),"Ω",["Re Z (Ω)","−Im Z (Ω)"],complex.map(([,a,b])=>[a,-b]),"Frequency increases in the numerical rows, from the low-frequency side toward the high-frequency intercept."),exportColumns:["frequency_Hz","real_ohm","imag_ohm"],exportRows:complex};}),
model("warburg","Semi-infinite diffusion impedance","How does the Warburg coefficient affect the 45° response?","Z = Rs + σ(1−i)/√ω","Linear small-signal semi-infinite diffusion model with phenomenological σ in Ω s⁻½; excludes finite-length boundaries, kinetics and nonstationarity.",[num("rs","Series resistance (Ω)",10,0,1000),num("sigma","Warburg coefficient (Ω s⁻½)",20,.1,1000)],p=>{let z=warburgImpedance(1,p.rs,p.sigma);const complex=line(-2,5,x=>10**x).map(([,hz])=>[hz,...warburgImpedance(hz,p.rs,p.sigma)]);return {...result("|Z| at 1 Hz",Math.hypot(...z),"Ω",["Re Z (Ω)","−Im Z (Ω)"],complex.map(([,a,b])=>[a,-b]),"Real and negative imaginary diffusion increments are equal."),exportColumns:["frequency_Hz","real_ohm","imag_ohm"],exportRows:complex};}),
model("bragg","Bragg lattice spacing","How does diffraction angle determine interplanar spacing?","nλ = 2d sin θ","Elastic diffraction, known wavelength and order, θ is half the reported 2θ. A single spacing does not identify a phase.",[num("lambda","Wavelength (Å)",1.5406,.1,3),num("angle","2θ (degrees)",40,5,160),num("n","Order",1,1,3)],p=>result("Interplanar spacing",braggSpacing(p.lambda,p.angle,p.n),"Å",["2θ (degrees)","Spacing (Å)"],line(5,160,x=>braggSpacing(p.lambda,x,p.n)),"Check peak calibration, overlapping phases and geometry.")),
model("eqcm","EQCM rigid-film mass","How does overtone-normalized frequency shift relate to mass?","Δm/A = −Cf Δfn/n","Sauerbrey thin rigid uniform film approximation. Nominal 5 MHz sensitivity 17.7 ng cm⁻² Hz⁻¹; use calibrated sensitivity. Viscoelastic loading and liquid effects can invalidate conversion.",[num("df","Frequency shift (Hz)",-100,-1000,1000),num("n","Overtone order",1,1,9),num("cf","Sensitivity (ng/cm²/Hz)",17.7,1,100)],p=>result("Areal mass change",sauerbrey(p.df,p.n,p.cf),"ng/cm²",["Frequency shift (Hz)","Areal mass (ng/cm²)"],line(-1000,1000,x=>sauerbrey(x,p.n,p.cf)),"Negative frequency shift corresponds to positive rigid-film mass.")),
model("xps-energy","XPS binding energy","How does measured kinetic energy map to binding energy?","EB = hν − EK − Φspec","Calibrated spectrometer reference; kinetic energy and work-function convention must match. Charging and reference errors can mimic chemical shifts.",[num("hv","Photon energy (eV)",1486.6,100,2000),num("ke","Kinetic energy (eV)",1200,0,2000),num("phi","Spectrometer work function (eV)",4.5,0,10)],p=>result("Binding energy",xpsBinding(p.hv,p.ke,p.phi),"eV",["Kinetic energy (eV)","Binding energy (eV)"],line(0,p.hv-p.phi,x=>Math.max(0,p.hv-x-p.phi)),"Use a validated energy scale; binding energy alone is not chemical-state proof."))
);


function finiteDiffZ(rd,tau,f,blocking){
 const a=Math.sqrt(Math.PI*f*tau);
 // Magnitudes of tanh(a+ia) and coth(a+ia) are reciprocals.
 // For very large real argument tanh tends to 1; avoid overflow.
 const mag=a>20?1:Math.hypot(Math.sinh(2*a),Math.sin(2*a))/(Math.cosh(2*a)+Math.cos(2*a));
 return rd*(blocking?1/mag:mag)/Math.sqrt(2*Math.PI*f*tau);
}

const targetModelSpecs = [
["ionic-strength","Ionic strength of mixed salts","How do monovalent and divalent electrolytes contribute to screening?","I = c₁ + 3c₂","Ideal complete dissociation of a 1:1 salt and a 2:1 salt (e.g. MCl₂); analytical concentrations, no ion pairing.",[["c1","1:1 salt c₁ (mM)",10,0,100],["c2","2:1 salt c₂ (mM)",5,0,100]],"Ionic strength I","mM","c2",p=>p.c1+3*p.c2,25,"For MCl₂, the divalent ion contributes 4c and two counterions contribute 2c before division by two."],
["davies","Davies activity coefficient","How does nonideality change ionic activity?","log₁₀ γ = −0.509 z² (√I/(1+√I) − 0.3I)","Approximate aqueous Davies relation at 25 °C, ionic strength in mol/L; only for dilute to moderately dilute solutions (here ≤0.3 M). Single-ion coefficients are conventional, not directly measurable.",[["I","Ionic strength I (mol/L)",0.1,0.0001,0.3],["z","Absolute charge number z",1,1,3]],"Activity coefficient γ","1","I",p=>10**(-.509*p.z*p.z*(Math.sqrt(p.I)/(1+Math.sqrt(p.I))-.3*p.I)),0.78159,"Use activity rather than concentration in a thermodynamic quotient when justified."],
["buffer-ph","Ideal buffer pH","How does the acid/base ratio set bulk pH?","pH = pKa + log₁₀(aA⁻/aHA)","Monoprotic acid in equilibrium; input is dimensionless activity ratio, neglect water autoionization and other equilibria. Not a local-pH transport calculation.",[["pka","Acid pKa",4.76,1,12],["ratio","Base-to-acid activity ratio",10,0.01,100]],"Bulk pH","1","ratio",p=>p.pka+Math.log10(p.ratio),5.76,"A tenfold increase in the activity ratio shifts pH by one."],
["concentration-cell","Ideal concentration cell","How much voltage results solely from different metal-ion activities?","Ecell = {{RT|nF}} ln(aR/aL)","Identical reversible Mⁿ⁺/M electrodes, right-minus-left potential, same temperature; no liquid junction contribution, dimensionless activities.",[["T","Temperature T (K)",298.15,273,350],["n","Electrons n",1,1,4],["ratio","Right/left activity ratio",10,0.01,100]],"Right-minus-left voltage","V","ratio",p=>R*p.T/(electrons(p.n)*F)*Math.log(p.ratio),0.05915935,"Equal activities give zero reversible voltage."],
["hydroxide-boundary","Metal hydroxide precipitation boundary","At what ideal pH does a specified hydroxide reach saturation?","pHsat = pKw + {{log₁₀(Ksp/aM)|z}}","M(OH)z(s) ⇌ Mᶻ⁺ + zOH⁻; ideal activity input and fixed pKw. This is a chemical precipitation boundary, not a full Pourbaix calculation.",[["pksp","−log₁₀ Ksp",16,4,30],["logA","log₁₀ free metal activity",-3,-8,0],["z","Hydroxide stoichiometry z",2,1,4],["pkw","pKw",14,12,16]],"Saturation pH","1","logA",p=>p.pkw+(-p.pksp-p.logA)/electrons(p.z),7.5,"Complexation and different solid phases can change the boundary."],
["henry","Dissolved gas equilibrium","How does gas partial pressure determine equilibrium concentration?","C = kH p","Fixed-temperature Henry solubility convention kH=C/p in mM/bar; dilute dissolved gas, ideal gas partial pressure; not gas-transfer kinetics.",[["k","Solubility coefficient kH (mM/bar)",1.2,0.001,100],["p","Partial pressure p (bar)",0.21,0,2]],"Equilibrium concentration C","mM","p",p=>p.k*p.p,0.252,"Use a system-specific temperature and electrolyte-dependent coefficient."],
["nernst-einstein","Ideal electrolyte conductivity","How do ionic diffusion coefficients determine ideal conductivity?","κ = {{F²c(D₊ + D₋)|RT}}","Dilute ideal fully dissociated 1:1 electrolyte; c in mol/m³ (numeric mM), D inputs in 10⁻⁹ m²/s. Output S/m; no ion correlations.",[["c","Salt concentration c (mM)",10,0.01,100],["dp","Cation D₊ (10⁻⁹ m²/s)",1,0.01,10],["dm","Anion D₋ (10⁻⁹ m²/s)",2,0.01,10],["T","Temperature T (K)",298.15,273,350]],"Conductivity κ","S/m","c",p=>F*F*p.c*(p.dp+p.dm)*1e-9/(R*p.T),0.11266,"At fixed diffusion coefficients the dilute-limit conductivity scales with concentration."],
["transference","Ideal binary transference number","What fraction of ionic current is carried by the cation?","t₊ = {{D₊|D₊+D₋}}","Dilute 1:1 electrolyte, equal concentrations, independent ions and zero concentration gradient. Not a concentrated-solution transference measurement.",[["dp","Cation D₊ (10⁻⁹ m²/s)",1,0.01,10],["dm","Anion D₋ (10⁻⁹ m²/s)",3,0.01,10]],"Cation transference t₊","1","dp",p=>p.dp/(p.dp+p.dm),0.25,"Current fraction is not equal to mole fraction."],
["junction-potential","Ideal liquid junction potential","How do unequal mobilities generate a diffusion potential?","φR − φL = {{RT|F}} (t₋−t₊) ln(cR/cL)","Zero-current binary dilute 1:1 electrolyte, constant diffusivities, ideal activities, right-minus-left electric potential. Real multicomponent junctions require other treatment.",[["t","Cation transference t₊",0.25,0,1],["ratio","Right/left concentration ratio",10,0.01,100],["T","Temperature T (K)",298.15,273,350]],"Junction potential","V","ratio",p=>R*p.T/F*(1-2*p.t)*Math.log(p.ratio),0.02957968,"Equal mobilities give no diffusion potential in this idealization."],
["diffuse-potential","Linearized diffuse-layer potential","How does the potential decay away from a weakly charged plane?","ψ(x) = ψ₀ exp(−x/λD)","Debye–Hückel small-potential planar limit, constant screening length and permittivity. x and λD in nm; not molecular water structure.",[["psi","Surface diffuse potential ψ₀ (mV)",20,-25,25],["ld","Debye length λD (nm)",2,0.1,20],["x","Distance x (nm)",2,0,50]],"Local potential ψ","mV","x",p=>p.psi*Math.exp(-p.x/p.ld),7.3575888,"At one Debye length the potential is 1/e of its boundary value."],
["compact-field","Uniform compact-layer field","What nominal field follows from a specified compact potential drop?","|ℰ| = {{abs(Δφ)|d}}","Uniform planar dielectric slab; uses compact drop, not applied electrode potential. Output V/nm. Local molecular fields are not uniform.",[["phi","Compact drop Δφ (V)",0.3,0,1],["d","Layer thickness d (nm)",0.3,0.1,2]],"Field magnitude","V/nm","phi",p=>p.phi/p.d,1,"Do not infer local fields from electrode potential without a potential partition model."],
["adsorption-kinetics","Reversible site adsorption transient","How does site coverage respond to an activity step?","θ(t) = θeq + (θ₀−θeq) exp[−(ka a+kd)t]","Independent sites, constant activity, first-order adsorption and desorption, θeq=ka a/(ka a+kd); no lateral interactions or transport.",[["a","Adsorbate activity a",0.1,0,2],["ka","Adsorption coefficient ka (s⁻¹)",5,0.01,20],["kd","Desorption coefficient kd (s⁻¹)",0.5,0.01,20],["theta","Initial coverage θ₀",0,0,1],["t","Elapsed time t (s)",1,0,10]],"Occupied fraction θ","1","t",p=>{let k=p.ka*p.a+p.kd,q=p.ka*p.a/k;return q+(p.theta-q)*Math.exp(-k*p.t)},0.31606028,"Time constant is the reciprocal of the sum of forward and reverse coefficients."],
["competitive-adsorption","Competitive adsorption on common sites","How does a competitor reduce target coverage?","θA = {{KA aA|1+KA aA+KB aB}}","Two independently adsorbing species on equivalent single-occupancy sites, equilibrium activities and no interactions. No rate implied.",[["ka","Target affinity KA",10,0.01,100],["a","Target activity aA",0.1,0,2],["kb","Competitor affinity KB",20,0.01,100],["b","Competitor activity aB",0.1,0,2]],"Target coverage θA","1","b",p=>p.ka*p.a/(1+p.ka*p.a+p.kb*p.b),0.25,"Free sites plus both coverages sum to one."],
["surface-cv","Reversible surface-confined voltammetry","How do scan rate and coverage determine an ideal surface redox peak?","j = {{n²F²Γv|RT}} θ(1−θ)","Reversible noninteracting surface redox, θ=1/[1+exp(−nFη/RT)], positive-going potential scan, no capacitance or diffusion. Γ in nmol/cm², output mA/cm².",[["n","Electrons n",1,1,4],["G","Total surface coverage Γ (nmol/cm²)",1,0.01,10],["v","Scan rate v (V/s)",0.1,0.001,1],["T","Temperature T (K)",298.15,273,350],["eta","E−E°′ (V)",0,-0.25,0.25]],"Anodic surface current density","mA/cm²","eta",p=>{const n=electrons(p.n),q=Math.exp(-Math.abs(n*F*p.eta/(R*p.T)));return n*n*F*F*p.G*1e-9*p.v/(R*p.T)*q/(1+q)**2*1000},0.093885,"Peak current is proportional to scan rate, unlike ideal solution diffusion peaks."],
["surface-capacitance","Equilibrium surface redox capacitance","What differential charge response can a reversible surface process produce?","C = {{n²F²Γ|RT}} θ(1−θ)","Nernstian noninteracting surface-confined redox, θ=1/[1+exp(−nFη/RT)]; equilibrium derivative, not a frequency-dependent measured capacitance. Γ in nmol/cm². The electron count refers to the ideal concerted Nernstian couple.",[["n","Electrons n",1,1,4],["G","Surface coverage Γ (nmol/cm²)",1,0.01,10],["T","Temperature T (K)",298.15,273,350],["eta","E−E°′ (V)",0,-0.25,0.25]],"Differential redox capacitance","µF/cm²","eta",p=>{const n=electrons(p.n),q=Math.exp(-Math.abs(n*F*p.eta/(R*p.T)));return n*n*F*F*p.G*1e-9/(R*p.T)*q/(1+q)**2*1e6},938.85,"Faradaic charge storage can create a capacitance-like response."],
["marcus-molecular","Classical molecular Marcus kinetics","How does driving force change a formal electron-transfer barrier?","k/kmax = exp[−{{(ΔG°+λ)²|4λkBT}}]","Classical nonadiabatic two-state teaching model with fixed prefactor, energies in eV, kB=8.617333262×10⁻⁵ eV/K. Not metal-electrode continuum Marcus–Hush–Chidsey kinetics.",[["dg","Driving force ΔG° (eV)",-0.6,-2,1],["lambda","Reorganization energy λ (eV)",0.6,0.1,2],["T","Temperature T (K)",298.15,273,350]],"Relative rate k/kmax","1","dg",p=>Math.exp(-((p.dg+p.lambda)**2)/(4*p.lambda*8.617333262e-5*p.T)),1,"The model peaks at ΔG°=−λ; electrode continua require integration over electronic states."],
["arrhenius","Arrhenius rate ratio","How does temperature change a rate with fixed activation energy?","k(T)/k(Tref) = exp[{{Ea|R}}(1/Tref−1/T)]","Fixed activation energy and prefactor, same state and mechanism; Ea in kJ/mol. Not valid across phase changes or transport transitions.",[["Ea","Activation energy Ea (kJ/mol)",40,0,100],["T0","Reference temperature Tref (K)",298.15,273,350],["T","Temperature T (K)",308.15,273,350]],"Rate ratio","1","T",p=>Math.exp(p.Ea*1000/R*(1/p.T0-1/p.T)),1.6882,"Temperature can also change equilibria, viscosity and coverage; this model isolates one factor."],
["reaction-order","Power-law reaction order","How does a local apparent order influence rate?","r/rref = (a/aref)^m","Fixed local apparent order m at fixed potential and other activities; input activity ratio dimensionless, not a universal mechanistic law.",[["a","Activity ratio a/aref",4,0.1,10],["m","Apparent order m",0.5,-2,3]],"Relative rate","1","a",p=>p.a**p.m,2,"A fractional or negative order need not correspond to an elementary stoichiometric coefficient."],
["mixed-tafel","Mixed potential from partial Tafel currents","Where do independent anodic and cathodic currents balance?","Emix = {{Ea/ba+Ec/bc+log₁₀(jc0/ja0)|1/ba+1/bc}}","Two positive partial-current magnitudes ja=ja0·10^[(E−Ea)/ba], jc=jc0·10^[(Ec−E)/bc], slopes positive V/dec. Extrapolated Tafel model; only meaningful if both branches lie in their kinetic domains.",[["Ea","Anodic reference potential Ea (V)",0,-1,1],["Ec","Cathodic reference potential Ec (V)",0.3,-1,1],["ba","Anodic slope ba (V/dec)",0.06,0.02,0.2],["bc","Cathodic slope bc (V/dec)",0.06,0.02,0.2],["ja","Anodic prefactor ja0 (mA/cm²)",0.01,0.0001,1],["jc","Cathodic prefactor jc0 (mA/cm²)",0.01,0.0001,1]],"Mixed potential Emix","V","Ec",p=>(p.Ea/p.ba+p.Ec/p.bc+Math.log10(p.jc/p.ja))/(1/p.ba+1/p.bc),0.15,"At open circuit, partial reactions can remain active."],
["parallel-selectivity","Parallel reaction charge selectivity","How does competition change a target Faradaic fraction?","FEtarget = {{100 jt|jt+js}}","Two nonnegative same-direction partial current magnitudes, shared normalization, no other current contributions. This is charge selectivity, not molar selectivity.",[["jt","Target partial current jt (mA/cm²)",3,0.01,20],["js","Side partial current js (mA/cm²)",1,0,20]],"Target Faradaic efficiency","%","js",p=>100*p.jt/(p.jt+p.js),75,"Report partial current and total current along with selectivity."],
["intermediate-survival","First-order intermediate survival","How does chemical lifetime affect a delayed measurement?","f = exp(−kt)","First-order irreversible loss of a pre-existing intermediate, no replenishment or transport distribution. k in s⁻¹, t in s.",[["k","Loss coefficient k (s⁻¹)",2,0,10],["t","Elapsed time t (s)",0.5,0,5]],"Remaining fraction","1","t",p=>Math.exp(-p.k*p.t),0.36787944,"A short-lived intermediate may disappear before an ex situ measurement."],
["diffusion-length","Diffusive root-mean-square displacement","How does time set the one-dimensional diffusion length?","ℓrms = √(2Dt)","Unbounded one-dimensional Fickian diffusion; D in cm²/s, length converted to µm. Not a sharp concentration-layer edge.",[["D","Diffusivity D (cm²/s)",0.00001,1e-7,0.0001],["t","Elapsed time t (s)",0.5,0,10]],"RMS displacement","µm","t",p=>Math.sqrt(2*p.D*p.t)*1e4,31.6227766,"Diffusive distance scales as √t, not t."],
["film-diffusion","Steady planar film transport","How does a stagnant film thickness limit current?","|jL| = {{nFDC|δ}}","Linear concentration profile, zero surface concentration, fixed planar film, D in cm²/s, C in mM, δ in µm; migration and convection within film omitted.",[["n","Electrons n",1,1,8],["D","Diffusivity D (cm²/s)",0.00001,1e-7,0.0001],["C","Bulk concentration C (mM)",1,0.01,10],["delta","Film thickness δ (µm)",100,5,500]],"Limiting current density","mA/cm²","delta",p=>electrons(p.n)*F*p.D*p.C*1e-6/(p.delta*1e-4)*1000,0.09648533,"This effective-film model is not a full hydrodynamic solution."],
["migration-drift","Ideal ionic migration drift","How does charge sign affect field-driven motion?","u = {{zFDℰ|RT}}","Dilute Einstein mobility, D in m²/s, signed charge z and electric field ℰ=−dφ/dx in V/m. No concentration gradient or fluid motion.",[["z","Signed charge number z",1,-3,3],["D","Diffusivity D (10⁻⁹ m²/s)",1,0.01,10],["field","Electric field ℰ (V/m)",100,-1000,1000],["T","Temperature T (K)",298.15,273,350]],"Signed drift velocity","µm/s","field",p=>p.z*F*p.D*1e-9*p.field/(R*p.T)*1e6,3.89217,"A negative ion moves opposite to the electric field under this convention."],
["sand-time","Sand transition time","When does constant current deplete a planar reactant?","τ = {{πD(nFC)²|4j²}}","Semi-infinite planar diffusion, constant cathodic current magnitude, initially uniform reactant, no migration/convection, single reaction. C mM, D cm²/s, j mA/cm².",[["D","Diffusivity D (cm²/s)",0.00001,1e-7,0.0001],["n","Electrons n",1,1,8],["C","Bulk concentration C (mM)",1,0.01,10],["j","Current magnitude j (mA/cm²)",1,0.1,10]],"Ideal depletion time","s","j",p=>Math.PI*p.D*(electrons(p.n)*F*p.C*1e-6)**2/(4*(p.j*.001)**2),0.073115,"The transition may be obscured by competing reactions or charging."],
["kl-rotation","Koutecký–Levich rotation prediction","How does rotation change a fixed kinetic-current magnitude?","1/|j| = 1/|jk| + 1/(0.62 nFD^(2/3)ν^(−1/6)C√ω)","Single first-order reaction, laminar RDE, fixed kinetic current and transport properties. ω=2π rpm/60. Not a mechanistic proof.",[["jk","Kinetic current magnitude jk (mA/cm²)",5,0.1,30],["rpm","Rotation speed (rpm)",1600,100,3600],["n","Electrons n",4,1,4],["D","Diffusivity D (cm²/s)",0.000019,0.000001,0.00005],["nu","Kinematic viscosity ν (cm²/s)",0.01,0.005,0.03],["C","Bulk concentration C (mM)",1.2,0.1,3]],"Mixed current magnitude","mA/cm²","rpm",p=>1/(1/p.jk+1/levich(p.rpm,p.n,p.D,p.nu,p.C)),2.66392225194778,"The model approaches the kinetic magnitude only at sufficiently large transport current."],
["reversible-wave","Ideal reversible microelectrode wave","How does a reversible steady-state reduction turn on with potential?","|I|/IL = {{1|1+exp(nFη/RT)}}","Ideal reversible one-species reduction wave with equal diffusion coefficients of oxidized and reduced species, bulk initially oxidized, η=E−E°′. No charging or iR loss.",[["eta","E−E°′ (V)",0,-0.25,0.25],["n","Electrons n",1,1,4],["T","Temperature T (K)",298.15,273,350]],"Normalized cathodic current","1","eta",p=>1/(1+Math.exp(electrons(p.n)*F*p.eta/(R*p.T))),0.5,"At the half-wave potential the normalized magnitude is one-half in this model."],
["step-superposition","Potential-step charging plus diffusion","How does early capacitive current distort a diffusion transient?","|I| = |I₀| exp(−t/τ) + K/√t","Illustrative same-sign sum of ideal RC charging and Cottrell term; K in mA s½, I₀ in mA. Real Faradaic and charging dynamics can be coupled.",[["I0","Initial charging magnitude I₀ (mA)",1,0,10],["tau","RC time τ (s)",0.1,0.01,1],["K","Cottrell coefficient K (mA s½)",0.1,0.001,1],["t","Time t (s)",0.1,0.001,2]],"Total current magnitude","mA","t",p=>p.I0*Math.exp(-p.t/p.tau)+p.K/Math.sqrt(p.t),0.6841072,"Compare a matched blank and avoid fitting the ideal diffusion law in a charging-dominated interval."],
["pulse-ec","Pulse duration and chemical conversion","How does an ideal first-order chemical step change reacted fraction?","freacted = 1 − exp(−kt)","Chemical follow-up after instantaneous generation, pseudo-first-order rate constant, no regeneration or diffusion. Not a complete EC voltammetric simulator.",[["k","Pseudo-first-order coefficient k (s⁻¹)",1,0,20],["t","Pulse/delay time t (s)",1,0,5]],"Converted fraction","1","t",p=>-Math.expm1(-p.k*p.t),0.63212056,"Longer delay may remove species needed for a reverse reaction."],
["finite-diffusion-through","Finite diffusion impedance — transmissive","How does a finite permeable boundary alter low-frequency impedance?","Z = RD tanh(√(iωτ))/√(iωτ)","Linear one-dimensional finite diffusion, transmissive concentration boundary, RD in Ω and τ in s. Plot frequency response magnitude; no charge transfer or double layer.",[["RD","Diffusion resistance RD (Ω)",100,1,1000],["tau","Diffusion time τ (s)",1,0.01,10],["logf","log₁₀ frequency (Hz)",-3,-4,3]],"Impedance magnitude","Ω","logf",p=>finiteDiffZ(p.RD,p.tau,10**p.logf,false),99.9997,"As frequency approaches zero, Z tends to RD for the transmissive boundary."],
["finite-diffusion-block","Finite diffusion impedance — blocking","How does a reflecting boundary change the low-frequency response?","Z = RD coth(√(iωτ))/√(iωτ)","Linear finite diffusion with blocking far boundary, RD in Ω, τ in s. Magnitude only; at low frequency a storage-like term dominates.",[["RD","Diffusion resistance RD (Ω)",100,1,1000],["tau","Diffusion time τ (s)",1,0.01,10],["logf","log₁₀ frequency (Hz)",-3,-4,3]],"Impedance magnitude","Ω","logf",p=>finiteDiffZ(p.RD,p.tau,10**p.logf,true),15915.54,"The magnitude grows approximately as RD/(ωτ) at low frequency."],
["bode-rc","Parallel RC Bode magnitude","How does frequency redistribute current between resistance and capacitance?","|Z| = {{Rct|√(1+(ωRct C)²)}}","Ideal parallel resistor and capacitor, no series resistance, C in µF; x-axis log₁₀(f/Hz).",[["r","Parallel resistance Rct (Ω)",100,1,1000],["c","Capacitance C (µF)",100,1,1000],["logf","log₁₀ frequency (Hz)",1,-2,4]],"Impedance magnitude","Ω","logf",p=>p.r/Math.hypot(1,2*Math.PI*10**p.logf*p.r*p.c*1e-6),84.6733,"At f=1/(2πRC), magnitude is R/√2 and phase is −45°."],
["rc-frequency","Ideal RC characteristic frequency","Where is the apex of an ideal parallel RC Nyquist arc?","fmax = {{1|2πRct C}}","Single ideal parallel resistance and capacitance, series resistance only shifts the arc. C in µF.",[["r","Parallel resistance Rct (Ω)",100,1,1000],["c","Capacitance C (µF)",100,1,1000]],"Characteristic frequency","Hz","c",p=>1/(2*Math.PI*p.r*p.c*1e-6),15.915494,"Distributed or overlapping processes need not show a single time constant."],
["film-resistance","Uniform film ohmic resistance","How do thickness and conductivity affect area-specific resistance?","RA = {{L|κ}}","Uniform electronically or ionically conducting slab; L in µm, κ in S/cm, output Ω cm². No contact or pore resistance.",[["L","Film thickness L (µm)",100,1,500],["k","Conductivity κ (S/cm)",0.01,0.0001,1]],"Area-specific resistance","Ω cm²","L",p=>p.L*1e-4/p.k,1,"Area-specific resistance is not the measured resistance without an area convention."],
["capacitor-energy","Ideal capacitor stored energy","How does voltage window change stored energy?","W = ½CV²","Constant cell capacitance and no leakage or series losses; actual stability limits are system specific.",[["C","Cell capacitance C (F)",10,0.1,100],["V","Cell voltage V (V)",2,0,5]],"Stored energy W","J","V",p=>.5*p.C*p.V*p.V,20,"Quadratic voltage dependence does not justify exceeding the stability window."],
["electrolysis-energy","Electrical energy per mole of product","How do cell voltage and efficiency set electrical energy demand?","Wmol = {{nFVcell|ε}}","Constant full-cell voltage and target Faradaic fraction ε, no auxiliaries or compression; output kJ/mol. Use a product-specific electron count.",[["n","Electrons per product n",2,1,12],["V","Cell voltage Vcell (V)",1.8,0.1,5],["eff","Faradaic efficiency ε (fraction)",0.9,0.05,1]],"Electrical energy input","kJ/mol","V",p=>electrons(p.n)*F*p.V/p.eff/1000,385.9413,"This is electrical input only, not a complete process energy balance."],
["voltage-efficiency","Electrolyzer reversible-voltage efficiency","What fraction of electrical input corresponds to reversible Gibbs energy?","ηG = {{100 Erev ε|Vcell}}","Constant cell voltage and target FE fraction; reversible voltage for the same reaction/state. Gibbs-energy electrical efficiency, not thermoneutral or total system efficiency.",[["E","Reversible voltage Erev (V)",1.229,0.1,2],["V","Operating voltage Vcell (V)",1.8,1,4],["eff","Faradaic efficiency ε (fraction)",1,0.1,1]],"Gibbs-energy efficiency","%","V",p=>100*p.E*p.eff/p.V,68.27778,"Values above 100% call for examining conventions, external energy sources and the selected operating regime."],
["battery-energy","Ideal battery energy and mass basis","How does average discharge voltage determine specific energy?","Wspec = {{Q Vavg|m}}","Fixed delivered capacity in Ah, charge-weighted average discharge voltage in V, mass in kg. Output Wh/kg; distinguish active-material from cell or pack mass.",[["Q","Delivered capacity Q (Ah)",2,0.1,10],["V","Average discharge voltage Vavg (V)",3.6,0.1,5],["m","Declared mass m (kg)",0.05,0.01,1]],"Specific discharge energy","Wh/kg","Q",p=>p.Q*p.V/p.m,144,"Do not compare values using different mass boundaries."],
["solid-diffusion-time","Solid-state diffusion time scale","How does particle transport length influence a diffusion time?","τ = {{L²|D}}","Characteristic order-of-magnitude diffusion time for a fixed scalar solid-state diffusivity, L in µm and D in cm²/s. Exact modes depend on geometry and boundaries.",[["L","Transport length L (µm)",1,0.1,10],["D","Solid diffusivity D (cm²/s)",1e-10,1e-12,1e-8]],"Characteristic time","s","L",p=>(p.L*1e-4)**2/p.D,100,"This is a time scale, not a measured relaxation time or exact solution."],
["particle-area","Ideal spherical particle specific area","How does spherical particle diameter set area per mass?","S = {{6|ρd}}","Identical nonporous spheres with fully accessible area, density ρ in g/cm³, diameter d in nm, output m²/g. Real size distributions and contacts change accessibility.",[["rho","Density ρ (g/cm³)",10,1,25],["d","Particle diameter d (nm)",10,1,100]],"Ideal specific surface area","m²/g","d",p=>6000/(p.rho*p.d),60,"Geometric particle area is not automatically electrochemical active area."],
["xps-attenuation","Photoelectron overlayer attenuation","How does overlayer thickness reduce substrate intensity?","I/I₀ = exp[−d/(λ cos θ)]","Flat homogeneous overlayer, effective attenuation length λ in nm, emission angle θ from surface normal. Neglect elastic scattering changes and roughness.",[["d","Overlayer thickness d (nm)",2,0,10],["lambda","Attenuation length λ (nm)",2,0.2,5],["angle","Emission angle θ from normal (°)",0,0,75]],"Substrate intensity fraction","1","d",p=>Math.exp(-p.d/(p.lambda*Math.cos(p.angle*Math.PI/180))),0.36787944,"Angle and attenuation-length conventions must match the measurement."],
["scherrer","Scherrer coherent domain estimate","How does corrected diffraction broadening relate to coherent length?","L = {{Kλ|β cos θ}}","Size-only corrected FWHM β in radians of 2θ, measured 2θ in degrees, λ in Å; output nm. Shape factor K chosen by user; strain and instrument broadening must be separated.",[["K","Shape factor K",0.9,0.5,1.5],["lambda","Wavelength λ (Å)",1.5406,0.5,3],["beta","Size-only FWHM β (°)",0.5,0.05,3],["angle","Peak 2θ (°)",40,10,140]],"Coherent domain length","nm","beta",p=>p.K*p.lambda*.1/(p.beta*Math.PI/180*Math.cos(p.angle*Math.PI/360)),16.9087,"Coherent domain size is not necessarily particle diameter."],
["vibration-isotope","Ideal harmonic isotope shift","How does mass substitution shift a diatomic vibration?","ν₂/ν₁ = √(μ₁/μ₂), μ = m₁m₂/(m₁+m₂)","Harmonic isolated diatomic oscillator, unchanged force constant. Masses in atomic mass units; wavenumber in cm⁻¹. Coupled modes need normal-mode treatment.",[["m1","Unchanged atom mass (u)",16,1,200],["m2","Original second mass (u)",1,1,200],["m3","Substituted second mass (u)",2,1,200],["nu","Original wavenumber (cm⁻¹)",3600,100,4000]],"Predicted substituted wavenumber","cm⁻¹","m3",p=>p.nu*Math.sqrt((p.m1*p.m2/(p.m1+p.m2))/(p.m1*p.m3/(p.m1+p.m3))),2619.385,"Agreement supports but does not uniquely establish a vibrational assignment."],
["stark-tuning","Apparent vibrational tuning","How does a locally linear potential slope shift a vibrational band?","ν(E) = νref + s(E−Eref)","Empirical local linear tuning, slope in cm⁻¹/V, not a local field calibration. Coverage, bonding, orientation and potential reference may change.",[["nu","Reference wavenumber νref (cm⁻¹)",2000,100,4000],["s","Tuning slope s (cm⁻¹/V)",30,-100,100],["dE","Potential change E−Eref (V)",0.4,-1,1]],"Predicted band position","cm⁻¹","dE",p=>p.nu+p.s*p.dE,2012,"A potential-dependent band shift does not alone identify the interfacial electric field."]
];
// Each new model uses the same validated controls, chart, baseline and CSV engine.
for(const [id,title,question,equation,scope,fields,label,unit,sweep,fn,benchmark,note] of targetModelSpecs){
 const axis=fields.find(f=>f[0]===sweep);
 const eq=equation.replace(/\{\{([^|]+)\|([^}]+)\}\}/g, "($1)/($2)");
 const m=model(id,title,question,eq,scope,fields,p=>result(label,fn(p),unit,[axis[1],label+" ("+unit+")"],line(axis[3],axis[4],x=>fn({...p,[sweep]:x})),note));
 m.sweep=sweep;
 models.push(m);
}
