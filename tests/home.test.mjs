import test from "node:test";import assert from "node:assert/strict";import vm from "node:vm";import {readFileSync as read} from "node:fs";
const env=vm.createContext({});for(const file of ["science","models","content","field","curriculum","illustrations","data","research","home","render"])vm.runInContext(read("src/"+file+".js","utf8"),env);
test("Scientific landing includes all key workflows, existing links and accurate catalog counts",()=>{
 const h=vm.runInContext('page("",r=>"/"+(r?r+"/":""))',env);
 assert.match(h,/id="home-title">ElectroChem Atlas<\/h1>/);assert.equal((h.match(/data-hero-preview=/g)||[]).length,3);assert.equal((h.match(/class="home-metric"/g)||[]).length,5);
 for(const route of ["learn","explore","virtual-lab","research","reactions","lab","paths","audit"])assert.ok(h.includes('href="/'+route+'/"'),route);
 for(const n of [79,80,20,50,15])assert.ok(h.includes("<strong>"+n+"</strong>"),String(n));
 assert.ok(h.includes('id="install-atlas"'));assert.ok(h.includes('href="/offline.html"'));assert.ok(h.includes("Start the ORR sequence"));
 assert.ok(!h.includes("undefined"));assert.ok(!h.includes("NaN"));assert.equal((h.match(/class="reaction-molecule"/g)||[]).length,6);
});
test("Original scientific previews use finite calculated paths",()=>{
 const s=vm.runInContext('[atlasHeroInterface(),atlasHeroPlot("cv"),atlasHeroPlot("eis")]',env);
 for(const svg of s){assert.ok(svg.startsWith("<svg"));assert.ok(svg.includes('role="img"'));assert.ok(!/NaN|Infinity|undefined/.test(svg));}
 for(const svg of s.slice(1))assert.ok(svg.includes("<polyline"));
});
test("Standalone homepage contains offline-friendly hash links and no install panel",()=>{
 const h=vm.runInContext('page("",r=>"#/"+r)',env);assert.ok(h.includes('href="#/virtual-lab"'));assert.ok(!h.includes('id="install-atlas"'));assert.ok(h.includes('data-hero-preview="eis"'));
});
