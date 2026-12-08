import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");
const base="F:/项目/设计规范/DNDL2-R5/shots/";
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
async function ready(){await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(700)}
await p.send("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await p.goto("http://127.0.0.1:4187/DNDL2-R5/site/apps/shot/index.html?d="+Date.now(),700);await ready();
await p.mouse("mouseMoved",1435,8);await p.wait(300);await p.shot(base+"r5-shot-final.png");
await p.evaluate("document.querySelector('[data-tool=\"rect\"]').click()");await p.wait(200);
await p.mouse("mousePressed",520,600,{button:"left",buttons:1,clickCount:1});await p.mouse("mouseMoved",720,690,{button:"left",buttons:1});await p.mouse("mouseReleased",720,690,{button:"left",buttons:0,clickCount:1});await p.wait(400);
console.log("BEFORE",JSON.stringify(await p.evaluate("(function(){return {svgKids:document.querySelector('#ink').childElementCount,html:document.querySelector('#ink').innerHTML.slice(0,120)}})()")));
await p.shot(base+"r5-shot-draw-final.png");
await p.evaluate("window.__shotUndo()");await p.wait(400);
console.log("AFTER",JSON.stringify(await p.evaluate("(function(){return {svgKids:document.querySelector('#ink').childElementCount,errs:(window.__errs||[]).slice()}})()")));
console.log("DESK",JSON.stringify(await p.evaluate("(function(){var e=document.querySelector('#exportBtn');var r=e?e.getBoundingClientRect():null;return {sw:document.documentElement.scrollWidth,iw:innerWidth,export:r?{x:r.x,right:r.right}:null}})()")));
await p.send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
await p.goto("http://127.0.0.1:4187/DNDL2-R5/site/apps/shot/index.html?m="+Date.now(),700);await ready();await p.shot(base+"r5-shot-mobile-final.png");
console.log("MOBILE",JSON.stringify(await p.evaluate("(function(){var e=document.querySelector('#exportBtn');var t=document.querySelector('.shot-tools');var f=document.querySelector('#frame');var r=e.getBoundingClientRect(),g=f.getBoundingClientRect();return {sw:document.documentElement.scrollWidth,iw:innerWidth,export:{x:r.x,right:r.right,w:r.width},frame:{x:g.x,w:g.width,right:g.right},tools:{h:t.getBoundingClientRect().height},errs:(window.__errs||[]).slice()}})()")));
process.exit(0);