/* SIGNAL — 2.0.0 product composition. Data, real filtering, inline return, synth playback. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var TONES = {
    blue: { v: "var(--sys-primary)", light: false },
    coral: { v: "var(--sys-secondary)", light: false },
    mint: { v: "var(--sys-success)", light: false },
    acid: { v: "var(--sys-warning)", light: true },
    lilac: { v: "var(--sys-content-5)", light: true },
    sakura: { v: "var(--ref-sakura)", light: true }
  };
  var TRACKS = [
    { id: "yoru", no: "01", cat: 1, title: "夜をほどく", en: "Unravel the Night", artist: "灯 / Akari", bpm: 118, length: "3:42", year: 2026, tags: ["drum&bass", "japanese", "vocal", "beat", "night"], tone: "blue", glyph: "夜", root: 146.83, minor: true, lyric: ["夜の端をほどいてみたら", "ぼくの輪郭が少しだけ光った"], trans: "I loosened the edge of the night — and my outline caught a little light.", note: "鼓组在前，声部故意保持干燥。一个先把边缘松开、再承认自己发亮的开场。", role: "OPENING / 118" },
    { id: "crossing", no: "02", cat: 2, title: "すれ違いの周波数", en: "Crossing Frequency", artist: "ミナ / Mina", bpm: 92, length: "4:06", year: 2026, tags: ["city pop", "fm", "duet", "vocal"], tone: "coral", glyph: "周", root: 174.61, minor: false, lyric: ["すれ違いの周波数に", "名前をつけても追いつけない"], trans: "I name the frequency we crossed, but I still cannot catch it.", note: "两支声部在同一个频段里错开；不是合唱，是互相听见之前的半秒。", role: "DUET / 92" },
    { id: "morning", no: "03", cat: 3, title: "半透明の朝", en: "Translucent Morning", artist: "ミナ & Q-01", bpm: 110, length: "3:55", year: 2026, tags: ["future bass", "collab", "vocal"], tone: "lilac", glyph: "朝", root: 130.81, minor: false, lyric: ["半透明の朝が窓を押して", "まだ眠い街に色を足していく"], trans: "A translucent morning presses the window, adding color to a sleepy town.", note: "合成的晨光：柔和的低音，像有人在窗边把颜色一点点加上去。", role: "COLLAB / 110" },
    { id: "light", no: "04", cat: 4, title: "ひかりの余白", en: "Margin of Light", artist: "灯 / Akari", bpm: 76, length: "4:24", year: 2026, tags: ["ambient", "piano", "night"], tone: "acid", glyph: "光", root: 196.00, minor: false, lyric: ["ひかりの余白に 影をひとつ", "置き忘れたまま 歩き出す"], trans: "I leave one shadow in the margin of light, and walk on.", note: "留白不是空的：钢琴每落一次，画面让出一点位置。", role: "AMBIENT / 76" },
    { id: "stars", no: "05", cat: 5, title: "星の解像度", en: "Resolution of Stars", artist: "ミナ / Mina", bpm: 84, length: "4:12", year: 2026, tags: ["dream pop", "shoegaze", "vocal", "night"], tone: "sakura", glyph: "星", root: 164.81, minor: true, lyric: ["遠い星ほど ぼやけている", "解像度の低い夜がすき"], trans: "The farther the star, the softer it is. I like the low-resolution night.", note: "把星星调低分辨率不是损失，是让距离可被看见。", role: "DREAM POP / 84" },
    { id: "grid", no: "06", cat: 6, title: "グリッドの海", en: "Sea of Grids", artist: "Q-01", bpm: 140, length: "3:18", year: 2026, tags: ["breakcore", "instrumental", "beat"], tone: "mint", glyph: "海", root: 110.00, minor: true, lyric: ["グリッドの海を 泳ぐように", "音の座標を 指でなぞる"], trans: "Tracing sound coordinates with a finger, as if swimming the sea of grids.", note: "密集的格子不是背景，是节拍器：每一格都在告诉你下一拍在哪里。", role: "BREAKCORE / 140" },
    { id: "wayhome", no: "07", cat: 7, title: "帰り道のアルゴリズム", en: "Algorithm on the Way Home", artist: "灯 / Akari", bpm: 100, length: "3:36", year: 2026, tags: ["indie pop", "guitar", "night"], tone: "blue", glyph: "帰", root: 155.56, minor: false, lyric: ["帰り道のアルゴリズムが", "いつも少しだけ遠回りする"], trans: "The algorithm on the way home always takes the slightly longer route.", note: "最短路径不是最好路径。副歌多绕的那四拍，是这首曲子想保留的部分。", role: "INDIE POP / 100" },
    { id: "signal", no: "08", cat: 8, title: "シグナル / 06:00", en: "Signal at Six", artist: "Q-01", bpm: 72, length: "5:01", year: 2026, tags: ["drone", "field recording", "night"], tone: "coral", glyph: "シ", root: 98.00, minor: true, lyric: ["しずかな信号が青になるとき", "まだ名前のない朝がはじまる"], trans: "When the quiet signal turns blue, a morning without a name begins.", note: "最后的信号不是警报，是允许开始。低频持续到页面结束。", role: "DRONE / 72" }
  ];
  var CIRCLES = { yoru: "灯屋 / Akari-ya", crossing: "ミナ工房 / Mina Kobo", morning: "Q-01 Lab", light: "灯屋 / Akari-ya", stars: "星屑レコード / Hoshikuzu Rec.", grid: "Q-01 Lab", wayhome: "灯屋 / Akari-ya", signal: "Q-01 Lab" };
  var PROGRAMS = [
    { id: "opening", time: "19:00", type: "TALK", len: "20 MIN", title: "場はどう描かれるか", cn: "场是怎样画出来的", who: "灯 / Akari", body: "从一条色带和一块奶油板开始，说明这套界面为什么不使用背景场景、纸物件或世界观包装。界面不是画布上的装饰，而是控件之间的距离、对齐、材质和状态。", meta: [["SLOT","19:00 / 20 MIN"],["FORMAT","TALK / 1440×900 / 中文"],["ENTRY","DEMO / FREE"],["STATUS","DEMO"]] },
    { id: "tracking", time: "19:20", type: "DEMO", len: "25 MIN", title: "字間をコントロールに", cn: "把字距做成控件", who: "灯 / Akari", body: "把字重、字距、对齐和画面模式放进一个真实工作台。演示重点不是导出按钮，而是参数改变时，同一个排版对象如何当场变形。", meta: [["SLOT","19:20 / 25 MIN"],["FORMAT","LIVE DEMO / CANVAS 1200×800"],["ENTRY","DEMO / FREE"],["STATUS","DEMO"]] },
    { id: "synth", time: "19:50", type: "LIVE", len: "30 MIN", title: "ブラウザの28秒", cn: "浏览器里的 28 秒", who: "ミナ / Mina", body: "四小节循环、两条振荡器、一个压缩器。声音在浏览器里实时合成，不加载音频文件；画面里的波形、进度和播放器都来自同一个时间源。", meta: [["SLOT","19:50 / 30 MIN"],["FORMAT","LIVE / WEB AUDIO 24 SEC"],["ENTRY","DEMO / FREE"],["STATUS","DEMO"]] },
    { id: "qa", time: "20:30", type: "Q&A", len: "30 MIN", title: "質問と、まだ終わっていないこと", cn: "问题与未完成", who: "DNDL / 2.0.0", body: "关于萌二、亚文化和空间交互的未完成部分。哪些是设计选择，哪些是技术限制，哪些还没有答案，现场直接说清楚。", meta: [["SLOT","20:30 / 30 MIN"],["FORMAT","Q&A / OPEN"],["ENTRY","DEMO / FREE"],["STATUS","DEMO"]] }
  ];
  function circleOf(t) { return CIRCLES[t.id] || "DNDL / INDEPENDENT"; }
  var state = { q: "", filter: "all", sort: "new", open: null, current: "yoru", playing: false, theme: "dark", prog: null };
  var listEl = $("#list"), countEl = $("#listCount"), allEl = $("#allCount");
  var deck = $("#deck"), cover = $("#deckCover"), deckState = $("#deckState");
  var audio = { ctx: null, master: null, bus: null, nodes: [], timer: 0, started: 0, duration: 24 };
  function byId(id) { for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === id) return TRACKS[i]; return TRACKS[0]; }
  function toneOf(t) { return TONES[t.tone] || TONES.blue; }
  function include(t) {
    if (state.filter !== "all" && t.tags.indexOf(state.filter) < 0) return false;
    var q = state.q.trim().toLowerCase();
    if (!q) return true;
    return (t.title + " " + t.en + " " + t.artist + " " + t.tags.join(" ")).toLowerCase().indexOf(q) >= 0;
  }
  function visible() {
    var arr = TRACKS.filter(include);
    if (state.sort === "bpm") arr.sort(function (a, b) { return a.bpm - b.bpm; });
    else if (state.sort === "az") arr.sort(function (a, b) { return a.title.localeCompare(b.title, "ja"); });
    else arr.sort(function (a, b) { return (b.year - a.year) || (a.cat - b.cat); });
    return arr;
  }
  function metaRows(t) {
    return [["ARTIST", t.artist], ["BPM / KEY", t.bpm + " / " + (t.minor ? "minor" : "major")], ["YEAR", t.year], ["LENGTH", t.length], ["FORMAT", "WEB AUDIO / 24 SEC"], ["CIRCLE", circleOf(t)], ["CATALOG", "DNDL / " + t.no]].map(function (r) {
      return "<div><dt>" + r[0] + "</dt><dd>" + DNDL.esc(r[1]) + "</dd></div>";
    }).join("");
  }
  function rowHTML(t) {
    var open = state.open === t.id;
    var tag = t.tags.filter(function (x) { return ["vocal", "beat", "night"].indexOf(x) < 0; }).slice(0, 3).map(function (x) { return "<i>" + DNDL.esc(x) + "</i>"; }).join("");
    return "<article class=\"rec" + (open ? " is-open" : "") + "\" data-id=\"" + t.id + "\" style=\"--tone:" + toneOf(t).v + "\">" +
      "<div class=\"rec-main\" role=\"button\" tabindex=\"0\" aria-expanded=\"" + open + "\" aria-label=\"" + DNDL.esc(t.title + " / " + t.artist) + "\">" +
        "<span class=\"rec-no\">" + t.no + "</span>" +
        "<span class=\"rec-title\"><span class=\"rec-tab\">" + t.glyph + "</span><span class=\"rec-titles\"><b>" + DNDL.esc(t.title) + "</b><span>" + DNDL.esc(t.en + " · " + t.artist) + "</span></span></span>" +
        "<span class=\"rec-tags\">" + tag + "</span>" +
        "<span class=\"rec-num\">" + t.bpm + "</span>" +
        "<span class=\"rec-num\">" + t.length + "</span>" +
        "<button class=\"rec-play\" type=\"button\" data-play=\"" + t.id + "\" aria-label=\"播放 " + DNDL.esc(t.title) + "\"><svg><use href=\"#i-play\"/></svg></button>" +
      "</div>" +
      "<div class=\"rec-detail\"><div class=\"d-expand-inner\"><div class=\"rec-body\">" +
        "<div class=\"rec-lyric\"><small>LYRIC / 歌词 / ORIGINAL</small><p>" + t.lyric.map(function (l) { return DNDL.esc(l); }).join("<br>") + "</p><em>" + DNDL.esc(t.trans) + "</em></div>" +
        "<dl class=\"rec-meta\">" + metaRows(t) + "</dl>" +
      "</div></div></div>" +
    "</article>";
  }
  function emptyHTML() {
    return "<div class=\"empty\"><b>NO<br>SIGNAL.</b><p>当前关键词或筛选没有曲目。清空条件会恢复 8 首；播放器保留当前选中的曲目。</p><button class=\"d-btn soft\" type=\"button\" data-reset>RESET FILTER / 清空</button></div>";
  }
  function render() {
    var arr = visible();
    listEl.innerHTML = arr.length ? arr.map(rowHTML).join("") : emptyHTML();
    countEl.textContent = String(arr.length).padStart(2, "0") + " / " + String(TRACKS.length).padStart(2, "0") + " TRACKS";
    allEl.textContent = String(TRACKS.length).padStart(2, "0");
    $("#stCount").textContent = String(TRACKS.length).padStart(2, "0");
    listEl.classList.toggle("has-open", !!state.open && arr.length > 0);
  }
  function markPlaying(id) {
    $$(".rec").forEach(function (el) { el.classList.toggle("is-playing", !!id && el.getAttribute("data-id") === id); });
  }
  function updateDeck(t) {
    if (!t) return;
    cover.style.background = toneOf(t).v;
    cover.classList.toggle("light", !!toneOf(t).light);
    cover.firstElementChild.textContent = t.glyph;
    $("#deckNo").textContent = "NO. " + t.no;
    $("#deckTitle").textContent = t.title;
    $("#deckArtist").textContent = t.artist + " / " + t.en;
    $("#total").textContent = "0:24 / EXCERPT";
    $("#bar").style.width = "0%";
    $("#elapsed").textContent = "0:00";
  }
  function setPlayIcon(on) {
    var use = $("#play").querySelector("use");
    use.setAttribute("href", on ? "#i-pause" : "#i-play");
    $("#play").setAttribute("aria-label", on ? "暂停" : "播放");
    deck.classList.toggle("is-playing", on);
  }
  function stopTimer() { if (audio.timer) { cancelAnimationFrame(audio.timer); audio.timer = 0; } }
  function stopSources() {
    markPlaying(null);
    stopTimer();
    audio.nodes.forEach(function (n) { try { n.stop(); } catch (e) {} });
    audio.nodes = [];
    if (audio.bus) { try { audio.bus.disconnect(); } catch (e) {} audio.bus = null; }
  }
  function ensureAudio() {
    if (!audio.ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      audio.ctx = new C();
      audio.master = audio.ctx.createGain();
      audio.master.gain.value = 0.72;
      var comp = audio.ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.knee.value = 14; comp.ratio.value = 4;
      audio.master.connect(comp); comp.connect(audio.ctx.destination);
    }
    if (audio.ctx.state === "suspended") audio.ctx.resume();
    return audio.ctx;
  }
  function osc(ctx, type, freq, when, dur, gain, dest) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, when);
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(gain, when + Math.min(.04, dur * .2));
    g.gain.exponentialRampToValueAtTime(.0001, when + dur);
    o.connect(g); g.connect(dest); o.start(when); o.stop(when + dur + .05);
    audio.nodes.push(o);
  }
  function synth(t) {
    var ctx = ensureAudio(), now = ctx.currentTime + .04;
    var bus = ctx.createGain(); bus.gain.value = .9; bus.connect(audio.master); audio.bus = bus;
    var filter = ctx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 1100; filter.Q.value = .6; filter.connect(bus);
    var padGain = ctx.createGain(); padGain.gain.value = .16; padGain.connect(filter);
    [1, 1.5, 2].forEach(function (m, i) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = i === 1 ? "triangle" : "sawtooth"; o.frequency.value = t.root * m; o.detune.value = i * 7 - 7;
      g.gain.value = i === 0 ? .5 : .22; o.connect(g); g.connect(padGain); o.start(now); o.stop(now + 24.2); audio.nodes.push(o);
    });
    var chord = t.minor ? [0, 3, 7, 10] : [0, 4, 7, 11];
    var beat = 60 / t.bpm, step = beat / 2;
    for (var i = 0; i * step < 24; i++) {
      var when = now + i * step;
      var n = t.root * 2 * Math.pow(2, chord[i % chord.length] / 12);
      osc(ctx, "triangle", n, when, step * .72, .055, bus);
      if (i % 4 === 0) {
        var k = ctx.createOscillator(), kg = ctx.createGain();
        k.type = "sine"; k.frequency.setValueAtTime(120, when); k.frequency.exponentialRampToValueAtTime(46, when + .16);
        kg.gain.setValueAtTime(.5, when); kg.gain.exponentialRampToValueAtTime(.001, when + .2);
        k.connect(kg); kg.connect(bus); k.start(when); k.stop(when + .22); audio.nodes.push(k);
      }
      if (i % 2 === 1) {
        var h = ctx.createBufferSource(), hg = ctx.createGain(), br = ctx.createBuffer(1, 2048, ctx.sampleRate);
        var d = br.getChannelData(0); for (var j = 0; j < d.length; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / d.length, 2);
        h.buffer = br; hg.gain.value = .028; h.connect(hg); hg.connect(bus); h.start(when); h.stop(when + .05); audio.nodes.push(h);
      }
    }
    return bus;
  }
  function tick() {
    var elapsed = (performance.now() - audio.started) / 1000;
    if (elapsed >= audio.duration) { finish(); return; }
    $("#bar").style.width = Math.min(100, elapsed / audio.duration * 100) + "%";
    $("#elapsed").textContent = DNDL.fmt(elapsed);
    audio.timer = requestAnimationFrame(tick);
  }
  function finish() {
    stopSources(); state.playing = false; setPlayIcon(false);
    deckState.textContent = "READY"; $("#bar").style.width = "0%"; $("#elapsed").textContent = "0:00";
  }
  function play(t) {
    if (!t) return;
    if (state.playing) { stopSources(); state.playing = false; }
    state.current = t.id; updateDeck(t);
    try {
      synth(t);
      audio.started = performance.now(); state.playing = true; setPlayIcon(true); deckState.textContent = "PLAYING"; markPlaying(t.id);
      tick();
    } catch (e) {
      window.__audioError = String(e && e.stack || e); console.error(e);
      state.playing = false; setPlayIcon(false); deck.classList.add("is-error"); deckState.textContent = "AUDIO ERROR";
      DNDL.toast("AUDIO BLOCKED / 再点一次播放");
    }
  }
  function toggle() {
    var t = byId(state.current);
    if (state.playing) { stopSources(); state.playing = false; setPlayIcon(false); deckState.textContent = "PAUSED"; return; }
    play(t);
  }
  function skip(dir) {
    var arr = visible(); if (!arr.length) return;
    var i = 0; arr.forEach(function (t, n) { if (t.id === state.current) i = n; });
    play(arr[(i + dir + arr.length) % arr.length]);
  }
  function openRow(id) {
    if (state.open === id) { closeRow(); return; }
    state.open = id;
    $$(".rec", listEl).forEach(function (el) {
      var on = el.getAttribute("data-id") === id;
      el.classList.toggle("is-open", on);
      var main = $(".rec-main", el); main.setAttribute("aria-expanded", on ? "true" : "false");
    });
    listEl.classList.add("has-open");
    var openT = byId(id); updateDeck(openT); closeOldFocus = id; flightToDeck(openT);
  }
  var closeOldFocus = null;
  function closeRow(focus) {
    var id = state.open; state.open = null;
    $$(".rec", listEl).forEach(function (el) { el.classList.remove("is-open"); $(".rec-main", el).setAttribute("aria-expanded", "false"); });
    listEl.classList.remove("has-open");
    if (id) flightBack(byId(id));
    if (focus && id) { var row = $(".rec[data-id=\"" + id + "\"] .rec-main", listEl); if (row) row.focus(); }
  }
  function progHTML(p, i) {
    var open = state.prog === p.id;
    return "<article class=\"prog-row" + (open ? " is-open" : "") + "\" data-prog=\"" + p.id + "\">" +
      "<div class=\"prog-main\" role=\"button\" tabindex=\"0\" aria-expanded=\"" + open + "\">" +
        "<span class=\"prog-time\"><i></i>" + p.time + "</span>" +
        "<span class=\"prog-title\"><b>" + DNDL.esc(p.title) + "</b><span>" + DNDL.esc(p.cn + " / " + p.who) + "</span></span>" +
        "<span class=\"prog-type\">" + p.type + "</span>" +
        "<span class=\"prog-len\">" + p.len + "</span>" +
        "<span class=\"prog-plus\">" + (open ? "−" : "+") + "</span>" +
      "</div>" +
      "<div class=\"prog-detail\"><div><div class=\"prog-detail-inner\"><div><p>" + DNDL.esc(p.body) + "</p><small>DNDL / 2.0.0 / " + p.time + "</small></div><div class=\"prog-meta\">" + p.meta.map(function (m) { return "<div><span>" + m[0] + "</span><b>" + DNDL.esc(m[1]) + "</b></div>"; }).join("") + "</div></div></div></div>" +
    "</article>";
  }
  function renderProgram() {
    var host = $("#programList"); if (!host) return;
    host.innerHTML = PROGRAMS.map(progHTML).join("");
    host.classList.toggle("has-open", !!state.prog);
  }
  function openProgram(id, focus) {
    if (state.prog === id) { closeProgram(focus); return; }
    state.prog = id;
    $$(".prog-row", $("#programList")).forEach(function (el) {
      var on = el.getAttribute("data-prog") === id;
      el.classList.toggle("is-open", on);
      $(".prog-main", el).setAttribute("aria-expanded", on ? "true" : "false");
      $(".prog-plus", el).textContent = on ? "−" : "+";
    });
    $("#programList").classList.add("has-open");
    if (focus) { var m = $(".prog-row[data-prog=\"" + id + "\"] .prog-main", $("#programList")); if (m) m.focus(); }
  }
  function closeProgram(focus) {
    var id = state.prog; state.prog = null;
    $$(".prog-row", $("#programList")).forEach(function (el) {
      el.classList.remove("is-open");
      $(".prog-main", el).setAttribute("aria-expanded", "false");
      $(".prog-plus", el).textContent = "+";
    });
    $("#programList").classList.remove("has-open");
    if (focus && id) { var m = $(".prog-row[data-prog=\"" + id + "\"] .prog-main", $("#programList")); if (m) m.focus(); }
  }
  function flightToDeck(t) {
    var tab = $(".rec[data-id=\"" + t.id + "\"] .rec-tab", listEl);
    if (tab) DNDL.fly(tab, cover, t.glyph, toneOf(t).v, toneOf(t).light ? "#1B1530" : "#F6EEDB");
  }
  function flightBack(t) {
    var tab = $(".rec[data-id=\"" + t.id + "\"] .rec-tab", listEl);
    if (tab) DNDL.fly(cover, tab, t.glyph, toneOf(t).v, toneOf(t).light ? "#1B1530" : "#F6EEDB");
  }
  function bind() {
    listEl.addEventListener("click", function (e) {
      var playBtn = e.target.closest("[data-play]");
      if (playBtn) { e.stopPropagation(); play(byId(playBtn.getAttribute("data-play"))); return; }
      if (e.target.closest("[data-reset]")) { state.q = ""; state.filter = "all"; $("#q").value = ""; syncChips(); render(); $("#q").focus(); return; }
      var main = e.target.closest(".rec-main");
      if (main) openRow(main.parentElement.getAttribute("data-id"));
    });
    listEl.addEventListener("keydown", function (e) {
      var main = e.target.closest(".rec-main");
      if (!main) return;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openRow(main.parentElement.getAttribute("data-id")); }
      if (e.key === "Escape") { e.preventDefault(); closeRow(true); }
    });
    $("#q").addEventListener("input", function (e) { state.q = e.target.value; render(); });
    $$("#sortSeg button").forEach(function (b) { b.addEventListener("click", function () { state.sort = b.getAttribute("data-sort"); $$("#sortSeg button").forEach(function (x) { x.classList.toggle("on", x === b); }); render(); }); });
    $$("#filters [data-filter]").forEach(function (b) { b.addEventListener("click", function () { state.filter = b.getAttribute("data-filter"); syncChips(); render(); }); });
    var progEl = $("#programList");
    if (progEl) {
      progEl.addEventListener("click", function (e) { var m = e.target.closest(".prog-main"); if (m) openProgram(m.parentElement.getAttribute("data-prog")); });
      progEl.addEventListener("keydown", function (e) { var m = e.target.closest(".prog-main"); if (!m) return; if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProgram(m.parentElement.getAttribute("data-prog")); } if (e.key === "Escape") { e.preventDefault(); closeProgram(true); } });
    }
    $("#play").addEventListener("click", toggle);
    $("#prev").addEventListener("click", function () { skip(-1); });
    $("#next").addEventListener("click", function () { skip(1); });
    $("#themeBtn").addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.body.setAttribute("data-theme", state.theme);
      $("#themeBtn").textContent = state.theme === "dark" ? "NIGHT / LIGHT" : "LIGHT / NIGHT";
      try { localStorage.setItem("dndl-r5-theme", state.theme); } catch (e) {}
      DNDL.toast(state.theme === "dark" ? "THEME / NIGHT" : "THEME / LIGHT");
    });
    addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.prog) { e.preventDefault(); closeProgram(true); return; }
      if (e.key === "Escape" && state.open) { e.preventDefault(); closeRow(true); }
      if (e.code === "Space" && !/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(e.target.tagName)) { e.preventDefault(); toggle(); }
    });
  }
  function syncChips() { $$("#filters [data-filter]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-filter") === state.filter); }); }
  function init() {
    try { var saved = localStorage.getItem("dndl-r5-theme"); if (saved === "light") { state.theme = "light"; document.body.setAttribute("data-theme", "light"); $("#themeBtn").textContent = "LIGHT / NIGHT"; } } catch (e) {}
    render(); renderProgram(); bind(); updateDeck(byId(state.current)); setPlayIcon(false); DNDL.init();
  }
  init();
})();