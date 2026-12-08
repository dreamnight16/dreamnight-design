import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2.0");
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
await p.send("Page.addScriptToEvaluateOnNewDocument",{source:"window.__errs=[];addEventListener('error',function(e){window.__errs.push(String(e.message||e.error))})"});
const fs=await import("node:fs/promises");
const base="F:/项目/设计规范/DNDL2.0/shots/";
async function go(path,w,h,m){await p.send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:m?2:1,mobile:!!m});await p.goto("http://127.0.0.1:4187/DNDL2.0/"+path+"?d="+Date.now(),1200);await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(700)}
async function q(expr){return p.evaluate(expr)}
const out={};
await go("site/apps/signal/index.html",1440,900,false);
out.sig0=await q("(function(){var d=document.querySelector('.rec-detail');var i=document.querySelector('.d-expand-inner');return {errs:(window.__errs||[]).slice(),row:!!d,inner:!!i,rows:d?getComputedStyle(d).gridTemplateRows:null,innerOp:i?getComputedStyle(i).opacity:null}})()");
await q("document.querySelector('.rec-main').click()");await p.wait(90);
out.sigOpen90=await q("(function(){var d=document.querySelector('.rec-detail');var i=document.querySelector('.d-expand-inner');var t=document.querySelector('.rec.is-open .rec-tab');return {rows:getComputedStyle(d).gridTemplateRows,innerOp:getComputedStyle(i).opacity,innerTr:getComputedStyle(i).transform,tabAnim:t?getComputedStyle(t).animationName:null,open:document.querySelectorAll('.rec.is-open').length}})()");
await p.wait(550);
out.sigOpen640=await q("(function(){var d=document.querySelector('.rec-detail');var i=document.querySelector('.d-expand-inner');return {rows:getComputedStyle(d).gridTemplateRows,innerOp:getComputedStyle(i).opacity,innerTr:getComputedStyle(i).transform}})()");
await p.shot(base+"r5-motion-signal-open.png");
await q("document.querySelector('.rec-main').click()");await p.wait(120);
out.sigClose120=await q("(function(){var d=document.querySelector('.rec-detail');var i=document.querySelector('.d-expand-inner');return {rows:getComputedStyle(d).gridTemplateRows,innerOp:getComputedStyle(i).opacity,innerTr:getComputedStyle(i).transform,open:document.querySelectorAll('.rec.is-open').length}})()");
await p.wait(520);
await q("document.querySelector('[data-play]').click()");await p.wait(300);
out.sigPlay=await q("(function(){var b=document.querySelector('.deck-play');var d=document.querySelector('.deck');return {playing:d.classList.contains('is-playing'),ring:getComputedStyle(b,'::before').animationName,node:getComputedStyle(b,'::after').animationName,cover:getComputedStyle(document.querySelector('.deck-cover')).animationName,coverAnims:document.querySelector('.deck-cover').getAnimations().length,errs:(window.__errs||[]).slice()}})()");
await p.shot(base+"r5-motion-signal-playing.png");

await go("site/apps/lab/index.html",1440,900,false);
await q("document.querySelector('.run-row .run-main').click()");await p.wait(80);
out.labOpen80=await q("(function(){var d=document.querySelector('.run-detail');var i=d?d.firstElementChild:null;return {rows:d?getComputedStyle(d).gridTemplateRows:null,innerOp:i?getComputedStyle(i).opacity:null,open:document.querySelectorAll('.run-row.is-open').length,chart:document.querySelector('.lab-chart path')?getComputedStyle(document.querySelector('.lab-chart path')).strokeDashoffset:null}})()");
await p.wait(600);await p.shot(base+"r5-motion-lab-open.png");
out.labOpen680=await q("(function(){var d=document.querySelector('.run-detail');var i=d?d.firstElementChild:null;return {rows:d?getComputedStyle(d).gridTemplateRows:null,innerOp:i?getComputedStyle(i).opacity:null,errs:(window.__errs||[]).slice()}})()");

await go("site/apps/dream/index.html",1440,900,false);
await q("document.querySelector('.drm-row .drm-row-main').click()");await p.wait(120);
out.dream120=await q("(function(){var d=document.querySelector('.drm-detail');var i=d?d.firstElementChild:null;return {rows:d?getComputedStyle(d).gridTemplateRows:null,innerOp:i?getComputedStyle(i).opacity:null,open:document.querySelectorAll('.drm-row.is-open').length,errs:(window.__errs||[]).slice()}})()");
await p.wait(520);await p.shot(base+"r5-motion-dream-open.png");

await go("site/apps/shot/index.html",1440,900,false);
await q("document.querySelector('[data-tool=rect]').click()");await p.wait(80);
out.shotTool=await q("(function(){var b=document.querySelector('[data-tool=rect]');return {on:b.classList.contains('on'),anim:getComputedStyle(b.querySelector('svg')).animationName,frame:getComputedStyle(document.querySelector('.shot-frame')).animationName,errs:(window.__errs||[]).slice()}})()");
await p.wait(400);await p.shot(base+"r5-motion-shot.png");

await go("site/system/index.html",1440,900,false);
await q("document.querySelector('[data-obj=work]').click()");await p.wait(100);
out.systemSwitch=await q("(function(){var a=document.querySelector('.io-art');return {art:!!a,anim:a?getComputedStyle(a).animationName:null,anims:a?a.getAnimations().length:0,title:document.querySelector('.obj-read h3').textContent,errs:(window.__errs||[]).slice()}})()");
await p.wait(500);await p.shot(base+"r5-motion-system.png");

await go("site/apps/signal/index.html",390,844,true);
out.mobile=await q("(function(){return {sw:document.documentElement.scrollWidth,iw:innerWidth,errs:(window.__errs||[]).slice()}})()");
console.log(JSON.stringify(out,null,1));
await fs.writeFile(base+"motion2.json",JSON.stringify(out,null,1));
process.exit(0);