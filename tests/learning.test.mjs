import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const e=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),e);
const s=vm.runInContext("({studyCourses,studyExercise,studyExerciseMeta,studyGrade,studyProgressDecode,studyGraphMarkup,glossaryAnchor,glossary,studyGlossaryLessons,topics,page,paths,studyPracticeLinks,F,R})",e);
const plain=x=>JSON.parse(JSON.stringify(x));
test("Stable course registry preserves all fifteen courses; first principles includes neutral measurement sequence",()=>{
 const c=s.studyCourses();assert.equal(c.length,15);assert.equal(new Set(c.map(x=>x.id)).size,15);
 const first=c.find(x=>x.id==="first-principles");assert.equal(first.lessons.length,14);
 let j=-1;for(const id of ["electron-balance","cell","potential","interface","exchange","diffusion","cv-method","validation"]){const k=first.lessons.indexOf(id);assert.ok(k>j);j=k;}
});
test("Progress version validation, stale IDs, deduplication and safe default",()=>{
 assert.deepEqual(plain(s.studyProgressDecode(null)),{version:1,completed:[]});
 assert.deepEqual(plain(s.studyProgressDecode('{"version":1,"completed":["cell","cell","unknown","potential"]}')),{version:1,completed:["cell","potential"]});
 for(const x of ["bad",'{"version":2,"completed":[]}','{"version":1,"completed":[42]}'])assert.throws(()=>s.studyProgressDecode(x));
});
test("Ten practice objectives across all three levels; seeded variants and independent numeric limits",()=>{
 const ids=Object.keys(s.studyExerciseMeta);assert.equal(ids.length,10);
 assert.equal(new Set(Object.values(s.studyExerciseMeta).map(x=>x.id)).size,10);
 for(const id of ids)for(let seed=0;seed<32;seed++){
  const ex=s.studyExercise(id,seed);assert.deepEqual(plain(ex),plain(s.studyExercise(id,seed)));
  if(ex.type==="number"){assert.ok(Number.isFinite(ex.answer));for(const [unit,scale] of ex.units)assert.equal(s.studyGrade(ex,String(ex.answer/scale),unit).correct,true);assert.equal(s.studyGrade(ex,"","V").valid,false);assert.equal(s.studyGrade(ex,"Infinity",ex.units[0][0]).valid,false);assert.equal(s.studyGrade(ex,String(ex.answer+100*Math.max(ex.abs,ex.rel*Math.abs(ex.answer))),ex.units[0][0]).correct,false);}
  if(ex.choices){assert.ok(ex.correct>=0&&ex.correct<ex.choices.length);assert.ok(ex.choices.every(c=>c.length===2&&c[1].length>5));}
  if(ex.figure){assert.equal(ex.figure.points.length,33);assert.ok(Math.abs(ex.figure.first/ex.figure.last-3)<1e-12);assert.ok(s.studyGraphMarkup(ex.figure).includes("µA"));}
 }
 assert.throws(()=>s.studyExercise("potential",32));assert.throws(()=>s.studyExercise("not-a-lesson"));
 const variant=(Math.imul(1,1664525)+1013904223)>>>0,n=1+variant%2,q=[.1,10,100,.01][(variant>>>4)%4];
 assert.ok(Math.abs(s.studyExercise("potential").answer+1000*8.314462618*298.15*Math.log(q)/(n*96485.33212))<1e-10);
 const current=(variant%2?1:-1)*(2+(variant>>>4)%5),ru=10+5*((variant>>>8)%5);
 assert.ok(Math.abs(s.studyExercise("ohmic").answer-(200-current*ru))<1e-10);
 assert.ok(Math.abs(s.studyExercise("impedance").answer-1000/(2*Math.PI*[5,10,20,50][variant%4]))<1e-10);
 assert.equal(s.studyExercise("capacity").answer,[100,200,300,400][variant%4]*[3.2,3.6,4][(variant>>>4)%3]);
});
test("Canonical glossary anchors and course/lesson markup in hosted and standalone modes",()=>{
 const anchors=Object.keys(s.glossary).map(s.glossaryAnchor);assert.equal(new Set(anchors).size,anchors.length);
 for(const id of Object.values(s.studyGlossaryLessons))assert.ok(s.topics.some(t=>t.id===id));
 for(const url of [r=>"/"+(r?r+"/":""),r=>"#/"+r]){
  const ref=s.page("reference",url);for(const anchor of anchors)assert.ok(ref.includes('id="'+anchor+'"'));
  const paths=s.page("paths",url);for(const c of s.studyCourses())assert.ok(paths.includes('id="course-'+c.id+'"'));
  for(const id of Object.keys(s.studyExerciseMeta)){const html=s.page("learn/"+id,url);assert.ok(html.includes('id="practice"'));assert.ok(html.includes('data-study-lesson="'+id+'"'));}
 }
});
