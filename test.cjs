"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const html=fs.readFileSync(__dirname+"/DeskSteps.html","utf8");
const script=html.match(/\/\* DESKSTEPS_MODEL_START \*\/([\s\S]*?)\/\* DESKSTEPS_MODEL_END \*\//)[1];
const api=vm.runInNewContext(script+"\n({LESSONS,fresh,clean,advance,completed})");
const {LESSONS,fresh,clean,advance,completed}=api;
let count=0;
function check(name,fn){fn();count++;console.log("PASS "+name)}
check("five different fictional lessons",()=>{assert.equal(LESSONS.length,5);assert.equal(new Set(LESSONS.map(l=>l.id)).size,5);assert.equal(fresh().selected,"files")});
check("clean version invalid",()=>assert.equal(completed(clean({version:2,steps:{files:4}})),0));
check("malformed state and invalid indices repaired",()=>{const s=clean({version:1,selected:"bogus",steps:{files:999,backups:-1,accounts:"3",updates:2.5,network:2}});assert.equal(s.selected,"files");for(const l of LESSONS)assert.equal(s.steps[l.id],l.id==="network"?2:0)});
check("own properties only on saved state",()=>{const steps=Object.create({files:4});const s=clean({version:1,selected:"network",steps});assert.equal(s.steps.files,0);assert.equal(s.selected,"network")});
for(const l of LESSONS){
 check(l.id+" step action IDs unique and valid answer",()=>{for(const s of l.steps){assert.equal(new Set(s.actions.map(a=>a[0])).size,s.actions.length);assert.ok(s.actions.some(a=>a[0]===s.answer));assert.ok(s.correct);assert.ok(s.wrong)}});
 for(let i=0;i<l.steps.length;i++){
  const step=l.steps[i];
  check(l.id+" step "+i+" rejects wrong/unknown actions",()=>{const s=fresh();s.steps[l.id]=i;for(const a of step.actions.filter(a=>a[0]!==step.answer)){const r=advance(s,l.id,a[0]);assert.equal(r.ok,false);assert.equal(r.state,s);assert.equal(r.state.steps[l.id],i);assert.equal(r.message,step.wrong)}const unknown=advance(s,l.id,"__invalid");assert.equal(unknown.ok,false);assert.equal(unknown.state,s)});
  check(l.id+" step "+i+" advances only on correct action",()=>{const s=fresh();s.steps[l.id]=i;const r=advance(s,l.id,step.answer);assert.equal(r.ok,true);assert.equal(s.steps[l.id],i);assert.equal(r.state.steps[l.id],i+1);assert.equal(r.message,step.correct);for(const other of LESSONS.filter(o=>o.id!==l.id))assert.equal(r.state.steps[other.id],0)});
 }
 check(l.id+" completed state cannot advance",()=>{const s=fresh();s.steps[l.id]=l.steps.length;const r=advance(s,l.id,l.steps[0].answer);assert.equal(r.ok,false);assert.equal(completed(s),1)});
}
check("all lessons complete and roundtrip",()=>{let s=fresh();for(const l of LESSONS)for(const st of l.steps)s=advance(s,l.id,st.answer).state;assert.equal(completed(s),5);assert.equal(completed(clean(JSON.parse(JSON.stringify(s)))),5)});
check("unknown lesson and prototype ID rejected",()=>{for(const id of ["foo","__proto__","constructor"])assert.equal(advance(fresh(),id,"notes").ok,false)});
check("no external script/styles/source/network methods",()=>{assert.doesNotMatch(html,/<script[^>]+src\s*=|<link[^>]+href\s*=|<iframe\b|<img[^>]+src\s*=|\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon)\s*\(|@import\b/i)});
console.log(count+" passed");

