// Local, bounded numeric CSV analysis. No upload or persistence.
function parseTrace(raw,header){
 if(typeof raw!=="string"||raw.length>1000000)throw Error("Use at most 1 MB of plain numeric CSV.");
 let lines=raw.replace(/^\uFEFF/,"").trim().split(/\r?\n/).filter(x=>x.trim());
 if(header)lines.shift();
 if(lines.length<2||lines.length>10000)throw Error("Provide 2–10,000 numeric rows.");
 return lines.map((row,i)=>{const a=row.split(",").map(x=>x.trim());if(a.length!==2||a.some(x=>!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/.test(x)||!Number.isFinite(Number(x))||Math.abs(Number(x))>1e100))throw Error("Invalid numeric pair at data row "+(i+1));return a.map(Number);});
}
function integrateTrace(rows,scale,blank){
 let q=0;return rows.map(([t,i],k)=>{const a=(i-blank)*scale;if(k){const [pt,pi]=rows[k-1];if(t<=pt)throw Error("Time must increase strictly.");q+=(t-pt)*(a+(pi-blank)*scale)/2;}return[t,i,a,q];});
}
function correctTrace(rows,scale,blank,area,ru,prior){
 if(!(area>0&&ru>=0&&prior>=0&&prior<=100))throw Error("Require positive area, nonnegative resistance and 0–100% prior compensation.");
 return rows.map(([e,i])=>[e,i,ir(e,i*scale*1000,ru,prior),(i-blank)*scale*1000/area]);
}
function fitTrace(rows,lo,hi){
 let a=rows.filter(([x])=>x>=lo&&x<=hi);
 if(a.length<3)throw Error("Select at least three points for the regression.");
 const n=a.length,[x0,y0]=a[0];
 if(a.some(([x,y])=>!Number.isFinite(x)||!Number.isFinite(y)))throw Error("Regression requires finite input pairs.");
 if(a.every(([x])=>x===x0))throw Error("Independent variable must vary.");
 // Shift before averaging to avoid spurious variance in repeated decimals
 // and cancellation when fitting a small signal on a large offset.
 const dx=a.map(([x])=>x-x0),dy=a.map(([,y])=>y-y0);
 const mx=dx.reduce((s,x)=>s+x,0)/n,my=dy.reduce((s,y)=>s+y,0)/n;
 let xx=0,xy=0,yy=0;
 for(let i=0;i<n;i++){const x=dx[i]-mx,y=dy[i]-my;xx+=x*x;xy+=x*y;yy+=y*y;}
 if(!(xx>0)||![xx,xy,yy].every(Number.isFinite))throw Error("Regression variance is outside the numerical range; rescale input units.");
 if(yy===0&&dy.some(y=>y!==0))throw Error("Dependent-variable variance is below the numerical range; rescale input units.");
 const slope=xy/xx,intercept=(y0-slope*x0)+(my-slope*mx);
 const out=a.map(([x,y],i)=>{const centered=my+slope*(dx[i]-mx);return[x,y,y0+centered,dy[i]-centered];});
 const sse=out.reduce((s,r)=>s+r[3]**2,0),r2=yy>0?1-sse/yy:null;
 if(![slope,intercept,sse,...(r2===null?[]:[r2])].every(Number.isFinite)||out.some(r=>r.some(v=>!Number.isFinite(v))))throw Error("Regression result outside the numerical range; rescale input units.");
 return {slope,intercept,r2,rows:out,sxx:xx,sse};
}
function dataWorkbenchMarkup(){return '<section class="panel" id="data-workbench"><h2>Local data workbench</h2><p>Import a two-column numeric CSV or paste values. Files remain in this browser session; nothing is sent to a server. Select units explicitly. The initial data are synthetic.</p><div class="data-fields"><label>Analysis<select id="data-mode"><option value="integrate">Charge integration</option><option value="ir">iR correction and normalization</option><option value="fit">Linear regression and residuals</option></select></label><label>Current unit<select id="data-unit"><option>mA</option><option>A</option><option>µA</option></select></label><label>Constant current blank (input unit)<input id="data-blank" type="number" step="any" value="0"></label><label>Geometric area (cm²)<input id="data-area" type="number" step="any" value="1"></label><label>Ru (Ω)<input id="data-ru" type="number" step="any" value="0"></label><label>Already compensated (%)<input id="data-prior" type="number" step="any" value="0"></label><label>Fit x minimum (optional)<input id="data-lo" type="number" step="any"></label><label>Fit x maximum (optional)<input id="data-hi" type="number" step="any"></label></div><p id="data-guide">Columns: time (s), signed current (selected unit).</p><label><input id="data-header" type="checkbox" checked> First row is a header</label><label>CSV file<input id="data-file" type="file" accept=".csv,text/csv,text/plain"></label><label>Raw CSV (unchanged by processing)<textarea id="data-raw" rows="6" spellcheck="false">time_s,current_mA\n0,0\n1,1\n2,2</textarea></label><div class="sectionhead"><button id="data-run">Analyze data</button><button id="data-export" disabled>Export processed CSV</button></div><div id="data-output" aria-live="polite"></div><p><small>Use stable, calibrated signals and a physically justified fit interval. Constant blank subtraction is not a general baseline model. iR correction uses total measured signed current before blank subtraction. Regression is unweighted ordinary least squares, not a mechanistic fit.</small></p></section>';}
function mountDataWorkbench(){
 const el=id=>document.getElementById("data-"+id);if(!el("mode"))return;let csv="";
 const invalidate=()=>{csv="";el("export").disabled=true;el("output").textContent="Settings or input changed. Analyze again.";};
 const mode=()=>{let m=el("mode").value;el("guide").textContent=m==="integrate"?"Columns: time (s), signed current (selected unit).":m==="ir"?"Columns: reported potential (V), signed total current (selected unit).":"Columns: numeric independent x, dependent y; use consistent units. Current-specific settings are ignored.";for(const k of ["unit","blank","area","ru","prior","lo","hi"])el(k).disabled=m==="fit"?!["lo","hi"].includes(k):["lo","hi"].includes(k)||(m==="integrate"&&["area","ru","prior"].includes(k));invalidate();};
 el("mode").onchange=mode;mode();el("output").textContent="";
 for(const k of ["raw","header","unit","blank","area","ru","prior","lo","hi"])el(k).addEventListener("input",invalidate);
 el("file").onchange=async()=>{try{const file=el("file").files[0];if(!file)return;if(file.size>1000000)throw Error("CSV exceeds 1 MB.");el("raw").value=await file.text();invalidate();}catch(e){invalidate();el("output").textContent=e.message;}};
 el("run").onclick=()=>{try{let rows=parseTrace(el("raw").value,el("header").checked),m=el("mode").value,scale={"A":1,"mA":.001,"µA":.000001}[el("unit").value],number=k=>{if(el(k).value.trim()===""||!Number.isFinite(Number(el(k).value)))throw Error("Enter a finite "+k+" value.");return Number(el(k).value);},blank=m==="fit"?0:number("blank"),out,headers,points,axes,summary;
 if(m==="integrate"){out=integrateTrace(rows,scale,blank);headers=["time_s","raw_current_"+el("unit").value,"corrected_current_A","cumulative_charge_C"];points=out.map(r=>[r[0],r[3]]);axes=["Time (s)","Signed charge (C)"];summary="Signed charge: "+fmt(out.at(-1)[3])+" C";}
 else if(m==="ir"){out=correctTrace(rows,scale,blank,number("area"),number("ru"),number("prior"));headers=["raw_potential_V","raw_current_"+el("unit").value,"corrected_potential_V","blank_corrected_j_mA_cm2"];points=out.map(r=>[r[2],r[3]]);axes=["Corrected potential (V)","Current density (mA/cm²)"];summary="Corrected "+out.length+" points; prior compensation "+el("prior").value+"%.";}
 else{let lo=el("lo").value===""?-Infinity:number("lo"),hi=el("hi").value===""?Infinity:number("hi"),fit=fitTrace(rows,lo,hi);out=fit.rows;headers=["x","raw_y","fitted_y","residual"];points=out.map(r=>[r[0],r[3]]);axes=["x (input unit)","Residual (y unit)"];summary="Slope: "+fmt(fit.slope)+"; intercept: "+fmt(fit.intercept)+"; R²: "+(fit.r2===null?"undefined (constant y)":fmt(fit.r2))+"; n = "+out.length;}
 if(out.some(row=>row.some(v=>!Number.isFinite(v))))throw Error("Numerical overflow; check units and input ranges.");
 csv=headers.join(",")+"\n"+out.map(r=>r.join(",")).join("\n");
 const stride=Math.max(1,Math.ceil(points.length/1000)),preview=points.filter((_,i)=>i%stride===0||i===points.length-1);
 el("output").innerHTML="<p><strong>"+esc(summary)+"</strong></p>"+graph({points:preview,axes})+'<p>Preview of first '+Math.min(10,out.length)+' rows; export contains all processed rows'+(m==="fit"?" in the selected fit window.":".")+'</p><div class="tablewrap"><table><thead><tr>'+headers.map(x=>"<th>"+esc(x)+"</th>").join("")+"</tr></thead><tbody>"+out.slice(0,10).map(row=>"<tr>"+row.map(x=>"<td>"+fmt(x)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";el("export").disabled=false;
 }catch(e){csv="";el("export").disabled=true;el("output").textContent=e.message;}};
 el("export").onclick=()=>{if(!csv)return;const u=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=u;a.download="atlas-processed.csv";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
}
