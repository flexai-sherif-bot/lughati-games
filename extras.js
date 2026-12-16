// ===== إضافات: أسماء الطلاب، النتيجة، ورقة العمل، تثبيت التطبيق =====
(function () {
  if (window.__lgExtras) return; window.__lgExtras = true;
  var slug = (location.pathname.replace(/\/+$/, '').split('/').pop() || '');
  var ROOT = '../';

  /* ---------- 1) أسماء الطلاب ---------- */
  var KEY = 'lughati.roster.v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function addName(n) { n = (n || '').trim(); if (!n) return; var a = load(); if (a.indexOf(n) < 0) { a.push(n); save(a); } }
  function delName(n) { save(load().filter(function (x) { return x !== n; })); }
  function ren(old, neu) { var a = load(), i = a.indexOf(old); if (i > -1 && neu) a[i] = neu; save(a); }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  function manager() {
    var ov = document.createElement('div');
    ov.className = 'lg-ov';
    ov.innerHTML = '<div class="lg-sheet"><h3>أسماء طلاب الحصة</h3>' +
      '<p class="lg-note">تُحفظ في هذا المتصفح فقط، وتظهر كقائمة اختيار عند إضافة طالب.</p>' +
      '<div class="lg-list"></div>' +
      '<div class="lg-addrow"><input class="lg-in" placeholder="اسم جديد"><button class="lg-b lg-p">إضافة</button></div>' +
      '<div class="lg-foot"><button class="lg-b lg-x">تم</button></div></div>';
    document.body.appendChild(ov);
    var list = ov.querySelector('.lg-list'), inp = ov.querySelector('.lg-in');
    function draw() {
      var a = load();
      list.innerHTML = a.length ? '' : '<div class="lg-empty">لا أسماء محفوظة بعد.</div>';
      a.forEach(function (n) {
        var row = document.createElement('div'); row.className = 'lg-row';
        row.innerHTML = '<span>' + esc(n) + '</span><button class="lg-ic lg-e" title="تعديل">✏️</button><button class="lg-ic lg-d" title="حذف">🗑️</button>';
        row.querySelector('.lg-e').onclick = function () {
          var v = prompt('الاسم الجديد:', n); if (v) { ren(n, v.trim()); draw(); }
        };
        row.querySelector('.lg-d').onclick = function () { delName(n); draw(); };
        list.appendChild(row);
      });
    }
    ov.querySelector('.lg-p').onclick = function () { inp.value.split('\n').forEach(addName); inp.value = ''; draw(); };
    inp.onkeydown = function (e) { if (e.key === 'Enter') { addName(inp.value); inp.value = ''; draw(); } };
    ov.querySelector('.lg-x').onclick = function () { ov.remove(); };
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    draw(); inp.focus();
  }

  function hookStudents() {
    var inp = document.querySelector('.sg-input'); if (!inp || inp.dataset.lg) return;
    inp.dataset.lg = '1';
    var dl = document.getElementById('lgRoster');
    if (!dl) { dl = document.createElement('datalist'); dl.id = 'lgRoster'; document.body.appendChild(dl); }
    function refresh() {
      dl.innerHTML = load().map(function (n) { return '<option value="' + esc(n) + '"></option>'; }).join('');
    }
    refresh(); window.__lgRefreshRoster = refresh;
    inp.setAttribute('list', 'lgRoster');
    inp.setAttribute('autocomplete', 'off');
    var box = document.querySelector('.sg-add') || inp.parentNode;
    box.addEventListener('click', function (e) {
      if (e.target.closest('button')) { inp.value.split('\n').forEach(addName); refresh(); }
    }, true);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'sg-btn sg-btn-alt lg-rosterbtn';
    b.innerHTML = '👥 الأسماء';
    b.onclick = manager;
    box.appendChild(b);
  }

  /* ---------- 2) النتيجة ---------- */
  var score = { right: 0, wrong: 0 }, seen = new WeakSet(), last = '';
  function bump(kind) {
    score[kind]++; paint();
  }
  function scan(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.closest && node.closest('[data-lg-reveal],[data-lg-revealed]')) return;
    var t = (node.textContent || '').trim();
    if (!t || t.length > 220) return;
    if (/إجابة صحيحة|أحسنت يا|حصلت على نقطة/.test(t)) { if (!seen.has(node)) { seen.add(node); bump('right'); } }
    else if (/إجابة خاطئة|انتهى الوقت/.test(t)) { if (!seen.has(node)) { seen.add(node); bump('wrong'); } }
  }
  function watch() {
    var mo = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'characterData') { scan(m.target.parentNode); return; }
        for (var i = 0; i < m.addedNodes.length; i++) {
          var n = m.addedNodes[i];
          if (n.nodeType === 1) { scan(n); var kids = n.querySelectorAll ? n.querySelectorAll('*') : []; for (var j = 0; j < kids.length && j < 40; j++) scan(kids[j]); }
        }
      });
      var win = document.querySelector('.sg-win');
      if (win && !win.dataset.lg) { win.dataset.lg = '1'; summary(true); }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function paint() {
    var p = document.querySelector('.lg-pill'); if (!p) return;
    p.innerHTML = '<span class="lg-s1">✅ ' + score.right + '</span><span class="lg-s2">⛔ ' + score.wrong + '</span>';
  }

  function summary(auto) {
    var tot = score.right + score.wrong;
    var pct = tot ? Math.round(score.right * 100 / tot) : 0;
    var ov = document.createElement('div'); ov.className = 'lg-ov';
    ov.innerHTML = '<div class="lg-sheet"><h3>' + (auto ? 'انتهت اللعبة' : 'النتيجة حتى الآن') + '</h3>' +
      '<div class="lg-score"><div class="lg-sc lg-g"><b>' + score.right + '</b><span>صح</span></div>' +
      '<div class="lg-sc lg-r"><b>' + score.wrong + '</b><span>غلط</span></div>' +
      '<div class="lg-sc lg-t"><b>' + pct + '%</b><span>النسبة</span></div></div>' +
      '<p class="lg-note">' + (tot ? 'عدد الإجابات: ' + tot : 'لم تُجب عن أي سؤال بعد.') + '</p>' +
      '<div class="lg-foot"><button class="lg-b lg-w">📄 ورقة عمل PDF</button><button class="lg-b lg-x">إغلاق</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('.lg-x').onclick = function () { ov.remove(); };
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    ov.querySelector('.lg-w').onclick = worksheet;
    if (auto) { score = { right: score.right, wrong: score.wrong }; }
  }

  function worksheet() { window.open(ROOT + 'worksheet.html?slug=' + encodeURIComponent(slug), '_blank'); }

  function toolbar() {
    var p = document.createElement('div');
    p.className = 'lg-pill';
    p.title = 'النتيجة';
    p.onclick = function () { summary(false); };
    document.body.appendChild(p); paint();
    var w = document.createElement('button');
    w.className = 'lg-wsbtn'; w.innerHTML = '📄 ورقة عمل';
    w.onclick = worksheet;
    document.body.appendChild(w);
  }

  /* ---------- 3) تثبيت التطبيق (PWA) ---------- */
  function pwa() {
    var head = document.head;
    function tag(t, o) { var e = document.createElement(t); for (var k in o) e.setAttribute(k, o[k]); head.appendChild(e); return e; }
    tag('link', { rel: 'manifest', href: ROOT + 'manifest.webmanifest' });
    tag('link', { rel: 'apple-touch-icon', href: ROOT + 'img/pwa-180.png' });
    tag('meta', { name: 'theme-color', content: '#0a2a8a' });
    tag('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    tag('meta', { name: 'apple-mobile-web-app-title', content: 'لغتي' });
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register(ROOT + 'sw.js').catch(function () {});
    }
  }

  var CSS = ''
    + '.lg-pill{position:fixed;inset-inline-start:10px;bottom:72px;z-index:60;display:flex;gap:8px;align-items:center;'
    + 'background:rgba(3,15,58,.82);border:1px solid rgba(255,216,77,.45);color:#ffe9a8;border-radius:999px;'
    + 'padding:6px 12px;font-family:Tahoma,sans-serif;font-size:13px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)}'
    + '.lg-s1{color:#6ee7a8}.lg-s2{color:#fca5a5}'
    + '.lg-wsbtn{position:fixed;inset-inline-start:10px;bottom:34px;z-index:60;background:linear-gradient(135deg,#ffd84d,#ffb703);'
    + 'color:#0a1f55;border:0;border-radius:999px;padding:7px 13px;font-family:Tahoma,sans-serif;font-size:13px;font-weight:700;'
    + 'box-shadow:0 6px 18px rgba(0,0,0,.35);cursor:pointer}'
    + '.lg-ov{position:fixed;inset:0;background:rgba(2,8,30,.72);z-index:9998;display:flex;align-items:center;justify-content:center;padding:16px}'
    + '.lg-sheet{background:linear-gradient(160deg,#0a2a8a,#061a4d);border:1px solid rgba(255,216,77,.4);border-radius:18px;'
    + 'color:#ffe9a8;font-family:Tahoma,sans-serif;width:min(420px,100%);max-height:86vh;overflow:auto;padding:16px;box-shadow:0 18px 50px rgba(0,0,0,.5)}'
    + '.lg-sheet h3{margin:0 0 6px;color:#ffd84d;font-size:17px}'
    + '.lg-note{font-size:12px;opacity:.8;margin:0 0 10px;line-height:1.6}'
    + '.lg-row{display:flex;align-items:center;gap:8px;padding:7px 4px;border-bottom:1px solid rgba(255,255,255,.09)}'
    + '.lg-row span{flex:1;font-size:14px}'
    + '.lg-ic{background:rgba(255,255,255,.08);border:0;border-radius:9px;padding:4px 7px;cursor:pointer;font-size:13px}'
    + '.lg-empty{font-size:13px;opacity:.7;padding:8px 2px}'
    + '.lg-addrow{display:flex;gap:8px;margin:12px 0 4px}'
    + '.lg-in{flex:1;background:rgba(255,255,255,.1);border:1px solid rgba(255,216,77,.35);border-radius:10px;color:#fff;'
    + 'font-family:Tahoma,sans-serif;font-size:14px;padding:8px 10px}'
    + '.lg-b{background:linear-gradient(135deg,#ffd84d,#ffb703);color:#0a1f55;border:0;border-radius:10px;padding:8px 14px;'
    + 'font-family:Tahoma,sans-serif;font-size:14px;font-weight:700;cursor:pointer}'
    + '.lg-foot{display:flex;gap:8px;justify-content:flex-start;margin-top:12px}'
    + '.lg-score{display:flex;gap:10px;margin:6px 0 4px}'
    + '.lg-sc{flex:1;text-align:center;border-radius:12px;padding:10px 4px;background:rgba(255,255,255,.07)}'
    + '.lg-sc b{display:block;font-size:20px}.lg-sc span{font-size:11px;opacity:.85}'
    + '.lg-g b{color:#6ee7a8}.lg-r b{color:#fca5a5}.lg-t b{color:#ffd84d}'
    + '.lg-games{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 0;position:static!important;inset:auto!important;z-index:auto!important}'
    + '.lg-gbtn{position:static!important}'
    + '.lg-gsheet{width:min(520px,100%)}'
    + '.lg-ghead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}'
    + '.lg-ghead h3{margin:0}'
    + '.lg-cwrap{position:relative;display:flex;gap:10px;align-items:flex-start;margin:6px 0 10px}'
    + '.lg-lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}'
    + '.lg-col{flex:1;display:flex;flex-direction:column;gap:8px;position:relative;z-index:1}'
    + '.lg-chip{background:rgba(255,255,255,.1);border:1px solid rgba(255,216,77,.35);color:#ffe9a8;border-radius:12px;'
    + 'padding:9px 10px;font-family:Tahoma,sans-serif;font-size:13px;line-height:1.5;text-align:center;cursor:pointer}'
    + '.lg-chip.lg-sel{border-color:#ffd84d;background:rgba(255,216,77,.22)}'
    + '.lg-chip.lg-sel2{border-color:#ffd84d}'
    + '.lg-chip.lg-ok{border-color:#6ee7a8;background:rgba(110,231,168,.18);cursor:default}'
    + '.lg-chip.lg-bad{border-color:#fca5a5;background:rgba(252,165,165,.18)}'
    + '.lg-gfoot{display:flex;align-items:center;gap:8px;margin-top:6px;flex-wrap:wrap}'
    + '.lg-miss,.lg-prog{font-size:12px;opacity:.85}'
    + '.lg-wline{min-height:52px;border:1px dashed rgba(255,216,77,.45);border-radius:12px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}'
    + '.lg-pool{display:flex;flex-wrap:wrap;gap:6px}'
    + '.lg-fb{margin-top:10px;font-size:14px;font-weight:700;min-height:20px}'
    + '.lg-fb1{color:#6ee7a8}.lg-fb2{color:#fca5a5}'
    + '@media print{.lg-games{display:none!important}}';

  function games() {
    var box = document.createElement('div'); box.className = 'lg-games';
    var a = document.createElement('button'); a.type = 'button'; a.className = 'sg-tab lg-gbtn'; a.innerHTML = '🔗 توصيل'; a.onclick = connectGame;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sg-tab lg-gbtn'; b.innerHTML = '🔀 حرّك الكلمات'; b.onclick = wordsGame;
    box.appendChild(a); box.appendChild(b);
    function place() {
      var tabs = document.querySelector('.sg-tabs');
      if (tabs && tabs.parentNode) {
        if (box.parentNode !== tabs.parentNode || box.previousSibling !== tabs) {
          tabs.parentNode.insertBefore(box, tabs.nextSibling);
        }
      } else if (!box.parentNode) { document.body.appendChild(box); }
    }
    place();
    setInterval(place, 700);
    if (location.hash === '#connect') setTimeout(connectGame, 500);
    else if (location.hash === '#words') setTimeout(wordsGame, 500);
  }

  function css() { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }


  /* ---------- 4) لعبة التوصيل ---------- */
  function pairsData() {
    var L = window.LESSON_SRC || {};
    var out = [];
    (L.pairs || []).forEach(function (x) { if (x && x.left && x.right) out.push({ left: String(x.left), right: String(x.right) }); });
    return out;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function modal(title, cls) {
    var ov = document.createElement('div'); ov.className = 'lg-ov lg-game';
    var sheet = document.createElement('div'); sheet.className = 'lg-sheet lg-gsheet ' + (cls || '');
    sheet.innerHTML = '<div class="lg-ghead"><h3>' + title + '</h3><button class="lg-b lg-x">إغلاق</button></div><div class="lg-gbody"></div>';
    ov.appendChild(sheet); document.body.appendChild(ov);
    ov.querySelector('.lg-x').onclick = function () { ov.remove(); };
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    return { ov: ov, sheet: sheet, body: sheet.querySelector('.lg-gbody') };
  }

  function connectGame() {
    var all = pairsData();
    if (all.length < 3) { var m0 = modal('🔗 لعبة التوصيل', 'lg-connect'); m0.body.innerHTML = '<p class="lg-note">لا توجد أزواج كافية في هذا الدرس لهذه اللعبة.</p>'; return; }
    var pick = shuffle(all).slice(0, Math.min(10, all.length));
    var m = modal('🔗 لعبة التوصيل', 'lg-connect');
    var body = m.body;
    body.innerHTML = '<p class="lg-note">اختر كلمة من اليمين ثم ما يناسبها من اليسار.</p>' +
      '<div class="lg-cwrap"><svg class="lg-lines"></svg>' +
      '<div class="lg-col lg-cr"></div><div class="lg-col lg-cl"></div></div>' +
      '<div class="lg-gfoot"><span class="lg-miss">أخطاء: ٠</span><button class="lg-b lg-again">إعادة</button></div>';
    var svg = body.querySelector('.lg-lines'), colR = body.querySelector('.lg-cr'), colL = body.querySelector('.lg-cl');
    var miss = 0, sel = null, done = 0;
    function missUp() { miss++; body.querySelector('.lg-miss').textContent = 'أخطاء: ' + miss; }
    function draw(a, b) {
      var wrap = body.querySelector('.lg-cwrap').getBoundingClientRect();
      var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      var l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', ra.left - wrap.left); l.setAttribute('y1', ra.top + ra.height / 2 - wrap.top);
      l.setAttribute('x2', rb.right - wrap.left); l.setAttribute('y2', rb.top + rb.height / 2 - wrap.top);
      l.setAttribute('stroke', '#ffd84d'); l.setAttribute('stroke-width', '3'); l.setAttribute('stroke-linecap', 'round');
      svg.appendChild(l);
    }
    function build() {
      colR.innerHTML = ''; colL.innerHTML = ''; svg.innerHTML = ''; sel = null; done = 0;
      shuffle(pick).forEach(function (p) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'lg-chip lg-chipR'; b.textContent = p.left;
        b.dataset.k = p.right; colR.appendChild(b);
      });
      shuffle(pick).forEach(function (p) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'lg-chip lg-chipL'; b.textContent = p.right;
        b.dataset.k = p.left; colL.appendChild(b);
      });
    }
    function tapR(b) {
      if (b.classList.contains('lg-ok')) return;
      colR.querySelectorAll('.lg-chip').forEach(function (x) { x.classList.remove('lg-sel'); });
      b.classList.add('lg-sel'); sel = b;
    }
    function tapL(b) {
      if (b.classList.contains('lg-ok')) return;
      if (!sel) { b.classList.add('lg-sel2'); setTimeout(function () { b.classList.remove('lg-sel2'); }, 500); return; }
      if (sel.dataset.k === b.dataset.k) {
        sel.classList.add('lg-ok'); sel.classList.remove('lg-sel'); b.classList.add('lg-ok');
        draw(sel, b); sel = null; done++;
        if (done === pick.length) { body.querySelector('.lg-miss').textContent = 'خلصت! أخطاء: ' + miss; }
      } else { missUp(); b.classList.add('lg-bad'); sel.classList.add('lg-bad'); var s0 = sel;
        setTimeout(function () { b.classList.remove('lg-bad'); if (s0) s0.classList.remove('lg-bad'); }, 420); }
    }
    body.querySelector('.lg-cwrap').addEventListener('click', function (e) {
      var b = e.target.closest('.lg-chip'); if (!b) return;
      if (b.classList.contains('lg-chipR')) tapR(b); else tapL(b);
    });
    body.querySelector('.lg-again').onclick = function () { pick = shuffle(pick); build(); };
    build();
  }

  /* ---------- 5) حرّك الكلمات ---------- */
  function sentences() {
    var out = [];
    var L = window.LESSON_SRC || {};
    function clean(t) {
      return String(t).replace(/[«»"]/g, '').replace(/\s*ص\s*[٠-٩0-9\-–]+\s*\.?/g, ' ').replace(/\([^)]*\)/g, ' ').replace(/\.\.\.|…/g, ' ').trim();
    }
    function chunks(t) {
      var parts = clean(t).split(/[.!؟؛:]+|\s-\s|،\s(?=[^،]{25,})/);
      var res = [];
      parts.forEach(function (x) {
        var w = x.trim().split(/\s+/).filter(Boolean);
        if (w.length >= 4 && w.length <= 12) res.push(w.join(' '));
      });
      return res;
    }
    (L.questions || []).forEach(function (q) {
      if (q && q.why) chunks(q.why).forEach(function (c) { out.push(c); });
    });
    pairsData().forEach(function (p) {
      [p.left, p.right].forEach(function (t) {
        var w = String(t).replace(/[«»"]/g, '').replace(/\s*ص\s*[٠-٩0-9\-–]+\s*\.?/g, ' ').replace(/\([^)]*\)/g, ' ').trim().split(/\s+/).filter(Boolean);
        if (w.length >= 4 && w.length <= 12) out.push(w.join(' '));
      });
    });
    var seen = {}, uniq = [];
    out.forEach(function (t) { if (!seen[t]) { seen[t] = 1; uniq.push(t); } });
    return uniq;
  }

  function wordsGame() {
    var all = sentences();
    if (all.length < 3) { var m1 = modal('🔀 حرّك الكلمات', 'lg-words'); m1.body.innerHTML = '<p class="lg-note">لا توجد جمل كافية في هذا الدرس لهذه اللعبة.</p>'; return; }
    var pick = shuffle(all).slice(0, Math.min(8, all.length));
    var m = modal('🔀 حرّك الكلمات', 'lg-words');
    var body = m.body, idx = 0, cur = [], ans = [], right = 0;
    body.innerHTML = '<p class="lg-note">رتّب الكلمات لتكوين الجملة كما في الدرس.</p>' +
      '<div class="lg-wline"></div><div class="lg-pool"></div>' +
      '<div class="lg-gfoot"><span class="lg-prog"></span><button class="lg-b lg-check">تحقّق</button><button class="lg-b lg-again">إعادة</button></div>' +
      '<div class="lg-fb"></div>';
    var line = body.querySelector('.lg-wline'), pool = body.querySelector('.lg-pool'), fb = body.querySelector('.lg-fb');
    function load() {
      cur = []; ans = []; fb.textContent = ''; fb.className = 'lg-fb';
      body.querySelector('.lg-prog').textContent = 'الجملة ' + (idx + 1) + ' من ' + pick.length + ' · صح: ' + right;
      line.innerHTML = ''; pool.innerHTML = '';
      var words = pick[idx].split(/\s+/).filter(Boolean);
      var order = words.map(function (w, i) { return i; });
      shuffle(order).forEach(function (i) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'lg-chip'; b.textContent = words[i];
        b.dataset.i = i; pool.appendChild(b);
      });
    }
    function move(b, toLine) {
      if (toLine) { line.appendChild(b); b.classList.add('lg-online'); } else { pool.appendChild(b); b.classList.remove('lg-online'); }
    }
    pool.addEventListener('click', function (e) { var b = e.target.closest('.lg-chip'); if (b) move(b, true); });
    line.addEventListener('click', function (e) { var b = e.target.closest('.lg-chip'); if (b) move(b, false); });
    body.querySelector('.lg-check').onclick = function () {
      var words = pick[idx].split(/\s+/).filter(Boolean);
      var got = Array.prototype.map.call(line.children, function (b) { return b.textContent; });
      if (!got.length) { fb.textContent = 'رتّب الكلمات أولًا.'; fb.className = 'lg-fb lg-fb2'; return; }
      if (got.join(' ') === words.join(' ')) {
        right++; fb.textContent = '✅ إجابة صحيحة'; fb.className = 'lg-fb lg-fb1';
        setTimeout(function () { idx++; if (idx < pick.length) load(); else { fb.textContent = '🎉 خلصت! صح: ' + right + ' من ' + pick.length; fb.className = 'lg-fb lg-fb1'; } }, 700);
      } else { fb.textContent = '❌ رتّبها من جديد'; fb.className = 'lg-fb lg-fb2'; }
    };
    body.querySelector('.lg-again').onclick = function () { pick = shuffle(pick); idx = 0; right = 0; load(); };
    load();
  }

  function boot() {
    css(); pwa(); games();
    var tries = 0;
    (function tick() {
      hookStudents();
      if (!document.querySelector('.lg-pill')) { toolbar(); watch(); }
      if (++tries < 12 && !document.querySelector('.sg-add')) setTimeout(tick, 400);
    })();
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button');
      if (b && /إضافة/.test(b.textContent) && window.__lgRefreshRoster) setTimeout(window.__lgRefreshRoster, 60);
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
