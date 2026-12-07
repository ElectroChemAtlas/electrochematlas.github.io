/* ElectroChem Atlas — Phase D research data foundation. Creator and maintainer: Dr. Pouya Hosseini. New-material rights subject to confirmation under RIGHTS.md and LICENSING.md. No network or persistence. Independent scientific review pending. */
const atlasData = (function dataFoundation(){
'use strict';
const LIMIT=Object.freeze({bytes:2_000_000,rows:50_000,columns:64,field:20_000});
const VERSION=1;
const UNITS={
 time:{s:1,ms:1e-3},potential:{V:1,mV:1e-3},current:{A:1,mA:1e-3,'µA':1e-6,uA:1e-6,nA:1e-9,pA:1e-12},
 currentDensity:{'A/cm²':1,'mA/cm²':1e-3,'µA/cm²':1e-6,'uA/cm²':1e-6,'A/m²':1e-4},
 frequency:{Hz:1,kHz:1000},rotationRate:{rpm:1,'rad/s':60/(2*Math.PI)},scanRate:{'V/s':1,'mV/s':1e-3},area:{'cm²':1,'mm²':.01,'m²':10000},impedanceReal:{ohm:1,'Ω':1,'kΩ':1000},impedanceImag:{ohm:1,'Ω':1,'kΩ':1000},
 wavelength:{nm:1,'µm':1000},wavenumber:{'cm⁻¹':1,'1/cm':1},bindingEnergy:{eV:1},energy:{eV:1,keV:1000},diffractionAngle:{deg:1,rad:180/Math.PI},
 intensity:{'a.u.':1,counts:1,absorbance:1,transmittance:1,'%T':1,'reflectance':1},mass:{g:1,mg:1e-3,'µg':1e-6,ng:1e-9},coordinate:{m:1,mm:1e-3,'µm':1e-6,nm:1e-9},
 gasSignal:{'a.u.':1,A:1,'mol/s':1},auxiliary:{'1':1,'a.u.':1}
};
const CANONICAL={time:'s',potential:'V',current:'A',currentDensity:'A/cm²',frequency:'Hz',rotationRate:'rpm',scanRate:'V/s',area:'cm²',impedanceReal:'Ω',impedanceImag:'Ω',wavelength:'nm',wavenumber:'cm⁻¹',bindingEnergy:'eV',energy:'eV',diffractionAngle:'deg',mass:'g',coordinate:'m'};
const fail=msg=>{throw Error(msg);};
const finite=(n,label)=>{if(typeof n!=='number'||!Number.isFinite(n))fail(`${label} must be finite.`);return n;};
const freeze=obj=>{if(obj&&typeof obj==='object'&&!Object.isFrozen(obj)){Object.values(obj).forEach(freeze);Object.freeze(obj);}return obj;};
freeze(UNITS);freeze(CANONICAL);
function boundedText(text){
 if(typeof text!=='string')fail('A decoded text file is required. Binary files are unsupported.');
 if(text.length>LIMIT.bytes||new TextEncoder().encode(text).length>LIMIT.bytes)fail('Text exceeds 2 MB prototype limit.');
 if(text.includes('\0'))fail('NUL character found; binary input is unsupported.');return text;
}
function tokenize(text,delimiter,skipLines=0){
 boundedText(text);if(![',',';','\t'].includes(delimiter))fail('Choose comma, semicolon or tab.');
 if(!Number.isInteger(skipLines)||skipLines<0||skipLines>10000)fail('Invalid preamble line count.');
 let source=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n'),start=0;
 for(let i=0;i<skipLines;i++){start=source.indexOf('\n',start)+1;if(start===0)fail('Preamble exceeds file length.');}source=source.slice(start);
 let row=[],field='',quoted=false,closed=false,line=skipLines+1,rowLine=line,output=[],skippedBlankLines=[];
 function pushField(){if(field.length>LIMIT.field)fail(`Field too long at line ${rowLine}.`);row.push(field);field='';closed=false;if(row.length>LIMIT.columns)fail(`Too many columns at line ${rowLine}.`);}
 function pushRow(){pushField();if(row.length>1||row.some(v=>v.trim()!=='')){output.push({line:rowLine,cells:row});if(output.length>LIMIT.rows+1)fail('Row limit exceeded.');}else skippedBlankLines.push(rowLine);row=[];}
 for(let i=0;i<source.length;i++){const c=source[i];if(quoted){if(c==='"'){if(source[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else{field+=c;if(c==='\n')line++;}continue;}
 if(c===delimiter){pushField();continue;}if(c==='\n'){pushRow();line++;rowLine=line;continue;}if(closed)fail(`Unexpected character after quoted field at line ${line}.`);if(c==='"'){if(field.length)fail(`Unexpected quote at line ${line}.`);quoted=true;continue;}field+=c;}
 if(quoted)fail(`Unclosed quoted field at line ${rowLine}.`);if(row.length||field.length||closed)pushRow();return {records:output,skippedBlankLines};
}
function parse(text,{delimiter='auto',header=true,skipLines=0,decimal='.',format='generic',tableIndex=1}={}){
 if(format==='mpt'||format==='gamry')return instrumentText(text,format,decimal,tableIndex);if(format!=='generic')fail('Unsupported instrument text format.');
 boundedText(text);if(typeof header!=='boolean'||!['.',','].includes(decimal))fail('Specify header and decimal format explicitly.');
 if(delimiter===','&&decimal===',')fail('Decimal comma requires semicolon or tab delimiter in this prototype.');
 let chosen=delimiter,records,skippedBlankLines;
 if(delimiter==='auto'){const candidates=[];for(const d of [',',';','\t']){if(d===','&&decimal===',')continue;try{const t=tokenize(text,d,skipLines),r=t.records;if(r.length>=(header?2:1)&&r[0].cells.length>1&&r.every(x=>x.cells.length===r[0].cells.length))candidates.push([d,t]);}catch{}}
 if(candidates.length!==1)fail('Delimiter is ambiguous or rows are malformed; select a delimiter and inspect the source.');let t;[chosen,t]=candidates[0];({records,skippedBlankLines}=t);}
 else ({records,skippedBlankLines}=tokenize(text,chosen,skipLines));
 if(records.length<(header?2:1))fail('No data rows.');const width=records[0].cells.length;for(const r of records)if(r.cells.length!==width)fail(`Line ${r.line}: expected ${width} columns, found ${r.cells.length}.`);
 const columns=header?records.shift().cells:Array.from({length:width},(_,i)=>`Column ${i+1}`);if(records.length>LIMIT.rows)fail('Row limit exceeded.');
 return freeze({columns,records,skippedBlankLines,settings:{delimiter:chosen,header,skipLines,decimal}});
}
function instrumentText(text,format,decimal,tableIndex){
 boundedText(text);if(!['.',','].includes(decimal))fail('Choose decimal notation explicitly.');const lines=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').split('\n');
 if(format==='mpt'){
  if(!['EC-Lab ASCII FILE','BT-Lab ASCII FILE'].includes(lines[0].trim()))fail('EC-Lab ASCII magic line not found. Only decoded UTF-8 ASCII exports are supported.');
  const m=lines[1]?.match(/^Nb header lines\s*:\s*(\d+)\s*$/),n=m?Number(m[1]):0;if(!Number.isInteger(n)||n<3||n>10001||n>=lines.length||!lines[n-1].includes('\t'))fail('Invalid EC-Lab header-line count or tabular column header.');
  const parsed=parse(text,{delimiter:'\t',header:true,skipLines:n-1,decimal});return freeze({...parsed,settings:{...parsed.settings,format:'mpt'}});
 }
 if(lines[0].trim()!=='EXPLAIN')fail('Gamry Framework EXPLAIN text header not found.');
 const tables=[];for(let i=1;i<lines.length;i++){const match=lines[i].match(/^([^\t]+)\tTABLE\t(\d+)\s*$/i);if(match)tables.push({line:i,name:match[1],count:Number(match[2])});}
 if(!Number.isInteger(tableIndex)||tableIndex<1||tableIndex>tables.length)fail('Select a valid Gamry table index (found '+tables.length+' counted tables).');
 const t=tables[tableIndex-1],unindent=s=>s.startsWith('\t')?s.slice(1):s,split=s=>unindent(s).split('\t');if(t.count<1||t.count>LIMIT.rows||t.line+2+t.count>=lines.length)fail('Invalid or truncated Gamry counted table.');
 const names=split(lines[t.line+1]),units=split(lines[t.line+2]);if(names.length<2||names.length!==units.length||names.length>LIMIT.columns)fail('Gamry names/units row mismatch.');
 const columns=names.map((n,i)=>n.trim()+' ['+units[i].trim()+']'),records=[];
 for(let i=0;i<t.count;i++){const line=t.line+3+i,cells=split(lines[line]);if(cells.length!==names.length)fail('Gamry line '+(line+1)+': inconsistent table width.');records.push({line:line+1,cells});}
 return freeze({columns,records,skippedBlankLines:[],settings:{format:'gamry',tableIndex,tableName:t.name,delimiter:'\t',header:true,skipLines:t.line+2,decimal}});
}
const NUM=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
function numeric(cell,decimal,line,column){let s=cell.trim();if(s==='')return null;if(decimal===','){if(s.includes('.'))fail(`Line ${line}, column ${column}: mixed decimal notation.`);s=s.replace(',','.');}if(!NUM.test(s)||!Number.isFinite(Number(s)))fail(`Line ${line}, column ${column}: invalid finite numeric value.`);return Number(s);}
const sha256Bytes=async bytes=>{if(!globalThis.crypto?.subtle)fail('Web Crypto is unavailable; cannot establish dataset hash.');return [...new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',bytes))].map(n=>n.toString(16).padStart(2,'0')).join('');};
const sha256=text=>sha256Bytes(new TextEncoder().encode(text));
function metadataCopy(metadata){
 if(!metadata||typeof metadata!=='object'||Array.isArray(metadata))fail('Metadata must be an object.');let count=0;const ancestors=new Set();
 function copy(v,depth){if(++count>20000||depth>32)fail('Metadata exceeds complexity limit.');if(v===null||typeof v==='string'||typeof v==='boolean')return v;if(typeof v==='number')return finite(v,'Metadata number');if(typeof v!=='object'||ancestors.has(v))fail('Metadata must contain finite plain JSON values.');ancestors.add(v);let out;
 if(Array.isArray(v))out=Array.from(v,x=>copy(x,depth+1));else{if(Object.prototype.toString.call(v)!=='[object Object]')fail('Metadata must be a plain JSON object.');out=Object.fromEntries(Object.keys(v).sort().map(k=>[k,copy(v[k],depth+1)]));}ancestors.delete(v);return out;}
 const result=copy(metadata,0);if(JSON.stringify(result).length>100_000)fail('Metadata exceeds limit.');return result;
}
function warningsFor(channels,records){
 const warnings=[];
 for(const c of channels){let missing=0,duplicates=0,reversals=0,nonIncreasing=0,last=null,lastDirection=0;
 for(const v of c.values){if(v===null){missing++;last=null;lastDirection=0;continue;}if(last!==null){const d=Math.sign(v-last);if(d===0)duplicates++;if(d<=0)nonIncreasing++;if(d&&lastDirection&&d!==lastDirection)reversals++;if(d)lastDirection=d;}last=v;}
 if(missing)warnings.push({channel:c.id,kind:'missing',count:missing});
 if(['time','potential','frequency','wavelength','wavenumber','bindingEnergy','diffractionAngle'].includes(c.role)){if(duplicates)warnings.push({channel:c.id,kind:'adjacent-duplicate',count:duplicates});if(reversals)warnings.push({channel:c.id,kind:'direction-change',count:reversals});if(c.role==='time'&&nonIncreasing)warnings.push({channel:c.id,kind:'non-increasing-time',count:nonIncreasing});}
 if(c.role==='time'){const seen=new Set();let repeated=0;for(const v of c.values)if(v!==null){if(seen.has(v))repeated++;seen.add(v);}if(repeated)warnings.push({channel:c.id,kind:'repeated-time',count:repeated});const dt=c.values.slice(1).map((v,i)=>v===null||c.values[i]===null?null:v-c.values[i]).filter(v=>v!==null&&v>0);if(dt.length>1&&dt.some(v=>Math.abs(v-dt[0])>1e-6*dt[0]))warnings.push({channel:c.id,kind:'irregular-time-spacing',relativeTolerance:1e-6});}}
 if(records.length===1)warnings.push({kind:'single-row'});return warnings;
}
async function importText({text,filename,origin,settings={},mapping,metadata={}}){
 if(!['experimental','synthetic'].includes(origin))fail('Specify experimental or synthetic origin.');if(typeof filename!=='string'||filename.length>512||!filename.trim())fail('Filename required.');
 if(!Array.isArray(mapping)||!mapping.length||mapping.length>LIMIT.columns)fail('Explicit column mapping required.');
 const parsed=parse(text,settings),seen=new Set(),cleanMapping=mapping.map(metadataCopy);
 const channels=cleanMapping.map(({column,role,unit,normalizationBasis})=>{
 if(!Number.isInteger(column)||column<0||column>=parsed.columns.length||seen.has(column))fail('Column mapping is invalid or duplicated.');seen.add(column);
 if(!Object.hasOwn(UNITS,role)||!Object.hasOwn(UNITS[role],unit))fail(`Unsupported unit/role combination: ${role} / ${unit}.`);
 const factor=UNITS[role][unit],id=`c${column}`,values=parsed.records.map(r=>{const v=numeric(r.cells[column],parsed.settings.decimal,r.line,column+1);return v===null?null:finite(v*factor,`Converted value at line ${r.line}, column ${column+1}`);});
 if(role==='currentDensity'&&!['geometric','ECSA','unknown'].includes(normalizationBasis))fail('For current density, explicitly specify geometric, ECSA or unknown normalization basis.');
 return {id,column,originalName:parsed.columns[column],role,originalUnit:unit,unit:CANONICAL[role]||unit,...(role==='currentDensity'?{normalizationBasis}:{}),values};});
 const sourceHash=await sha256(text),meta=metadataCopy(metadata),id=await sha256(JSON.stringify([VERSION,sourceHash,origin,filename,parsed.settings,cleanMapping,meta]));
 return freeze({schemaVersion:VERSION,id,source:{origin,filename,sha256:sourceHash,hashBasis:'decoded input text encoded as UTF-8',rawText:text,columns:parsed.columns,records:parsed.records,skippedBlankLines:parsed.skippedBlankLines,settings:parsed.settings,mapping:cleanMapping},metadata:meta,channels,warnings:warningsFor(channels,parsed.records)});
}
async function importBytes({bytes,...options}){
 if(!ArrayBuffer.isView(bytes)||Object.prototype.toString.call(bytes)!=='[object Uint8Array]')fail('Provide original file bytes as Uint8Array.');if(bytes.byteLength>LIMIT.bytes)fail('File exceeds 2 MB prototype limit.');
 const snapshot=new Uint8Array(bytes);let text;try{text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(snapshot);}catch{fail('File is not valid UTF-8 text. Convert using a verified instrument export.');}
 const dataset=await importText({...options,text}),byteHash=await sha256Bytes(snapshot),id=await sha256(JSON.stringify([VERSION,'original bytes',byteHash,dataset.id]));
 return freeze({...dataset,id,source:{...dataset.source,decodedTextSha256:dataset.source.sha256,sha256:byteHash,hashBasis:'original file bytes',byteLength:snapshot.byteLength}});
}
function channel(dataset,id,role){const c=dataset.channels.find(x=>x.id===id);if(!c||role&&c.role!==role)fail(`Channel ${id} is not a ${role||'mapped'} channel.`);return c;}
function rawView(dataset){return freeze({datasetId:dataset.id,channels:dataset.channels,sourceLines:dataset.source.records.map(r=>r.line),recipe:[]});}
function process(view,operation){
 const op=metadataCopy(operation),channels=view.channels.slice();if(view.recipe.length>=100)fail('Recipe limit exceeded.');
 if(op.type==='selectDirection'){const x=channel(view,op.xChannel,'potential'),segments=atlasResearch.scanSegments(x.values).filter(s=>s.direction===op.direction);if(!Number.isInteger(op.occurrence)||op.occurrence<1||op.occurrence>segments.length)fail('Requested scan segment does not exist.');const s=segments[op.occurrence-1];return freeze({...view,channels:channels.map(c=>({...c,values:c.values.slice(s.start,s.endExclusive)})),sourceLines:view.sourceLines.slice(s.start,s.endExclusive),recipe:[...view.recipe,op]});}
 if(op.type==='excludeRows'){const n=view.sourceLines.length;if(!Number.isInteger(op.start)||!Number.isInteger(op.endExclusive)||op.start<0||op.endExclusive>n||op.endExclusive<=op.start)fail('Invalid exclusion interval.');return freeze({...view,channels:channels.map(c=>({...c,values:c.values.map((v,i)=>i>=op.start&&i<op.endExclusive?null:v)})),recipe:[...view.recipe,op]});}
 if(op.type==='selectRows'){const n=view.sourceLines.length;if(!Number.isInteger(op.start)||!Number.isInteger(op.endExclusive)||op.start<0||op.endExclusive>n||op.endExclusive<=op.start)fail('Select a nonempty interval by acquisition index.');return freeze({datasetId:view.datasetId,channels:channels.map(c=>({...c,values:c.values.slice(op.start,op.endExclusive)})),sourceLines:view.sourceLines.slice(op.start,op.endExclusive),recipe:[...view.recipe,op]});}
 const idx=channels.findIndex(c=>c.id===op.channel);if(idx<0)fail('Unknown target channel.');const c=channels[idx];let values,unit=c.unit,role=c.role,normalizationBasis=c.normalizationBasis;
 if(op.type==='offset'){const offset=finite(op.offset,'Offset');values=c.values.map(v=>v===null?null:finite(v-offset,'Offset result'));}
 else if(op.type==='linearBaseline'){const x=channel(view,op.xChannel),slope=finite(op.slope,'Slope'),intercept=finite(op.intercept,'Intercept');values=c.values.map((v,i)=>v===null||x.values[i]===null?null:finite(v-(intercept+slope*x.values[i]),'Baseline result'));}
 else if(op.type==='normalizeArea'){if(c.role!=='current'||c.unit!=='A')fail('Area normalization requires current in A, not current density.');const area=finite(op.areaCm2,'Area in cm²');if(area<=0)fail('Area must be positive.');if(!['geometric','ECSA'].includes(op.basis))fail('Specify geometric or ECSA area basis.');normalizationBasis=op.basis;values=c.values.map(v=>v===null?null:finite(v/area,'Current density'));role='currentDensity';unit='A/cm²';}
 else if(op.type==='irCorrection'){if(c.role!=='potential'||c.unit!=='V')fail('iR correction requires potential in V.');if(view.recipe.some(r=>r.type==='irCorrection'&&r.channel===op.channel))fail('Potential has already been iR-corrected in this recipe.');const current=channel(view,op.currentChannel,'current');if(view.recipe.some(r=>r.channel===current.id))fail('iR correction requires the untransformed measured total current; select its original channel.');if(current.unit!=='A')fail('iR correction requires signed current in A.');const R=finite(op.resistanceOhm,'Resistance'),prior=finite(op.priorFraction,'Prior compensation fraction');if(R<0||prior<0||prior>1)fail('Invalid resistance or prior fraction.');values=c.values.map((v,i)=>v===null||current.values[i]===null?null:finite(v-current.values[i]*R*(1-prior),'Interfacial potential'));}
 else if(op.type==='integrateCurrent'){if(c.role!=='current'||c.unit!=='A')fail('Charge integration requires current in A.');const time=channel(view,op.timeChannel,'time');if(time.unit!=='s')fail('Integration requires time in seconds.');if(time.values.length<2||time.values.some((v,i)=>v===null||i&&v<=time.values[i-1])||c.values.some(v=>v===null))fail('Integration requires a complete, strictly increasing time trace; explicitly select a valid interval first.');let q=0;values=c.values.map((v,i)=>{if(i)q=finite(q+(time.values[i]-time.values[i-1])*(v+c.values[i-1])/2,'Charge');return q;});role='charge';unit='C';}
 else if(op.type==='movingAverage'){const time=channel(view,op.timeChannel,'time'),w=op.window,rel=finite(op.relativeSpacingTolerance,'Relative spacing tolerance');if(!Number.isInteger(w)||w<3||w%2!==1||w>1001||w>c.values.length||rel<0||rel>0.01||op.edgePolicy!=='missing')fail('Use an odd window, explicit missing edges and spacing tolerance 0–0.01.');const ts=time.values,dt=ts[1]-ts[0];if(ts.some(v=>v===null)||c.values.some(v=>v===null)||!(dt>0)||ts.some((v,i)=>i&&(!(v>ts[i-1])||Math.abs((v-ts[i-1])-dt)>rel*dt)))fail('Moving average requires complete, uniformly sampled time data.');const h=(w-1)/2;let sum=0;for(let i=0;i<w;i++)sum=finite(sum+c.values[i],'Filter sum');values=c.values.map((_,i)=>{if(i<h||i>=c.values.length-h)return null;if(i>h)sum=finite(sum-c.values[i-h-1]+c.values[i+h],'Filter sum');return finite(sum/w,'Filter result');});}
 else {const q=atlasResearch.extraProcess(view,op,c);({values,role,unit,normalizationBasis}=q);}
 const {normalizationBasis:oldBasis,...base}=c;channels[idx]={...base,role,unit,...(normalizationBasis?{normalizationBasis}:{}),values};return freeze({datasetId:view.datasetId,channels,sourceLines:view.sourceLines,recipe:[...view.recipe,op]});
}
function replay(dataset,recipe){if(!Array.isArray(recipe)||recipe.length>100)fail('Invalid recipe length.');return recipe.reduce(process,rawView(dataset));}
return Object.freeze({LIMIT,VERSION,UNITS,parse,importText,importBytes,rawView,process,replay});
})();
