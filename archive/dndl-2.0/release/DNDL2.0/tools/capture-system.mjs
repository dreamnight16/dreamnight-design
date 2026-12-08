import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");
const base="F:/项目/设计规范/DNDL2-R5/shots/";
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
async function ready(){await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(700)}
async function go(w,h,m){await p.send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:m?2:1,mobile:!!m});await p.goto("http://127.0.0.1:4187/DNDL2-R5/site/system/index.html?d="+Date.now(),1000);await ready()}
await go(1440,900,false);
console.log("TOP",JSON.stringify(await p.evaluate("(function(){return {errs:(window.__errs||[]).slice(),sw:document.documentElement.scrollWidth,iw:innerWidth,shapes:document.querySelectorAll('.shape-tile').length,roles:document.querySelectorAll('.role').length,tokens:document.querySelectorAll('.tok-row').length,font:document.fonts.check('400 80px \"DNDL Dela\"','SYSTEM')}})()")));
await p.shot(base+"r5-system-01.png");
await p.evaluate("document.documentElement.style.scrollBehavior='auto';(function(){var e=document.querySelector('#shape');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-70)})()");await p.wait(600);await p.evaluate("document.querySelector('.shape-tile').click()");await p.wait(300);await p.shot(base+"r5-system-shape.png");
await p.evaluate("(function(){var e=document.querySelector('#space');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-70)})()");await p.wait(600);await p.mouse("mouseMoved",1020,470);await p.wait(500);await p.shot(base+"r5-system-space.png");
console.log("SPACE",JSON.stringify(await p.evaluate("(function(){var e=document.querySelector('#spaceStage');return {sx:e.style.getPropertyValue('--sx'),sy:e.style.getPropertyValue('--sy'),errs:(window.__errs||[]).slice()}})()")));
await p.evaluate("document.documentElement.style.scrollBehavior='auto';(function(){var e=document.querySelector('#compose');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-70)})()");await p.wait(600);await p.evaluate("document.querySelectorAll('#composeTabs button')[1].click()");await p.wait(400);await p.shot(base+"r5-system-compose.png");
await p.evaluate("window.scrollTo(0,0)");await p.wait(400);await p.evaluate("document.querySelector('#themeBtn').click()");await p.wait(600);await p.shot(base+"r5-system-light.png");
await go(390,844,true);
console.log("MOBILE",JSON.stringify(await p.evaluate("(function(){return {errs:(window.__errs||[]).slice(),sw:document.documentElement.scrollWidth,iw:innerWidth,shapes:document.querySelectorAll('.shape-tile').length}})()")));
await p.shot(base+"r5-system-mobile.png");
await p.evaluate("document.documentElement.style.scrollBehavior='auto';(function(){var e=document.querySelector('#shape');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-50)})()");await p.wait(600);await p.shot(base+"r5-system-mobile-shape.png");
process.exit(0);