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
    + '@media print{.lg-pill,.lg-wsbtn,.lg-ov{display:none!important}}';

  function css() { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }

  function boot() {
    css(); pwa();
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
