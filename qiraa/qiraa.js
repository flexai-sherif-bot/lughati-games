/* ===== منطق رُكْنِ التَّدْرِيبِ عَلَى القِرَاءَةِ =====
   يشمل: أصوات التشجيع (نفس ملفات الموقع)، عجلة اختيار الطالب (تقرأ أسماء الطلاب المحفوظة
   في الموقع)، عرض القطع، وأسئلة الفهم. لا يحتاج أي مكتبات خارجية. */
(function () {
  'use strict';
  var SND = '/lughati-games/sounds/';
  var PRAISE = ['cheer.mp3', 'extra03.mp3', 'extra04.mp3', 'extra05.mp3', 'extra06.mp3', 'extra07.mp3',
    'extra08.mp3', 'extra09.mp3', 'extra10.mp3', 'extra11.mp3', 'extra12.mp3', 'extra13.mp3',
    'extra14.mp3', 'extra15.mp3', 'extra16.mp3', 'extra17.mp3', 'extra18.mp3', 'extra19.mp3',
    'extra20.mp3', 'extra21.mp3', 'extra22.mp3', 'extra23.mp3', 'extra24.mp3', 'extra25.mp3', 'extra26.mp3'];

  /* ---------- أدوات ---------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function arNum(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------- الصوت: نفس ملفات الموقع (تُخدَم مفكوكة التشفير عبر service worker) ---------- */
  var actx = null;
  function audioCtx() {
    try {
      if (!actx) { var C = window.AudioContext || window.webkitAudioContext; if (C) actx = new C(); }
      if (actx && actx.state !== 'running') actx.resume();
    } catch (e) { actx = null; }
    return actx;
  }
  function beep(kind) {
    var c = audioCtx(); if (!c) return;
    var seq = kind === 'sad' ? [392, 311, 262] : [523, 659, 784, 1046];
    var t = 0.14;
    seq.forEach(function (f, i) {
      var o = c.createOscillator(), g = c.createGain(), at = c.currentTime + i * t;
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(0.3, at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, at + t + 0.15);
      o.connect(g); g.connect(c.destination); o.start(at); o.stop(at + t + 0.2);
    });
  }
  var lastPlayed = null;
  function play(file, kind) {
    try {
      if (lastPlayed) { try { lastPlayed.pause(); } catch (e) {} }
      var a = new Audio(SND + file);
      lastPlayed = a;
      a.preload = 'auto'; a.volume = 1;
      var p = a.play();
      if (p && p.catch) p.catch(function () { beep(kind); });
      a.onerror = function () { beep(kind); };
    } catch (e) { beep(kind); }
  }
  function playPraise() { play(PRAISE[Math.floor(Math.random() * PRAISE.length)], 'good'); }
  function playSad() { play('sad.mp3', 'sad'); }
  function playSadAlt() { play('sad-alt.wav', 'sad'); }

  /* ---------- أسماء الطلاب: نفس مفتاح الموقع (extras.js) ---------- */
  var RKEY = 'lughati.roster.v1';
  function getRoster() {
    try { var a = JSON.parse(localStorage.getItem(RKEY) || '[]'); return Array.isArray(a) ? a.filter(Boolean) : []; }
    catch (e) { return []; }
  }
  function setRoster(a) { try { localStorage.setItem(RKEY, JSON.stringify(a)); } catch (e) {} }

  /* ---------- عجلة اختيار الطالب ---------- */
  var WCOLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#6366f1', '#f97316', '#06b6d4'];
  function Wheel(host, opts) {
    opts = opts || {};
    var names = getRoster().slice();
    var pool = names.slice();
    var rotation = 0, spinning = false;
    var wrap = el('div', 'qi-wheel-card');
    host.appendChild(wrap);
    var isOverlay = !!opts.overlay;
    wrap.innerHTML =
      (isOverlay ? '<button class="qi-x" title="إغلاق">×</button>' : '') +
      '<h2> عَجَلَةُ اخْتِيَارِ الطَّالِبِ</h2>' +
      '<div class="qi-wheel-stage"><div class="qi-ptr"></div></div>' +
      '<div class="qi-wheel-res" id="qwRes">اضْغَطْ «دَوِّرْ» لِيَخْتَارَ اللهُ طَالِبًا</div>' +
      '<div class="qi-wheel-tools">' +
      '<button class="qi-btn gold" id="qwSpin">دَوِّرْ</button>' +
      '<button class="qi-btn" id="qwReset">إِعَادَةُ الكُلِّ</button>' +
      '<label class="qi-chip" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer">' +
      '<input type="checkbox" id="qwNoRepeat" checked> لَا تُكَرِّرِ الاِسْمَ</label>' +
      '</div>' +
      '<div class="qi-names" id="qwNames"></div>' +
      '<div class="qi-addrow"><input id="qwNew" placeholder="أَضِفْ اسْمَ طَالِبٍ…"><button class="qi-btn" id="qwAdd">إِضَافَةٌ</button></div>' +
      '<p class="qi-empty" id="qwEmpty" style="display:none">لَا تُوجَدُ أَسْمَاءٌ بَعْدُ. اكْتُبْ اسْمَ الطَّالِبِ فِي الخَانَةِ ثُمَّ اضْغَطْ «إِضَافَةٌ».<br>الأَسْمَاءُ تُحْفَظُ فِي هَذَا الجِهَازِ وَتَظْهَرُ أَيْضًا فِي صَفَحَاتِ الحُضُورِ وَالأَلْعَابِ.</p>';

    var stage = wrap.querySelector('.qi-wheel-stage');
    var res = wrap.querySelector('#qwRes');
    var namesBox = wrap.querySelector('#qwNames');
    var svg = null, rotG = null;

    function draw() {
      var n = Math.max(pool.length, 1);
      var seg = 360 / n, r = 175, cx = 200, cy = 200;
      var parts = ['<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'];
      parts.push('<circle cx="200" cy="200" r="190" fill="#0b1a44" stroke="#ffd84d" stroke-width="4"/>');
      parts.push('<g id="qwRot">');
      for (var i = 0; i < n; i++) {
        var a0 = -90 + i * seg, a1 = a0 + seg;
        var rad = Math.PI / 180;
        var x0 = cx + r * Math.cos(a0 * rad), y0 = cy + r * Math.sin(a0 * rad);
        var x1 = cx + r * Math.cos(a1 * rad), y1 = cy + r * Math.sin(a1 * rad);
        var large = seg > 180 ? 1 : 0;
        if (pool.length === 0) {
          parts.push('<circle cx="200" cy="200" r="' + r + '" fill="#12275c"/>');
          break;
        }
        parts.push('<path d="M' + cx + ' ' + cy + ' L' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
          ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z" fill="' +
          WCOLORS[i % WCOLORS.length] + '" stroke="#071233" stroke-width="2" opacity=".95"/>');
        var mid = a0 + seg / 2;
        var fs = n > 14 ? 13 : n > 9 ? 15 : n > 6 ? 18 : 20;
        var norm = ((mid % 360) + 360) % 360;
        var txt = '<text y="6" text-anchor="middle" font-family="Cairo,Tahoma,sans-serif" font-weight="900" ' +
          'font-size="' + fs + '" fill="#08122b" style="paint-order:stroke" stroke="#ffffff" stroke-width="2.5" stroke-opacity=".6">' +
          esc(pool[i]) + '</text>';
        if (norm > 90 && norm < 270) {
          parts.push('<g transform="rotate(' + mid.toFixed(2) + ' 200 200)">' +
            '<g transform="translate(' + (cx + 100) + ' ' + cy + ') rotate(180)">' + txt + '</g></g>');
        } else {
          parts.push('<g transform="rotate(' + mid.toFixed(2) + ' 200 200)">' +
            '<g transform="translate(' + (cx + 100) + ' ' + cy + ')">' + txt + '</g></g>');
        }
      }
      parts.push('</g>');
      parts.push('<circle cx="200" cy="200" r="30" fill="#ffd84d" stroke="#7c2d12" stroke-width="3"/>');
      parts.push('<circle cx="200" cy="208" r="10" fill="none" stroke="#7c2d12" stroke-width="2"/><circle cx="200" cy="208" r="4" fill="#7c2d12"/>');
      parts.push('</svg>');
      var old = stage.querySelector('svg');
      if (old) old.remove();
      stage.insertAdjacentHTML('beforeend', parts.join(''));
      svg = stage.querySelector('svg');
      rotG = svg.querySelector('#qwRot');
      if (rotG) rotG.style.transform = 'rotate(' + rotation + 'deg)';
      if (rotG) { rotG.style.transformOrigin = '200px 200px'; rotG.style.transition = 'transform 4.2s cubic-bezier(.16,.84,.12,1)'; }
    }

    function drawNames() {
      namesBox.innerHTML = '';
      var all = getRoster();
      if (!all.length) { namesBox.innerHTML = '<span class="qi-chip">لا أسماء محفوظة</span>'; return; }
      all.forEach(function (nm) {
        var s = el('span', 'qi-name');
        s.innerHTML = esc(nm) + '<button title="حذف">×</button>';
        s.querySelector('button').onclick = function () {
          var a = getRoster().filter(function (x) { return x !== nm; });
          setRoster(a); pool = pool.filter(function (x) { return x !== nm; }); names = a.slice();
          drawNames(); draw(); updateEmpty();
        };
        namesBox.appendChild(s);
      });
    }

    function updateEmpty() {
      var empty = wrap.querySelector('#qwEmpty');
      empty.style.display = getRoster().length ? 'none' : 'block';
    }

    var lastWin = null;
    function spin() {
      if (spinning) return;
      if (wrap.querySelector('#qwNoRepeat').checked && lastWin) {
        var rest = pool.filter(function (x) { return x !== lastWin; });
        if (rest.length) { pool = rest; draw(); }
      }
      if (!pool.length) { res.innerHTML = 'أَضِفْ أَسْمَاءَ أَوَّلًا.'; return; }
      spinning = true;
      var n = pool.length, seg = 360 / n;
      var idx = Math.floor(Math.random() * n);
      var center = -90 + idx * seg + seg / 2;
      var target = ((-90 - center) % 360 + 360) % 360;
      var cur = ((rotation % 360) + 360) % 360;
      var delta = (target - cur + 360) % 360;
      rotation += 360 * 5 + delta;
      res.innerHTML = '… تَدُورُ العَجَلَةُ …';
      if (rotG) rotG.style.transform = 'rotate(' + rotation + 'deg)';
      setTimeout(function () {
        spinning = false;
        var win = pool[idx];
        lastWin = win;
        res.innerHTML = ' وَقَعَ الاِخْتِيَارُ عَلَى: <b>' + esc(win) + '</b>';
        playPraise();
      }, 4300);
    }

    wrap.querySelector('#qwSpin').onclick = spin;
    wrap.querySelector('#qwReset').onclick = function () {
      pool = getRoster().slice(); lastWin = null; draw(); res.innerHTML = 'تَمَّتْ إِعَادَةُ كُلِّ الأَسْمَاءِ.';
    };
    wrap.querySelector('#qwAdd').onclick = addName;
    wrap.querySelector('#qwNew').onkeydown = function (e) { if (e.key === 'Enter') addName(); };
    function addName() {
      var inp = wrap.querySelector('#qwNew');
      var v = (inp.value || '').trim();
      if (!v) return;
      var a = getRoster();
      if (a.indexOf(v) < 0) a.push(v);
      setRoster(a);
      if (pool.indexOf(v) < 0) pool.push(v);
      inp.value = '';
      drawNames(); draw(); updateEmpty();
    }
    if (isOverlay) {
      wrap.querySelector('.qi-x').onclick = function () { opts.onClose && opts.onClose(); };
    }
    drawNames(); draw(); updateEmpty();
    return { spin: spin };
  }

  function openWheelOverlay() {
    var ov = el('div', 'qi-wheel-ov');
    document.body.appendChild(ov);
    function close() { ov.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    new Wheel(ov, { overlay: true, onClose: close });
    audioCtx();
  }

var QGRADE = { 1: 'الأَوَّلُ الابْتِدَائِيُّ', 2: 'الثَّانِي الابْتِدَائِيُّ', 3: 'الثَّالِثُ الابْتِدَائِيُّ', 4: 'الرَّابِعُ الابْتِدَائِيُّ', 5: 'الخَامِسُ الابْتِدَائِيُّ', 6: 'السَّادِسُ الابْتِدَائِيُّ' };
  /* ---------- صفحة الركن (الفهرس) ---------- */
  /* ترتيب الجلسة: يتخلط مرة واحدة في الجلسة، والترقيم يتسلسل ١ ٢ ٣ عليه */
  function sessionOrder(grade) {
    var key = 'qiraa.order.' + grade;
    var all = window.QIRAA_DATA.filter(function (p) { return p.grade === grade; }).map(function (p) { return p.id; });
    var ids = null;
    try { ids = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (e) { ids = null; }
    var ok = ids && ids.length === all.length && all.every(function (id) { return ids.indexOf(id) >= 0; });
    if (!ok) {
      ids = all.slice();
      for (var i = ids.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp; }
      try { sessionStorage.setItem(key, JSON.stringify(ids)); } catch (e) {}
    }
    return ids;
  }

  function initIndex() {
    var grid = document.getElementById('qiGrid');
    var tabs = document.getElementById('qiTabs');
    if (!grid || !window.QIRAA_DATA) return;
    var data = window.QIRAA_DATA;
    var grades = [1, 2, 3, 4, 5, 6].filter(function (g) { return data.some(function (p) { return p.grade === g; }); });
    var cur = grades[0];
    grades.forEach(function (g) {
      var b = el('button', 'qi-tab' + (g === cur ? ' on' : ''));
      var list = data.filter(function (p) { return p.grade === g; });
      b.innerHTML = QGRADE[g] +
        ' <span class="qi-cnt">(' + arNum(list.length) + ' قِطْعَة)</span>';
      b.onclick = function () {
        cur = g;
        [].forEach.call(tabs.children, function (c) { c.classList.remove('on'); });
        b.classList.add('on');
        paint();
      };
      tabs.appendChild(b);
    });
    function paint() {
      grid.innerHTML = '';
      var byId = {};
      data.forEach(function (x) { byId[x.id] = x; });
      sessionOrder(cur).map(function (id) { return byId[id]; }).forEach(function (p, pos) {
        var a = el('a', 'qi-card');
        a.href = 'read.html?p=' + encodeURIComponent(p.id);
        a.style.setProperty('--c1', p.color);
        a.innerHTML =
          '<span class="qi-num">' + arNum(pos + 1) + '</span>' +
          '<div class="qi-thumb">' + window.qiraaSceneSVG(p.scene, '', 'card') + '</div>' +
          '<h3 class="qi-ctitle">' + esc(p.title) + '</h3>' +
          '<div class="qi-chips"><span class="qi-chip">' + esc(p.topic) + '</span>' +
          '<span class="qi-chip dots">' + arNum(p.words) + ' كَلِمَة</span>' +
          '<span class="qi-chip">' + arNum(p.q.length) + ' أَسْئِلَة</span></div>' +
          '<span class="qi-go">اقْرَأْ ←</span>';
        grid.appendChild(a);
      });
    }
    paint();
  }

  /* ---------- صفحة القراءة ---------- */
  function initRead() {
    var paper = document.getElementById('qiPaper');
    if (!paper || !window.QIRAA_DATA) return;
    var data = window.QIRAA_DATA;
    var id = (new URLSearchParams(location.search)).get('p') || data[0].id;
    var p = data.filter(function (x) { return x.id === id; })[0] || data[0];
    var ids = sessionOrder(p.grade);
    var list = data.filter(function (x) { return x.grade === p.grade; });
    var pos = ids.indexOf(p.id);
    if (pos < 0) pos = 0;

    document.title = p.title + ' — التَّدْرِيبُ عَلَى القِرَاءَةِ';
    var chip = document.getElementById('qiChip');
    if (chip) chip.innerHTML = QGRADE[p.grade] +
      ' · قِطْعَةٌ ' + arNum(pos + 1) + ' مِنْ ' + arNum(list.length);

    paper.style.setProperty('--c1', p.color);
    var qsHtml = '';
    var shuffled = [];
    p.q.forEach(function (q, qi) {
      var order = q.o.map(function (t, i) { return { t: t, ok: i === q.a }; });
      for (var k = order.length - 1; k > 0; k--) {
        var j = Math.floor(Math.random() * (k + 1));
        var tmp = order[k]; order[k] = order[j]; order[j] = tmp;
      }
      var ans = 0;
      order.forEach(function (o, i) { if (o.ok) ans = i; });
      shuffled[qi] = { order: order, ans: ans };
      var opts = order.map(function (o, oi) {
        return '<button type="button" class="qi-opt" data-q="' + qi + '" data-o="' + oi + '">' + esc(o.t) + '</button>';
      }).join('');
      qsHtml += '<div class="qi-q" data-q="' + qi + '">' +
        '<div class="qi-qhead"><span class="qi-qlead"><b class="qi-qn">' + arNum(qi + 1) + '</b></span>' +
        '<button type="button" class="qi-show" data-q="' + qi + '">إِظْهَارُ الإِجَابَةِ</button></div>' +
        '<p class="qi-qtext">' + esc(q.q) + '</p>' +
        '<div class="qi-opts">' + opts + '</div><p class="qi-fb"></p></div>';
    });

    paper.innerHTML =
      '<div class="qi-phead">' +
      '<div class="qi-pthumb">' + window.qiraaSceneSVG(p.scene, '', 'hero') + '</div>' +
      '<div class="qi-phead-txt"><h1 class="qi-ptitle">' + esc(p.title) + '</h1>' +
      '<div class="qi-pmeta"><span>' + esc(p.topic) + '</span><span>' + arNum(p.words) + ' كَلِمَة</span>' +
      '<span>مُشَكَّلَةٌ كَامِلَةً</span></div>' +
      '</div></div>' +
      '<div class="qi-pbody">' + p.paras.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
      '<p class="qi-hint">اِقْرَأِ القِطْعَةَ مَرَّتَيْنِ بِصَوْتٍ مُرْتَفِعٍ، ثُمَّ أَجِبْ عَنِ الأَسْئِلَةِ.</p>' +
      '<div class="qi-sep"></div>' +
      '<h2 class="qi-qtext" style="font-size:clamp(18px,2.6vw,22px)">اِخْتَبِرْ فَهْمَكَ </h2>' +
      '<div class="qi-qs">' + qsHtml + '</div>' +
      '<div class="qi-dots" id="qiDots"></div>' +
      '<div id="qiDone"></div>' +
      '<div class="qi-nav">' +
      '<a class="qi-btn" id="qiPrev" href="#">→ القِطْعَةُ السَّابِقَةُ</a>' +
      '<a class="qi-btn gold" href="index.html"> كُلُّ القِطَعِ</a>' +
      '<a class="qi-btn" id="qiNext" href="#">القِطْعَةُ التَّالِيَةُ ←</a>' +
      '</div>';

    var prev = document.getElementById('qiPrev'), next = document.getElementById('qiNext');
    if (pos > 0) prev.href = 'read.html?p=' + encodeURIComponent(list[pos - 1].id);
    else { prev.style.opacity = '.45'; prev.style.pointerEvents = 'none'; }
    if (pos < list.length - 1) next.href = 'read.html?p=' + encodeURIComponent(list[pos + 1].id);
    else { next.style.opacity = '.45'; next.style.pointerEvents = 'none'; }

    /* النقاط والنتيجة */
    var dots = document.getElementById('qiDots');
    dots.setAttribute('dir', 'rtl');
    dots.innerHTML = '<b>٠ مِنْ ' + arNum(p.q.length) + '</b>' +
      p.q.map(function (q, i) { return '<i>' + arNum(i + 1) + '</i>'; }).join('');
    var answered = 0, firstTry = 0, revealed = 0, tries = {}, state = {};

    paper.querySelectorAll('.qi-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        audioCtx();
        var qi = +btn.dataset.q, oi = +btn.dataset.o, q = p.q[qi];
        var sh = shuffled[qi];
        var box = paper.querySelector('.qi-q[data-q="' + qi + '"]');
        var fb = box.querySelector('.qi-fb');
        if (box.classList.contains('done')) return;
        tries[qi] = (tries[qi] || 0) + 1;
        if (oi === sh.ans) {
          btn.classList.add('ok');
          box.classList.add('done');
          [].forEach.call(box.querySelectorAll('.qi-opt'), function (b) { b.disabled = true; });
          fb.classList.remove('bad');
          fb.textContent = tries[qi] === 1 ? 'أَحْسَنْتَ! إِجَابَةٌ صَحِيحَةٌ ' : 'أَحْسَنْتَ! وَصَلْتَ إِلَى الإِجَابَةِ الصَّحِيحَةِ ';
          playPraise();
          var sb1 = box.querySelector('.qi-show'); if (sb1) sb1.disabled = true;
          answered++; if (tries[qi] === 1) firstTry++;
          state[qi] = tries[qi] === 1 ? 'ok' : 'after';
          tick();
        } else if (tries[qi] === 1) {
          btn.classList.add('bad'); btn.disabled = true;
          fb.classList.add('bad');
          fb.textContent = 'لَيْسَتْ هَذِهِ الإِجَابَةَ. حَاوِلْ مَرَّةً أُخْرَى، أَنْتَ تَقْدِرُ ';
          playSad();
        } else {
          btn.classList.add('bad'); btn.disabled = true;
          box.classList.add('done');
          var correct = box.querySelector('.qi-opt[data-o="' + sh.ans + '"]');
          correct.classList.add('reveal');
          [].forEach.call(box.querySelectorAll('.qi-opt'), function (b) { b.disabled = true; });
          fb.classList.add('bad');
          fb.textContent = 'الإِجَابَةُ الصَّحِيحَةُ: «' + sh.order[sh.ans].t + '». لَا بَأْسَ، اِقْرَأِ القِطْعَةَ مَرَّةً أُخْرَى وَسَتَنْجَحُ ';
          playSadAlt();
          var sb2 = box.querySelector('.qi-show'); if (sb2) sb2.disabled = true;
          answered++;
          state[qi] = 'after';
          tick();
        }
      });
    });

    /* زرار «إظهار الإجابة»: بيوضّح الصح، والسؤال ما يتحسبش صح في النتيجة */
    paper.querySelectorAll('.qi-show').forEach(function (b) {
      b.addEventListener('click', function () {
        var qi = +b.dataset.q, box = paper.querySelector('.qi-q[data-q="' + qi + '"]');
        if (box.classList.contains('done')) return;
        var sh = shuffled[qi];
        var correct = box.querySelector('.qi-opt[data-o="' + sh.ans + '"]');
        correct.classList.add('shown');
        [].forEach.call(box.querySelectorAll('.qi-opt'), function (x) { x.disabled = true; });
        box.classList.add('done', 'shown');
        b.disabled = true;
        var fb = box.querySelector('.qi-fb');
        fb.classList.add('bad');
        fb.textContent = 'الإِجَابَةُ الصَّحِيحَةُ: «' + sh.order[sh.ans].t + '». هَذَا السُّؤَالُ لَا يُحْسَبُ صَحِيحًا فِي النَّتِيجَةِ.';
        revealed++;
        answered++;
        state[qi] = 'shown';
        tick();
      });
    });

    function tick() {
      var ds = dots.querySelectorAll('i');
      for (var i = 0; i < ds.length; i++) {
        var st2 = state[i];
        ds[i].className = st2 ? ('on ' + st2) : '';
      }
      var okN = 0;
      for (var kk2 in state) if (state[kk2] === 'ok') okN++;
      dots.querySelector('b').textContent = arNum(okN) + ' مِنْ ' + arNum(p.q.length);
      if (answered === p.q.length) finish();
    }

    function finish() {
      var box = document.getElementById('qiDone');
      var score = 0, shownN = 0;
      for (var kk in state) {
        if (state[kk] === 'ok') score++;
        if (state[kk] === 'shown') shownN++;
      }
      var note = shownN ? ' (شَاهَدْتَ إِجَابَةَ ' + arNum(shownN) + ' سُؤَالٍ، وَهَذِهِ لَا تُحْسَبُ صَحِيحَةً)' : '';
      var scoreLine = 'أَجَبْتَ صَحِيحًا عَنْ ' + arNum(score) + ' مِنْ ' + arNum(p.q.length) + ' أَسْئِلَةٍ' + note + '.';
      var msg = score === p.q.length ? 'مُمْتَازٌ! أَجَبْتَ عَنْ كُلِّ الأَسْئِلَةِ صَحِيحَةً مِنْ أَوَّلِ مُحَاوَلَةٍ. ' + scoreLine :
        score >= Math.ceil(p.q.length / 2) ? 'جَيِّدٌ جِدًّا! ' + scoreLine :
          'أَكْمَلْتَ القِطْعَةَ، وَالمُهِمُّ أَنَّكَ حَاوَلْتَ وَتَعَلَّمْتَ. ' + scoreLine;
      box.innerHTML = '<div class="qi-done"><h3>أَحْسَنْتَ يَا بَطَلُ!</h3><p>' + msg + '</p>' +
        '<button class="qi-btn gold" id="qiAgain">اقْرَأْ وَأَجِبْ مَرَّةً أُخْرَى</button></div>';
      var doneBox = document.getElementById('qiDone').querySelector('.qi-done');
      if (doneBox) {
        var cols = ['#ffd84d', '#22c55e', '#38bdf8', '#f472b6', '#fb923c', '#a78bfa'];
        for (var ci = 0; ci < 14; ci++) {
          var sp = document.createElement('span');
          sp.className = 'qi-confetti';
          sp.style.left = (6 + Math.random() * 88) + '%';
          sp.style.background = cols[ci % cols.length];
          sp.style.animationDelay = (Math.random() * 0.55).toFixed(2) + 's';
          doneBox.appendChild(sp);
        }
      }
      document.getElementById('qiAgain').onclick = function () { location.reload(); };
      playPraise();
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    /* حجم الخط */
    var FS = 'qiraa.fs';
    function applyFs(v, persist) {
      v = Math.min(34, Math.max(16, v));
      paper.style.setProperty('--read-fs', v + 'px');
      if (persist) { try { localStorage.setItem(FS, String(v)); } catch (e) {} }
    }
    var defFs = (window.innerWidth && window.innerWidth < 640) ? 20 : 26;
    var saved = defFs;
    try { saved = +(localStorage.getItem(FS) || defFs) || defFs; } catch (e) {}
    applyFs(saved);
    var minus = document.getElementById('qiMinus'), plus = document.getElementById('qiPlus');
    function curFs() { return parseInt(paper.style.getPropertyValue('--read-fs'), 10) || saved; }
    if (minus) minus.onclick = function () { applyFs(curFs() - 2, true); };
    if (plus) plus.onclick = function () { applyFs(curFs() + 2, true); };

    var wb = document.getElementById('qiWheelBtn');
    if (wb) wb.onclick = openWheelOverlay;
  }

  /* ---------- تشغيل ---------- */
  function boot() {
    if (document.getElementById('qiGrid')) initIndex();
    if (document.getElementById('qiPaper')) initRead();
    var wh = document.getElementById('qiWheelHost');
    if (wh) { new Wheel(wh, {}); }
    var wb2 = document.getElementById('qiWheelOpen');
    if (wb2) wb2.onclick = openWheelOverlay;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.Qiraa = { openWheel: openWheelOverlay, playPraise: playPraise, getRoster: getRoster };
})();
