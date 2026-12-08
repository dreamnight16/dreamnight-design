(function(){
  "use strict";
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var root=document.documentElement;
  var btn=$("#themeBtn");
  function applyTheme(t){root.setAttribute("data-theme",t);document.body.setAttribute("data-theme",t);try{localStorage.setItem("dndl-language-theme",t)}catch(e){}if(btn)btn.textContent=t==="dark"?"LIGHT / DARK":"DARK / LIGHT"}
  var saved="dark";try{saved=localStorage.getItem("dndl-language-theme")||"dark"}catch(e){}
  applyTheme(saved);
  if(btn)btn.addEventListener("click",function(){applyTheme(root.getAttribute("data-theme")==="dark"?"light":"dark")});
  var STEPS=[
    {t:"OBJECT / 信息对象",b:"一首曲目不是一行文字。它有标题、艺人、BPM、调性、时长、标签、歌词、所属社团、节目时间与播放状态。对象先成立，行才成立。"},
    {t:"PROPERTY / 属性",b:"118 BPM、F# minor、3:42、catalog 01、circular 灯屋。属性不是元数据堆，它们决定行的密度、数字列和详情里的阅读顺序。"},
    {t:"RELATION / 关系",b:"它属于灯屋，出现在 19:20 的节目里，是 deck 的第 01 项。关系让同一首歌在列表、节目单和播放器里保持同一身份。"},
    {t:"ACTION / 动作",b:"展开歌词、播放 24 秒、加入队列、让封面字形飞向 deck。动作从对象属性与关系里长出来，不是给每一行挂一排按钮。"},
    {t:"SPACE / 空间",b:"行在列表里原地展开，相邻行退让，关闭沿原路返回；封面在列表与播放器之间飞行。空间表达对象发生了什么，不是背景动画。"}
  ];
  var stepRead=$("#stepRead"), stage=$("#chainStage");
  $$(".lg-step").forEach(function(b){b.addEventListener("click",function(){
    var i=parseInt(b.getAttribute("data-step"),10)||0;
    $$(".lg-step").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b?"true":"false")});
    if(stepRead){stepRead.innerHTML="<b>"+STEPS[i].t+"</b><p>"+STEPS[i].b+"</p>"}
    if(stage&&window.DNDL&&DNDL.motion)DNDL.motion.pop(stage,{duration:360});
  })});
  var runner=$("#runnerBall"), runnerWrap=$(".lg-runner");
  var lastAnim=null;
  $$("[data-curve]").forEach(function(b){b.addEventListener("click",function(){
    $$("[data-curve]").forEach(function(x){x.classList.toggle("on",x===b)});
    if(!runner||!runnerWrap)return;
    var spec=b.getAttribute("data-curve").split(" ");var dur=parseFloat(spec[0]);var ease=spec.slice(1).join(" ");
    var dist=Math.max(80,runnerWrap.clientWidth-48);
    if(lastAnim)try{lastAnim.cancel()}catch(e){}
    lastAnim=runner.animate([{transform:"translateX(0)"},{transform:"translateX("+dist+"px)"}],{duration:dur,easing:ease,fill:"both"});
  })});
  var exBtn=$("#expandBtn"), ex=$("#expandDemo");
  if(exBtn&&ex)exBtn.addEventListener("click",function(){
    var on=ex.classList.toggle("on");exBtn.setAttribute("aria-expanded",on?"true":"false");
    exBtn.innerHTML=on?"COLLAPSE THE ROW <i>−</i>":"EXPAND A ROW <i>+</i>";
  });
  var EXPR={functional:"TYPE 0.34 · CHROMA 0.28 · SHAPE 0.20 · DEPTH 0.18 · MOTION 0.24",expressive:"TYPE 0.58 · CHROMA 0.62 · SHAPE 0.55 · DEPTH 0.50 · MOTION 0.55",artistic:"TYPE 0.86 · CHROMA 0.88 · SHAPE 0.92 · DEPTH 0.78 · MOTION 0.84"};
  var exprStage=$("#exprStage"), exprRead=$("#exprRead");
  $$("[data-expr]").forEach(function(b){b.addEventListener("click",function(){
    var k=b.getAttribute("data-expr");
    $$("[data-expr]").forEach(function(x){if(x.classList.contains("d-chip")){x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b?"true":"false")}});
    if(exprStage)exprStage.setAttribute("data-expr",k);
    if(exprRead)exprRead.textContent=EXPR[k]||EXPR.expressive;
  })});
  $$(".lg-package code").forEach(function(c){c.style.cursor="copy";c.title="Click to copy";c.addEventListener("click",function(){if(window.DNDL&&DNDL.copy)DNDL.copy(c.textContent.trim())})});
  $$(".lg-petal,.lg-arch,.lg-cut,.lg-pill").forEach(function(el){el.addEventListener("click",function(){if(window.DNDL&&DNDL.motion)DNDL.motion.pop(el,{duration:360})})});
  if(window.DNDL&&DNDL.init)DNDL.init();
})();