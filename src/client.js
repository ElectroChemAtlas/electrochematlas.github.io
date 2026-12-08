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
function plotTickLabels(min,max,count=5){
  const values=Array.from({length:count},(_,i)=>min+(max-min)*i/(count-1));
  for(let precision=3;precision<=16;precision++){
    const labels=values.map(v=>String(Number(v.toPrecision(precision))));
    if(new Set(labels).size===values.length)return labels;
  }
  return values.map(String);
}
let graphClipId=0;
function graph({ points, axes, yDomain=null, xDomain=null, scatter=false, layout=null }, baseline=null, energy=false, view=null) {
  const original={points,axes,yDomain,xDomain,scatter,...(layout?{layout}:{})};
  const rawBaseline=baseline;
  if(view){
    const transform=([x,y])=>[view.logX?Math.log10(x):x,view.logY?Math.log10(y):y];
    if([...points,...(baseline?.points||[])].some(([x,y])=>(view.logX&&x<=0)||(view.logY&&y<=0)))throw Error("Logarithmic axes require strictly positive values across visible traces.");
    points=points.map(transform);baseline=baseline?{points:baseline.points.map(transform)}:null;
    axes=axes.map((a,i)=>(i===0?view.logX:view.logY)?"log₁₀ of numerical "+a:a);
    if(view.logX)xDomain=null;if(view.logY)yDomain=null;
  }
  let width = layout?.width ?? 600,
    height = layout?.height ?? 260,
    pad = layout?.pad ?? 67,
    top = layout?.top ?? 18,
    bt = layout?.bt ?? 60,
    right = layout?.right ?? 36;
  const tickCount=layout?.ticks??5;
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
  if(view?.xRange)[xmin,xmax]=view.xRange;
  if(view?.yRange)[ymin,ymax]=view.yRange;
  if(![xmin,xmax,ymin,ymax].every(Number.isFinite)||!(xmax>xmin&&ymax>ymin)||!Number.isFinite(xmax-xmin)||!Number.isFinite(ymax-ymin))throw Error("Plot ranges must have finite positive spans.");
  if (layout ? layout.equalAspect===true : axes[0] === "Re Z (Ω)") {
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
  const clip="atlas-plot-clip-"+(++graphClipId);
  const px = (x) => pad + ((x - xmin) / (xmax - xmin)) * (width - pad - right),
    py = (y) =>
      height - bt - ((y - ymin) / (ymax - ymin)) * (height - bt - top);
  const xLabels=plotTickLabels(xmin,xmax,tickCount),yLabels=plotTickLabels(ymin,ymax,tickCount);
  let ticks = "";
  for (let i = 0; i < tickCount; i++) {
    let x = xmin + ((xmax - xmin) * i) / (tickCount-1),
      y = ymin + ((ymax - ymin) * i) / (tickCount-1);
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
    '<svg class="plot" viewBox="0 0 '+width+' '+height+'" role="img" aria-label="' +
    esc(axes.join(" versus ")) +
    '; data table below" data-plot="' + esc(JSON.stringify({data:original,baseline:rawBaseline?{points:rawBaseline.points}:null,energy})) + '" data-domain="'+esc(JSON.stringify([xmin,xmax,ymin,ymax]))+'">' +
    ticks + '<defs><clipPath id="'+clip+'"><rect x="'+pad+'" y="'+top+'" width="'+(width-pad-right)+'" height="'+(height-top-bt)+'"/></clipPath></defs><g clip-path="url(#'+clip+')">' +
    (baseline?(scatter?baseline.points.map(([x,y])=>'<circle class="plot-baseline-sample" cx="'+px(x)+'" cy="'+py(y)+'" r="2.8" fill="none" stroke="var(--accent)" stroke-width="1.5"/>').join(""):'<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 4" points="'+baseline.points.map(([x,y])=>px(x)+","+py(y)).join(" ")+'"/>'):"") +
    (energy?points.map(([x,y],i)=>'<path d="M'+px(x-.12)+' '+py(y)+'H'+px(x+.12)+'" stroke="var(--green)" stroke-width="3" fill="none"/>'+(i?'<path d="M'+px(points[i-1][0]+.12)+' '+py(points[i-1][1])+'L'+px(x-.12)+' '+py(y)+'" stroke="var(--green)" stroke-dasharray="4 3" fill="none"/>':"")).join(""):scatter?points.map(([x,y])=>'<circle class="plot-sample" cx="'+px(x)+'" cy="'+py(y)+'" r="2" fill="var(--green)"/>').join(""):'<polyline fill="none" stroke="var(--green)" stroke-width="3" points="'+points.map(([x,y])=>px(x)+","+py(y)).join(" ")+'"/>') +
    '</g><text x="'+(layout?(pad+width-right)/2:310)+'" y="'+(layout?height-11:249)+'" text-anchor="middle">' +
    esc(axes[0]) +
    '</text><text transform="translate(15 '+(layout?(top+height-bt)/2:110)+') rotate(-90)" text-anchor="middle">' +
    esc(axes[1]) +
    "</text></svg>"
  );
}

function plotViewRange(raw,log){
 const v=raw.map(x=>typeof x==="string"&&x.trim()===""?NaN:Number(x));if(v.some(x=>!Number.isFinite(x))||v[0]>=v[1]||(log&&v[0]<=0))throw Error("Enter a finite increasing range"+(log?" with positive limits.":"."));const range=log?v.map(Math.log10):v;if(!(range[1]>range[0])||!Number.isFinite(range[1]-range[0]))throw Error("Range collapses or overflows in the selected coordinates.");return range;
}
function plotExportSVG(svg){
 const copy=svg.cloneNode(true);copy.removeAttribute("data-plot");copy.removeAttribute("data-domain");
 const bounds=copy.getAttribute("viewBox")?.trim().split(/\s+/).map(Number),w=bounds?.[2]>0?bounds[2]:600,h=bounds?.[3]>0?bounds[3]:260;
 copy.setAttribute("xmlns","http://www.w3.org/2000/svg");copy.setAttribute("width",String(2*w));copy.setAttribute("height",String(2*h));copy.setAttribute("style","color:#182c24;background:#fff;font-family:Arial,sans-serif;font-size:12px");
 const background=document.createElementNS("http://www.w3.org/2000/svg","rect");background.setAttribute("width",String(w));background.setAttribute("height",String(h));background.setAttribute("fill","#fff");copy.insertBefore(background,copy.firstChild);
 copy.querySelectorAll("text").forEach(t=>t.setAttribute("fill","#182c24"));
 copy.querySelectorAll("[stroke]").forEach(t=>{if(t.getAttribute("stroke")==="var(--green)")t.setAttribute("stroke","#236b52");if(t.getAttribute("stroke")==="var(--accent)")t.setAttribute("stroke","#b27135");});
 copy.querySelectorAll("[fill]").forEach(t=>{if(t.getAttribute("fill")==="var(--green)")t.setAttribute("fill","#236b52");});
 copy.querySelectorAll(".gridline").forEach(t=>{t.setAttribute("stroke","#d3dad6");t.setAttribute("fill","none");});
 return new XMLSerializer().serializeToString(copy);
}
function plotControls(svg){
 if(svg.closest(".plot-workspace")||!svg.dataset.plot)return;
 let record;try{record=JSON.parse(svg.dataset.plot);}catch{return;}
 const wrap=document.createElement("div");wrap.className="plot-workspace";
 svg.before(wrap);wrap.append(svg);
 const bar=document.createElement("details");bar.className="plot-tools";bar.innerHTML='<summary>Plot controls · zoom, axes & export</summary><div class="plot-options"><label>X minimum<input data-v="x0" type="number" step="any"></label><label>X maximum<input data-v="x1" type="number" step="any"></label><label>Y minimum<input data-v="y0" type="number" step="any"></label><label>Y maximum<input data-v="y1" type="number" step="any"></label></div><div class="plot-toggle"><label><input data-v="logX" type="checkbox"> Log₁₀ X</label><label><input data-v="logY" type="checkbox"> Log₁₀ Y</label><label><input data-v="baseline" type="checkbox" checked> Comparison trace</label></div><div class="plot-actions"><button type="button" data-do="apply">Apply ranges</button><button type="button" data-do="zoom">Zoom in</button><button type="button" data-do="out">Zoom out</button><button type="button" data-do="left" aria-label="Pan left">←</button><button type="button" data-do="right" aria-label="Pan right">→</button><button type="button" data-do="up" aria-label="Pan up">↑</button><button type="button" data-do="down" aria-label="Pan down">↓</button><button type="button" data-do="reset">Reset</button><button type="button" data-do="expand">Expand plot</button><button type="button" data-do="svg">SVG</button><button type="button" data-do="png">PNG</button></div><p class="model-scope" data-v="note">Display only; original values and numerical exports are unchanged. Log axes show log₁₀ of the numerical value in the displayed unit (quantity divided by that unit). Hover or tap for the nearest displayed primary sample.</p><p class="model-scope" data-v="cursor" role="status"></p><p class="notice" data-v="error" hidden></p>';
 wrap.insertBefore(bar,svg);
 const get=k=>bar.querySelector('[data-v="'+k+'"]');
 const special=record.energy||record.data.axes[0]==="Re Z (Ω)";
 let view={logX:false,logY:false,xRange:null,yRange:null},show=true,current=svg;
 get("baseline").disabled=!record.baseline;
 if(special){get("logX").disabled=get("logY").disabled=true;get("note").textContent+=" Energy diagrams and Nyquist plots retain their original linear representation; Nyquist ranges may expand to preserve equal axis scaling.";}
 function sync(){let [x0,x1,y0,y1]=JSON.parse(current.dataset.domain);[x0,x1,y0,y1]=[view.logX?10**x0:x0,view.logX?10**x1:x1,view.logY?10**y0:y0,view.logY?10**y1:y1];for(const [k,v] of Object.entries({x0,x1,y0,y1}))get(k).value=String(v);}
 function draw(next,baseline){const h=graph(record.data,baseline?record.baseline:null,record.energy,next);const tmp=document.createElement("div");tmp.innerHTML=h;const replacement=tmp.firstElementChild;current.replaceWith(replacement);current=replacement;view=next;show=baseline;sync();get("error").hidden=true;}
 function error(e){get("error").textContent=e.message;get("error").hidden=false;}
 bar.addEventListener("click",e=>{const b=e.target.closest("[data-do]");if(!b)return;try{
 const mode=b.dataset.do;
 if(mode==="apply"){let logX=get("logX").checked,logY=get("logY").checked;draw({logX,logY,xRange:plotViewRange([get("x0").value,get("x1").value],logX),yRange:plotViewRange([get("y0").value,get("y1").value],logY)},get("baseline").checked);}
 else if(mode==="reset"){get("logX").checked=get("logY").checked=false;get("baseline").checked=true;draw({logX:false,logY:false,xRange:null,yRange:null},true);}
 else if(mode==="zoom"||mode==="out"){const d=JSON.parse(current.dataset.domain),factor=mode==="zoom"?.65:1/.65,range=(a,b)=>{const mid=a+(b-a)/2,half=(b-a)*factor/2;return[mid-half,mid+half];};draw({...view,xRange:range(d[0],d[1]),yRange:range(d[2],d[3])},show);}
 else if(["left","right","up","down"].includes(mode)){const [a,b,c,d]=JSON.parse(current.dataset.domain),dx=(b-a)*.2*(mode==="left"?-1:mode==="right"?1:0),dy=(d-c)*.2*(mode==="down"?-1:mode==="up"?1:0);draw({...view,xRange:[a+dx,b+dx],yRange:[c+dy,d+dy]},show);}
 else if(mode==="expand"){wrap.classList.toggle("plot-expanded");b.textContent=wrap.classList.contains("plot-expanded")?"Close expanded plot":"Expand plot";}
 else if(mode==="svg"){wsDownload("atlas-plot.svg",plotExportSVG(current),"image/svg+xml");}
 else if(mode==="png"){const u=URL.createObjectURL(new Blob([plotExportSVG(current)],{type:"image/svg+xml"})),img=new Image();img.onload=()=>{try{const canvas=document.createElement("canvas");canvas.width=1800;canvas.height=780;canvas.getContext("2d").drawImage(img,0,0,1800,780);canvas.toBlob(blob=>{if(blob)wsDownload("atlas-plot.png",blob,"image/png");},"image/png");}finally{URL.revokeObjectURL(u);}};img.onerror=()=>{URL.revokeObjectURL(u);error(Error("PNG export failed; use SVG."));};img.src=u;}
 }catch(e){error(e);}});
 const cursor=e=>{if(!bar.open||!current.contains(e.target))return;const matrix=current.getScreenCTM();if(!matrix)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse()),[a,b,c,d]=JSON.parse(current.dataset.domain);if(p.x<67||p.x>564||p.y<18||p.y>200)return;
 const fx=a+(p.x-67)/497*(b-a),fy=c+(200-p.y)/182*(d-c);let nearest=null,dist=Infinity;
 for(const [x,y] of record.data.points){const xx=view.logX?Math.log10(x):x,yy=view.logY?Math.log10(y):y;if(xx<a||xx>b||yy<c||yy>d)continue;const q=((xx-fx)/(b-a)*497)**2+((yy-fy)/(d-c)*182)**2;if(q<dist){dist=q;nearest=[x,y];}}
 get("cursor").textContent=nearest?"Nearest displayed primary sample: x = "+nearest[0].toPrecision(7)+", y = "+nearest[1].toPrecision(7):"No displayed sample within these ranges.";};
 wrap.addEventListener("pointermove",cursor);wrap.addEventListener("pointerup",cursor);
 wrap.addEventListener("keydown",e=>{if(e.key==="Escape"&&wrap.classList.contains("plot-expanded")){wrap.classList.remove("plot-expanded");bar.querySelector('[data-do="expand"]').textContent="Expand plot";}});
 sync();
}
function mountFigureControls(){
 document.querySelectorAll("figure.science-figure, .lib-feature").forEach((fig,index)=>{if(!fig.querySelector("svg")||fig.querySelector(".figure-expand"))return;const b=document.createElement("button");b.type="button";b.className="figure-expand";b.textContent="Expand figure";const caption=fig.querySelector("figcaption")?.textContent.trim()||fig.querySelector("svg title")?.textContent.trim()||"Figure "+(index+1);b.setAttribute("aria-label","Expand figure: "+caption);b.onclick=()=>{const expanded=fig.classList.toggle("figure-expanded");b.textContent=expanded?"Close expanded figure":"Expand figure";b.setAttribute("aria-expanded",String(expanded));b.setAttribute("aria-label",(expanded?"Close expanded figure: ":"Expand figure: ")+caption);};b.setAttribute("aria-expanded","false");fig.append(b);fig.addEventListener("keydown",e=>{if(e.key==="Escape"&&fig.classList.contains("figure-expanded"))b.click();});});
}
function mountPlotControls(){
 document.querySelectorAll("svg.plot[data-plot]").forEach(plotControls);
}


