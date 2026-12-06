/* INFORMATION OBJECT LAB / objects before components */
(function(){
  "use strict";
  var OBJ = [
    {
      id:"track", code:"OBJECT / 01", title:"TRACK", name:"夜をほどく",
      art:'<div class="io-art io-track"><span class="io-code">SIGNAL / 01 / TRACK</span><span class="d-spark io-spark" aria-hidden="true"></span><div class="io-row"><div class="io-row-tile">夜</div><div class="io-row-main"><b>夜をほどく</b><em>灯 / Akari</em><span>drum / bass / japanese / vocal</span></div><div class="io-row-stat"><span>118</span><em>BPM</em></div><div class="io-row-stat"><span>3:42</span><em>LEN</em></div><span class="io-row-open">OPEN</span></div><div class="io-lyric"><div><span>LYRIC / 歌词 / ORIGINAL</span><b>夜の端をほどいてみたら</b><i class="io-lyric-2">ぼくの輪郭が少しだけ光った。</i><em>ぼくの輪郭が少しだけ光った。 / I loosened the edge of the night.</em></div><div class="io-lyric-meta"><span>CIRCLE</span><b>灯屋 / Akari-ya</b><span>PROGRAM</span><b>19:20 / DEMO</b></div></div><div class="io-track-foot"><span>OBJECT / TRACK</span><span>CLICK TO OPEN · ESC TO RETURN</span></div></div>',
      detail:'<div class="io-detail"><div class="io-detail-inner"><div><b>夜の端をほどいてみたら</b><span>ぼくの輪郭が少しだけ光った。 / I loosened the edge of the night.</span></div><em>LYRIC / 118 BPM<br>NEXT: 19:20 / PROGRAM</em></div></div>',
      read:[["CONTENT","一首曲目：标题、艺人、BPM、调性、波形、歌词、所属节目"],["PROPERTY","6 字标题 / 118 BPM / F# minor / 3:42 / catalog 01"],["RELATION","circle 灯屋 / 同人节目 19:20 / deck NO.01"],["ACTION","整行播放；点击原位展开歌词；封面字形飞向 deck"],["SPACE","列表原位 ↔ 底部 deck；身份在飞行中保持"]],
      q:"When the line opens, does it stay the same object?"
    },
    {
      id:"selection", code:"OBJECT / 02", title:"SELECTION", name:"1440 × 900",
      art:'<div class="io-art io-select"><img src="../assets/shots/app-signal-playing.png" alt="Signal 界面上的真实截图选区"><div class="io-marquee"><span>1</span></div><div class="io-crop"><b>1440 × 900</b> / 3 MARKS / PNG</div></div>',
      detail:'<div class="io-detail"><div class="io-detail-inner"><div><b>1440 × 900 / 3 MARKS</b><span>选区的位置、尺寸与标注数就是工具状态；拖动时数值同步变化。</span></div><em>X 214 / Y 356<br>R 22 / PAD 48</em></div></div>',
      read:[["CONTENT","截图选区：位置、尺寸、裁切、3 个标注"],["PROPERTY","1440×900 / 3 marks / radius 22 / padding 48"],["RELATION","箭头从 deck 指向第 1 行 / 编号 1 / 导出 PNG"],["ACTION","拖动选区改变数值；标注本身是对象，不是贴纸"],["SPACE","画布坐标 ↔ inspector 数值 ↔ 导出画布"]],
      q:"Does the selection itself explain what can be done?"
    },
    {
      id:"run", code:"OBJECT / 03", title:"RUN", name:"field-latent",
      art:'<div class="io-art io-run"><div class="io-run-kpis"><div><span>LOSS / VAL</span><b>0.184</b></div><div><span>ACCURACY</span><b>92.4%</b></div><div><span>STEP</span><b>12.8k</b></div></div><svg viewBox="0 0 600 140" preserveAspectRatio="none" aria-label="Loss curve"><path d="M0 20 C48 30 58 22 92 42 S160 52 206 66 S292 78 342 92 S438 99 512 106 S574 109 600 112" fill="none" stroke="#4238FF" stroke-width="2"/><path d="M0 56 C56 65 90 70 138 78 S238 86 300 93 S412 103 480 112 S570 117 600 120" fill="none" stroke="#FF5B7C" stroke-width="2" opacity=".8"/><path d="M0 78 C50 63 86 73 126 68 S220 78 278 84 S374 88 436 98 S548 102 600 106" fill="none" stroke="#1B9D7B" stroke-width="2" opacity=".75"/></svg><div class="io-run-foot"><span>RUN 024 / FIELD-LATENT</span><b>18 RUNS / DEMO DATA</b></div></div>',
      detail:'<div class="io-detail"><div class="io-detail-inner"><div><b>RUN 024 / field-latent</b><span>loss 0.184 / acc 92.4 / step 12.8k；状态本身是一颗星。</span></div><em>SEED 7024 / BATCH 128<br>SCHED COSINE</em></div></div>',
      read:[["CONTENT","一次实验 run：loss、accuracy、step、wall time"],["PROPERTY","0.184 / 92.4% / 12.8k / 03:12 / seed 7024"],["RELATION","18 runs / state DONE / workspace field-07"],["ACTION","指标、曲线、条件共用这个对象；点开行内记录"],["SPACE","KPI → 曲线 → 配置 → 表格，同一阅读顺序"]],
      q:"Can the metric itself become the interface?"
    },
    {
      id:"work", code:"OBJECT / 04", title:"WORK", name:"SIGNAL",
      art:'<div class="io-art io-work"><span class="io-code">DREAM / 01 / WORK</span><span class="d-spark io-spark" aria-hidden="true"></span><div class="io-arch"><i class="io-node n1"></i><i class="io-node n2"></i><i class="io-node n3"></i><i class="io-node n4"></i></div><b class="io-work-title">SIGNAL</b><span class="io-work-meta">MUSIC / WEB / 2026</span></div>',
      detail:'<div class="io-detail"><div class="io-detail-inner"><div><b>SIGNAL / 08 tracks</b><span>作品不是海报，是一组可进入的曲目、节目与播放对象。</span></div><em>MUSIC / WEB<br>DNDL 2.0.0 / 2026</em></div></div>',
      read:[["CONTENT","一个作品：标题、领域、年份、可进入的界面"],["PROPERTY","8 tracks / 4 cam layers / 2 languages / 0 images"],["RELATION","入口第 01 项 / 轨道节点 01 / 同属 DNDL 2.0.0"],["ACTION","轨道节点与列表行指向同一记录；打开时原位展开"],["SPACE","轨道 / 列表 / 详情共享同一个身份"]],
      q:"Is the work a card, or a place you can enter?"
    }
  ];
  var host=document.getElementById("objStage");
  var read=document.getElementById("objRead");
  var state=document.getElementById("objState");
  if(!host||!read||!state) return;
  var current=0, open=false, last=-1;
  function readHTML(o){
    var rows=o.read.map(function(r){return "<dt>"+r[0]+"</dt><dd>"+r[1]+"</dd>"}).join("");
    return '<div class="io-read-code">'+o.code+'</div><h3>'+o.title+'</h3><div class="io-read-name">'+o.name+'</div><dl>'+rows+'</dl><p class="io-read-q"><b>CHECK / 设计问题</b>'+o.q+'</p>';
  }
  function paint(){
    var o=OBJ[current];
    var changed=last!==current;last=current;
    host.innerHTML=o.art+o.detail;
    if(changed&&window.DNDL&&DNDL.motion){DNDL.motion.pop(host.querySelector(".io-art"),{duration:460});}
    host.classList.toggle("is-open",open);
    host.setAttribute("aria-expanded",open?"true":"false");
    read.innerHTML=readHTML(o);
    state.textContent="0"+(current+1)+" / "+o.title+" / "+(open?"OPEN":"CLOSED");
    var rows=document.querySelectorAll(".obj-row");
    for(var i=0;i<rows.length;i++){rows[i].classList.toggle("on",i===current);rows[i].setAttribute("aria-selected",i===current?"true":"false")}
  }
  function select(i){current=i;open=false;paint();}
  function toggle(){open=!open;paint();}
  document.addEventListener("click",function(e){
    var row=e.target.closest("[data-obj]");
    if(row){var id=row.getAttribute("data-obj");for(var i=0;i<OBJ.length;i++){if(OBJ[i].id===id){select(i);return}}return}
    if(e.target.closest("#objStage")){toggle()}
  });
  host.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle()}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&open){open=false;paint();host.focus()}});
  window.__infoState=function(){return {index:current,id:OBJ[current].id,title:OBJ[current].title,open:open,read:document.querySelectorAll(".obj-read dt").length}};
  paint();
})();