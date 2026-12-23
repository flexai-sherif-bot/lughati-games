/* أدوات الفصل: عجلة أسماء + متابعة يومية + سجل + عرض للمشرف + تصدير
   تعمل على صفحة الدرس فقط، وتُحمَّل من assets/classes.js */
(function () {
  'use strict';
  if (window.__CLASS_TOOLS__) return; window.__CLASS_TOOLS__ = true;

  var CLASSES = window.LUGHATI_CLASSES || {};
  var DEL = 'lughati.ct.del.v1.', CLASSK = 'lughati.ct.class.v1', TRACK = 'lughati.ct.track.v1.', WHEEL = 'lughati.ct.wheel.v1.';
  var PAL = ['#ffd84d', '#ff8a1f', '#5bc0ff', '#ff5d8f', '#4ade80', '#a78bfa', '#22d3ee', '#fb923c'];
  var cur = '', names = [], rot = 0, spinning = false, last = -1;

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function todayAr() {
    var d = new Date();
    return d.toLocaleDateString('ar-SA-u-nu-latn', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }
  function ls(k, v) {
    try {
      if (v === undefined) { var r = localStorage.getItem(k); return r ? JSON.parse(r) : null; }
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function delOf(id) { var v = ls(DEL + id); return Array.isArray(v) ? v : []; }
  function setDel(id, v) { ls(DEL + id, v); }
  function trackOf(id, day) { var v = ls(TRACK + id + '.' + day); return v && typeof v === 'object' ? v : {}; }
  function setTrack(id, day, v) { ls(TRACK + id + '.' + day, v); }
  function rec(id, nm) {
    var t = trackOf(id, today());
    if (!t[nm]) t[nm] = { p: 0, hw: 0, abs: 0 };
    return t[nm];
  }
  function bump(id, nm, field, delta) {
    var t = trackOf(id, today());
    if (!t[nm]) t[nm] = { p: 0, hw: 0, abs: 0 };
    if (field === 'hw') t[nm].hw = t[nm].hw ? 0 : 1;
    else t[nm][field] = Math.max(0, (t[nm][field] || 0) + delta);
    setTrack(id, today(), t);
    renderChips(); if (openView) renderTable(openView);
  }
  function allNames() {
    if (!cur || !CLASSES[cur]) return [];
    var del = delOf(cur);
    return CLASSES[cur].names.filter(function (n) { return del.indexOf(n) === -1; });
  }
  function wheelOf(id) { var v = ls(WHEEL + id); return Array.isArray(v) ? v : []; }
  function setWheel(id, v) { ls(WHEEL + id, v); }
  function loadNames() {
    var all = allNames(), w = wheelOf(cur);
    return all.filter(function (n) { return w.indexOf(n) !== -1; });
  }
  function addToWheel(nm) {
    var w = wheelOf(cur); if (w.indexOf(nm) === -1) { w.push(nm); setWheel(cur, w); }
    refresh(); resEl.textContent = '✅ اتضاف للعجلة: ' + nm + ' (' + wheelOf(cur).length + ' في العجلة)';
  }
  function removeFromWheel(nm) {
    var w = wheelOf(cur).filter(function (x) { return x !== nm; }); setWheel(cur, w);
    refresh(); resEl.textContent = '↩ خرج من العجلة: ' + nm;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- CSS ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '#ctFab{position:fixed;bottom:14px;inset-inline-start:14px;z-index:60;background:linear-gradient(135deg,#ffd84d,#ff8a1f);color:#0a1f55;border:0;border-radius:999px;padding:12px 18px;font-family:Cairo,Tahoma,sans-serif;font-weight:900;font-size:16px;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}',
    '#ctWrap{position:fixed;inset:0;z-index:9500;background:rgba(3,15,58,.94);display:none;overflow:auto;padding:14px;font-family:Cairo,Tahoma,sans-serif;color:#fff}',
    '#ctWrap.on{display:block}',
    '.ct-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;margin-bottom:10px;position:sticky;top:0;background:rgba(3,15,58,.98);padding:8px 0;z-index:3}',
    '.ct-bar select,.ct-btn{font-family:inherit;font-weight:900;font-size:15px;border-radius:12px;padding:9px 14px;border:2px solid #ffd84d;background:#0d2f78;color:#fff;cursor:pointer}',
    '.ct-btn.gold{background:linear-gradient(135deg,#ffd84d,#ffb703);color:#0a1f55}',
    '.ct-btn.pink{background:#ff5d8f;border-color:#ff5d8f}',
    '.ct-stage{display:flex;flex-direction:column;align-items:center;gap:8px}',
    '#ctSvg{width:min(92vw,520px);height:min(92vw,520px)}',
    '#ctRes{font-size:22px;font-weight:900;color:#ffe9a8;min-height:30px;text-align:center}',
    '.ct-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}',
    '.ct-chip{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.1);border:2px solid rgba(255,216,77,.5);border-radius:14px;padding:6px 8px;font-weight:900;font-size:16px}',
    '.ct-chip b{font-size:19px;font-weight:900}',
    '.ct-mini{border:0;border-radius:10px;padding:5px 8px;font-family:inherit;font-weight:900;font-size:14px;cursor:pointer;background:#1f6feb;color:#fff}',
    '.ct-mini.hw{background:#4ade80;color:#053d1f}',
    '.ct-mini.hwon{background:#16a34a;color:#fff}',
    '.ct-mini.abs{background:#fb923c;color:#3b1a00}',
    '.ct-mini.x{background:#ff5d8f;color:#fff;border-radius:50%;width:28px;height:28px;padding:0}',
    '.ct-mini.pres{background:#22c55e;color:#052e16}',
    '.ct-mini.add{background:#ffd84d;color:#0a1f55}',
    '#ctRoster{background:#04123a;border:2px solid rgba(255,216,77,.35);border-radius:16px;padding:10px;margin-top:12px}',
    '#ctRoster h3{margin:2px 0 8px;font-size:17px;color:#ffe9a8}',
    '.ct-rrow{display:flex;align-items:center;gap:8px;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.12);padding:6px 2px;font-weight:900;font-size:16px;cursor:grab}',
    '.ct-rrow.in{opacity:.55}',
    '.ct-rlist{max-height:280px;overflow:auto}',
    '.ct-drop{border:3px dashed rgba(255,216,77,.6);border-radius:16px;padding:10px;text-align:center;color:#ffe9a8;font-weight:900;margin-top:8px}',
    '.ct-drop.hot{background:rgba(255,216,77,.15)}',
    '#ctTableHost{background:#04123a;border:2px solid rgba(255,216,77,.35);border-radius:16px;padding:10px}',
    '#ctTable{width:100%;border-collapse:collapse;margin-top:10px;font-size:16px;background:#04123a}',
    '#ctTable th,#ctTable td{border:1px solid rgba(255,255,255,.25);padding:7px 9px;text-align:center}',
    '#ctTable th{background:rgba(255,216,77,.18);font-weight:900}',
    '#ctTable tr:nth-child(even) td{background:rgba(255,255,255,.06)}',
    '#ctTable td{background:#04123a;color:#ffe9a8}',
    '#ctSup{position:fixed;inset:0;z-index:9600;background:#fff;color:#0a1f55;display:none;overflow:auto;padding:24px;font-family:Cairo,Tahoma,sans-serif}',
    '#ctSup.on{display:block}',
    '#ctSup h2{font-size:34px;margin:0 0 6px}',
    '#ctSup .meta{font-size:20px;margin-bottom:14px;color:#334155}',
    '#ctSup table{width:100%;border-collapse:collapse;font-size:24px}',
    '#ctSup th,#ctSup td{border:2px solid #0a2a8a;padding:10px 12px;text-align:center}',
    '#ctSup th{background:#0a2a8a;color:#fff}',
    '@media print{body>*{display:none!important}#ctSup{display:block!important;position:static}}'
  ].join('\n');
  document.head.appendChild(css);

  /* ---------- DOM ---------- */
  var fab = document.createElement('button');
  fab.id = 'ctFab'; fab.type = 'button'; fab.textContent = '🎡 العجلة والمتابعة';
  document.body.appendChild(fab);

  var wrap = document.createElement('div');
  wrap.id = 'ctWrap';
  wrap.innerHTML =
    '<div class="ct-bar">' +
      '<label style="font-weight:900;font-size:17px">الفصل:</label>' +
      '<select id="ctClass"></select>' +
      '<button class="ct-btn gold" id="ctSpin" type="button">دوّر العجلة</button>' +
      '<button class="ct-btn" id="ctReg" type="button">📋 سجل المتابعة</button>' +
      '<button class="ct-btn" id="ctRestore" type="button">↺ استعادة الأسماء</button>' +
      '<button class="ct-btn" id="ctClose" type="button">✕ إغلاق</button>' +
    '</div>' +
    '<div class="ct-stage"><svg id="ctSvg" viewBox="0 0 300 300"></svg><div id="ctRes"></div></div>' +
    '<div class="ct-drop" id="ctDrop">اسحب اسمًا من قائمة الفصل وأفلته هنا، أو اضغط «أضف» جنب الاسم</div>' +
    '<div class="ct-chips" id="ctChips"></div>' +
    '<div id="ctRoster"></div>' +
    '<div id="ctTableHost"></div>';
  document.body.appendChild(wrap);

  var sup = document.createElement('div');
  sup.id = 'ctSup';
  sup.innerHTML = '<div id="ctSupBody"></div>';
  document.body.appendChild(sup);

  var svg = wrap.querySelector('#ctSvg'), resEl = wrap.querySelector('#ctRes'),
      chipsEl = wrap.querySelector('#ctChips'), sel = wrap.querySelector('#ctClass'),
      host = wrap.querySelector('#ctTableHost'), rosterEl = wrap.querySelector('#ctRoster'),
      dropEl = wrap.querySelector('#ctDrop');

  var CX = 150, CY = 150, R = 140;
  function pt(d, r) { var a = d * Math.PI / 180; return (CX + r * Math.cos(a)).toFixed(2) + ' ' + (CY + r * Math.sin(a)).toFixed(2); }
  function drawWheel() {
    var n = names.length;
    if (!n) {
      svg.innerHTML = '<circle cx="150" cy="150" r="140" fill="rgba(255,255,255,.08)" stroke="#ffd84d" stroke-width="4"/>' +
        '<text x="150" y="150" text-anchor="middle" fill="#ffe9a8" font-size="16" font-weight="900" font-family="Cairo,Tahoma">اختر الفصل من فوق</text>';
      return;
    }
    var step = 360 / n, out = '';
    for (var i = 0; i < n; i++) {
      var a0 = -90 + i * step, a1 = a0 + step;
      out += '<path d="M' + CX + ' ' + CY + ' L' + pt(a0, R) + ' A' + R + ' ' + R + ' 0 ' + (step > 180 ? 1 : 0) + ' 1 ' + pt(a1, R) + ' Z" fill="' + PAL[i % PAL.length] + '" stroke="#fff" stroke-width="2"/>';
    }
    var font = n <= 8 ? 22 : n <= 14 ? 18 : 15;
    for (i = 0; i < n; i++) {
      var mid = -90 + (i + 0.5) * step;
      out += '<g transform="rotate(' + mid.toFixed(2) + ' ' + CX + ' ' + CY + ')"><text x="' + (CX + R * 0.62).toFixed(1) + '" y="' + (CY + font * 0.36).toFixed(1) + '" text-anchor="middle" font-size="' + font + '" font-weight="900" fill="#0a1f55" font-family="Cairo,Tahoma">' + (i + 1) + '</text></g>';
    }
    out += '<circle cx="150" cy="150" r="30" fill="#fff" stroke="#0a2a8a" stroke-width="4"/><text x="150" y="158" text-anchor="middle" font-size="22" font-weight="900" fill="#0a1f55" font-family="Cairo,Tahoma">★</text>';
    svg.innerHTML = '<g id="ctSpinG" style="transform-box:view-box;transform-origin:150px 150px;transform:rotate(' + rot + 'deg)">' + out + '</g>';
  }
  function renderChips() {
    if (!cur) { chipsEl.innerHTML = ''; return; }
    chipsEl.innerHTML = names.map(function (n) {
      var r = rec(cur, n);
      return '<span class="ct-chip"><b>' + esc(n) + '</b>' +
        '<button class="ct-mini" data-n="' + esc(n) + '" data-a="p" title="مشاركة +1">＋' + (r.p ? ' ' + r.p : '') + '</button>' +
        '<button class="ct-mini hw' + (r.hw ? ' hwon' : '') + '" data-n="' + esc(n) + '" data-a="hw" title="واجب">' + (r.hw ? 'واجب ✓' : 'واجب') + '</button>' +
        '<button class="ct-mini pres" data-n="' + esc(n) + '" data-a="att" title="حاضر">حاضر' + (r.att ? ' ' + r.att : '') + '</button>' +
        '<button class="ct-mini abs" data-n="' + esc(n) + '" data-a="abs" title="غياب">غياب' + (r.abs ? ' ' + r.abs : '') + '</button>' +
        '<button class="ct-mini x" data-n="' + esc(n) + '" data-a="del" title="حذف من العجلة">×</button></span>';
    }).join('');
  }
  function rowsOf() {
    return allNames().map(function (n) {
      var r = rec(cur, n);
      return { n: n, p: r.p || 0, hw: r.hw ? 1 : 0, abs: r.abs || 0, att: r.att || 0, tot: (r.p || 0) + (r.hw ? 1 : 0) };
    });
  }
  function renderRoster() {
    if (!cur) { rosterEl.innerHTML = ''; return; }
    var all = allNames(), w = wheelOf(cur);
    var rows = all.map(function (n) {
      var inW = w.indexOf(n) !== -1;
      return '<div class="ct-rrow' + (inW ? ' in' : '') + '" draggable="true" data-n="' + esc(n) + '">' +
        '<span>' + esc(n) + (inW ? ' ✓' : '') + '</span>' +
        '<span><button class="ct-mini add" data-n="' + esc(n) + '" data-a="add" type="button">' + (inW ? 'في العجلة' : 'أضف للعجلة') + '</button></span></div>';
    }).join('');
    rosterEl.innerHTML = '<h3>قائمة الفصل (' + all.length + ') — اسحب الاسم أو اضغط «أضف للعجلة»</h3>' +
      '<div class="ct-bar" style="justify-content:flex-start;margin-bottom:6px">' +
      '<button class="ct-btn" id="ctAddAll" type="button">أضف الكل للعجلة</button>' +
      '<button class="ct-btn" id="ctClearWheel" type="button">تفريغ العجلة</button></div>' +
      '<div class="ct-rlist">' + rows + '</div>';
    var ab = rosterEl.querySelector('#ctAddAll'), cb = rosterEl.querySelector('#ctClearWheel');
    if (ab) ab.onclick = function () { setWheel(cur, all.slice()); refresh(); resEl.textContent = '✅ كل الأسماء في العجلة: ' + all.length; };
    if (cb) cb.onclick = function () { setWheel(cur, []); refresh(); resEl.textContent = 'العجلة فاضية'; };
  }
  function renderTable(target) {
    var rows = rowsOf(), tot = { p: 0, hw: 0, abs: 0, t: 0 };
    var body = '<table id="ctTable"><thead><tr><th>#</th><th>الاسم</th><th>المشاركات</th><th>الواجب</th><th>حضور</th><th>غياب</th><th>المجموع</th></tr></thead><tbody>';
    rows.forEach(function (r, i) {
      tot.p += r.p; tot.hw += r.hw; tot.abs += r.abs; tot.t += r.tot;
      body += '<tr><td>' + (i + 1) + '</td><td style="text-align:right">' + esc(r.n) + '</td><td>' + r.p + '</td><td>' + (r.hw ? 'تم' : 'لم يتم') + '</td><td>' + (r.att || 0) + '</td><td>' + r.abs + '</td><td><b>' + r.tot + '</b></td></tr>';
    });
    body += '</tbody></table>';
    if (target === 'sup') {
      sup.querySelector('#ctSupBody').innerHTML = '<h2>' + esc(CLASSES[cur].label) + '</h2><div class="meta">' + todayAr() + ' — عدد الطلاب: ' + rows.length + '</div>' + body;
    } else {
      host.innerHTML = '<div class="ct-bar" style="justify-content:flex-end">' +
        '<button class="ct-btn" id="ctSupBtn" type="button">🖥 عرض للمشرف</button>' +
        '<button class="ct-btn" id="ctXls" type="button">⬇ Excel</button>' +
        '<button class="ct-btn" id="ctPdf" type="button">🖨 PDF</button>' +
        '<button class="ct-btn" id="ctImg" type="button">🖼 صورة</button></div>' + body;
      host.querySelector('#ctSupBtn').onclick = function () { renderTable('sup'); sup.classList.add('on'); };
      host.querySelector('#ctXls').onclick = exportCsv;
      host.querySelector('#ctPdf').onclick = function () { renderTable('sup'); sup.classList.add('on'); window.print(); };
      host.querySelector('#ctImg').onclick = exportPng;
    }
  }
  function exportCsv() {
    var rows = rowsOf();
    var lines = [['الاسم', 'المشاركات', 'الواجب', 'الغياب', 'المجموع'].join(',')];
    rows.forEach(function (r) { lines.push(['"' + r.n + '"', r.p, r.hw ? 'تم' : 'لم يتم', r.abs, r.tot].join(',')); });
    var blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    dl(blob, 'سجل-' + CLASSES[cur].label + '-' + today() + '.csv');
  }
  function exportPng() {
    var rows = rowsOf();
    var w = 900, rowH = 46, h = 150 + rows.length * rowH;
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#0a2a8a'; x.fillRect(0, 0, w, 90);
    x.fillStyle = '#fff'; x.font = 'bold 34px Cairo,Tahoma'; x.textAlign = 'center';
    x.fillText(CLASSES[cur].label, w / 2, 46);
    x.font = '20px Cairo,Tahoma'; x.fillText(todayAr(), w / 2, 76);
    x.fillStyle = '#0a1f55'; x.font = 'bold 20px Cairo,Tahoma'; x.textAlign = 'right';
    var cols = [70, 360, 520, 660, 800];
    ['الاسم', 'مشاركات', 'واجب', 'غياب', 'المجموع'].forEach(function (t, i) { x.fillText(t, cols[i], 125); });
    rows.forEach(function (r, i) {
      var y = 150 + i * rowH + 20;
      x.fillStyle = i % 2 ? '#f1f5f9' : '#fff'; x.fillRect(20, y - 28, w - 40, rowH);
      x.fillStyle = '#0a1f55'; x.font = '20px Cairo,Tahoma';
      x.fillText(r.n, cols[0], y); x.fillText(String(r.p), cols[1], y);
      x.fillText(r.hw ? 'تم' : '—', cols[2], y); x.fillText(String(r.abs), cols[3], y);
      x.font = 'bold 20px Cairo,Tahoma'; x.fillText(String(r.tot), cols[4], y);
    });
    c.toBlob(function (b) { dl(b, 'سجل-' + CLASSES[cur].label + '-' + today() + '.png'); });
  }
  function dl(blob, name) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function refresh() {
    names = loadNames(); last = -1;
    drawWheel(); renderChips(); renderRoster();
    if (host.innerHTML) renderTable('main');
  }
  function spin() {
    if (spinning || !names.length) return;
    spinning = true;
    var n = names.length, i = Math.floor(Math.random() * n);
    if (n > 1 && i === last) i = (i + 1) % n;
    last = i;
    var step = 360 / n, mid = -90 + (i + 0.5) * step;
    var target = ((-90 - mid) % 360 + 360) % 360, curr = ((rot % 360) + 360) % 360;
    rot += 5 * 360 + (((target - curr) % 360 + 360) % 360);
    var g = svg.querySelector('#ctSpinG');
    if (g) { g.style.transition = 'transform 3.6s cubic-bezier(.14,.85,.06,1)'; g.style.transform = 'rotate(' + rot + 'deg)'; }
    setTimeout(function () {
      spinning = false;
      resEl.innerHTML = '★ ' + esc(names[i]) + ' <small style="font-size:.6em;opacity:.75">(رقم ' + (i+1) + ')</small>';
      if (window.IMLA_SND) window.IMLA_SND.praise();
      try {
        var q = JSON.parse(localStorage.getItem('lughati:points') || '[]');
        q.push({ name: names[i], classId: cur, kind: 'participation', ts: Date.now() });
        if (q.length > 400) q = q.slice(-400);
        localStorage.setItem('lughati:points', JSON.stringify(q));
      } catch (e) {}
    }, 3700);
  }

  sel.innerHTML = '<option value="">— اختر الفصل —</option>' + Object.keys(CLASSES).map(function (k) {
    return '<option value="' + k + '">' + esc(CLASSES[k].label) + ' (' + CLASSES[k].names.length + ' طالبًا)</option>';
  }).join('');
  var saved = ls(CLASSK); if (saved && CLASSES[saved]) { cur = saved; sel.value = saved; names = loadNames(); }
  drawWheel(); renderChips();

  sel.onchange = function () {
    cur = sel.value; ls(CLASSK, cur); refresh();
    resEl.textContent = cur ? '✅ ' + CLASSES[cur].label + ': ' + names.length + ' اسم جاهز' : '';
    if (!cur) host.innerHTML = '';
  };
  fab.onclick = function () { wrap.classList.add('on'); wrap.scrollTop = 0; refresh(); };
  wrap.querySelector('#ctClose').onclick = function () { wrap.classList.remove('on'); };
  wrap.querySelector('#ctSpin').onclick = spin;
  wrap.querySelector('#ctReg').onclick = function () {
    if (!cur) { resEl.textContent = 'اختر الفصل الأول'; return; }
    renderTable('main'); host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  wrap.querySelector('#ctRestore').onclick = function () {
    if (!cur) return; setDel(cur, []); setWheel(cur, allNames().slice()); refresh();
    resEl.textContent = '↺ رجعت كل الأسماء للعجلة: ' + names.length;
  };
  chipsEl.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-n]'); if (!b || !cur) return;
    var nm = b.getAttribute('data-n'), a = b.getAttribute('data-a');
    if (a === 'del') { removeFromWheel(nm); return; }
    if (a === 'add') { addToWheel(nm); return; }
    if (a === 'hw') bump(cur, nm, 'hw', 0);
    else if (a === 'att') { bump(cur, nm, 'att', 1); resEl.textContent = '✅ حاضر: ' + nm; }
    else if (a === 'abs') { bump(cur, nm, 'abs', 1); resEl.textContent = '⚠ غياب: ' + nm; }
    else bump(cur, nm, a, 1);
  });
  rosterEl.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-a="add"]'); if (!b || !cur) return;
    addToWheel(b.getAttribute('data-n'));
  });
  var dragName = '';
  rosterEl.addEventListener('dragstart', function (ev) {
    var row = ev.target.closest('.ct-rrow'); if (!row) return;
    dragName = row.getAttribute('data-n');
    try { ev.dataTransfer.setData('text/plain', dragName); ev.dataTransfer.effectAllowed = 'copy'; } catch (e) {}
  });
  dropEl.addEventListener('dragover', function (ev) { ev.preventDefault(); dropEl.classList.add('hot'); });
  dropEl.addEventListener('dragleave', function () { dropEl.classList.remove('hot'); });
  dropEl.addEventListener('drop', function (ev) {
    ev.preventDefault(); dropEl.classList.remove('hot');
    var nm = ''; try { nm = ev.dataTransfer.getData('text/plain'); } catch (e) {}
    nm = nm || dragName;
    if (nm && cur) addToWheel(nm);
  });
  sup.addEventListener('click', function (ev) {
    if (ev.target === sup) sup.classList.remove('on');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { sup.classList.remove('on'); wrap.classList.remove('on'); } });
})();
