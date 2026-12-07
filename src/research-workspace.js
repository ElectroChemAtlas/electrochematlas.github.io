/* ElectroChem Atlas — Research import and processing interface. Maintainer: Dr. Pouya Hosseini. Independent scientific review pending. */
function rdWorkspaceMarkup(legacy){
 return `<section id="rd-workspace" aria-label="Research tasks">
 <section class="panel ra-project-context"><label>Active project dataset<select id="rd-dataset-select"><option value="">Choose active dataset</option></select></label><div class="ws-buttons"><button id="rd-remove-dataset" type="button" disabled>Remove active dataset</button><button id="rd-transfer" type="button" hidden>Import full transferred synthetic trace</button></div><p class="model-scope">Retain up to 8 independently mapped datasets in one local project. No data are saved automatically.</p></section><div class="ws-buttons rd-nav" aria-label="Research workspace tasks"><button type="button" id="rd-data-tab" aria-pressed="true" aria-controls="rd-data">Import &amp; process</button><button type="button" id="rd-plot-tab" aria-pressed="false" aria-controls="rd-plot-task">Plot</button><button type="button" id="rd-fit-tab" aria-pressed="false" aria-controls="rd-fit-task">Fit</button><button type="button" id="rd-spectra-tab" aria-pressed="false" aria-controls="rd-spectra-task">Spectra</button><button type="button" id="rd-stats-tab" aria-pressed="false" aria-controls="rd-stats-task">Statistics</button><button type="button" id="rd-projects-tab" aria-pressed="false" aria-controls="rd-projects-task">Projects</button><button type="button" id="rd-legacy-tab" aria-pressed="false" aria-controls="rd-legacy">Technique analysis</button></div>
 <div id="rd-data">
 <section class="panel rd-panel"><h2>Data import</h2><p class="model-scope">Experimental data stay local. Save or export a project explicitly before leaving; nothing is uploaded or saved automatically.</p>
 <div class="ws-buttons"><button id="rd-new-import" type="button" hidden>Import another dataset</button><button id="rd-next-file" type="button" hidden>Inspect next queued file</button><button id="rd-clear" type="button">Clear active import &amp; processing</button></div><div id="rd-import-form"><div class="ws-buttons"><button id="rd-demo" type="button">Load synthetic CV example</button></div>
 <div class="rd-fields"><label>Local UTF-8 text files (map each separately)<input id="rd-file" type="file" multiple accept=".csv,.tsv,.txt,.asc,.dat,.mpt,.dta,text/plain,text/csv"></label><label>Data origin<select id="rd-origin"><option value="">Choose origin</option><option value="experimental">Experimental</option><option value="synthetic">Synthetic / teaching</option></select></label></div>
 <p class="model-scope">Generic delimited text only (2 MB, 50,000 rows, 64 columns). Binary and instrument-specific parsing are not supported. Use an explicit instrument text export.</p>
 <details id="rd-paste-panel"><summary>Paste delimited text instead</summary><label>Source text<textarea id="rd-text" rows="5" spellcheck="false"></textarea></label></details>
 <div class="rd-fields"><label>Delimiter<select id="rd-delimiter"><option value="auto">Detect unambiguous</option><option value=",">Comma</option><option value=";">Semicolon</option><option value="tab">Tab</option></select></label><label>Decimal separator<select id="rd-decimal"><option value=".">Decimal point</option><option value=",">Decimal comma</option></select></label><label>Skip preamble lines<input id="rd-skip" type="number" min="0" max="10000" step="1" value="0"></label><label class="rd-check"><input id="rd-header" type="checkbox" checked> First record is a header</label></div>
 <details><summary>Optional experimental metadata</summary><div class="rd-fields"><label>Sample or replicate ID<input id="rd-sample" maxlength="160"></label><label>Potential reference / calibration<input id="rd-reference" maxlength="200" placeholder="Not specified"></label><label>Electrolyte and conditions<input id="rd-conditions" maxlength="500"></label></div></details>
 <button id="rd-preview" type="button">Inspect columns</button>
 <div id="rd-mapping" hidden><h3>Map columns and units</h3><p class="model-scope">Inspect the first three records of each column. Unmapped columns remain in the original source. No numeric units or reference scales are inferred.</p><div id="rd-columns"></div><button id="rd-confirm" type="button">Confirm mapped dataset</button></div></div><p id="rd-import-status" role="status" aria-live="polite">Choose a file or load the clearly labeled synthetic example.</p></section>
 <section class="panel rd-panel" id="rd-processing" hidden><h2>Process and inspect</h2><p id="rd-active" role="status"></p><details><summary>Source provenance and warnings</summary><div id="rd-provenance"></div></details>
 <div class="ws-layout"><div><h3>Operation</h3><label>Choose transformation<select id="rd-operation"><option value="offset">Constant offset</option><option value="linearBaseline">Linear baseline</option><option value="normalizeArea">Area normalization</option><option value="irCorrection">Signed iR correction</option><option value="integrateCurrent">Integrate current</option><option value="movingAverage">Centered moving average</option><option value="selectRows">Select acquisition interval</option><option value="excludeRows">Exclude acquisition interval (gap)</option><option value="selectDirection">Select potential scan segment</option><option value="polyBaseline">Polynomial baseline from two anchor intervals</option><option value="referenceSubtract">Subtract aligned reference channel</option><option value="normalizeMass">Catalyst mass normalization</option><option value="normalizeReference">Normalize by specified reference</option><option value="normalizePeak">Normalize by selected peak</option><option value="median">Median filter</option><option value="savitzkyGolay">Savitzky–Golay (quadratic)</option><option value="differentiate">Differentiate signal</option><option value="integrateSignal">Integrate signal</option></select></label><div id="rd-params"></div>
 <div class="ws-buttons"><button type="button" id="rd-op-preview">Preview</button><button type="button" id="rd-apply" disabled>Apply</button><button type="button" id="rd-discard" disabled>Discard</button></div><p id="rd-process-status" role="status" aria-live="polite"></p>
 <details><summary id="rd-recipe-title">Processing recipe</summary><ol id="rd-recipe"></ol></details><div class="ws-buttons"><button id="rd-undo" disabled>Undo</button><button id="rd-redo" disabled>Redo</button></div></div>
 <div class="ws-results"><h3>Trace inspection</h3><div class="rd-fields"><label>X channel<select id="rd-x"></select></label><label>Y channel<select id="rd-y"></select></label></div><div id="rd-plot" aria-live="polite"></div><div class="ws-buttons"><button id="rd-svg" disabled>Export displayed SVG</button><button id="rd-png" disabled>Export displayed PNG</button><button id="rd-raw-export">Export original</button><button id="rd-csv-export">Export processed CSV</button><button id="rd-recipe-export">Export provenance / recipe JSON</button></div></div></div>
 </section></div>
 <div id="rd-legacy" hidden><p class="model-scope">Existing technique-specific workflows, including synthetic virtual-lab transfer. The new Fit and Spectra tasks analyze active mapped datasets directly. These established fixed-column forms remain available separately.</p>${legacy}</div>${rdTaskMarkup()}</section>`;
}

