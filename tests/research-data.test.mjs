import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
const env=vm.createContext({crypto:globalThis.crypto,TextEncoder,TextDecoder});
for(const f of ['research-data','research-analysis','research-methods','research-workspace','research-tasks']) vm.runInContext(readFileSync(new URL('../src/'+f+'.js',import.meta.url),'utf8'),env);
const d=vm.runInContext('atlasData',env),plot=vm.runInContext('rdPlotSeries',env);
const arr=a=>Array.from(a);
const raw='t (ms),E (mV),I (mA)\n0,100,-2\n1000,200,-4\n2000,100,-6\n';
const mapping=[{column:0,role:'time',unit:'ms'},{column:1,role:'potential',unit:'mV'},{column:2,role:'current',unit:'mA'}];
const sample=(text=raw,opts={})=>d.importText({text,filename:'synthetic.csv',origin:'synthetic',mapping,...opts});
const close=(a,b,tol=1e-12)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('BOM, tab, quoted fields, embedded newline and source lines',()=>{
 const p=d.parse('\uFEFF"time"\t"label"\r\n1\t"first\nsecond"\r\n2\t"quoted ""word"""');
 assert.equal(p.settings.delimiter,'\t');assert.equal(p.records[0].cells[1],'first\nsecond');assert.equal(p.records[1].line,4);assert.equal(p.records[1].cells[1],'quoted "word"');
});
test('decimal comma and explicit preamble retain row references',async()=>{
 const p=await sample('metadata\n t;E;I\n0;1,25;-2,5\n1000;2,5;\n',{settings:{skipLines:1,decimal:','}});
 assert.equal(p.source.records[0].line,3);close(p.channels[1].values[0],.00125);assert.equal(p.channels[2].values[1],null);assert.ok(p.warnings.some(w=>w.kind==='missing'));
});
test('ambiguous and malformed rows rejected rather than guessed',()=>{
 assert.throws(()=>d.parse('a,b;c\n1,2;3'),/ambiguous/);assert.throws(()=>d.parse('a,b\n1,2,3',{delimiter:','}),/Line 2/);assert.throws(()=>d.parse('a,b\n1,"oops',{delimiter:','}),/Unclosed/);assert.throws(()=>d.parse('a\0,b'),/binary/);
});
test('mapping units and original acquisition order, CV reversal flagged',async()=>{
 const p=await sample();assert.deepEqual(arr(p.channels[0].values),[0,1,2]);assert.deepEqual(arr(p.channels[1].values),[.1,.2,.1]);assert.deepEqual(arr(p.channels[2].values),[-.002,-.004,-.006]);assert.ok(p.warnings.some(w=>w.channel==='c1'&&w.kind==='direction-change'));
});
test('invalid role/unit, duplicate mapping, NaN and mixed decimals rejected',async()=>{
 await assert.rejects(sample(raw,{mapping:[{column:0,role:'current',unit:'ms'}]}),/Unsupported/);await assert.rejects(sample(raw,{mapping:[mapping[0],mapping[0]]}),/duplicated/);await assert.rejects(sample(raw.replace('-2','NaN')),/Line 2, column 3/);
 await assert.rejects(sample('t;E;I\n0;0.1;2',{settings:{decimal:','}}),/mixed decimal/);
});
test('raw immutable, hashes deterministic, metadata distinguishes missing from zero',async()=>{
 const p=await sample(),q=await sample(),z=await sample(raw,{metadata:{resistance:0}});assert.equal(p.id,q.id);assert.notEqual(p.id,z.id);assert.equal(p.source.sha256,z.source.sha256);assert.ok(Object.isFrozen(p.source.records[0].cells));assert.ok(Object.isFrozen(p.channels[0].values));assert.throws(()=>p.channels[0].values[0]=42,TypeError);assert.equal(p.source.rawText,raw);assert.equal(p.metadata.resistance,undefined);
});
test('nonmonotonic and non-adjacent duplicate time is retained and flagged',async()=>{
 const p=await sample('t,E,I\n0,100,-2\n1000,200,-4\n0,100,-6\n');assert.deepEqual(arr(p.channels[0].values),[0,1,0]);assert.ok(p.warnings.some(w=>w.kind==='non-increasing-time'));assert.ok(p.warnings.some(w=>w.kind==='repeated-time'));
 assert.throws(()=>d.process(d.rawView(p),{type:'integrateCurrent',channel:'c2',timeChannel:'c0'}),/strictly increasing/);
});
test('constant and linear baselines, raw values unchanged',async()=>{
 const p=await sample();const v=d.process(d.rawView(p),{type:'linearBaseline',channel:'c2',xChannel:'c0',intercept:-.002,slope:-.002});v.channels[2].values.forEach(x=>close(x,0));const w=d.process(d.rawView(p),{type:'offset',channel:'c2',offset:-.002});close(w.channels[2].values[0],0);close(w.channels[2].values[2],-.004);close(p.channels[2].values[0],-.002);
});
test('signed iR correction and prior compensation',async()=>{
 const p=await sample();let v=d.process(d.rawView(p),{type:'irCorrection',channel:'c1',currentChannel:'c2',resistanceOhm:10,priorFraction:.5});close(v.channels[1].values[0],.11);close(v.channels[1].values[2],.13);assert.throws(()=>d.process(v,v.recipe[0]),/already/);
});
test('area normalization is explicit and separates A from A/cm²',async()=>{
 const p=await sample();const v=d.process(d.rawView(p),{type:'normalizeArea',channel:'c2',areaCm2:.2,basis:'geometric'});close(v.channels[2].values[0],-.01);assert.equal(v.channels[2].role,'currentDensity');assert.equal(v.channels[2].unit,'A/cm²');assert.throws(()=>d.process(v,v.recipe[0]),/requires current/);
});
test('trapezoidal signed charge agrees with analytical linear current',async()=>{
 const p=await sample();const v=d.process(d.rawView(p),{type:'integrateCurrent',channel:'c2',timeChannel:'c0'});close(v.channels[2].values[2],-.008);assert.equal(v.channels[2].unit,'C');
});
test('moving-average edges explicit, rejects irregular sampling and preserves constant signal',async()=>{
 const p=await sample('t,E,I\n0,0,2\n1000,0,2\n2000,0,2\n3000,0,2\n4000,0,2');const op={type:'movingAverage',channel:'c2',timeChannel:'c0',window:3,relativeSpacingTolerance:1e-9,edgePolicy:'missing'};const v=d.process(d.rawView(p),op);assert.equal(v.channels[2].values[0],null);assert.equal(v.channels[2].values[4],null);for(const x of v.channels[2].values.slice(1,4))close(x,.002);
 const q=await sample('t,E,I\n0,0,2\n1000,0,2\n2200,0,2');assert.throws(()=>d.process(d.rawView(q),op),/uniformly/);
});
test('replay matches deterministic pipeline and retains source row indices',async()=>{
 const p=await sample(),v=d.replay(p,[{type:'offset',channel:'c2',offset:-.001},{type:'normalizeArea',channel:'c2',areaCm2:.2,basis:'geometric'}]);assert.equal(JSON.stringify(v),JSON.stringify(d.replay(p,v.recipe)));assert.deepEqual(arr(v.sourceLines),[2,3,4]);
});
test('bounded large input and malformed resource limit',async()=>{
 const text='t,E,I\n'+Array.from({length:10000},(_,i)=>i+','+(i%7)+',-2').join('\n');const p=await sample(text);assert.equal(p.channels[0].values.length,10000);assert.throws(()=>d.parse('a'.repeat(2_000_001)),/2 MB/);
});
test('all-empty delimited acquisition row retained; physical blank line recorded',async()=>{
 const p=await sample('t,E,I\n0,100,-2\n\n,,\n1000,200,-4\n');assert.deepEqual(arr(p.source.skippedBlankLines),[3]);assert.deepEqual(arr(p.channels[0].values),[0,null,1]);assert.equal(p.source.records[1].line,4);
});
test('metadata refuses nonfinite and undefined; mapping input is not frozen',async()=>{
 await assert.rejects(sample(raw,{metadata:{bad:NaN}}),/finite/);await assert.rejects(sample(raw,{metadata:{bad:undefined}}),/JSON/);assert.equal(Object.isFrozen(mapping),false);
});
test('explicit interval retains raw row indices and permits integration on valid segment',async()=>{
 const p=await sample('t,E,I\n0,100,-2\n1000,200,-4\n1000,100,-6\n2000,100,-8\n');const v=d.replay(p,[{type:'selectRows',start:2,endExclusive:4},{type:'integrateCurrent',channel:'c2',timeChannel:'c0'}]);assert.deepEqual(arr(v.sourceLines),[4,5]);close(v.channels[2].values[1],-.007);assert.equal(p.channels[2].values.length,4);
});
test('irregular spacing flagged without resampling; current-density basis explicit',async()=>{
 const p=await sample('t,E,I\n0,0,2\n1000,0,2\n2200,0,2');assert.ok(p.warnings.some(w=>w.kind==='irregular-time-spacing'));
 await assert.rejects(sample(raw,{mapping:[{column:2,role:'currentDensity',unit:'mA/cm²'}]}),/normalization basis/);
 const q=await sample(raw,{mapping:[{column:2,role:'currentDensity',unit:'mA/cm²',normalizationBasis:'unknown'}]});assert.equal(q.channels[0].normalizationBasis,'unknown');
 assert.throws(()=>d.process(d.rawView(p),{type:'normalizeArea',channel:'c2',areaCm2:.2}),/area basis/);
});
test('original bytes hashed independently, including BOM and CRLF',async()=>{
 const bytes=new TextEncoder().encode('\uFEFF'+raw.replaceAll('\n','\r\n'));
 const p=await d.importBytes({bytes,filename:'test.csv',origin:'synthetic',mapping});
 assert.equal(p.source.sha256,createHash('sha256').update(bytes).digest('hex'));assert.equal(p.source.hashBasis,'original file bytes');assert.equal(p.source.byteLength,bytes.length);assert.equal(p.source.rawText.charCodeAt(0),0xfeff);assert.deepEqual(arr(p.channels[1].values),[.1,.2,.1]);bytes[0]=0;assert.equal(p.source.rawText.charCodeAt(0),0xfeff);
});
test('file-byte import rejects invalid UTF-8 and binary NUL; valid bytes retain decoded raw text',async()=>{
 const options={filename:'sample.csv',origin:'synthetic',mapping};
 await assert.rejects(d.importBytes({...options,bytes:new Uint8Array([0xc3,0x28])}),/not valid UTF-8/);await assert.rejects(d.importBytes({...options,bytes:new Uint8Array([0])}),/binary/);
 const bytes=new TextEncoder().encode(raw);const p=await d.importBytes({...options,bytes});assert.equal(p.source.rawText,raw);assert.equal(p.source.sha256,createHash('sha256').update(bytes).digest('hex'));
});
test('plot series breaks gaps and retains CV acquisition order',()=>{
 const p=plot([0,2,1,null,3,2],[0,1,-1,2,0,3]);assert.equal(p.valid,5);assert.equal(p.missing,1);assert.equal(JSON.stringify(p.segments),'[[[0,0],[2,1],[1,-1]],[[3,0],[2,3]]]');
});
test('plot reduction keeps isolated spikes, x extrema, endpoints and gap boundaries',()=>{
 const n=20000,x=Array.from({length:n},(_,i)=>i),y=x.map(()=>0);x[1234]=-100;y[1235]=1e6;y[1236]=-1e6;y[10000]=null;
 const p=plot(x,y),pts=p.segments.flat();assert.equal(p.segments.length,2);assert.ok(pts.length<8000);assert.ok(pts.some(v=>v[0]===-100));assert.ok(pts.some(v=>v[1]===1e6));assert.ok(pts.some(v=>v[1]===-1e6));assert.equal(pts[0][0],0);assert.equal(pts.at(-1)[0],n-1);assert.equal(p.segments[0].at(-1)[0],9999);assert.equal(p.segments[1][0][0],10001);
});

test('iR rejects background-corrected current as total measured current',async()=>{
 const p=await sample();const v=d.process(d.rawView(p),{type:'offset',channel:'c2',offset:-.001});
 assert.throws(()=>d.process(v,{type:'irCorrection',channel:'c1',currentChannel:'c2',resistanceOhm:10,priorFraction:0}),/untransformed measured total current/);
});
