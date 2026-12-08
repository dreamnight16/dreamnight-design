import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");const base="F:/项目/设计规范/DNDL2-R5/shots/";
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
async function go(u){await p.send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});await p.goto(u+"?d="+Date.now(),1200);await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(700)}
await go("http://127.0.0.1:4187/DNDL2-R5/site/system/index.html");
await p.evaluate("document.documentElement.style.scrollBehavior='auto';(function(){var e=document.querySelector('#motif');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-54)})()");await p.wait(500);
console.log('SYSM',JSON.stringify(await p.evaluate("(function(){return {errs:(window.__errs||[]).slice(),sw:document.documentElement.scrollWidth,iw:innerWidth,cols:getComputedStyle(document.querySelector('.motif-grid')).gridTemplateColumns,cards:document.querySelectorAll('.motif-card').length}})()")));
await p.shot(base+"r5-motif-system-mobile.png");
await go("http://127.0.0.1:4187/DNDL2-R5/site/apps/signal/index.html");
const pos=await p.evaluate("(function(){var b=document.querySelector('#play').getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}})()");await p.click(pos.x,pos.y);await p.wait(1000);
console.log('SIGM',JSON.stringify(await p.evaluate("(function(){return {errs:(window.__errs||[]).slice(),sw:document.documentElement.scrollWidth,iw:innerWidth,playing:document.querySelector('.deck').classList.contains('is-playing'),row:document.querySelectorAll('.rec.is-playing').length,bar:document.querySelector('#bar').style.width}})()")));
await p.shot(base+"r5-motif-signal-mobile.png");
process.exit(0);