function rdMount(){
 const root=document.getElementById('rd-workspace');if(!root)return;
 const $=id=>root.querySelector('#rd-'+id),status=(id,msg)=>{$(id).textContent=msg;},escOpt=(v,label)=>`<option value="${esc(v)}">${esc(label)}</option>`;
 const names={time:'Time',potential:'Potential',current:'Current',currentDensity:'Current density',frequency:'Frequency',impedanceReal:'Re Z',impedanceImag:'Im Z',wavelength:'Wavelength',wavenumber:'Wavenumber',bindingEnergy:'Binding energy',energy:'Photon energy',diffractionAngle:'Diffraction angle',intensity:'Intensity',mass:'Mass',coordinate:'Coordinate',gasSignal:'Gas signal',auxiliary:'Auxiliary',charge:'Charge',rotationRate:'Rotation rate',scanRate:'Scan rate',area:'Area',massActivity:'Mass activity',normalized:'Normalized signal',derivative:'Derivative',integral:'Integral'};
 const opNames={excludeRows:'Exclude acquisition interval',selectDirection:'Select scan segment',polyBaseline:'Polynomial anchor baseline',referenceSubtract:'Matched reference subtraction',normalizeMass:'Catalyst mass normalization',normalizeReference:'Reference normalization',normalizePeak:'Peak normalization',median:'Median filter',savitzkyGolay:'Savitzky–Golay smoothing',differentiate:'Derivative',integrateSignal:'Signal integral',offset:'Constant offset',linearBaseline:'Linear baseline',normalizeArea:'Area normalization',irCorrection:'Signed iR correction',integrateCurrent:'Integrate current',movingAverage:'Centered moving average',selectRows:'Select acquisition interval'};
 const roleName=c=>names[c.role]||c.role;
 let bytes=null,fileName='',fileText='',fileReady=false,fileRequest=0,demoSource=false,syntheticFilename='synthetic-cv-example.txt',syntheticMetadata=null,stage=null,generation=0,dataset=null,view=null,pending=null,redo=[],activeBytes=null,compactDrawn=null,queued=[],tasks=null;
 const registry=new Map(),taskNames=['data','plot','fit','spectra','stats','projects','legacy'];let selectedTask='data';
 const active=()=>dataset?{dataset,view,bytes:activeBytes}:null;
 const remember=()=>{if(dataset)registry.set(dataset.id,active());};
 const switchTask=task=>{selectedTask=task;for(const k of taskNames){$(k==='data'||k==='legacy'?k:k+'-task').hidden=k!==task;$(k+'-tab').setAttribute('aria-pressed',String(k===task));}tasks?.show(task);};
 for(const k of taskNames)$(k+'-tab').onclick=()=>switchTask(k);
 switchTask((document.getElementById('ws-origin')?.textContent||'').includes('transferred')?'legacy':'data');
 const currentText=()=>fileReady?fileText:$('text').value;
 const getSettings=()=>({delimiter:$('delimiter').value==='tab'?'\t':$('delimiter').value,decimal:$('decimal').value,header:$('header').checked,skipLines:number('skip')});
 function number(id){const s=$(id).value.trim(),v=Number(s);if(!s||!Number.isFinite(v))throw Error('Enter a finite value for '+id+'.');return v;}
 function invalidateStage(msg='Source or import settings changed. Inspect the columns again.'){generation++;stage=null;$('mapping').hidden=true;$('confirm').disabled=false;status('import-status',msg+(dataset?' Active dataset is unchanged.':''));}
 function resetSource(){fileRequest++;demoSource=false;syntheticMetadata=null;syntheticFilename='synthetic-cv-example.txt';$('origin').disabled=false;bytes=null;fileName='';fileText='';fileReady=false;$('file').value='';}
 function clearMetadata(){for(const id of ['sample','reference','conditions'])$(id).value='';}
 $('new-import').onclick=()=>{$('import-form').hidden=false;$('new-import').hidden=true;status('import-status','Choose a new source. Confirming it adds a dataset to the current project; existing datasets are retained.');};
 function showQueue(){$('next-file').hidden=!queued.length;$('next-file').textContent='Inspect next queued file ('+queued.length+' remaining)';}
 $('file').onchange=()=>{const files=[...$('file').files];if(files.length>atlasResearch.MAX_DATASETS){status('import-status','Select at most 8 files at a time.');return;}queued=files.slice(1);showQueue();loadFile(files[0]);};
 $('next-file').onclick=()=>{const f=queued.shift();showQueue();if(f){$('import-form').hidden=false;$('new-import').hidden=true;loadFile(f);}};
 async function loadFile(file){
  clearMetadata();demoSource=false;syntheticMetadata=null;$('origin').disabled=false;$('paste-panel').open=false;invalidateStage();const token=++fileRequest;bytes=null;fileName='';fileText='';fileReady=false;$('text').value='';$('origin').value='';
  if(!file){status('import-status','No file selected.');return;}
  status('import-status','Reading local file…');
  try{if(file.size>atlasData.LIMIT.bytes)throw Error('File exceeds 2 MB.');const incoming=new Uint8Array(await file.arrayBuffer());if(token!==fileRequest||!root.isConnected)return;let decoded;try{decoded=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(incoming);}catch{throw Error('File is not valid UTF-8. Use a verified text export.');}if(decoded.includes('\0'))throw Error('Binary input is not supported.');bytes=incoming;fileName=file.name;fileText=decoded;fileReady=true;invalidateStage();status('import-status',file.name+' · '+file.size+' bytes. Choose origin and inspect columns.');}catch(e){if(token===fileRequest)status('import-status',e.message);}
 }
 $('text').oninput=()=>{resetSource();clearMetadata();$('origin').value='';invalidateStage();};
 for(const id of ['delimiter','decimal','skip','header','origin','sample','reference','conditions'])$(id).onchange=()=>invalidateStage();
 function inspect(demo=false){
  try{const parsed=atlasData.parse(currentText(),getSettings());stage={parsed,token:generation};const cols=parsed.columns;const records=parsed.records.slice(0,3);
  $('columns').innerHTML=cols.map((name,i)=>`<div class="rd-map-row" data-column="${i}"><strong>${esc(name?name.slice(0,160)+(name.length>160?'…':''):'Unnamed column '+(i+1))}</strong><small>Column ${i+1} · ${records.map(r=>'line '+r.line+': '+esc(r.cells[i]===''?'(missing)':r.cells[i].slice(0,80))).join(' · ')}</small><div class="rd-fields"><label>Role<select data-role>${escOpt('','Do not map')}${Object.keys(atlasData.UNITS).map(k=>escOpt(k,names[k]||k)).join('')}</select></label><label>Source unit<select data-unit disabled><option value="">Choose role</option></select></label><label data-basis hidden>Area basis<select><option value="">Choose basis</option><option value="geometric">Geometric</option><option value="ECSA">ECSA</option><option value="unknown">Unknown</option></select></label></div></div>`).join('');
  for(const row of $('columns').querySelectorAll('[data-column]')){
    const role=row.querySelector('[data-role]'),unit=row.querySelector('[data-unit]'),basis=row.querySelector('[data-basis]');
    role.onchange=()=>{unit.innerHTML=escOpt('','Choose unit')+(role.value?Object.keys(atlasData.UNITS[role.value]).map(u=>escOpt(u,u)).join(''):'');unit.disabled=!role.value;basis.hidden=role.value!=='currentDensity';basis.querySelector('select').value='';};
    if(demo){const i=Number(row.dataset.column);role.value=['time','potential','current'][i]||'';role.onchange();unit.value=['ms','mV','mA'][i]||'';}
  }
  $('mapping').hidden=false;status('import-status',`${parsed.records.length} acquisition records · ${cols.length} columns · ${parsed.settings.delimiter==='\t'?'tab':parsed.settings.delimiter===';'?'semicolon':'comma'} delimiter · ${parsed.skippedBlankLines.length} physical blank lines recorded separately.`);
  }catch(e){stage=null;$('mapping').hidden=true;status('import-status',e.message);}
 }
 $('preview').onclick=()=>{generation++;inspect();};
 $('demo').onclick=()=>{resetSource();demoSource=true;invalidateStage();$('origin').value='synthetic';$('origin').disabled=true;$('text').value='Time (ms),Potential (mV),Current (mA)\n0,100,-2\n1000,200,-4\n2000,300,-6\n3000,200,-1\n4000,100,1\n';$('paste-panel').open=true;$('delimiter').value=',';$('decimal').value='.';$('skip').value='0';$('header').checked=true;$('sample').value='Synthetic teaching CV';$('reference').value='Not calibrated';$('conditions').value='Illustrative values, not a physical simulation';inspect(true);};
 $('confirm').onclick=async()=>{
  if(!stage)return;const token=generation;let imported;
  try{const mapping=[...$('columns').querySelectorAll('[data-column]')].flatMap(row=>{const role=row.querySelector('[data-role]').value;if(!role)return [];const unit=row.querySelector('[data-unit]').value;return [{column:Number(row.dataset.column),role,unit,...(role==='currentDensity'?{normalizationBasis:row.querySelector('[data-basis] select').value}:{})}];});
  if(mapping.length<2)throw Error('Map at least two numeric channels for this plotting workflow.');
  const metadata=syntheticMetadata?{...syntheticMetadata}:{};for(const [id,k] of [['sample','sampleId'],['reference','potentialReference'],['conditions','conditions']])if($(id).value.trim())metadata[k]=$(id).value.trim();
  const options={filename:fileReady?fileName:demoSource?syntheticFilename:'pasted-data.txt',origin:demoSource?'synthetic':$('origin').value,settings:stage.parsed.settings,mapping,metadata};const selectedBytes=fileReady?bytes:null;
  $('confirm').disabled=true;for(const e of $('columns').querySelectorAll('select')){e.dataset.wasDisabled=String(e.disabled);e.disabled=true;}status('import-status','Validating values and computing source hash…');
  imported=selectedBytes?await atlasData.importBytes({...options,bytes:selectedBytes}):await atlasData.importText({...options,text:currentText()});
  if(token!==generation||!root.isConnected)return;
  addEntry({dataset:imported,view:atlasData.rawView(imported),bytes:selectedBytes});stage=null;$('mapping').hidden=true;
  $('import-form').hidden=true;$('new-import').hidden=false;status('import-status','Dataset confirmed. The original source and other project datasets are retained unchanged.');showQueue();
  }catch(e){if(token===generation)status('import-status',e.message);}finally{if(token===generation){$('confirm').disabled=false;for(const e of $('columns').querySelectorAll('select'))e.disabled=e.dataset.wasDisabled==='true';}}
 };
 function clearActive(){invalidateStage('Active import cleared.');resetSource();$('text').value='';$('origin').value='';clearMetadata();dataset=view=pending=activeBytes=null;redo=[];status('import-status','Active import cleared; other datasets retained.');$('processing').hidden=true;$('import-form').hidden=false;$('new-import').hidden=true;$('plot').replaceChildren();$('provenance').replaceChildren();$('columns').replaceChildren();tasks?.refresh();}
 function useEntry(e){dataset=e.dataset;view=e.view;activeBytes=e.bytes||null;pending=null;redo=[];$('processing').hidden=false;$('import-form').hidden=true;$('new-import').hidden=false;renderContext(true);}
 function addEntry(e){remember();if(!registry.has(e.dataset.id)){if(registry.size>=atlasResearch.MAX_DATASETS)throw Error('Project contains 8 datasets. Export/remove a dataset before importing more.');const total=[...registry.values()].reduce((s,q)=>s+q.dataset.source.rawText.length,0)+e.dataset.source.rawText.length;if(total>atlasResearch.PROJECT_LIMIT)throw Error('Combined source text exceeds project resource limit.');registry.set(e.dataset.id,e);}useEntry(registry.get(e.dataset.id));}
 function remove(id){registry.delete(id);if(dataset?.id===id)clearActive();else tasks?.refresh();}
 function replace(entries){registry.clear();queued=[];showQueue();dataset=view=pending=activeBytes=null;for(const e of entries)registry.set(e.dataset.id,e);if(entries.length)useEntry(entries[0]);else clearActive();}
 $('clear').onclick=()=>{if(dataset)remove(dataset.id);else clearActive();};
 function channelOptions(list,chosen){return list.map(c=>`<option value="${esc(c.id)}"${c.id===chosen?' selected':''} title="${esc(c.originalName.slice(0,160))}">${esc(roleName(c))} (${esc(c.unit)}) — ${esc(c.originalName.slice(0,80))} [${esc(c.id)}]</option>`).join('')||'<option value="">No compatible channel</option>';}
 function selectField(id,label,list,chosen){return `<label>${label}<select id="rd-${id}">${channelOptions(list,chosen)}</select></label>`;}
 function numericField(id,label,value=''){return `<label>${label}<input id="rd-${id}" type="number" step="any" value="${value}"></label>`;}
 function buildOperation(){
  const type=$('operation').value,channels=view.channels;
  let markup='',note='',targets=channels,available=true;
  if(['selectRows','excludeRows'].includes(type)){markup=numericField('start','First acquisition index (1-based)',1)+numericField('end','Last acquisition index (inclusive)',view.sourceLines.length);note='Selection uses current acquisition order, not a sorted potential or time axis.';}
  else if(type==='selectDirection'){markup=selectField('reference-x','Potential channel',channels.filter(c=>c.role==='potential'))+'<label>Direction<select id="rd-direction"><option value="1">Increasing potential</option><option value="-1">Decreasing potential</option></select></label>'+numericField('occurrence','Occurrence (1-based)',1);available=channels.some(c=>c.role==='potential');note='Select a contiguous scan by acquisition direction; the turning point is shared with the neighboring scan.';}
  else {
    if(type==='normalizeArea'||type==='integrateCurrent'||type==='normalizeMass')targets=channels.filter(c=>c.role==='current');
    if(type==='irCorrection')targets=channels.filter(c=>c.role==='potential');
    available=targets.length>0;markup=selectField('target','Target channel',targets,$('y').value);
    const target=targets.find(c=>c.id===$('y').value)||targets[0],u=target?.unit||'selected unit';
    if(type==='offset'){markup+=`<label><span id="rd-offset-label">Offset to subtract (${esc(u)})</span><input id="rd-offset" type="number" step="any" value="0"></label>`;note='A constant is subtracted; missing samples remain missing.';}
    if(type==='linearBaseline'){markup+=selectField('reference-x','Baseline X channel',channels,$('x').value)+numericField('slope','Slope (target unit / X unit)',0)+numericField('intercept','Intercept (target unit)',0);note='Explicit baseline coefficients in canonical channel units; no automatic fit or interpolation.';}
    if(type==='normalizeArea'){markup+=numericField('area','Area (cm²)')+'<label>Area basis<select id="rd-basis"><option value="">Choose basis</option><option value="geometric">Geometric</option><option value="ECSA">ECSA</option></select></label>';note='Current in A divided by area; derived unit A/cm². Raw current remains unchanged.';}
    if(type==='irCorrection'){markup+=selectField('current','Signed current channel',channels.filter(c=>c.role==='current'))+numericField('resistance','Uncompensated resistance (Ω)')+numericField('prior','Already compensated fraction (0–1)');note='Einterface = Emeasured − I Ru (1 − prior fraction). Use the untransformed measured total current and specify actual prior compensation; no reference conversion.';}
    if(type==='integrateCurrent'||type==='movingAverage'){markup+=selectField('time','Time channel',channels.filter(c=>c.role==='time'));note=type==='integrateCurrent'?'Signed trapezoidal charge (C), starting at zero. Complete strictly increasing time trace required.':'Centered odd-window average; uniformly spaced complete time data required. Edges are explicitly missing; filtering can distort transients and charge.';}
    if(type==='movingAverage')markup+=numericField('window','Odd window (samples)',3)+numericField('tolerance','Relative spacing tolerance',0.000001);
    if(type==='polyBaseline'){markup+=selectField('reference-x','Baseline X channel',channels,$('x').value)+numericField('degree','Polynomial degree (1–3)',2)+numericField('first-start','First anchor start (1-based)',1)+numericField('first-end','First anchor end (inclusive)',Math.max(1,Math.floor(view.sourceLines.length*.15)))+numericField('last-start','Second anchor start (1-based)',Math.max(2,Math.ceil(view.sourceLines.length*.85)))+numericField('last-end','Second anchor end (inclusive)',view.sourceLines.length);note='Polynomial fitted only to explicitly selected anchor intervals; inspect extrapolation between and outside anchors.';}
    if(type==='referenceSubtract'){markup+=selectField('reference-channel','Matched reference channel',channels)+numericField('scale','Reference multiplier',1);note='Same-role/unit/basis channels already aligned by acquisition row only. Verify alignment; no hidden interpolation.';}
    if(type==='normalizeMass'){markup+=numericField('mass','Catalyst mass (g)');note='Total current divided by catalyst mass; A/g. Specify the actual catalyst mass.';}
    if(type==='normalizeReference'){markup+=numericField('reference-value','Positive reference in target unit');note='Dimensionless signal normalized by explicitly specified reference magnitude.';}
    if(type==='normalizePeak'){markup+=numericField('start','First acquisition index (1-based)',1)+numericField('end','Last acquisition index (inclusive)',view.sourceLines.length);note='Divide by maximum absolute signal in selected complete interval; result dimensionless.';}
    if(['median','savitzkyGolay','differentiate','integrateSignal'].includes(type)){markup+=selectField('reference-x','Independent X channel',channels,$('x').value);if(['median','savitzkyGolay'].includes(type)){markup+=numericField('window','Odd window (3–101 samples)',5)+numericField('tolerance','Relative spacing tolerance',0.000001);note='Centered filter on uniform monotonic grid, explicitly missing edges. Assess peak and area distortion before applying.';}else note='Complete strictly monotonic independent axis required; derivative uses nonuniform three-point formula, integral uses signed trapezoids. No hidden sorting or resampling.';}
  }
  if(type==='irCorrection'&&!channels.some(c=>c.role==='current'))available=false;if(['integrateCurrent','movingAverage'].includes(type)&&!channels.some(c=>c.role==='time'))available=false;
  $('op-preview').disabled=!available;$('params').innerHTML=markup+`<p class="model-scope">${note}${available?'':' No compatible channels remain; choose another operation or undo a transformation.'}</p>`;
  $('params').querySelectorAll('input,select').forEach(e=>e.oninput=()=>{dropPending('Parameters changed. Preview again.');if(e.id==='rd-target'&&$('offset-label'))$('offset-label').textContent='Offset to subtract ('+(view.channels.find(c=>c.id===e.value)?.unit||'selected unit')+')';});
 }
 function operation(){
  const type=$('operation').value;if(['selectRows','excludeRows'].includes(type))return {type,start:number('start')-1,endExclusive:number('end')};
  if(type==='selectDirection')return {type,xChannel:$('reference-x').value,direction:Number($('direction').value),occurrence:number('occurrence')};
  const channel=$('target').value;if(!channel)throw Error('No compatible target channel.');const op={type,channel};
  if(type==='offset')op.offset=number('offset');
  if(type==='linearBaseline')Object.assign(op,{xChannel:$('reference-x').value,slope:number('slope'),intercept:number('intercept')});
  if(type==='normalizeArea')Object.assign(op,{areaCm2:number('area'),basis:$('basis').value});
  if(type==='irCorrection')Object.assign(op,{currentChannel:$('current').value,resistanceOhm:number('resistance'),priorFraction:number('prior')});
  if(type==='integrateCurrent'||type==='movingAverage')op.timeChannel=$('time').value;
  if(type==='movingAverage')Object.assign(op,{window:number('window'),relativeSpacingTolerance:number('tolerance'),edgePolicy:'missing'});
  if(type==='polyBaseline')Object.assign(op,{xChannel:$('reference-x').value,degree:number('degree'),firstStart:number('first-start')-1,firstEnd:number('first-end'),lastStart:number('last-start')-1,lastEnd:number('last-end')});
  if(type==='referenceSubtract')Object.assign(op,{referenceChannel:$('reference-channel').value,scale:number('scale')});
  if(type==='normalizeMass')op.massG=number('mass');if(type==='normalizeReference')op.referenceValue=number('reference-value');if(type==='normalizePeak')Object.assign(op,{start:number('start')-1,endExclusive:number('end')});
  if(['median','savitzkyGolay','differentiate','integrateSignal'].includes(type))op.xChannel=$('reference-x').value;
  if(['median','savitzkyGolay'].includes(type))Object.assign(op,{window:number('window'),relativeSpacingTolerance:number('tolerance'),edgePolicy:'missing'});
  return op;
 }
 function dropPending(msg){if(!pending)return;pending=null;$('apply').disabled=$('discard').disabled=true;status('process-status',msg);draw();}
 function renderContext(resetAxes=false){
  const axes=view.channels;let x=$('x').value,y=$('y').value;
  if(resetAxes||!axes.some(c=>c.id===x))x=axes.find(c=>c.role==='potential')?.id||axes[0].id;
  if(resetAxes||!axes.some(c=>c.id===y))y=axes.find(c=>c.role==='current'&&c.id!==x)?.id||axes.find(c=>c.id!==x).id;
  $('x').innerHTML=channelOptions(axes,x);$('y').innerHTML=channelOptions(axes,y);
  status('active',`${dataset.source.origin==='synthetic'?'Synthetic teaching data':'Experimental data'} · ${dataset.source.filename} · ${view.sourceLines.length} of ${dataset.source.records.length} acquisition records · ${view.recipe.length} applied operations`);
  const details=[`Source SHA-256 (${dataset.source.hashBasis}): ${dataset.source.sha256}`,`Original columns: ${dataset.source.columns.map(c=>c.slice(0,100)+(c.length>100?'…':'')).join(' | ')}`,`Reference / calibration: ${dataset.metadata.potentialReference||'Not specified'}`,`Physical blank lines: ${dataset.source.skippedBlankLines.length}`,...dataset.warnings.map(w=>`${w.channel||'Dataset'}: ${w.kind}${w.count===undefined?'':' ('+w.count+')'}`)];
  $('provenance').innerHTML=details.map(t=>`<p class="model-scope">${esc(t)}</p>`).join('');
  const cname=id=>{const c=dataset.channels.find(c=>c.id===id);return c?c.originalName.slice(0,80)+' ['+id+']':id;};
  const describe=op=>{const t=op.channel?cname(op.channel)+': ':'';switch(op.type){case 'offset':return t+'subtract '+op.offset+' in the channel unit at this step';case 'linearBaseline':return t+'intercept '+op.intercept+', slope '+op.slope+' versus '+cname(op.xChannel);case 'normalizeArea':return t+op.areaCm2+' cm² ('+op.basis+')';case 'irCorrection':return t+op.resistanceOhm+' Ω; prior fraction '+op.priorFraction+'; current '+cname(op.currentChannel);case 'integrateCurrent':return t+'signed trapezoidal charge versus '+cname(op.timeChannel);case 'movingAverage':return t+op.window+' samples; missing edges; spacing tolerance '+op.relativeSpacingTolerance;case 'selectRows':return 'Acquisition indices '+(op.start+1)+'–'+op.endExclusive;default:return Object.entries(op).filter(([k])=>k!=='type').map(([k,v])=>k+' = '+v).join('; ');}};
  $('recipe-title').textContent='Processing recipe ('+view.recipe.length+')';$('recipe').innerHTML=view.recipe.map(op=>`<li><strong>${esc(opNames[op.type])}</strong> <span>${esc(describe(op))}</span></li>`).join('')||'<li>No applied transformations.</li>';
  $('undo').disabled=!view.recipe.length;$('redo').disabled=!redo.length;$('apply').disabled=$('discard').disabled=!pending;buildOperation();draw();remember();tasks?.refresh();
 }
 function draw(){
  if(!view)return;$('svg').disabled=$('png').disabled=true;const compact=$('plot').clientWidth>0&&$('plot').clientWidth<450;compactDrawn=compact;try{
   const next=pending||view,old=pending?view:atlasData.rawView(dataset),x=$('x').value,y=$('y').value;
   if(x===y)throw Error('Select distinct X and Y channels.');
   const get=(v,id)=>v.channels.find(c=>c.id===id),a=get(next,x),b=get(next,y),ax=get(old,x),by=get(old,y);
   const main=rdPlotSeries(a.values,b.values),before=rdPlotSeries(ax.values,by.values);
   const label=c=>`${roleName(c)} (${c.unit}${c.normalizationBasis?', '+(c.normalizationBasis==='geometric'?'geo.':c.normalizationBasis==='unknown'?'basis unknown':'ECSA'):''})`,same=[a,b].every((c,i)=>c.unit===[ax,by][i].unit&&c.role===[ax,by][i].role&&c.normalizationBasis===[ax,by][i].normalizationBasis);
   let markup=`<p class="model-scope">${pending?'Preview — not applied':view.recipe.length?'Applied data':'Raw mapped data'} · ${main.valid} finite pairs; ${main.missing} missing pairs. Acquisition order preserved. Display reduction keeps extrema; CSV uses all rows.</p>`;
   if(!main.valid)throw Error('No finite X/Y pairs in this selection. Choose other channels.');
   const comparison=(pending||view.recipe.length)&&before.valid;
   if(comparison&&same){markup+='<p class="model-scope">Solid green: active/preview; dashed orange: '+(pending?'previous applied':'original mapped')+' trace.</p>'+rdPlotGraphic(main,[label(a),label(b)],before,compact);}
   else{markup+=rdPlotGraphic(main,[label(a),label(b)],null,compact);if(comparison&&!same)markup+='<p class="model-scope">Different dimensions or normalization bases; before trace shown separately.</p>'+rdPlotGraphic(before,[label(ax),label(by)],null,compact);}
   $('plot').innerHTML=markup;$('svg').disabled=$('png').disabled=false;
  }catch(e){status('plot',e.message);}
 }
 $('operation').onchange=()=>{dropPending('Operation changed.');buildOperation();};$('x').onchange=$('y').onchange=()=>{dropPending('Axes changed.');buildOperation();draw();};
 $('op-preview').onclick=()=>{try{pending=atlasData.process(view,operation());$('apply').disabled=$('discard').disabled=false;status('process-status','Preview calculated. Inspect trace and units, then apply or discard.');draw();}catch(e){pending=null;$('apply').disabled=$('discard').disabled=true;status('process-status',e.message);draw();}};
 $('apply').onclick=()=>{if(!pending)return;view=pending;pending=null;redo=[];status('process-status','Applied. Raw data and recipe retained.');renderContext();};
 $('discard').onclick=()=>dropPending('Preview discarded.');
 $('undo').onclick=()=>{if(!view.recipe.length)return;redo.push(view.recipe.at(-1));view=atlasData.replay(dataset,view.recipe.slice(0,-1));pending=null;status('process-status','Last operation undone.');renderContext();};
 $('redo').onclick=()=>{if(!redo.length)return;view=atlasData.process(view,redo.pop());pending=null;status('process-status','Operation restored.');renderContext();};
 $('raw-export').onclick=()=>{if(dataset)wsDownload('atlas-original.txt',activeBytes?new Blob([activeBytes]):dataset.source.rawText,'text/plain');};
 $('csv-export').onclick=()=>{if(!view)return;const head=['source_line',...view.channels.map(c=>`${c.id}_${c.role}_${c.unit}${c.normalizationBasis?'_'+c.normalizationBasis:''}`)];const csv=[head.join(','),...view.sourceLines.map((l,i)=>[l,...view.channels.map(c=>c.values[i]??'')].join(','))].join('\n');wsDownload('atlas-processed.csv',csv);};
 $('recipe-export').onclick=()=>{if(!view)return;const {rawText,records,...source}=dataset.source;wsDownload('atlas-recipe.json',JSON.stringify({atlasVersion:ATLAS_VERSION,schemaVersion:dataset.schemaVersion,datasetId:dataset.id,source,metadata:dataset.metadata,warnings:dataset.warnings,recipe:view.recipe},null,2),'application/json');};
 $('svg').onclick=()=>{const svg=$('plot').querySelector('svg');if(svg)wsDownload('atlas-research-trace.svg',plotExportSVG(svg),'image/svg+xml');};
 $('png').onclick=()=>{const svg=$('plot').querySelector('svg');if(svg)rdExportPNG(svg,'atlas-research-trace.png',3,msg=>status('process-status',msg));};
 if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(()=>{if(!root.isConnected){observer.disconnect();return;}const w=$('plot').clientWidth;if(view&&w>0&&(w<450)!==compactDrawn)draw();});observer.observe($('plot'));}
 tasks=rdTasksMount(root,{active,entries:()=>[...registry.values()],add:addEntry,activate:id=>{remember();const e=registry.get(id);if(e){invalidateStage();useEntry(e);}},remove,replace});tasks.show(selectedTask);
 const transfer=wsResearchTransfer;wsResearchTransfer=null;
 if(transfer?.full&&Array.isArray(transfer.full.columns)&&Array.isArray(transfer.full.rows)){$('transfer').hidden=false;$('transfer').onclick=()=>{try{resetSource();invalidateStage();demoSource=true;syntheticFilename='synthetic-'+transfer.experiment+'.csv';syntheticMetadata={experiment:transfer.experiment,parameters:transfer.full.parameters,lesson:transfer.full.lesson,conditions:'Synthetic virtual-lab transfer; full original multichannel trace'};$('origin').value='synthetic';$('origin').disabled=true;$('text').value=wsCSV(transfer.full.columns,transfer.full.rows);$('sample').value='Synthetic '+transfer.experiment;$('conditions').value='Synthetic virtual laboratory; settings preserved in metadata';$('reference').value='As defined in virtual experiment';$('delimiter').value=',';$('decimal').value='.';$('skip').value=0;$('header').checked=true;$('import-form').hidden=false;$('new-import').hidden=true;$('paste-panel').open=true;switchTask('data');inspect();status('import-status','Full synthetic trace loaded; explicitly map original column units and roles. Original experiment settings retained.');}catch(e){status('import-status',e.message);}};}
}

