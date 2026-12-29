"use strict";
const fs=require("node:fs");
const html=fs.readFileSync(__dirname+"/DeskSteps.html","utf8");
const mode=process.argv[2];
if(!["working","blocked"].includes(mode))throw Error("Use 'working' or 'blocked'.");
// Inject checks only into disposable HTML fixtures; never modify the release HTML.
const injection=`<script>
(function(){
 const mode=${JSON.stringify(mode)};

 const results=[],check=(name,condition)=>{if(!condition)throw Error(name);results.push(name)};
 const action=id=>document.querySelector('.choice[data-action="'+id+'"]').click();
 const lesson=id=>document.querySelector('.lesson[data-lesson="'+id+'"]').click();
 try{
   let canStore=true;
   try{localStorage.setItem(KEY+"-test","1");localStorage.removeItem(KEY+"-test")}catch(e){canStore=false}
   check('browser storage '+mode,canStore===(mode==="working"));
   const reopened=completed(state)===5;
   if(!reopened){
     check('fresh progress',completed(state)===0);
     for(const l of LESSONS){lesson(l.id);for(const s of l.steps)action(s.answer);check(l.id+' completed',state.steps[l.id]===l.steps.length)}
   }else{check('working progress survives browser reopen',mode==="working")}
   check('all five complete',document.getElementById('progress-count').textContent==='5 of 5');
   const card=document.querySelector(".done-actions p").textContent;
   const footer=document.getElementById("storage-note").textContent;
   if(mode==="working"){
     check('completion confirms successful saving',card==="All five lessons complete. Your progress is saved locally.");
     check('footer confirms saving',footer==="Progress stays in this browser.");
     check('storage contains all completed lessons',completed(clean(JSON.parse(localStorage.getItem(KEY))))===5);
   }else{
     check('unsaved completion is truthful',card==="All five lessons complete. Progress is not saved after this page closes.");
     check('footer warns saving unavailable',footer==="Progress saving unavailable; practice works until this page closes.");
     check('progress remains playable without persistence',persistent===false);
   }
   output('PASS '+mode,results);
 }catch(e){output('FAIL '+mode+': '+e.message,results)}
 function output(title,checks){
   const el=document.createElement("pre");el.id="storage-test-results";el.style="position:fixed;top:12px;left:12px;right:12px;z-index:99999;color:white;background:#153d31;border:4px solid #fff;border-radius:12px;padding:14px;font-size:16px;white-space:pre-wrap;max-height:90vh;overflow:auto;";
   el.textContent=title+" ("+checks.length+" checks)"+String.fromCharCode(10)+checks.join(String.fromCharCode(10));
   document.body.append(el);document.title=title+" · DeskSteps storage test";
 }
})();
</script>`;
fs.writeFileSync(__dirname+"/DeskSteps-storage-"+mode+"-test.html",html.replace("</body>",injection+"</body>"));
console.log("Generated storage test in "+mode+" mode. Use a disposable profile.");