// Keep the teaching illustration independent of the model readout, graph, CSV,
// baseline and numerical table. A visualization error must never hide a valid model result.
function mountFoundationVisual(target,m){
 const article=target.closest("[data-foundation-lesson]"),lesson=article?.dataset.foundationLesson,spec=foundationVisuals[lesson];
 if(!spec||spec.model!==m.id)return null;
 const panel=document.createElement("section");panel.className="fv-panel";panel.dataset.foundationVisual=lesson;panel.setAttribute("aria-label","Live physical illustration");
 target.querySelector("#output").before(panel);
 let cursor=200;
 return {
  update(p,result){
   try{
    const state=fvState(lesson,p,result);
    panel.innerHTML=fvMarkup(state,cursor);
    const scrub=panel.querySelector("[data-fv-scrub]");
    if(scrub){scrub.oninput=()=>{
     cursor=Number(scrub.value);
     panel.querySelector("[data-fv-cv-plots]").innerHTML=fvCVPlots(state,cursor);
     const summary=fvCursorSummary(state,cursor);
     panel.querySelector("[data-fv-cursor-status]").textContent=summary;
     scrub.setAttribute("aria-valuetext",summary);
    };scrub.setAttribute("aria-valuetext",fvCursorSummary(state,cursor));}
   }catch(e){panel.innerHTML='<p class="notice" role="status">Illustration unavailable for this model state. The numerical model below remains separate. '+esc(e.message)+'</p>';}
  },
  clear(){panel.innerHTML='<p class="model-scope">Correct the model parameters to update the physical illustration.</p>';},
  reset(){cursor=200;}
 };
}

