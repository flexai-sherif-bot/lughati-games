/* ===== عجلة اختيار الطالب =====
   بتقرا نفس أسماء الحصة المحفوظة في الموقع (lughati.roster.v1 — نفس مفتاح extras.js
   اللي بيغذّي زر «الأسماء» في صفحات الألعاب)، فالأستاذ بيكتب الأسماء مرة واحدة بس.
   ولو المفتاح ده فاضي، بترجع للمفاتيح القديمة (imla-names ثم sg-students). */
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

  var PALETTE = ['#ffd84d', '#ff8a1f', '#5bc0ff', '#ff5d8f', '#4ade80', '#a78bfa', '#22d3ee', '#fb923c', '#f472b6', '#34d399'];
  var R = 140, CX = 150, CY = 150;
  var names = [], rot = 0, spinning = false, lastIdx = -1;

  var RKEY = 'lughati.roster.v1';   /* مفتاح أسماء الحصة المشترك في الموقع */

  function load() {
    try {
      var shared = JSON.parse(localStorage.getItem(RKEY) || '[]');
      if (Array.isArray(shared)) {
        var a = shared.map(function (x) { return typeof x === 'string' ? x : (x && x.name) || ''; }).filter(Boolean);
        if (a.length) return a;
      }
    } catch (e) {}
    try {
      var mine = JSON.parse(localStorage.getItem('imla-names') || 'null');
      if (Array.isArray(mine) && mine.length) return mine.filter(Boolean);
    } catch (e) {}
    try {
      var sg = JSON.parse(localStorage.getItem('sg-students') || '[]');
      if (Array.isArray(sg)) {
        return sg.map(function (x) { return typeof x === 'string' ? x : (x && x.name) || ''; }).filter(Boolean);
      }
    } catch (e) {}
    return [];
  }

  function save(list) {
    names = list.slice(0, 60);
    try { localStorage.setItem(RKEY, JSON.stringify(names)); } catch (e) {}
    try { localStorage.setItem('imla-names', JSON.stringify(names)); } catch (e) {}
    draw();
    updateCount();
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
        '<text x="150" y="146" text-anchor="middle" fill="#ffe9a8" font-size="17" font-weight="900" font-family="Cairo,Tahoma,sans-serif">ضيف أسماء الطلاب</text>' +
        '<text x="150" y="172" text-anchor="middle" fill="#bfe0ff" font-size="12" font-family="Cairo,Tahoma,sans-serif">من الخانة اللي تحت</text>';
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

  function updateCount() {
    if (!cntEl) return;
    cntEl.textContent = names.length ? names.length + ' اسم' : 'مفيش أسماء محفوظة';
    if (boxEl && document.activeElement !== boxEl) boxEl.value = names.join('\n');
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

  if (spinBtn) spinBtn.addEventListener('click', spin);

  if (saveBtn) saveBtn.addEventListener('click', function () {
    var list = (boxEl.value || '').split(/[\n,،]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    save(list);
    resEl.innerHTML = list.length ? '✅ اتحفظ ' + list.length + ' اسم' : 'مسحت الأسماء';
  });

  if (clearBtn) clearBtn.addEventListener('click', function () {
    if (boxEl) boxEl.value = '';
    save([]);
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

  names = load();
  draw();
  updateCount();
  var dw = document.getElementById('namesWrap');
  if (dw && names.length) dw.open = false;
})();
