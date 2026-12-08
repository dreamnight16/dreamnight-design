(function(){
  "use strict";
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var WORKS=[
    {id:"signal",no:"01",title:"SIGNAL",en:"A LISTENING OBJECT / MUSIC LIBRARY",kind:"MUSIC / WEB",year:"2026",href:"../signal/index.html",live:"OPEN SIGNAL",desc:"一张可以真正操作的音乐列表。8 首原创演示曲；搜索、筛选、排序、原位展开、WebAudio 合成与底部播放器。色带是曲目的身份，奶油板是列表所在的平面。",role:"Design / Front-end / Audio",stack:"HTML / CSS / JS / WebAudio",note:"Music / content browsing. 色带不是装饰，它同时承担曲目身份、顺序与状态。"},
    {id:"shot",no:"02",title:"BUGSHOT",en:"SCREENSHOT ANNOTATION / DESKTOP TOOL",kind:"TOOL / DESKTOP",year:"2026",href:"../shot/index.html",live:"OPEN BUGSHOT",desc:"截图标注工具。选择、框选、箭头、编号、遮挡、缩放都在同一块画布上；右侧是画框与导出，底部是版本历史。导出的 PNG 由当前状态实时合成。",role:"Design / Front-end / Canvas",stack:"HTML / CSS / JS / Canvas",note:"Dense functional UI. 工具栏和检查器共享同一套圆角、偏移与按压反馈，不是通用 SaaS 皮肤。"},
    {id:"lab",no:"03",title:"FIELD LAB",en:"EXPERIMENT RECORD / DENSE DATA",kind:"DATA / DESKTOP",year:"2026",href:"../lab/index.html",live:"OPEN FIELD LAB",desc:"实验记录台。指标、曲线、条件、运行表和日志共用一条阅读顺序；搜索、状态筛选、曲线切换、原位展开和命令复制都是真实控件。全部数据来自固定合成种子。",role:"Design / Front-end / Data viz",stack:"HTML / CSS / JS / SVG",note:"Dense data. 没有把实验数据包装成世界观；信息本身就是视觉主体。"},
    {id:"dream",no:"04",title:"DREAM",en:"PERSONAL PRACTICE / PROJECT INDEX",kind:"PROJECT / WEB",year:"2026",href:"#top",live:"THIS PAGE",desc:"个人实践页。用轨道索引、花瓣章节导航、叠加的标题层和工作档案，验证同一套语言在低密度、高表现力场景下的样子。",role:"Design / Front-end",stack:"HTML / CSS / JS / SVG",note:"High expression. 萌二来自整体软度、粉色场、圆体日文与节奏，不靠角色。"},
    {id:"baseline",no:"05",title:"R4 BASELINE",en:"FIVE SCREENS / PREVIOUS CANDIDATE",kind:"ARCHIVE / WEB",year:"2026",href:"../../../../DNDL2-R4/index.html",live:"OPEN R4",desc:"上一轮的五页候选：Library、Program、Type Desk、Settings、Index。2.0.0 保留它的字体、色带和硬偏移，把控件语言抽出为系统。这里保留为对照，不覆盖。",role:"Design baseline",stack:"HTML / CSS / JS / Canvas / WebAudio",note:"Reference baseline. 不是最终版；保留用于比较 2.0.0 的继承与重构。"}
  ];
  var state={open:null};
  function rowHTML(w){
    var open=state.open===w.id;
    return "<div class=\"drm-row"+(open?" is-open":"")+"\" data-id=\""+w.id+"\">"+
      "<button class=\"drm-row-main\" aria-expanded=\""+open+"\">"+
      "<span class=\"drm-no\">"+w.no+"</span>"+
      "<span class=\"drm-row-title\"><b>"+w.title+"</b><span>"+w.en+"</span></span>"+
      "<span class=\"drm-kind\">"+w.kind+"</span><span class=\"drm-year\">"+w.year+"</span><span class=\"drm-plus\">"+(open?"−":"+")+"</span></button>"+
      "<div class=\"drm-detail\"><div><div class=\"drm-detail-inner\"><div><h4>WHAT IT IS / 说明</h4><p>"+DNDL.esc(w.desc)+"</p><div class=\"drm-detail-links\"><a href=\""+w.href+"\">"+w.live+" ↗</a><button type=\"button\" data-copy=\""+w.id+"\">COPY NOTE</button></div></div><div><h4>ROLE / STACK</h4><div class=\"drm-detail-meta\"><div><span>ROLE</span><b>"+w.role+"</b></div><div><span>STACK</span><b>"+w.stack+"</b></div><div><span>KIND</span><b>"+w.kind+"</b></div><div><span>YEAR</span><b>"+w.year+"</b></div></div><p style=\"margin-top:12px;font-size:10px;line-height:1.65;opacity:.65\">"+DNDL.esc(w.note)+"</p></div></div></div></div></div>";
  }
  function render(){
    $("#workList").innerHTML=WORKS.map(rowHTML).join("");
    $$(".drm-row-main").forEach(function(b){b.addEventListener("click",function(){var id=b.parentElement.getAttribute("data-id");state.open=state.open===id?null:id;render()})});
    $$(".drm-detail-links [data-copy]").forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();var w=WORKS.filter(function(x){return x.id===b.getAttribute("data-copy")})[0];DNDL.copy(w.title+" — "+w.desc+"\n"+w.role+" / "+w.stack)})});
    $$(".drm-detail-links a").forEach(function(a){a.addEventListener("click",function(e){e.stopPropagation()})});
    var openRow=$(".drm-row.is-open");if(openRow&&window.DNDL&&DNDL.motion){var det=openRow.querySelector(".drm-detail");if(det)DNDL.motion.enter(det);}
  }
  function openWork(id){state.open=id;render();var row=$(".drm-row[data-id=\""+id+"\"]");if(row){row.scrollIntoView({behavior:"smooth",block:"center"});var b=row.querySelector(".drm-row-main");if(b)b.focus({preventScroll:true})}}
  function nav(){
    $$(".petal").forEach(function(b){b.addEventListener("click",function(){$$(".petal").forEach(function(x){x.classList.toggle("on",x===b)});var go=b.getAttribute("data-go");var el=go==="work"?"#work":go==="about"?"#about":"#contact";$(el).scrollIntoView({behavior:"smooth",block:"start"})})});
    $$(".orb").forEach(function(g){function go(){var id=g.getAttribute("data-work");if(id==="dream"){window.scrollTo({top:0,behavior:"smooth"});return}openWork(id)}g.addEventListener("click",go);g.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
    $("#themeBtn").addEventListener("click",function(){var cur=document.body.getAttribute("data-theme")||"dark";var next=cur==="dark"?"light":"dark";document.body.setAttribute("data-theme",next);localStorage.setItem("dndl-dream-theme",next);$("#themeBtn").textContent=next==="dark"?"DARK / LIGHT":"LIGHT / DARK"});
    addEventListener("keydown",function(e){if(e.key==="Escape"&&state.open){state.open=null;render()}});
  }
  function init(){var saved=localStorage.getItem("dndl-dream-theme");if(saved){document.body.setAttribute("data-theme",saved);$("#themeBtn").textContent=saved==="dark"?"DARK / LIGHT":"LIGHT / DARK"}render();nav();DNDL.init();}
  init();
})();