function mountModel(m,query=null) {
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
    '</div><div class="ws-buttons"><a id="model-share" href="'+url(toolPath(m.id))+'">Link to this configuration</a><button type="button" id="model-config">Export configuration JSON</button></div><p class="model-scope">The share link and JSON record the model ID, all parameter values and selected representation. CSV retains the numerical series and parameter columns.</p><div id="output" aria-live="polite"></div>';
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
  const physicalVisual=mountFoundationVisual(target,m);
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
      if (slider) {slider.value = slider.dataset.log==="1"?Math.log10(p[field[0]]):p[field[0]];slider.setAttribute("aria-valuetext",String(p[field[0]])+" "+field[1]);}
      if(m.id==="eis"){const details=document.querySelector("#active-model-description")||document.querySelector("#selected-model-equation");if(details)details.innerHTML=eisCircuitMarkup(p.kind)+(document.querySelector("#active-model-description")?"<p>"+esc(m.question)+"</p>":"");}
      last = m.calc(p);
      const values=Object.fromEntries(m.fields.map(([k])=>[k,el(k).value])),params=Object.fromEntries(Object.entries(values).map(([k,v])=>["p_"+k,v]));
      target.querySelector("#model-share").href=kgURL({route:toolPath(m.id),params},url);
      target.querySelector("#model-config").onclick=()=>wsDownload(m.id+"-configuration.json",JSON.stringify({version:ATLAS_VERSION,model:m.id,parameters:p,inputValues:values,axes:last.axes,domain:m.scope},null,2),"application/json");
      if(baseline&&baseline.axes.join("|")!==last.axes.join("|"))baseline=null;
      if (
        !Number.isFinite(last.value) ||
        last.points.some((row) => row.some((v) => !Number.isFinite(v))) ||
        (last.exportRows && (last.exportRows.length!==last.points.length || last.exportRows.some(row=>row.length!==last.exportColumns.length||row.some(v=>!Number.isFinite(v)))))
      )
        throw Error("Result outside numerical range.");
      out.innerHTML =
        '<div class="readout"><small>' +
        last.label +
        "</small><strong>" +
        (last.uninterpretable?"Not interpretable":fmt(last.value)+" <em>"+last.unit+"</em>") +
        "</strong><p>" +
        last.note +
        '</p></div><div class="sectionhead"><h3>Model prediction</h3><button id="csv">Export CSV ↓</button></div><div class="compare-controls"><button type="button" id="compare">'+(baseline?"Replace baseline":"Capture baseline")+'</button>'+(baseline?'<button type="button" id="clear-baseline">Clear baseline</button><span>'+ (last.scatter?"Open orange: saved baseline · green points: current":"Dashed orange: saved baseline · solid green: current") +'</span>':"")+'</div><p class="chart-note">Calculated values, not experimental data. Axes scale to displayed series.'+(isEnergy?" Energy levels are thermodynamic states; dashed connections are not barriers.":"")+'</p>' +
        graph(last,baseline,isEnergy) +
        "<details><summary>View numerical series (" +
        last.points.length +
        ' points)</summary><div class="tablewrap"><table><thead><tr>' +
        [...last.axes,...(last.exportColumns||[])].map((x) => "<th>" + x + "</th>").join("") +
        "</tr></thead><tbody>" +
        last.points
          .map(
            (row,i) =>
              "<tr>" +
              [...row,...(last.exportRows?.[i]||[])].map((x) => "<td>" + fmt(x) + "</td>").join("") +
              "</tr>",
          )
          .join("") +
        "</tbody></table></div></details>";
      physicalVisual?.update(p,last);
      out.querySelector("#compare").onclick=()=>{baseline={points:last.points.map(row=>[...row]),axes:[...last.axes]};draw();};
      if(baseline)out.querySelector("#clear-baseline").onclick=()=>{baseline=null;draw();};
      out.querySelector("#csv").onclick = () => {
        let blob = new Blob(
            [[[...last.axes,...(last.exportColumns||[]),...Object.keys(p).map(k=>"parameter:"+k)],...last.points.map((row,i)=>[...row,...(last.exportRows?.[i]||[]),...Object.values(p)])].map(row=>row.map(v=>'"'+(Object.is(v,-0)?"-0":String(v)).replace(/"/g,'""')+'"').join(",")).join("\n")],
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
      physicalVisual?.clear();
      out.innerHTML =
        '<p class="notice" role="alert">' + esc(e.message) + "</p>";
    }
  }
  function defaults() {
    for (const [k, , v] of m.fields) el(k).value = Array.isArray(v) ? v[0] : v;
  }
  target.querySelector("#reset").onclick = () => {
    baseline=null;
    physicalVisual?.reset();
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
  if(query)for(const [k,,v,lo,hi] of m.fields){const raw=query.get("p_"+k);if(raw===null)continue;if(Array.isArray(v)?v.includes(raw):raw.trim()!==""&&Number.isFinite(Number(raw))&&Number(raw)>=lo&&Number(raw)<=hi)el(k).value=raw;}
  draw();
}
function searchResults(q) {
  const records = [
    ["explore/ir-tafel","Influence of iR Compensation on Tafel Analysis","Interactive intrinsic, local and fitted slope comparison; residual resistance, geometry and current-density fitting window","Specialist simulator","ir iR compensation Tafel analysis slope ohmic uncompensated resistance electrolyte kinetics fitting measurement artifacts current density Butler Volmer"],
    ...Object.entries(wsMechanisms).map(([id,d])=>["learn/"+id,d.title+" molecular pathways",d.note,"Mechanism",d.paths.map(p=>p.label).join(" "),"mechanism"]),
    ...libMaterials.map(m=>["materials/"+m[0],m[2],m[5],"Material",m.join(" ")]),
    ...libMethods.map(m=>["characterization/"+m[0],m[1],m[4],"Characterization",m.join(" ")]),
    ...wsExperiments.map(e=>["virtual-lab",e.title,e.scope,"Virtual experiment",e.id,"",{experiment:e.id}]),
    ...Object.entries(wsModes).map(([id,e])=>["research",e.title,e.desc,"Research analysis",id,"",{analysis:id}]),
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
      protocolSlug(id,s),
    ]),
    ...studyCourses().map(c=>["paths",c.title,c.objective,"Learning path",c.lessons.join(" "),"course-"+c.id]),
    ...kgSearchExtras(),
    ...trouble.map(([s, id, d], i) => [
      "analyze",
      s,
      d,
      "Diagnostic",
      id,
      troubleAnchor(i),
    ]),
    ...Object.entries(glossary).map(([k, v]) => [
      "reference",
      k,
      v,
      "Definition",
      "",
      glossaryAnchor(k),
    ]),
  ];
  const norm=s=>String(s).normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
  const canonical=s=>norm(s).replace(/\brotating ring (?:disk|disc)(?: electrode)?\b|\bring (?:disk|disc)(?: selectivity)?\b/g,"rrde").replace(/\boxygen reduction(?: reaction)?\b/g,"orr");
  const phrase=norm(q),query=canonical(q),words=query.split(" ").filter(Boolean);
  const titleScore=r=>{const title=norm(r[1]),alias=canonical(r[1]),id=canonical(r[4]?.split(" ")[0]||"");return (query==="orr"&&r[0]==="learn/orr-chemistry"&&r[3]==="Article"?2000:0)+(title===phrase?1000:0)+(title.startsWith(phrase)?600:0)+(r[3]==="Article"&&title.startsWith(phrase)?50:0)+(alias===query?250:0)+(id===query?150:0)+(alias.startsWith(query)?80:0)+(title.includes(phrase)?40:0)+(words.every(w=>alias.includes(w))?20:0);};
  let found=words.length?records.filter(r=>words.every(w=>canonical(r.join(" ")).includes(w))).sort((a,b)=>titleScore(b)-titleScore(a)):[];
  const filter=document.getElementById("search-type");
  if(filter&&filter.options.length===1){for(const type of [...new Set(records.map(r=>r[3]))].sort()){const o=document.createElement("option");o.value=o.textContent=type;filter.append(o);}}
  if(filter&&filter.value!=="all")found=found.filter(r=>r[3]===filter.value);
  const seen=new Set();found=found.filter(([r,,,type,,anchor,params])=>{const key=type+"|"+kgURL({route:r,anchor,params},url);if(seen.has(key))return false;seen.add(key);return true;});
  document.querySelector("#results").innerHTML = words.length
    ? "<p>" +
      found.length +
      " results</p>" +
      found
        .map(
          ([r, s, d, c, , anchor,params]) =>
            '<a class="row" href="' +
            esc(kgURL({route:r,anchor,params},url)) +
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
function mountAtlasDiscovery(){
 document.querySelectorAll(".catalog-filter").forEach(box=>{
  const catalog=document.getElementById(box.dataset.filterFor);if(!catalog)return;
  const cards=[...catalog.querySelectorAll("[data-atlas-category]")],buttons=[...box.querySelectorAll("[data-category]")],input=box.querySelector("[data-catalog-query]"),status=box.querySelector(".catalog-status");let category="all";
  const update=()=>{const q=input.value.trim().toLowerCase();let count=0;for(const card of cards){const show=(category==="all"||card.dataset.atlasCategory===category)&&card.textContent.toLowerCase().includes(q);card.hidden=!show;if(show)count++;}status.textContent=count+" of "+cards.length+" entries"+(count?"":" · Try another category or search term.");};
  buttons.forEach(b=>b.onclick=()=>{category=b.dataset.category;buttons.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));update();});input.oninput=update;
 });
 document.querySelectorAll("[data-simple-filter]").forEach(input=>{const list=document.getElementById(input.dataset.simpleFilter);if(!list)return;input.oninput=()=>{const q=input.value.trim().toLowerCase();for(const child of list.children)child.hidden=!child.textContent.toLowerCase().includes(q);};});
 const modelQuery=document.getElementById("model-query"),modelCategory=document.getElementById("model-category");
 if(modelQuery&&modelCategory){const update=()=>{const q=modelQuery.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let n=0;for(const row of document.querySelectorAll("#model-discovery > a")){row.hidden=!(modelCategory.value==="all"||row.dataset.group===modelCategory.value)||!q.every(w=>row.textContent.toLowerCase().includes(w));if(!row.hidden)n++;}document.getElementById("model-status").textContent=n+" matching models";};modelQuery.oninput=modelCategory.onchange=update;}
 const search=document.getElementById("protocol-search");
 if(search){const groups=[...document.querySelectorAll("[data-protocol-group]")],status=document.getElementById("protocol-status");let saved=null;
  const category=document.getElementById("protocol-category");const update=()=>{const q=search.value.trim().toLowerCase(),active=q||category.value!=="all";if(active&&!saved)saved=groups.map(g=>g.open);let total=0;groups.forEach((g,i)=>{const cards=[...g.querySelectorAll(".protocol-card")];let count=0;cards.forEach(card=>{const show=(category.value==="all"||category.value===g.dataset.protocolGroup)&&(!q||card.textContent.toLowerCase().includes(q)||g.querySelector("summary").textContent.toLowerCase().includes(q));card.hidden=!show;if(show)count++;});total+=count;g.hidden=count===0;g.querySelector(".group-count").textContent=count;if(active)g.open=count>0;else if(saved)g.open=saved[i];});if(!active)saved=null;status.textContent=total+" protocols"+(total?q?" matching your search.":" · Select a category to browse.":" · No matching protocols.");};search.oninput=category.onchange=update;
 }
}
function mountCurriculumIndex(){
 const controls=document.getElementById("curriculum-controls");if(!controls)return;
 const subject=document.getElementById("curriculum-subject"),level=document.getElementById("curriculum-level"),query=document.getElementById("curriculum-query"),reset=document.getElementById("curriculum-reset"),status=document.getElementById("curriculum-status");
 const chapters=[...document.querySelectorAll("[data-curriculum-chapter]")];let saved=null;
 const normalize=s=>s.normalize("NFKC").toLowerCase().replace(/−/g,"-");
 const update=()=>{
  const words=normalize(query.value).trim().split(/\s+/).filter(Boolean),active=subject.value!=="all"||level.value!=="all"||words.length>0;
  if(active&&!saved)saved=chapters.map(c=>c.open);
  let total=0;
  chapters.forEach((chapter,i)=>{
   let count=0;
   for(const lesson of chapter.querySelectorAll("[data-lesson-id]")){
    const show=(subject.value==="all"||chapter.dataset.curriculumSubject===subject.value)&&(level.value==="all"||lesson.dataset.learnLevel===level.value)&&words.every(w=>normalize(lesson.dataset.learnSearch).includes(w));
    lesson.hidden=!show;if(show)count++;
   }
   chapter.hidden=count===0;chapter.querySelector("[data-curriculum-count]").textContent=count;total+=count;
   if(active)chapter.open=count>0;else if(saved)chapter.open=saved[i];
  });
  if(!active)saved=null;
  status.textContent=total+" of "+document.querySelectorAll("[data-lesson-id]").length+" lessons"+(total?active?" matching your filters.":" · Select a chapter to browse.":" · No matching lessons. Reset or try another search.");
 };
 subject.onchange=level.onchange=query.oninput=update;
 reset.onclick=()=>{subject.value=level.value="all";query.value="";update();};
 controls.hidden=false;update();
}
function mountStudyExercise(){
 const box=document.querySelector("[data-exercise-lesson]");if(!box)return;
 let seed=0;const lesson=box.dataset.exerciseLesson,content=box.querySelector("[data-exercise-content]");
 const draw=()=>{
  const ex=studyExercise(lesson,seed);content.innerHTML=studyExerciseContent(ex);
  const input=content.querySelector("[data-exercise-input]"),feedback=content.querySelector("[data-exercise-feedback]"),answer=content.querySelector("[data-exercise-answer]");
  input.hidden=false;answer.open=false;
  const retry=()=>{feedback.textContent="";answer.open=false;input.querySelectorAll("input[type=radio]").forEach(r=>r.checked=false);const v=input.querySelector("[data-exercise-value],[data-exercise-reasoning]");if(v)v.value="";(input.querySelector("input,textarea")||input.querySelector("button")).focus();};
  input.querySelector("[data-exercise-retry]").onclick=retry;
  const next=input.querySelector("[data-exercise-next]");if(next)next.onclick=()=>{seed=(seed+1)%32;draw();content.querySelector("[data-exercise-next]").focus();};
  const reset=input.querySelector("[data-exercise-reset]");if(reset)reset.onclick=()=>{seed=0;draw();content.querySelector("[data-exercise-reset]").focus();};
  input.querySelector("[data-exercise-check]").onclick=()=>{
   if(ex.type==="number"){const result=studyGrade(ex,input.querySelector("[data-exercise-value]").value,input.querySelector("[data-exercise-unit]").value);feedback.textContent=!result.valid?"Enter a finite numerical value and choose a unit.":result.correct?"Correct. "+ex.rationale:"Not within tolerance. Check units, signs and the equation; retry or open the model answer.";if(result.correct)answer.open=true;}
   else if(ex.choices){const selected=input.querySelector("input:checked");if(!selected){feedback.textContent="Select an answer first.";return;}const i=Number(selected.value);feedback.textContent=(i===ex.correct?"Correct. ":"Not quite. ")+ex.choices[i][1]+" "+(i===ex.correct?ex.rationale:"Try again or open the model answer.");if(i===ex.correct)answer.open=true;}
   else{feedback.textContent="Compare your reasoning with the model answer; no automatic grade is assigned.";answer.open=true;}
  };
 };draw();
}
function mountStudyProgress(query){
 const panel=document.querySelector("[data-study-progress]");if(!panel)return;
 const lesson=document.querySelector("[data-study-lesson]"),context=lesson?.querySelector("[data-study-course-context]"),mark=lesson?.querySelector("[data-study-mark]");
 const courses=studyCourses(),course=courses.find(c=>c.id===query.get("course")&&c.lessons.includes(lesson?.dataset.studyLesson));
 const key="ec-learning-v1:"+new URL(url(""),location.href).pathname;
 const status=panel.querySelector("[data-study-status]"),enable=panel.querySelector("[data-study-enable]"),reset=panel.querySelector("[data-study-reset]"),disable=panel.querySelector("[data-study-disable]");
 let state=null,available=true,problem="";
 try{const raw=localStorage.getItem(key);if(raw!==null)state=studyProgressDecode(raw);}
 catch{available=false;problem="Learning progress storage is unavailable or has an unrecognized format. Existing data were not overwritten.";}
 function sync(){
  const done=new Set(state?.completed||[]);
  panel.hidden=false;enable.hidden=!!state;enable.disabled=!available;reset.hidden=!state;disable.hidden=!state&&!problem;
  if(mark){mark.hidden=!state;mark.textContent=done.has(lesson.dataset.studyLesson)?"Unmark lesson":"Mark lesson as read";}
  status.textContent=problem||(state?done.size+" lessons marked as read in this browser. Marks are shared across courses; they indicate reading, not proficiency.":"Learning progress is off. Enable it only if you want to save reading marks locally.");
  document.querySelectorAll("[data-course]").forEach(box=>{
   const c=courses.find(x=>x.id===box.dataset.course),remaining=c.lessons.find(id=>!done.has(id)),count=c.lessons.filter(id=>done.has(id)).length;
   box.querySelector("[data-course-count]").textContent=state?" · "+count+"/"+c.lessons.length+" marked":"";
   const resume=box.querySelector("[data-course-resume]");resume.href=url(artPath(remaining||c.lessons[0]))+"?course="+c.id;
   resume.textContent=state?(remaining?(count?"Resume course →":"Start course →"):"Revisit course →"):"Start course →";
   for(const item of box.querySelectorAll("[data-course-lesson]"))item.querySelector("[data-course-mark]").textContent=state&&done.has(item.dataset.courseLesson)?" · Marked as read":"";
  });
  if(context&&course){
   const i=course.lessons.indexOf(lesson.dataset.studyLesson),next=course.lessons[i+1],previous=course.lessons[i-1];
   const back=url("paths")+(single?"?open=":"#")+"course-"+course.id;
   context.innerHTML='<p><a href="'+back+'">'+esc(course.title)+'</a> · Lesson '+(i+1)+' of '+course.lessons.length+'</p><p>'+[previous?'<a href="'+url(artPath(previous))+'?course='+course.id+'">← Previous lesson</a>':"",next?'<a href="'+url(artPath(next))+'?course='+course.id+'">Next lesson →</a>':'<a href="'+back+'">Return to course →</a>'].filter(Boolean).join(" · ")+'</p>';
  }
 }
 function save(next){try{localStorage.setItem(key,JSON.stringify(next));state=next;problem="";available=true;}catch{problem="Progress could not be saved. Previous marks were not changed.";}sync();}
 enable.onclick=()=>save({version:1,completed:[]});
 reset.onclick=()=>{if(state)save({version:1,completed:[]});};
 disable.onclick=()=>{try{localStorage.removeItem(key);state=null;available=true;problem="";}catch{problem="Progress could not be erased because storage is unavailable.";}sync();};
 if(mark)mark.onclick=()=>{if(!state)return;const done=new Set(state.completed),id=lesson.dataset.studyLesson;if(done.has(id))done.delete(id);else done.add(id);save({version:1,completed:[...done]});};
 sync();
}

function mountFoundationModelInvestigation(box,record){
 const module=record.module,status=box.querySelector("[data-foundation-status]");
 const picker=document.getElementById("article-model-picker");
 const target=document.getElementById("model");
 if(!target||target.dataset.articleModel!==module.model)return;
 for(const button of box.querySelectorAll("[data-foundation-load]")){
  button.hidden=false;
  button.onclick=()=>{
   const scenario=module.scenarios.find(s=>s.id===button.dataset.foundationLoad);if(!scenario)return;
   try{
    if(picker&&picker.value!==module.model){picker.value=module.model;picker.dispatchEvent(new Event("change",{bubbles:true}));}
    const params=foundationScenarioParameters(module,scenario);
    for(const [k,v] of Object.entries(params)){const input=target.querySelector('[name="'+k+'"]');if(!input)throw Error("Model parameter unavailable: "+k);input.value=v;}
    target.querySelector(".fields").dispatchEvent(new Event("input",{bubbles:true}));
    if(target.querySelector('[role="alert"]'))throw Error("The existing model reported an invalid input or result.");
    status.textContent=scenario.label+" loaded into the embedded model below. Inspect its calculated result and compare with your prediction.";
    target.scrollIntoView({block:"start",behavior:"auto"});
   }catch(e){status.textContent="Could not load the scenario: "+e.message;}
  };
 }
}

function mountExperimentalCase(box,c){
 const data=ecCaseData(c),get=s=>box.querySelector(s),window=get("[data-ec-window]");
 const controls=get("[data-ec-control]"),assessment=get("[data-ec-assessment]"),status=get("[data-ec-status]"),reveal=get("[data-ec-reveal]"),derivedExport=get('[data-ec-export="derived"]');
 let revealed=false;
 get("[data-ec-interactive]").hidden=false;
 function draw(){
  get("[data-ec-plot]").innerHTML=ecCasePlot(data,revealed);
  try{get("[data-ec-results]").innerHTML='<div class="ec-case-results">'+ecCaseFitMarkup(c,data,window.value)+(revealed?ecCaseFitMarkup(c,data,window.value,true):"")+'</div>';}
  catch(e){get("[data-ec-results]").innerHTML='<p class="notice" role="alert">'+esc(e.message)+'</p>';}
  controls.hidden=assessment.hidden=derivedExport.hidden=!revealed;
  reveal.disabled=revealed;
 }
 for(const [group,q] of [["decision",c.decision],["assessment",c.assessment]]){
  const field=get('[data-ec-question="'+group+'"]');
  field.querySelector("[data-ec-check]").onclick=()=>{
   const selected=field.querySelector("input:checked"),feedback=field.querySelector("[data-ec-feedback]");
   if(!selected){feedback.textContent="Select an interpretation before checking.";return;}
   const i=Number(selected.value);feedback.textContent=(i===q.correct?"Supported choice. ":"Not sufficiently supported. ")+q.options[i][1];
  };
 }
 reveal.onclick=()=>{revealed=true;draw();status.textContent="Synthetic control evidence revealed. Compare the original and comparison results over identical intervals.";controls.querySelector("[data-ec-export]").focus();};
 window.onchange=()=>{draw();status.textContent="Analysis updated using the selected interval. Original data are unchanged.";};
 get("[data-ec-reset]").onclick=()=>{
  revealed=false;window.selectedIndex=0;
  box.querySelectorAll("input[type=radio]").forEach(r=>r.checked=false);
  box.querySelectorAll("[data-ec-feedback]").forEach(p=>p.textContent="");
  draw();status.textContent="Case reset. Original synthetic observation retained; controls hidden.";
 };
 for(const button of box.querySelectorAll("[data-ec-export]"))button.onclick=()=>{
  const kind=button.dataset.ecExport;if(["derived","control","repeat"].includes(kind)&&!revealed)return;
  let headers=data.headers,rows=data.observed;
  if(kind==="selected"||kind==="derived"){rows=ecCaseWindow(c,data,window.value,kind==="derived");if(kind==="derived")headers=data.derivedHeaders||data.headers;}
  else if(kind==="control"){headers=data.controlHeaders;rows=data.controlRows;}
  else if(kind==="repeat"){headers=data.repeatHeaders;rows=data.repeat;}
  wsDownload("atlas-synthetic-"+c.id+"-"+(kind==="derived"?(data.derivedFileKind||kind):kind)+(kind==="selected"||kind==="derived"?"-"+window.value:"")+".csv",wsCSV(headers,rows));
 };
 draw();
}

const foundationModuleMounts={"model-investigation":mountFoundationModelInvestigation,"experimental-case":mountExperimentalCase};
function mountFoundationModules(){
 for(const box of document.querySelectorAll("[data-foundation-module]")){
  const kind=box.dataset.foundationKind,mount=foundationModuleMounts[kind];
  if(!mount)continue;
  if(kind==="experimental-case"){const c=experimentalCases[box.dataset.ecCase];if(c?.id===box.dataset.foundationModule)mount(box,c);}
  else{const record=foundationLessons[box.closest("[data-foundation-lesson]")?.dataset.foundationLesson];if(record?.module.id===box.dataset.foundationModule)mount(box,record);}
 }
}

function openAtlasAnchor(anchor){
 if(!anchor)return;
 let dst=document.getElementById(anchor);
 if(!dst){try{dst=document.getElementById(decodeURIComponent(anchor));}catch{}}
 if(!dst)return;
 if(dst.id.startsWith("protocol-")&&dst.closest(".protocol-card")){
  const q=document.getElementById("protocol-search");if(q&&q.value){q.value="";q.dispatchEvent(new Event("input",{bubbles:true}));}
 }
 if(dst.matches("[data-curriculum-chapter]")&&document.getElementById("curriculum-reset"))document.getElementById("curriculum-reset").click();
 const index=dst.id.startsWith("definition-")?"glossary-index":dst.id.startsWith("equation-")?"equation-index":dst.id.startsWith("source-")?"source-index":null;
 if(index){const q=document.querySelector('[data-simple-filter="'+index+'"]');if(q&&q.value){q.value="";q.dispatchEvent(new Event("input",{bubbles:true}));}}
 if(dst.tagName==="DETAILS")dst.open=true;
 for(let parent=dst.parentElement;parent;parent=parent.parentElement)if(parent.tagName==="DETAILS")parent.open=true;
 dst.scrollIntoView();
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
    (route===""?"Interactive Electrochemistry Encyclopedia":titleFor(route) || "Page unavailable") + " · ElectroChem Atlas";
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
  if (route === "analyze"){mountDataWorkbench();libDiagnosticMount(url,query);}
  if (route === "knowledge-map") libMapMount(url,query);
  if (["surface-explorer","mechanism-library","advanced-lab","comparison"].includes(route)) advMount(route,url,query);
  mountAtlasDiscovery();
  document.querySelectorAll("[data-copy-equation]").forEach(b=>b.onclick=async()=>{const m=tool(b.dataset.copyEquation),value=m.eq+"\n"+(symbolNotes[m.id]||"").split("; ").join("\n");try{await navigator.clipboard.writeText(value);b.textContent="Copied equation and symbols";}catch{let t=b.parentElement.querySelector("textarea");if(!t){t=document.createElement("textarea");t.setAttribute("aria-label","Equation and symbol definitions; select and copy");b.after(t);}t.value=value;t.focus();t.select();}});

  mountCurriculumIndex();
  mountStudyExercise();
  mountStudyProgress(query);
  mountFigureControls();
  if (route === "virtual-lab") wsMountLab(url,query);
  if (route === "research") { wsMountAnalysis(query); rdMount(query); }
  wsMountMechanism(url,query);
  if (route === "search") {
    let input = document.querySelector("input[name=q]");
    input.value = query.get("q") || "";
    searchResults(input.value);
    input.oninput = () => searchResults(input.value);
    const filter=document.getElementById("search-type");if(filter)filter.onchange=()=>searchResults(input.value);
  }
  if (route === "explore/ir-tafel") itMount(query);
  else if (route.startsWith("explore/") && tool(route.slice(8))) mountModel(tool(route.slice(8)),query);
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
    mountFoundationModules();
    const group=document.querySelector(".step-tabs");
    if(group)group.querySelectorAll("button").forEach(button=>button.onclick=()=>{
      document.querySelector(".mechanism-steps").dataset.medium=button.dataset.medium;
      group.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    });
  }
  openAtlasAnchor(single ? query.get("open") : location.hash.slice(1));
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
mountPlotControls();
new MutationObserver(mountPlotControls).observe(root,{childList:true,subtree:true});
if (single) window.addEventListener("hashchange", init);
else window.addEventListener("hashchange",()=>openAtlasAnchor(location.hash.slice(1)));
