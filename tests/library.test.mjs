import test from "node:test";import assert from "node:assert/strict";import vm from "node:vm";import {readFileSync as read} from "node:fs";
const e=vm.createContext({});for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),e);
const s=vm.runInContext("({libMaterials,libMethods,libRefs,libDiagnostics,libMapData,topics,models,libMethodModels,libMath,libMethodFigure,libArticleNavigation,assignedTopicRefs,modelSourceRefs,sources,page,titleFor})",e);
test("Scientific library records have unique IDs, valid lesson links, and source assignments",()=>{
 assert.equal(s.libMaterials.length,13);assert.equal(s.libMethods.length,15);
 for(const [list,kind,idx] of [[s.libMaterials,"materials",9],[s.libMethods,"characterization",9]]){
  assert.equal(new Set(list.map(m=>m[0])).size,list.length);
  for(const m of list){const route=kind+"/"+m[0];assert.ok(s.titleFor(route),route);assert.ok(m[idx].every(k=>s.topics.some(t=>t.id===k)),route);assert.ok(m[idx+1].length&&m[idx+1].every(i=>s.libRefs[i]?.[1].startsWith("https://")),route);const h=s.page(route,r=>"/"+(r?r+"/":""));assert.ok(h.includes("Independent scientific review pending")||h.includes("independent scientific review pending"),route);assert.ok(!h.includes(">undefined<"),route);}
 }
});
test("Knowledge map represents directed existing lesson links",()=>{for(const t of s.topics){const m=s.libMapData(t.id);assert.ok(m.out.every(k=>t.related.includes(k)));assert.ok(m.incoming.every(k=>s.topics.find(x=>x.id===k).related.includes(t.id)));}});
test("Diagnostic checklists have existing lessons and nonempty controls",()=>{assert.equal(s.libDiagnostics.length,5);for(const [,title,id,checks] of s.libDiagnostics){assert.ok(s.topics.some(t=>t.id===id),title);assert.ok(checks.length>=3);}});

test("Method equations and quantitative model links exist",()=>{for(const m of s.libMethods)assert.ok(s.libMath()[m[0]],m[0]);for(const [id,keys] of Object.entries(s.libMethodModels)){assert.ok(s.libMethods.some(m=>m[0]===id));assert.ok(keys.every(k=>s.models.some(m=>m.id===k)),id);}});

test("ATR, external IR and XAS have distinct source-linked measurement geometries",()=>{
 const a=s.libMethodFigure("atr","atr-seiras"),b=s.libMethodFigure("reflect","irras"),p=s.libMethodFigure("reflect","pm-irras"),x=s.libMethodFigure("transmit","xas");
 assert.ok(a.includes('data-geometry="metal-film"')&&a.includes("Kretschmann-type")&&a.includes("M125 169L210 131L295 169"));
 for(const h of [b,p])assert.ok(h.includes('data-geometry="ir-window"')&&h.includes('data-geometry="thin-electrolyte"')&&h.includes("M35 64L210 148L385 64"));
 assert.ok(p.includes("p / s modulated IR")&&!b.includes("p / s modulated IR"));
 assert.ok(x.includes('data-geometry="absorbing-electrode"')&&x.includes("M12 100H374")&&x.includes("Fluorescence detection requires a different detector geometry"));
});

test("All 15 characterization schematics have explicit accessible, finite geometry",()=>{
 for(const [id,, ,kind] of s.libMethods){const h=s.libMethodFigure(kind,id);assert.ok(h.startsWith("<svg"),id);assert.ok(h.includes('role="img"')&&h.includes('aria-label=')&&h.includes('class="model-scope"'),id);assert.ok(!/NaN|Infinity|undefined/.test(h),id);}
 const tags={"raman":"working-electrode","sers":"enhancing-nanostructure","uvvis":"electrode-outside-beam","xps":"electron-analyzer","afm":"afm-tip","ec-stm":"tip-insulation","seccm":"qrce","eqcm":"rear-electrode","dems":"membrane","icp-ms":"plasma"};
 for(const [id,tag] of Object.entries(tags)){const m=s.libMethods.find(x=>x[0]===id);assert.ok(s.libMethodFigure(m[3],id).includes('data-geometry="'+tag+'"'),id);}
 assert.ok(s.libMethodFigure("scatter","xrd").includes("M365 110V135"));
});

test("All model and article source assignments resolve to registered HTTPS records",()=>{
 for(const m of s.models){const ids=s.modelSourceRefs(m);assert.ok(ids.length>0,m.id);assert.equal(new Set(ids).size,ids.length,m.id);assert.ok(ids.every(i=>s.sources[i]?.[1].startsWith("https://")),m.id);const h=s.page("explore/"+m.id,r=>"/"+r+"/");assert.ok(h.includes("Sources and further reading"),m.id);}
 for(const t of s.topics){const ids=s.assignedTopicRefs(t);assert.ok(ids.every(i=>s.sources[i]?.[1].startsWith("https://")),t.id);}
 for(const id of ["xps","xas","microscopy","uvvis"]){const t=s.topics.find(t=>t.id===id);assert.ok(s.assignedTopicRefs(t).length>0,id);}
});

test("Every directed editorial edge is navigable in reverse without inventing an edge",()=>{
 for(const t of s.topics){const q=s.libMapData(t.id),h=s.libArticleNavigation(t.id,r=>"/"+r+"/");assert.ok(h.includes("/knowledge-map/?focus="+t.id));for(const incoming of q.incoming.filter(k=>!q.out.includes(k)))assert.ok(h.includes('href="/learn/'+incoming+'/"'),t.id+" <- "+incoming);}
});

test("Knowledge-map initialization uses parsed URL query and supports both link formats",()=>{
 const client=read("src/client.js","utf8");assert.match(client,/if \(route === "knowledge-map"\) libMapMount\(url,query\);/);
 for(const t of s.topics){const h=s.libArticleNavigation(t.id,r=>"#/"+r);assert.ok(h.includes('href="#/knowledge-map?focus='+t.id+'"'),t.id);}
});
