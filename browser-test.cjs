"use strict";
const fs=require("node:fs");
const html=fs.readFileSync(__dirname+"/DeskSteps.html","utf8");
const injection=`<script>
(function(){
 const results=[],check=(name,condition)=>{if(!condition)throw Error(name);results.push(name)};
 const action=id=>document.querySelector('.choice[data-action="'+id+'"]').click();
 const lesson=id=>document.querySelector('.lesson[data-lesson="'+id+'"]').click();
 // Native close events are delivered asynchronously. Dispatch a close event after
 // the real form button's native click has closed the dialog so headless
 // screenshot mode can report the tested handler's state in the same frame.
 const close=(id,value)=>{
  const d=document.getElementById(id);
  document.querySelector('#'+id+' button[value="'+value+'"]').click();
  if(d.open)throw Error('native dialog did not close');
  if(d.returnValue!==value)throw Error('native dialog returnValue mismatch');
  d.dispatchEvent(new Event('close'));
 };
 try{
   localStorage.removeItem(KEY);state=fresh();render();
   check('initial lesson and correct total',document.getElementById('lesson-name').textContent==='Tidy your files'&&document.getElementById('progress-count').textContent==='0 of 5');
   action('photo');check('wrong action feedback without advancement',document.getElementById('feedback').classList.contains('warn')&&state.steps.files===0);
   action('notes');action('travel');action('move');action('travel');
   check('files completed by live clicks',state.steps.files===4&&document.getElementById('progress-count').textContent==='1 of 5');
   for(const l of LESSONS.slice(1)){lesson(l.id);for(const s of l.steps)action(s.answer);check(l.id+' completed by clicks',state.steps[l.id]===l.steps.length)}
   check('all five completed',document.getElementById('progress-count').textContent==='5 of 5');
   check('persisted browser state',JSON.parse(localStorage.getItem(KEY)).steps.files===4);
   document.getElementById('reset').click();check('reset dialog open',document.getElementById('reset-dialog').open);
   close('reset-dialog','cancel');check('reset cancel retains progress',completed(state)===5);
   document.getElementById('retry').click();close('retry-dialog','restart');check('restart only selected lesson',completed(state)===4&&state.steps.network===0);
   document.getElementById('reset').click();close('reset-dialog','reset');check('reset clears progress',completed(state)===0&&state.selected==='files');
   const first=document.querySelector('.choice');first.focus();check('native focusable controls',document.activeElement===first);
   check('accessible status and progress elements',document.getElementById('feedback').getAttribute('role')==='status'&&document.getElementById('progress').getAttribute('role')==='progressbar');
   check('viewport has no horizontal overflow',document.documentElement.scrollWidth<=window.innerWidth);
   output('PASS',results);
 }catch(e){output('FAIL '+e.message,results)}
 function output(out,checks){const el=document.createElement('pre');el.id='test-results';el.style='position:fixed;top:12px;left:12px;right:12px;z-index:99999;color:white;background:#153d31;border:4px solid #fff;border-radius:12px;padding:14px;font-size:15px;white-space:pre-wrap;max-height:90vh;overflow:auto;';el.textContent=out+' ('+checks.length+' checks)\\n'+checks.join('\\n');document.body.append(el);document.title=out+' · DeskSteps browser test'}
})();
</script>`;
fs.writeFileSync(__dirname+"/DeskSteps-test.html",html.replace("</body>",injection+"</body>"));
console.log("Generated DeskSteps-test.html; use a fresh profile, not a personal browser session.");