function rdPlotSeries(xs,ys){
 // Keep every gap; extrema and acquisition order within each bucket are retained.
 const n=xs.length,step=Math.max(1,Math.ceil(n/1200));let valid=0,missing=0,segments=[],segment=[],bucket=[],bucketIndex=-1;
 function flush(){if(!bucket.length)return;const indices=new Set([0,bucket.length-1]);for(const axis of [0,1]){let lo=0,hi=0;for(let i=1;i<bucket.length;i++){if(bucket[i][axis]<bucket[lo][axis])lo=i;if(bucket[i][axis]>bucket[hi][axis])hi=i;}indices.add(lo);indices.add(hi);}for(const i of [...indices].sort((a,b)=>a-b))segment.push(bucket[i]);bucket=[];}
 function gap(){flush();if(segment.length)segments.push(segment);segment=[];bucketIndex=-1;}
 for(let i=0;i<n;i++){const x=xs[i],y=ys[i];if(!Number.isFinite(x)||!Number.isFinite(y)){missing++;gap();continue;}valid++;const b=Math.floor(i/step);if(b!==bucketIndex){flush();bucketIndex=b;}bucket.push([x,y]);}gap();
 return {segments,valid,missing};
}

function rdPlotGraphic(series,axes,comparison=null,compact=false){
 // Reuse shared plot axes and palette. Replace its continuous polylines with
 // gap-aware acquisition-order segments; don't expose incompatible legacy controls.
 const points=series.segments.flat(),other=comparison?.segments.flat(),tmp=document.createElement('div');
 const equalAspect=axes[0]==='Re Z (Ω)'&&axes[1]==='Im Z (Ω)';const layout=compact?{width:340,height:270,pad:85,right:23,top:24,bt:62,ticks:3,equalAspect}:{width:600,height:260,pad:112,right:36,top:18,bt:60,ticks:5,equalAspect};
 tmp.innerHTML=graph({points,axes,layout},other?.length?{points:other}:null);
 const svg=tmp.firstElementChild,domain=JSON.parse(svg.dataset.domain),[xmin,xmax,ymin,ymax]=domain;
 svg.removeAttribute('data-plot');svg.removeAttribute('data-domain');svg.setAttribute('aria-label',`${axes[1]} versus ${axes[0]}; ${series.valid} finite acquisition pairs and ${series.missing} missing pairs. Full numeric CSV available for the applied dataset; a preview is not applied.`);
 const group=svg.querySelector('g[clip-path]');group.replaceChildren();
 const ns='http://www.w3.org/2000/svg',pad=layout?.pad??67,top=layout?.top??18,width=layout?.width??600,height=layout?.height??260,bt=layout?.bt??60,right=layout?.right??36,px=x=>pad+(x-xmin)/(xmax-xmin)*(width-pad-right),py=y=>height-bt-(y-ymin)/(ymax-ymin)*(height-bt-top);
 function add(s,secondary){if(!s)return;for(const seg of s.segments){const el=document.createElementNS(ns,seg.length===1?'circle':'polyline');el.setAttribute('stroke',secondary?'var(--accent)':'var(--green)');if(seg.length===1){el.setAttribute('cx',px(seg[0][0]));el.setAttribute('cy',py(seg[0][1]));el.setAttribute('r','2.3');el.setAttribute('fill',secondary?'var(--accent)':'var(--green)');}else{el.setAttribute('points',seg.map(([x,y])=>`${px(x)},${py(y)}`).join(' '));el.setAttribute('fill','none');el.setAttribute('stroke-width',secondary?'2.5':'3');if(secondary)el.setAttribute('stroke-dasharray','6 4');}group.append(el);}}
 add(comparison,true);add(series,false);if(comparison){const legend=document.createElementNS(ns,'text');legend.setAttribute('x',String(width/2));legend.setAttribute('y','12');legend.setAttribute('text-anchor','middle');legend.textContent='Solid: active · Dashed: before';svg.append(legend);}return svg.outerHTML;
}
