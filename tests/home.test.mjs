import test from "node:test";import assert from "node:assert/strict";import vm from "node:vm";import {readFileSync as read} from "node:fs";
const env=vm.createContext({});for(const file of ["science","models","content","field","curriculum","illustrations","data","research","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),env);
test("Scientific landing includes all key workflows, existing links and accurate catalog counts",()=>{
 const h=vm.runInContext('page("",r=>"/"+(r?r+"/":""))',env);
 assert.match(h,/id="home-title">ElectroChem Atlas<\/h1>/);assert.equal((h.match(/class="hero-topic-link"/g)||[]).length,4);assert.ok(!h.includes("SCIENCE IN VIEW")&&!h.includes("hero-kicker-line"));assert.equal((h.match(/class="home-metric"/g)||[]).length,5);
 for(const route of ["learn","explore","virtual-lab","research","reactions","lab","paths","audit"])assert.ok(h.includes('href="/'+route+'/"'),route);
 for(const n of [79,80,20,50,15])assert.ok(h.includes("<strong>"+n+"</strong>"),String(n));
 assert.ok(h.includes('id="install-atlas"'));assert.ok(h.includes('href="/offline.html"'));assert.ok(h.includes("Start the ORR sequence"));
 assert.ok(!h.includes("undefined"));assert.ok(!h.includes("NaN"));assert.equal((h.match(/class="reaction-molecule"/g)||[]).length,6);
});
test("Navigation follows the learning to research workflow, Reference last",()=>{
 const h=vm.runInContext('page("",r=>"/"+(r?r+"/":""))',env);
 const nav=h.split('<nav aria-label="Main navigation">')[1].split("</nav>")[0];
 const routes=[...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(routes,["/","/learn/","/reactions/","/explore/","/lab/","/virtual-lab/","/analyze/","/research/","/reference/"]);
 for(const r of ["potential","interface","orr-chemistry","cv-method"])assert.ok(h.includes('href="/learn/'+r+'/"'));
});
test("Standalone homepage contains offline-friendly hash links and no install panel",()=>{
 const h=vm.runInContext('page("",r=>"#/"+r)',env);assert.ok(h.includes('href="#/virtual-lab"'));assert.ok(!h.includes('id="install-atlas"'));assert.ok(h.includes('class="hero-topic-link"'));
});
