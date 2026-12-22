/* ===== عجلة اختيار الطالب =====
   الأساس: اختيار الفصل من كشوف LMS (classes.js) فتحمّل الأسماء كلها.
   مع حذف فردي محفوظ لكل فصل، وزرار استعادة.
   والبديل: إدخال الأسماء يدويًا. */
(function () {
  'use strict';

  var svg = document.getElementById('wheelSvg');
  if (!svg) return;

  var resEl = document.getElementById('wheelRes');
  var boxEl = document.getElementById('namesBox');
  var cntEl = document.getElementById('namesCount');
  var spinBtn = document.getElementById('spinBtn');
  var saveBtn = document.getElementById('saveNames');
  var clearBtn = document.getElementById('clearNames');
  var muteBtn = document.getElementById('wheelMute');
  var classSel = document.getElementById('classSel');
  var chipsEl = document.getElementById('namesChips');
  var classCount = document.getElementById('classCount');
  var restoreBtn = document.getElementById('restoreNames');

  var PALETTE = ['#ffd84d', '#ff8a1f', '#5bc0ff', '#ff5d8f', '#4ade80', '#a78bfa', '#22d3ee', '#fb923c', '#f472b6', '#34d399'];
  var R = 140, CX = 150, CY = 150;
  var names = [], rot = 0, spinning = false, lastIdx = -1;

  var ROSTER_KEY = 'lughati.roster.v1';
  var CLASS_KEY = 'lughati.wheel.class.v1';
  var DEL_PREFIX = 'lughati.wheel.del.v1.';

  var CLASSES = window.LUGHATI_CLASSES || {};

  function getClass() {
    try { return localStorage.getItem(CLASS_KEY) || ''; } catch (e) { return ''; }
  }
  function setClass(id) {
    try { localStorage.setItem(CLASS_KEY, id); } catch (e) {}
  }
  function deletedOf(id) {
    try {
      var v = JSON.parse(localStorage.getItem(DEL_PREFIX + id) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function setDeleted(id, list) {
    try { localStorage.setItem(DEL_PREFIX + id, JSON.stringify(list)); } catch (e) {}
  }
  function manualNames() {
    try {
      var v = JSON.parse(localStorage.getItem(ROSTER_KEY) || 'null');
      if (Array.isArray(v)) return v.filter(Boolean);
    } catch (e) {}
    try {
      var alt = JSON.parse(localStorage.getItem('imla-names') || 'null');
      if (Array.isArray(alt)) return alt.filter(Boolean);
    } catch (e) {}
    return [];
  }

  function currentNames() {
    var id = getClass();
    if (id && CLASSES[id]) {
      var del = deletedOf(id);
      return CLASSES[id].names.filter(function (n) { return del.indexOf(n) === -1; });
    }
    if (id === 'manual') return manualNames();
    return [];
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  function pt(deg, r) {
    var a = deg * Math.PI / 180;
    return (CX + r * Math.cos(a)).toFixed(2) + ' ' + (CY + r * Math.sin(a)).toFixed(2);
  }

  function draw() {
    var n = names.length;
    if (!n) {
      svg.innerHTML = '<circle cx="150" cy="150" r="140" fill="rgba(255,255,255,.08)" stroke="#ffd84d" stroke-width="4"/>' +
        '<text x="150" y="146" text-anchor="middle" fill="#ffe9a8" font-size="16" font-weight="900" font-family="Cairo,Tahoma,sans-serif">اختر الفصل من فوق</text>' +
        '<text x="150" y="172" text-anchor="middle" fill="#bfe0ff" font-size="12" font-family="Cairo,Tahoma,sans-serif">والأسماء هتنزل لوحدها</text>';
      spinBtn.disabled = true;
      return;
    }
    spinBtn.disabled = false;

    var step = 360 / n;
    var out = '';
    for (var i = 0; i < n; i++) {
      var a0 = -90 + i * step, a1 = a0 + step;
      out += '<path d="M' + CX + ' ' + CY + ' L' + pt(a0, R) + ' A' + R + ' ' + R + ' 0 ' + (step > 180 ? 1 : 0) + ' 1 ' + pt(a1, R) + ' Z" fill="' + PALETTE[i % PALETTE.length] + '" stroke="#fff" stroke-width="2"/>';
    }
    var font = n <= 6 ? 19 : n <= 10 ? 16 : n <= 15 ? 13 : n <= 22 ? 11 : 9;
    var maxChars = Math.max(4, Math.floor((R - 30) / (font * 0.56)));
    for (i = 0; i < n; i++) {
      var mid = -90 + (i + 0.5) * step;
      var label = names[i].length > maxChars ? names[i].slice(0, maxChars - 1) + '…' : names[i];
      out += '<g transform="rotate(' + mid.toFixed(2) + ' ' + CX + ' ' + CY + ')">' +
        '<text x="' + (CX + 26) + '" y="' + (CY + font * 0.36).toFixed(1) + '" text-anchor="start" font-size="' + font + '" font-weight="900" fill="#0a1f55" font-family="Cairo,Tahoma,sans-serif" direction="rtl">' + esc(label) + '</text></g>';
    }
    out += '<circle cx="150" cy="150" r="30" fill="#fff" stroke="#0a2a8a" stroke-width="4"/>' +
      '<text x="150" y="158" text-anchor="middle" font-size="22" font-weight="900" fill="#0a1f55" font-family="Cairo,Tahoma,sans-serif">★</text>';
    svg.innerHTML = '<g id="wheelSpin" style="transform-box:view-box;transform-origin:150px 150px;transform:rotate(' + rot + 'deg)">' + out + '</g>';
  }

  function renderChips() {
    if (!chipsEl) return;
    var id = getClass();
    if (!id || !CLASSES[id]) { chipsEl.innerHTML = ''; return; }
    var del = deletedOf(id);
    var total = CLASSES[id].names.length;
    chipsEl.innerHTML = names.map(function (n) {
      return '<span class="chip">' + esc(n) + '<button type="button" data-name="' + esc(n) + '" title="حذف من العجلة" aria-label="حذف ' + esc(n) + '">×</button></span>';
    }).join('');
    if (classCount) {
      classCount.textContent = CLASSES[id].label + ' — ' + names.length + ' طالبًا في العجلة' +
        (del.length ? ' (اتحذف ' + del.length + ' من ' + total + ')' : ' من ' + total);
    }
  }

  function refresh() {
    names = currentNames();
    if (cntEl) cntEl.textContent = names.length ? names.length + ' اسم' : 'مفيش أسماء';
    if (boxEl && document.activeElement !== boxEl && getClass() === 'manual') boxEl.value = names.join('\n');
    draw();
    renderChips();
  }

  function fillClassSelect() {
    if (!classSel) return;
    var html = '<option value="">— اختر الفصل —</option>';
    Object.keys(CLASSES).forEach(function (k) {
      html += '<option value="' + k + '">' + esc(CLASSES[k].label) + ' (' + CLASSES[k].names.length + ' طالبًا)</option>';
    });
    html += '<option value="manual">أسماء يدوية (اكتبها بنفسك)</option>';
    classSel.innerHTML = html;
    classSel.value = getClass() || '';
  }

  function spin() {
    if (spinning || !names.length) return;
    spinning = true;
    spinBtn.disabled = true;
    resEl.innerHTML = '';

    var n = names.length;
    var i = Math.floor(Math.random() * n);
    if (n > 1 && i === lastIdx) i = (i + 1) % n;
    lastIdx = i;

    var step = 360 / n;
    var mid = -90 + (i + 0.5) * step;
    var target = ((-90 - mid) % 360 + 360) % 360;
    var cur = ((rot % 360) + 360) % 360;
    var delta = ((target - cur) % 360 + 360) % 360;
    rot = rot + 5 * 360 + delta;

    var g = document.getElementById('wheelSpin');
    if (!g) { spinning = false; return; }
    g.style.transition = 'transform 4.2s cubic-bezier(.14,.85,.06,1)';
    g.style.transform = 'rotate(' + rot + 'deg)';

    var settled = false;
    function finishSpin() {
      if (settled) return;
      settled = true;
      spinning = false;
      spinBtn.disabled = false;
      resEl.innerHTML = '★ وقع الاختيار على: <b>' + esc(names[i]) + '</b>';
      resEl.style.animation = 'none';
      void resEl.offsetWidth;
      resEl.style.animation = 'pop .5s ease-out';
      if (window.IMLA_SND) window.IMLA_SND.praise();
    }
    g.addEventListener('transitionend', finishSpin, { once: true });
    setTimeout(finishSpin, 4600);
  }

  if (classSel) classSel.addEventListener('change', function () {
    setClass(classSel.value);
    lastIdx = -1;
    refresh();
    if (classSel.value && CLASSES[classSel.value]) {
      resEl.innerHTML = '✅ ' + CLASSES[classSel.value].label + ': ' + names.length + ' اسم جاهز';
    } else if (classSel.value === 'manual') {
      resEl.innerHTML = 'اكتب أسماءك تحت واضغط حفظ';
    } else {
      resEl.innerHTML = '';
    }
  });

  if (chipsEl) chipsEl.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-name]');
    if (!b) return;
    var id = getClass();
    if (!id || !CLASSES[id]) return;
    var nm = b.getAttribute('data-name');
    var del = deletedOf(id);
    if (del.indexOf(nm) === -1) del.push(nm);
    setDeleted(id, del);
    refresh();
    resEl.innerHTML = '🗑 اتشال: <b>' + esc(nm) + '</b> — الباقي ' + names.length;
  });

  if (restoreBtn) restoreBtn.addEventListener('click', function () {
    var id = getClass();
    if (!id || !CLASSES[id]) { resEl.innerHTML = 'اختر الفصل الأول'; return; }
    setDeleted(id, []);
    refresh();
    resEl.innerHTML = '↺ رجعت كل أسماء ' + CLASSES[id].label + ': ' + names.length;
  });

  if (spinBtn) spinBtn.addEventListener('click', spin);

  if (saveBtn) saveBtn.addEventListener('click', function () {
    var list = (boxEl.value || '').split(/[\n,،]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    try {
      localStorage.setItem(ROSTER_KEY, JSON.stringify(list));
      localStorage.setItem('imla-names', JSON.stringify(list));
    } catch (e) {}
    setClass('manual');
    if (classSel) classSel.value = 'manual';
    refresh();
    resEl.innerHTML = list.length ? '✅ اتحفظ ' + list.length + ' اسم' : 'مسحت الأسماء';
  });

  if (clearBtn) clearBtn.addEventListener('click', function () {
    if (boxEl) boxEl.value = '';
    try { localStorage.setItem(ROSTER_KEY, '[]'); localStorage.setItem('imla-names', '[]'); } catch (e) {}
    refresh();
    resEl.innerHTML = '';
  });

  if (muteBtn) {
    var setMuteLabel = function () {
      var m = window.IMLA_SND && window.IMLA_SND.isMuted();
      muteBtn.textContent = m ? '🔇 الصوت مقفول' : '🔊 الصوت';
    };
    setMuteLabel();
    muteBtn.addEventListener('click', function () {
      if (!window.IMLA_SND) return;
      window.IMLA_SND.setMuted(!window.IMLA_SND.isMuted());
      setMuteLabel();
    });
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' && document.activeElement !== boxEl) { ev.preventDefault(); spin(); }
  });

  fillClassSelect();
  refresh();
  var dw = document.getElementById('namesWrap');
  if (dw) dw.open = false;
})();
