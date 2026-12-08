import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");
const base="F:/项目/设计规范/DNDL2-R5/shots/";
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
async function ready(){await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(700)}
async function go(url,w,h,m){await p.send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:m?2:1,mobile:!!m});await p.goto(url+"?d="+Date.now(),1200);await ready();}
await go("http://127.0.0.1:4187/DNDL2-R5/site/system/index.html",1440,900,false);
console.log("SYS",JSON.stringify(await p.evaluate("(function(){return {errs:(window.__errs||[]).slice(),sw:document.documentElement.scrollWidth,iw:innerWidth,motif:document.querySelectorAll('.motif-card').length,grid:!!document.querySelector('.motif-grid')}})()")));
await p.evaluate("document.documentElement.style.scrollBehavior='auto';(function(){var e=document.querySelector('#motif');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-64)})()");await p.wait(500);
await p.shot(base+"r5-motif-system.png");
await go("http://127.0.0.1:4187/DNDL2-R5/site/apps/signal/index.html",1440,900,false);
await p.evaluate("document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,0)");
await p.evaluate("document.querySelector('#play').click()");await p.wait(1100);
console.log("SIG",JSON.stringify(await p.evaluate("(function(){var d=document.querySelector('.deck');return {errs:(window.__errs||[]).slice(),playing:d.classList.contains('is-playing'),state:document.querySelector('#deckState').textContent,bar:document.querySelector('#bar').style.width,playAfter:getComputedStyle(document.querySelector('#play'),'::after').opacity}})()")));
await p.shot(base+"r5-motif-signal.png");
await go("http://127.0.0.1:4187/DNDL2-R5/site/apps/shot/index.html",1440,900,false);
await p.evaluate("document.querySelector('[data-tool=\"rect\"]').click()");await p.wait(300);
console.log("SHOT",JSON.stringify(await p.evaluate("(function(){return {errs:(window.__errs||[]).slice(),active:document.querySelectorAll('.shot-tool.on').length,after:getComputedStyle(document.querySelector('.shot-tool.on'),'::after').content}})()")));
await p.shot(base+"r5-motif-shot.png");
await go("http://127.0.0.1:4187/DNDL2-R5/site/apps/lab/index.html",1440,900,false);
console.log("LAB",JSON.stringify(await p.evaluate("(function(){return {errs:(window.__errs||[]).slice(),kpi:document.querySelectorAll('.kpi').length,run:document.querySelectorAll('.run-state.state-run').length}})()")));
await p.shot(base+"r5-motif-lab.png");
await go("http://127.0.0.1:4187/DNDL2-R5/site/apps/dream/index.html",1440,900,false);
await p.evaluate("document.querySelector('.drm-row-main').click()");await p.wait(500);
console.log("DREAM",JSON.stringify(await p.evaluate("(function(){return {errs:(window.__errs||[]).slice(),open:document.querySelectorAll('.drm-row.is-open').length,noBefore:getComputedStyle(document.querySelector('.drm-row.is-open .drm-no'),'::before').content}})()")));
await p.evaluate("(function(){var e=document.querySelector('.drm-works');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-20)})()");await p.wait(500);
await p.shot(base+"r5-motif-dream.png");
process.exit(0);
