import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");
const base="F:/项目/设计规范/DNDL2-R5/shots/";
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
async function ready(){await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(700)}
await p.send("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await p.goto("http://127.0.0.1:4187/DNDL2-R5/site/apps/signal/index.html?d="+Date.now(),800);await ready();
await p.evaluate("document.querySelector('#play').click()");await p.wait(1500);
console.log("PLAY",JSON.stringify(await p.evaluate("(function(){return {state:document.querySelector('#deckState').textContent,elapsed:document.querySelector('#elapsed').textContent,bar:document.querySelector('#bar').style.width,errs:(window.__errs||[]).slice()}})()")));
await p.shot(base+"r5-signal-playing.png");
await p.evaluate("document.querySelector('#play').click()");await p.wait(500);
console.log("STOP",JSON.stringify(await p.evaluate("(function(){return {state:document.querySelector('#deckState').textContent,elapsed:document.querySelector('#elapsed').textContent}})()")));
await p.evaluate("document.querySelector('#themeBtn').click()");await p.wait(700);await ready();await p.shot(base+"r5-signal-light-final.png");
await p.evaluate("document.querySelector('#themeBtn').click()");await p.wait(700);
await p.send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
await p.goto("http://127.0.0.1:4187/DNDL2-R5/site/apps/signal/index.html?m="+Date.now(),900);await ready();
await p.evaluate("document.querySelector('.rec-main').click()");await p.wait(700);await p.shot(base+"r5-signal-mobile-open.png");
console.log("MOBILE",JSON.stringify(await p.evaluate("(function(){var l=document.querySelector('.rec-lyric');return {errs:(window.__errs||[]).slice(),sw:document.documentElement.scrollWidth,iw:innerWidth,lyric:l?{fs:getComputedStyle(l).fontSize,h:l.getBoundingClientRect().height}:null,open:document.querySelectorAll('.rec.is-open').length}})()")));
process.exit(0);