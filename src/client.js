const root = document.querySelector("#app"),
  single = document.documentElement.hasAttribute("data-single"),
  base = new URL(document.documentElement.dataset.base || "./", location.href);
const url = (r) => (single ? "#/" + r : new URL(r ? r + "/" : "", base).href);
const fmt = (x) => Number(x.toPrecision(5)).toString();
// Keep roundoff-scale fluctuations from defining an entire axis.
function plotDomain(min,max,fixed=null){
  if(fixed&&fixed.length===2&&Number.isFinite(fixed[0])&&Number.isFinite(fixed[1])&&fixed[0]<fixed[1]&&min>=fixed[0]&&max<=fixed[1])return fixed.slice();
  const scale=Math.max(Math.abs(min),Math.abs(max));
  if(min===max||max-min<=64*Number.EPSILON*scale){
    const center=min+(max-min)/2;
    const half=scale>0?Math.max(scale*.02,Number.MIN_VALUE):1;
    return [center-half,center+half];
  }
  return [min,max];
}
function plotTickLabels(min,max){
  const values=Array.from({length:5},(_,i)=>min+(max-min)*i/4);
  for(let precision=3;precision<=16;precision++){
    const labels=values.map(v=>String(Number(v.toPrecision(precision))));
    if(new Set(labels).size===values.length)return labels;
  }
  return values.map(String);
}
function graph({ points, axes, yDomain=null, xDomain=null }, baseline=null, energy=false) {
  let width = 600,
    height = 260,
    pad = 67,
    top = 18,
    bt = 60,
    right = 36;
  const all=baseline?[...points,...baseline.points]:points;
  let xs = all.map((v) => v[0]),
    ys = all.map((v) => v[1]);
  let xmin = Math.min(...xs),
    xmax = Math.max(...xs),
    ymin = Math.min(...ys),
    ymax = Math.max(...ys);
  if(energy){xmin-=.22;xmax+=.22;}
  [xmin,xmax]=plotDomain(xmin,xmax,xDomain);
  [ymin,ymax]=plotDomain(ymin,ymax,yDomain);
  if (axes[0] === "Re Z (Ω)") {
    const xspan = ((ymax - ymin) * (width - pad - right)) / (height - top - bt),
      yspan = ((xmax - xmin) * (height - top - bt)) / (width - pad - right);
    if (xspan > xmax - xmin) {
      let center = (xmin + xmax) / 2;
      xmin = center - xspan / 2;
      xmax = center + xspan / 2;
    } else {
      ymax = ymin + yspan;
    }
  }
  const px = (x) => pad + ((x - xmin) / (xmax - xmin)) * (width - pad - right),
    py = (y) =>
      height - bt - ((y - ymin) / (ymax - ymin)) * (height - bt - top);
  const xLabels=plotTickLabels(xmin,xmax),yLabels=plotTickLabels(ymin,ymax);
  let ticks = "";
  for (let i = 0; i < 5; i++) {
    let x = xmin + ((xmax - xmin) * i) / 4,
      y = ymin + ((ymax - ymin) * i) / 4;
    ticks +=
      '<path class="gridline" d="M' +
      pad +
      " " +
      py(y) +
      "H" +
      (width - right) +
      '"/><text class="plot-y-tick" x="' +
      (pad - 8) +
      '" y="' +
      (py(y) + 4) +
      '" text-anchor="end">' +
      yLabels[i] +
      '</text><text class="plot-x-tick" x="' +
      px(x) +
      '" y="' +
      (height - bt + 20) +
      '" text-anchor="middle">' +
      xLabels[i] +
      "</text>";
  }
  return (
    '<svg class="plot" viewBox="0 0 600 260" role="img" aria-label="' +
    esc(axes.join(" versus ")) +
    '; data table below">' +
    ticks +
    (baseline?'<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 4" points="'+baseline.points.map(([x,y])=>px(x)+","+py(y)).join(" ")+'"/>':"") +
    (energy?points.map(([x,y],i)=>'<path d="M'+px(x-.12)+' '+py(y)+'H'+px(x+.12)+'" stroke="var(--green)" stroke-width="3" fill="none"/>'+(i?'<path d="M'+px(points[i-1][0]+.12)+' '+py(points[i-1][1])+'L'+px(x-.12)+' '+py(y)+'" stroke="var(--green)" stroke-dasharray="4 3" fill="none"/>':"")).join(""):'<polyline fill="none" stroke="var(--green)" stroke-width="3" points="'+points.map(([x,y])=>px(x)+","+py(y)).join(" ")+'"/>') +
    '<text x="310" y="249" text-anchor="middle">' +
    esc(axes[0]) +
    '</text><text transform="translate(15 110) rotate(-90)" text-anchor="middle">' +
    esc(axes[1]) +
    "</text></svg>"
  );
}
function mountModel(m) {
  const target = document.querySelector("#model");
  target.innerHTML =
    '<div class="sectionhead"><h2>Parameters</h2><button id="reset">Reset</button></div>' +
    (m.id === "rrde"
      ? '<label>Example <select id="preset"><option>Partial peroxide recovery</option><option>Independent areas</option><option>Excess ring signal</option><option>Hydrogen interference</option></select></label>'
      : "") +
    '<div class="fields">' +
    m.fields
      .map(
        ([k, l, v, lo, hi]) =>
          "<label>" +
          l +
          (Array.isArray(v)
            ? '<select name="' +
              k +
              '">' +
              v.map((s) => "<option>" + s + "</option>").join("") +
              "</select>"
            : '<input name="' +
              k +
              '" type="number" step="any" min="' +
              lo +
              '" max="' +
              hi +
              '" value="' +
              v +
              '">') +
          "</label>",
      )
      .join("") +
    '</div><div id="output" aria-live="polite"></div>';
  const el = (k) => target.querySelector('[name="' + k + '"]');
  const sliderKeys = {
    kinetics: "eta",
    levich: "rpm",
    che: "U",
    "peroxide-flux": "secondary",
    faraday: "eff",
    reference: "ph",
    ir: "prior",
    langmuir: "a",
    "water-window": "pH",
    microdisk: "r",
    "diffusion-profile": "t",
    "capacitive-cv": "v",
    "faradaic-efficiency": "amount",
    "gas-yield": "eff",
    "oer-che": "U",
    "her-che": "U",
    "battery-rate": "I",
    "beer-lambert": "c",
    "atr-depth": "angle",
    "ratio-uncertainty": "sb",
    "rc-transient": "t",
    nernst: "Q",
    cv: "v",
    tafel: "j0",
    screening: "c",
  };
  const field = m.fields.find(([key]) => key === (m.sweep || sliderKeys[m.id]));
  let slider;
  if (field) {
    const [key, label, value, min, max] = field;
    const container = document.createElement("label");
    container.className = "slider";
    container.textContent = "Adjust " + label;
    slider = document.createElement("input");
    const logarithmic=min>0&&max/min>=100;
    const lo=logarithmic?Math.log10(min):min, hi=logarithmic?Math.log10(max):max;
    if(logarithmic)container.textContent+=" (logarithmic scale)";
    Object.assign(slider,{type:"range",min:lo,max:hi,step:(hi-lo)/1000,value:logarithmic?Math.log10(value):value});
    slider.dataset.log=logarithmic?"1":"0";
    slider.oninput=()=>{
      el(key).value=Number((logarithmic?10**Number(slider.value):Number(slider.value)).toPrecision(7));
      draw();
    };
    container.append(slider);
    target.querySelector(".fields").after(container);
  }
  let last, baseline=null;
  const isEnergy=["che","oer-che","her-che"].includes(m.id);
  function draw() {
    const out = target.querySelector("#output");
    try {
      if (m.id === "reference")
        el("off").disabled = el("refkind").value !== "Measured offset";
      if (m.id === "rrde") {
        el("ad").disabled = el("mode").value === "Currents";
        el("ar").disabled = el("mode").value !== "Independent densities";
      }
      if (m.id === "eis") {
        el("rs").disabled = !el("kind").value.startsWith("Rs");
        el("r").disabled = el("kind").value === "C";
        el("c").disabled = el("kind").value === "R";
      }
      let p = {};
      for (const [k, l, v, lo, hi] of m.fields) {
        let input = el(k);
        p[k] = input.disabled
          ? v
          : Array.isArray(v)
            ? input.value
            : input.valueAsNumber;
        if (
          !Array.isArray(v) &&
          (!Number.isFinite(p[k]) || p[k] < lo || p[k] > hi)
        )
          throw Error(l + " must be between " + lo + " and " + hi + ".");
      }
      if (slider) slider.value = slider.dataset.log==="1"?Math.log10(p[field[0]]):p[field[0]];
      last = m.calc(p);
      if(baseline&&baseline.axes.join("|")!==last.axes.join("|"))baseline=null;
      if (
        !Number.isFinite(last.value) ||
        last.points.some((row) => row.some((v) => !Number.isFinite(v)))
      )
        throw Error("Result outside numerical range.");
      out.innerHTML =
        '<div class="readout"><small>' +
        last.label +
        "</small><strong>" +
        fmt(last.value) +
        " <em>" +
        last.unit +
        "</em></strong><p>" +
        last.note +
        '</p></div><div class="sectionhead"><h3>Model prediction</h3><button id="csv">Export CSV ↓</button></div><div class="compare-controls"><button type="button" id="compare">'+(baseline?"Replace baseline":"Capture baseline")+'</button>'+(baseline?'<button type="button" id="clear-baseline">Clear baseline</button><span>Dashed orange: saved baseline · solid green: current</span>':"")+'</div><p class="chart-note">Calculated values, not experimental data. Axes scale to displayed series.'+(isEnergy?" Energy levels are thermodynamic states; dashed connections are not barriers.":"")+'</p>' +
        graph(last,baseline,isEnergy) +
        "<details><summary>View numerical series (" +
        last.points.length +
        ' points)</summary><div class="tablewrap"><table><thead><tr>' +
        last.axes.map((x) => "<th>" + x + "</th>").join("") +
        "</tr></thead><tbody>" +
        last.points
          .map(
            (row) =>
              "<tr>" +
              row.map((x) => "<td>" + fmt(x) + "</td>").join("") +
              "</tr>",
          )
          .join("") +
        "</tbody></table></div></details>";
      out.querySelector("#compare").onclick=()=>{baseline={points:last.points.map(row=>[...row]),axes:[...last.axes]};draw();};
      if(baseline)out.querySelector("#clear-baseline").onclick=()=>{baseline=null;draw();};
      out.querySelector("#csv").onclick = () => {
        let blob = new Blob(
            [[[...last.axes,...Object.keys(p).map(k=>"parameter:"+k)],...last.points.map(row=>[...row,...Object.values(p)])].map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n")],
            { type: "text/csv" },
          ),
          u = URL.createObjectURL(blob),
          a = document.createElement("a");
        a.href = u;
        a.download = m.id + ".csv";
        a.click();
        setTimeout(() => URL.revokeObjectURL(u), 1000);
      };
    } catch (e) {
      last = null;
      out.innerHTML =
        '<p class="notice" role="alert">' + esc(e.message) + "</p>";
    }
  }
  function defaults() {
    for (const [k, , v] of m.fields) el(k).value = Array.isArray(v) ? v[0] : v;
  }
  target.querySelector("#reset").onclick = () => {
    baseline=null;
    defaults();
    if (target.querySelector("#preset"))
      target.querySelector("#preset").selectedIndex = 0;
    draw();
  };
  target.querySelector(".fields").oninput = draw;
  if (m.id === "rrde")
    target.querySelector("#preset").onchange = (e) => {
      defaults();
      let i = e.target.selectedIndex;
      if (i === 1) {
        el("mode").value = "Independent densities";
        el("disk").value = -3;
        el("ring").value = 1;
      }
      if (i === 2) el("ring").value = 0.32;
      if (i === 3) el("ring").value = 0.25;
      draw();
      if (i === 3)
        target
          .querySelector(".readout p")
          ?.append(
            " Hydrogen evolution and ring hydrogen oxidation alone can produce this same ratio.",
          );
    };
  draw();
}
function searchResults(q) {
  const records = [
    ...libMaterials.map(m=>["materials/"+m[0],m[2],m[5],"Material",m.join(" ")]),
    ...libMethods.map(m=>["characterization/"+m[0],m[1],m[4],"Characterization",m.join(" ")]),
    ...wsExperiments.map(e=>["virtual-lab",e.title,e.scope,"Virtual experiment",e.id]),
    ...Object.entries(wsModes).map(([id,e])=>["research",e.title,e.desc,"Research analysis",id]),
    ...topics.map((t) => [
      artPath(t.id),
      t.title,
      t.summary,
      "Article",
      [t.id,t.body,t.example,t.control,t.limit,chapters[t.ch-1],...(reactionDetails[t.id]?.sections.flat()||[]),...(reactionDetails[t.id]?.equations.flat()||[]),reactionCatalog.find(x=>x[0]===t.id)?.join(" ")||""].join(" "),
    ]),
    ...models.map((m) => [
      toolPath(m.id),
      m.title,
      m.question,
      "Tool",
      m.id + " " + m.scope + " " + m.eq,
    ]),
    ...protocols.map(([s, id, g, ...rest], i) => [
      "lab",
      s,
      g,
      "Method",
      rest.join(" "),
      "protocol-" + i,
    ]),
    ...paths.map(([s,d,seq])=>["paths",s,d,"Learning path",seq]),
    ...trouble.map(([s, id, d], i) => [
      "analyze",
      s,
      d,
      "Diagnostic",
      id,
      "symptom-" + i,
    ]),
    ...Object.entries(glossary).map(([k, v]) => [
      "reference",
      k,
      v,
      "Definition",
      "",
    ]),
  ];
  const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let found = words.length
    ? records
        .filter((r) =>
          words.every((w) => r.join(" ").toLowerCase().includes(w)),
        )
        .sort(
          (a, b) =>
            Number(b[1].toLowerCase().includes(words[0])) -
            Number(a[1].toLowerCase().includes(words[0])),
        )
    : [];
  document.querySelector("#results").innerHTML = words.length
    ? "<p>" +
      found.length +
      " results</p>" +
      found
        .map(
          ([r, s, d, c, , anchor]) =>
            '<a class="row" href="' +
            url(r) +
            (anchor ? (single ? "?open=" : "#") + anchor : "") +
            '"><div><strong>' +
            s +
            "</strong><p>" +
            d +
            "</p></div><small>" +
            c +
            "</small></a>",
        )
        .join("")
    : "<p>Try “RRDE”, “reference drift”, or “impedance”.</p>";
}
function init() {
  const frag = location.hash.slice(2),
    route = single
      ? frag.split("?")[0]
      : document.documentElement.dataset.route || "",
    query = single
      ? new URLSearchParams(frag.split("?")[1])
      : new URLSearchParams(location.search);
  if (single) {
    root.innerHTML = page(titleFor(route) || route === "" ? route : "404", url);
    window.scrollTo(0, 0);
  }
  document.querySelector(".brand")?.setAttribute("aria-label","ElectroChem Atlas home");
  document.title =
    (titleFor(route) || "Page unavailable") + " · ElectroChem Atlas";
  document.querySelector("#menu").onclick = (e) => {
    let open = document.body.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  };
  document.body.classList.remove("open");
  document.querySelector("#side")?.addEventListener("click",e=>{if(e.target.closest("a")){document.body.classList.remove("open");document.querySelector("#menu").setAttribute("aria-expanded","false");}});
  document.onkeydown=e=>{if(e.key==="Escape"&&document.body.classList.contains("open")){document.body.classList.remove("open");const m=document.querySelector("#menu");m.setAttribute("aria-expanded","false");m.focus();}};
  document.querySelector("#theme").onclick = () => {
    let dark =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--mode")
        .trim() === "dark";
    document.documentElement.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("ec-theme", dark ? "light" : "dark");
    } catch {}
  };
  document.querySelectorAll("form.search").forEach((form) => {
    form.onsubmit = (e) => {
      e.preventDefault();
      let q = form.elements.q.value;
      location.href = url("search") + "?q=" + encodeURIComponent(q);
    };
  });
  if (route === "analyze"){mountDataWorkbench();libDiagnosticMount(url);}
  if (route === "knowledge-map") libMapMount(url);
  if (route === "virtual-lab") wsMountLab(url);
  if (route === "research") wsMountAnalysis();
  wsMountMechanism();
  if (route === "search") {
    let input = document.querySelector("input[name=q]");
    input.value = query.get("q") || "";
    searchResults(input.value);
    input.oninput = () => searchResults(input.value);
  }
  if (route.startsWith("explore/") && tool(route.slice(8))) mountModel(tool(route.slice(8)));
  if(route.startsWith("learn/")){
    const embedded=document.querySelector("[data-article-model]");
    if(embedded){
      const initial=tool(embedded.dataset.articleModel);
      mountModel(initial);
      const picker=document.querySelector("#article-model-picker");
      if(picker)picker.onchange=()=>{
        const m=tool(picker.value);
        document.querySelector("#active-model-description").innerHTML=typeset(m)+symbolTable(m.id)+"<p>"+esc(m.question)+"</p><p class=\"model-scope\">"+esc(m.scope)+"</p>";
        document.querySelector("#active-model-link").innerHTML='<a href="'+url(toolPath(m.id))+'">Open full tool →</a>';
        mountModel(m);
      };
    }
    const group=document.querySelector(".step-tabs");
    if(group)group.querySelectorAll("button").forEach(button=>button.onclick=()=>{
      document.querySelector(".mechanism-steps").dataset.medium=button.dataset.medium;
      group.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    });
  }
  let anchor = single ? query.get("open") : location.hash.slice(1);
  if (anchor) {
    let dst = document.getElementById(anchor);
    if (dst) {
      if (dst.tagName === "DETAILS") dst.open = true;
      dst.scrollIntoView();
    }
  }
  if (single)
    document.querySelector(".skip").onclick = (e) => {
      e.preventDefault();
      document.querySelector("main").focus();
    };
}
try {
  let t = localStorage.getItem("ec-theme");
  if (t) document.documentElement.dataset.theme = t;
} catch {}
init();
if (single) window.addEventListener("hashchange", init);
