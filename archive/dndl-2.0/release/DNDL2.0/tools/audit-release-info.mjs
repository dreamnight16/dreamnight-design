import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
import fs from "node:fs/promises";
const p=await connectPage("DNDL2.0");
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
async function go(w,h,m){await p.send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:!!m});await p.goto("http://127.0.0.1:4187/DNDL2.0/site/system/index.html?d="+Date.now(),1200);await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(600)}
await go(1440,900,false);
const base=await p.evaluate("(function(){var g=document.querySelector('.obj-grid');var st=document.querySelector('#objStage');var h=document.querySelector('.sys-head h1');return {errs:(window.__errs||[]).slice(),objects:document.querySelectorAll('.obj-row').length,stageRole:st.getAttribute('role'),stageTab:st.getAttribute('tabindex'),stageOpen:st.getAttribute('aria-expanded'),cols:getComputedStyle(g).gridTemplateColumns,h1w:h.getBoundingClientRect().width,h1sw:h.scrollWidth,sw:document.documentElement.scrollWidth,iw:innerWidth}})()");
await p.evaluate("document.querySelector('#objStage').focus()");
await p.key("Enter","Enter");await p.wait(350);
const enter=await p.evaluate("window.__infoState()");
await p.key("Escape","Escape");await p.wait(250);
const esc=await p.evaluate("(function(){return {state:window.__infoState(),focus:document.activeElement.id,open:document.querySelector('#objStage').getAttribute('aria-expanded')}})()");
await p.evaluate("document.querySelector('[data-obj=work]').click()");await p.wait(300);
const work=await p.evaluate("window.__infoState()");
await p.evaluate("document.querySelector('#objStage').click()");await p.wait(350);
const workOpen=await p.evaluate("window.__infoState()");
await go(390,844,true);
await p.evaluate("document.querySelector('[data-obj=selection]').click()");await p.wait(250);
await p.evaluate("document.querySelector('#objStage').click()");await p.wait(350);
const mobile=await p.evaluate("(function(){var g=document.querySelector('.obj-grid');var st=document.querySelector('#objStage');var h=document.querySelector('.sys-head h1');var rail=document.querySelector('.obj-list');var top=document.querySelector('.sys-top');return {state:window.__infoState(),objects:document.querySelectorAll('.obj-row').length,cols:getComputedStyle(g).gridTemplateColumns,stageW:st.getBoundingClientRect().width,h1w:h.getBoundingClientRect().width,h1sw:h.scrollWidth,railW:rail.clientWidth,railSW:rail.scrollWidth,topH:top.getBoundingClientRect().height,sw:document.documentElement.scrollWidth,iw:innerWidth,errs:(window.__errs||[]).slice()}})()");
let linkStatus=0;try{await fs.access("F:/项目/设计规范/DNDL2.0/INFORMATION-AS-INTERFACE.md");linkStatus=200}catch(e){}
await fs.writeFile("F:/项目/设计规范/DNDL2.0/audit/release-info.json",JSON.stringify({when:new Date().toISOString(),base,enter,esc,work,workOpen,mobile,doc:linkStatus},null,2));
console.log(JSON.stringify({base,enter,esc,work,workOpen,mobile,doc:linkStatus},null,2));
process.exit(0);