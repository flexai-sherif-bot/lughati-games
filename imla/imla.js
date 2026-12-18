/* ===== محرّك ركن التدريب على الإملاء والكتابة =====
   الفكرة: شبكة أرقام → الطالب يختار رقم → صورة الكلمة + حروف مبعثرة → يختار الحروف بالترتيب
   → «تحقق» يوريه الحرف الغلط بالظبط، ويشيله ويختار غيره ويحاول تاني من غير ما يخسر تقدّمه.
   المستوى (سهل/متوسط/صعب) داخلي في بيانات الكلمة ومش بيظهر للطالب. */
(function () {
  'use strict';

  var HARAKAT = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var ORD = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];
  var PRAISE = ['أحسنت!', 'ما شاء الله!', 'ممتاز يا بطل!', 'رائع جدًا!', 'أنت نجم!', 'بارك الله فيك!', 'مبدع!', 'أداء جميل!'];
  var PRAISE_AGAIN = ['أحسنت! حاولت تاني ونجحت', 'برافو! المحاولة التانية نجحت', 'ما شاء الله! إصرارك وصّلك'];

  /* نفس ملفات التشجيع اللي في باقي الموقع */
  var PRAISE_SOUNDS = ['/lughati-games/sounds/cheer.mp3'];
  for (var s = 3; s <= 26; s++) PRAISE_SOUNDS.push('/lughati-games/sounds/extra' + (s < 10 ? '0' + s : s) + '.mp3');
  var SAD_SOUNDS = ['/lughati-games/sounds/sad.mp3', '/lughati-games/sounds/sad-alt.wav'];

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function strip(w) { return String(w || '').replace(HARAKAT, ''); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ===== الصوت — نفس ملفات الموقع (cheer + extra03..extra26 للمدح، sad/sad-alt للغلط) ===== */
  var muted = false;
  try { muted = localStorage.getItem('imla-mute') === '1'; } catch (e) {}
  var curAudio = null, lastPraise = -1, actx = null;

  function actxGet() {
    try {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      if (!actx) actx = new C();
      if (actx.state === 'suspended') { var r = actx.resume(); if (r && r.catch) r.catch(function () {}); }
      return actx;
    } catch (e) { return null; }
  }
  /* نغمة بديلة لو ملفات الصوت مش متاحة */
  function chime(notes, step) {
    var c = actxGet();
    if (!c) return;
    try {
      notes.forEach(function (f, i) {
        var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * step;
        o.type = 'triangle';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.32, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + step + 0.16);
        o.connect(g); g.connect(c.destination);
        o.start(t); o.stop(t + step + 0.22);
      });
    } catch (e) {}
  }
  function playList(srcs, i, fallback) {
    i = i || 0;
    if (muted) return;
    if (i >= srcs.length) { if (fallback) fallback(); return; }
    var a;
    try { a = new Audio(srcs[i]); } catch (e) { playList(srcs, i + 1, fallback); return; }
    curAudio = a;
    var moved = false;
    function next() { if (moved) return; moved = true; if (curAudio === a) playList(srcs, i + 1, fallback); }
    a.onerror = next;
    try {
      var p = a.play();
      if (p && p.catch) p.catch(next);
    } catch (e) { next(); }
  }
  function stopSound() { if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; } }
  function praiseSound() {
    if (muted) return;
    var i = Math.floor(Math.random() * PRAISE_SOUNDS.length);
    if (i === lastPraise) i = (i + 1) % PRAISE_SOUNDS.length;
    lastPraise = i;
    stopSound();
    var order = [PRAISE_SOUNDS[i]].concat(PRAISE_SOUNDS.filter(function (x, k) { return k !== i; }).slice(0, 2));
    playList(order, 0, function () { chime([523.25, 659.25, 783.99, 1046.5], 0.12); });
  }
  function sadSound() {
    if (muted) return;
    stopSound();
    playList(SAD_SOUNDS, 0, function () { chime([392, 311.13, 261.63], 0.22); });
  }

  /* متاح كمان لصفحة العجلة */
  window.IMLA_SND = {
    praise: praiseSound,
    sad: sadSound,
    stop: stopSound,
    isMuted: function () { return muted; },
    setMuted: function (v) {
      muted = !!v;
      try { localStorage.setItem('imla-mute', muted ? '1' : '0'); } catch (e) {}
      if (muted) stopSound();
    }
  };

  /* ===== عناصر الصفحة ===== */
  var gameEl = document.getElementById('game');
  if (!gameEl) return;
  var grade = gameEl.getAttribute('data-grade') || 'g3';
  var WORDS = (window.IMLA_WORDS || {})[grade] || [];
  var ICONS = window.IMLA_ICONS || {};

  var picEl = document.getElementById('pic');
  var catEl = document.getElementById('cat');
  var slotsEl = document.getElementById('slots');
  var poolEl = document.getElementById('pool');
  var msgEl = document.getElementById('msg');
  var checkBtn = document.getElementById('check');
  var clearBtn = document.getElementById('clear');
  var hintBtn = document.getElementById('hint');
  var revealBtn = document.getElementById('reveal');
  var muteBtn = document.getElementById('mute');
  var progText = document.getElementById('progText');
  var barEl = document.getElementById('bar');
  var starsEl = document.getElementById('stars');
  var doneEl = document.getElementById('done');
  var gridView = document.getElementById('gridView');
  var wordView = document.getElementById('wordView');
  var numGrid = document.getElementById('numgrid');
  var gridProg = document.getElementById('gridProg');
  var gridBar = document.getElementById('gridBar');
  var wordNumEl = document.getElementById('wordNum');
  var backBtn = document.getElementById('backGrid');

  if (!WORDS.length) {
    if (msgEl) msgEl.innerHTML = '<div class="msg-bad">مفيش كلمات متسجّلة للصف ده في ملف words.js</div>';
    return;
  }

  /* ===== الحالة ===== */
  var order = [];            /* ترتيب عرض الأرقام — بيتغيّر كل تحميل */
  var PAGE_SIZE = 100000, page = 0;   /* شبكة واحدة قابلة للتمرير */
  var cur = -1;              /* فهرس الكلمة المفتوحة */
  var target = [], slots = [], pool = [], attempts = 0, marked = [], solved = false, gapAfter = [], wasRevealed = false;
  var solvedMap = {};        /* رقم الكلمة → اتحلت */
  var attemptsMap = {};      /* رقم الكلمة → عدد المحاولات */
  var revealedMap = {};      /* رقم الكلمة → الطالب شاف حلّها */
  try { revealedMap = JSON.parse(localStorage.getItem('lughati.imla.revealed') || '{}') || {}; } catch (e) { revealedMap = {}; }
  function saveRevealed() { try { localStorage.setItem('lughati.imla.revealed', JSON.stringify(revealedMap)); } catch (e) {} }

  var posOf = {};            /* فهرس الكلمة → رقمها في ترتيب الجلسة (١ ٢ ٣ متسلسل) */
  function numOf(i) { return (posOf[i] !== undefined ? posOf[i] : i) + 1; }   /* الرقم للعرض فقط؛ المفتاح المخزَّن هو فهرس الكلمة */
  function setOrder() {
    order = shuffle(WORDS.map(function (_, i) { return i; }));
    posOf = {};
    order.forEach(function (wi, pos) { posOf[wi] = pos; });
  }

  function shufflePool(list, tgt) {
    for (var t = 0; t < 12; t++) {
      for (var i = list.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = list[i]; list[i] = list[j]; list[j] = tmp;
      }
      var same = list.every(function (x, i) { return x.ch === tgt[i]; });
      if (!same) break;
    }
  }

  var OM = window.IMLA_OM || {};

  function renderArt(w) {
    var om = OM[w.w];
    if (om) {
      return '<img class="om" src="' + om + '" alt="" loading="eager" decoding="async">';
    }
    var out = '';
    try {
      if (w.art && window.IMLA_ART && window.IMLA_ART[w.art[0]]) out = window.IMLA_ART[w.art[0]](w.art[1] || {});
    } catch (e) {}
    if (!out) out = ICONS[w.icon] || '';
    try { if (window.IMLA_PREMIUM) out = window.IMLA_PREMIUM(out); } catch (e) {}
    return out;
  }

  /* ===== شبكة الأرقام ===== */
  function renderGrid() {
    numGrid.innerHTML = '';
    var pages = Math.max(1, Math.ceil(order.length / PAGE_SIZE));
    if (page >= pages) page = pages - 1;
    if (page < 0) page = 0;
    var slice = order.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    slice.forEach(function (i) {
      var b = document.createElement('button');
      b.type = 'button';
      var _seen = revealedMap[i] && !solvedMap[i];
      b.className = 'numbtn' + (solvedMap[i] ? ' done' : (_seen ? ' seen' : ''));
      b.innerHTML = '<span>' + ar(numOf(i)) + '</span>' + (solvedMap[i] ? '<i>✓</i>' : (_seen ? '<i>•</i>' : ''));
      b.setAttribute('aria-label', 'كلمة رقم ' + ar(numOf(i)));
      b.addEventListener('click', function () { openWord(i); });
      numGrid.appendChild(b);
    });
    var n = Object.keys(solvedMap).length;
    gridProg.innerHTML = 'اتحلّت <span class="pn">' + ar(n) + '</span> من <span class="pn">' + ar(order.length) + '</span> كلمة';
    gridBar.style.width = Math.round((n / Math.max(1, order.length)) * 100) + '%';
    renderPager(pages);
  }

  function renderPager(pages) {
    var box = document.getElementById('pager');
    if (!box) return;
    box.innerHTML = '';
    if (pages <= 1) return;
    var prev = document.createElement('button');
    prev.type = 'button'; prev.className = 'pill btn-pill'; prev.textContent = '→ السابق';
    prev.disabled = page === 0;
    prev.addEventListener('click', function () { if (page > 0) { page--; renderGrid(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
    var mid = document.createElement('span');
    mid.className = 'pill spacer';
    mid.textContent = 'صفحة ' + ar(page + 1) + ' من ' + ar(pages);
    var next = document.createElement('button');
    next.type = 'button'; next.className = 'pill btn-pill'; next.textContent = 'التالي ←';
    next.disabled = page >= pages - 1;
    next.addEventListener('click', function () { if (page < pages - 1) { page++; renderGrid(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
    box.appendChild(prev); box.appendChild(mid); box.appendChild(next);
  }

  function showGrid() {
    cur = -1;
    wordView.hidden = true;
    gridView.hidden = false;
    renderGrid();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ===== شاشة الكلمة ===== */
  function openWord(i) {
    cur = i;
    gridView.hidden = true;
    wordView.hidden = false;
    wordNumEl.textContent = ar(numOf(i));
    renderWord();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderWord() {
    var w = WORDS[cur];
    var plain = strip(w.w);
    target = plain.replace(/\s+/g, '').split('');     /* الحروف بس — المسافة مش خانة */
    gapAfter = [];
    var _c = 0;
    for (var _i = 0; _i < plain.length; _i++) {
      if (/\s/.test(plain[_i])) { if (_c > 0) gapAfter.push(_c - 1); }
      else _c++;
    }
    slots = new Array(target.length).fill(null);
    pool = target.map(function (ch) { return { ch: ch, used: false }; });
    shufflePool(pool, target);
    attempts = attemptsMap[cur] || 0;
    marked = []; solved = false; wasRevealed = false;
    picEl.innerHTML = renderArt(w);
    catEl.textContent = w.cat || '';
    msgEl.innerHTML = '';
    doneEl.classList.remove('on');
    renderSlots(); renderPool(); renderMeta();
  }

  function renderMeta() {
    var n = Object.keys(solvedMap).length;
    if (progText) progText.textContent = 'كلمة رقم ' + ar(numOf(cur));
    if (barEl) barEl.style.width = Math.round((n / WORDS.length) * 100) + '%';
    if (starsEl) starsEl.textContent = '⭐ ' + ar(n);
    checkBtn.disabled = solved || slots.indexOf(null) > -1;
  }

  function fitSlots() {
    var n = slots.length || 1;
    var first = slotsEl.querySelector('.slot');
    if (!first) return;
    var avail = slotsEl.clientWidth;
    if (!avail) return;
    var spaces = gapAfter.length;
    var narrow = avail < 460;
    var gap = narrow ? 5 : 8, spaceW = narrow ? 10 : 14;
    var maxW = avail >= 620 ? 92 : 64;      /* سقف عرض الخانة */
    var slotW = (avail - gap * (n + spaces - 1) - spaceW * spaces) / n;
    slotW = Math.max(12, Math.min(maxW, slotW));
    slotsEl.style.columnGap = gap + 'px';
    var tracks = [];
    for (var i = 0; i < n; i++) {
      tracks.push(slotW.toFixed(1) + 'px');
      if (gapAfter.indexOf(i) > -1) tracks.push(spaceW + 'px');
    }
    slotsEl.style.gridTemplateColumns = tracks.join(' ');
    var h = first.getBoundingClientRect().height || 56;
    var fs = Math.min(h * 0.58, slotW * 0.56);
    fs = Math.max(10, Math.min(30, fs));
    slotsEl.style.setProperty('--fsz', fs.toFixed(1) + 'px');
  }
  var fitTimer = null;
  function scheduleFit() { clearTimeout(fitTimer); fitTimer = setTimeout(fitSlots, 60); }
  window.addEventListener('resize', scheduleFit);
  window.addEventListener('orientationchange', scheduleFit);

  function renderSlots() {
    slotsEl.innerHTML = '';
    slots.forEach(function (tile, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot';
      if (!tile) {
        b.setAttribute('aria-label', 'خانة فاضية رقم ' + ar(i + 1));
        b.disabled = true;
      } else {
        b.textContent = tile.ch;
        b.classList.add('filled');
        if (solved) b.classList.add(wasRevealed ? 'revealed' : 'good');
        if (marked.indexOf(i) > -1) b.classList.add('bad');
        b.setAttribute('aria-label', 'الحرف ' + ORD[i] + ' — اضغط عشان تشيله');
        b.addEventListener('click', function () { removeAt(i); });
      }
      slotsEl.appendChild(b);
      if (gapAfter.indexOf(i) > -1) {
        var gapEl = document.createElement('span');
        gapEl.className = 'slotgap';
        gapEl.setAttribute('aria-hidden', 'true');
        slotsEl.appendChild(gapEl);
      }
    });
    fitSlots();
    setTimeout(fitSlots, 0);
  }

  function renderPool() {
    poolEl.innerHTML = '';
    if (solved) {
      if (revealedMap[cur] && !solvedMap[cur]) {
        pool.forEach(function (t) {
          var tb = document.createElement('button');
          tb.type = 'button'; tb.className = 'tile keep'; tb.textContent = t.ch; tb.disabled = true;
          poolEl.appendChild(tb);
        });
        return;   /* شاف الحل — الحروف تفضل ظاهرة بدون رسالة نجاح */
      }
      var note = document.createElement('span');
      note.className = 'poolnote';
      note.textContent = '✓ الكلمة اتكتبت صح';
      poolEl.appendChild(note);
      return;
    }
    pool.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tile' + (t.used ? ' used' : '');
      b.textContent = t.ch;
      b.disabled = t.used;
      b.setAttribute('aria-label', 'حرف ' + t.ch);
      b.addEventListener('click', function () { place(t); });
      poolEl.appendChild(b);
    });
  }

  function place(t) {
    if (solved || t.used) return;
    var i = slots.indexOf(null);
    if (i < 0) return;
    slots[i] = t;
    t.used = true;
    marked = [];
    renderSlots(); renderPool(); renderMeta();
  }

  function removeAt(i) {
    if (solved) return;
    var tile = slots[i];
    if (!tile) return;
    tile.used = false;
    slots[i] = null;
    marked = [];
    msgEl.innerHTML = '';
    renderSlots(); renderPool(); renderMeta();
  }

  function clearAll() {
    if (solved) return;
    slots.forEach(function (t) { if (t) t.used = false; });
    slots = slots.map(function () { return null; });
    marked = [];
    msgEl.innerHTML = '';
    renderSlots(); renderPool(); renderMeta();
  }

  function hint() {
    if (solved) return;
    var i = slots.indexOf(null);
    if (i < 0) i = marked.length ? marked[0] : -1;
    if (i < 0) return;
    var want = target[i];
    var tiles = poolEl.querySelectorAll('.tile');
    for (var k = 0; k < pool.length; k++) {
      if (!pool[k].used && pool[k].ch === want) {
        var el = tiles[k];
        if (el) {
          el.classList.add('hint');
          (function (node) { setTimeout(function () { node.classList.remove('hint'); }, 3200); })(el);
        }
        break;
      }
    }
  }

  function reveal() {
    if (solved) return;
    var w = WORDS[cur];
    slots = target.map(function (ch) { return { ch: ch, used: true }; });
    pool.forEach(function (t) { t.used = true; });
    marked = [];
    solved = true; wasRevealed = true;
    revealedMap[cur] = true;
    saveRevealed();
    chime([440, 554.37], 0.1);
    var rule = w.rule ? '<span class="rule">قاعدة الكلمة: ' + w.rule + '</span>' : '';
    var left = WORDS.length - Object.keys(solvedMap).length;
    msgEl.innerHTML = '<div class="msg-seen">👁 الكلمة كاملة' +
      '<span class="word">' + w.w + '</span>' + rule +
      '<span class="note">الكلمة اللي تشوف حلّها مش بتتحسب لك — جرّب اللي بعدها لوحدك.</span>' +
      '<span class="nextwrap">' +
      '<button type="button" class="btn" id="nextBtn">' + (left > 0 ? 'كلمة تانية ←' : 'شوف النتيجة') + '</button>' +
      '</span></div>';
    renderSlots(); renderPool(); renderMeta();
    var nb = document.getElementById('nextBtn');
    if (nb) {
      nb.addEventListener('click', function () {
        if (WORDS.length - Object.keys(solvedMap).length > 0) showGrid();
        else finish();
      });
      nb.focus();
    }
  }

  function check() {
    if (solved) return;
    if (slots.indexOf(null) > -1) return;
    var bad = [];
    slots.forEach(function (t, i) { if (!t || t.ch !== target[i]) bad.push(i); });
    if (!bad.length) { success(); return; }
    marked = bad;
    attempts++;
    attemptsMap[cur] = attempts;
    sadSound();
    var names = bad.map(function (i) { return ORD[i]; });
    var list = names.length === 1 ? names[0] : names.slice(0, -1).join('، ') + ' و' + names[names.length - 1];
    msgEl.innerHTML = '<div class="msg-bad">✕ ' +
      (bad.length === 1 ? 'في حرف غلط في المكان ' + list : 'في حروف غلط في الأماكن ' + list) +
      '.<br>اضغط على الحرف الغلط عشان يشيله، واختار حرف صح مكانه، وبعدين «تحقق» تاني.</div>';
    renderSlots(); renderMeta();
  }

  function success() {
    solved = true;
    solvedMap[cur] = true;
    praiseSound();
    var w = WORDS[cur];
    var text = attempts === 0 ? pick(PRAISE) : pick(PRAISE_AGAIN);
    var rule = w.rule ? '<span class="rule">قاعدة الكلمة: ' + w.rule + '</span>' : '';
    var left = WORDS.length - Object.keys(solvedMap).length;
    msgEl.innerHTML = '<div class="msg-ok">★ ' + text +
      '<span class="word">' + w.w + '</span>' + rule +
      '<span class="nextwrap">' +
      '<button type="button" class="btn" id="nextBtn">' + (left > 0 ? 'كلمة تانية ←' : 'شوف النتيجة') + '</button>' +
      '</span></div>';
    renderSlots(); renderPool(); renderMeta();
    var nb = document.getElementById('nextBtn');
    if (nb) {
      nb.addEventListener('click', function () {
        if (WORDS.length - Object.keys(solvedMap).length > 0) showGrid();
        else finish();
      });
      nb.focus();
    }
  }

  function finish() {
    var total = WORDS.length;
    var n = Object.keys(solvedMap).length;
    var firstTry = 0;
    for (var k in solvedMap) if (solvedMap[k] && !attemptsMap[k]) firstTry++;
    var seenN = Object.keys(revealedMap).length;
    var pct = Math.round((firstTry / total) * 100);
    var line = pct >= 90 ? 'ممتاز جدًا! شغلك في الإملاء قوي'
      : pct >= 70 ? 'كويس جدًا! كمّل تدريب وهتبقى أحسن'
      : pct >= 40 ? 'مجتهد! جرّب تاني وهتغلط أقل'
      : 'خلّصت كل الكلمات، وده أهم حاجة. جرّب تاني وهتلاقي نفسك أحسن';
    msgEl.innerHTML = '';
    doneEl.innerHTML = '<h2>خلصت كل الكلمات</h2>' +
      '<p>كتبت <b>' + ar(total) + '</b> كلمة.</p>' +
      '<p>كلمات صح من أول محاولة: <b>' + ar(firstTry) + '</b> من ' + ar(total) + ' — ⭐ ' + ar(n) + '</p>' +
      (seenN ? '<p>كلمات شفت حلّها: <b>' + ar(seenN) + '</b> (مش محسوبة لك)</p>' : '') +
      '<p>' + line + '</p>' +
      '<div class="row" style="margin-top:14px">' +
      '<button type="button" class="btn" id="againBtn">أعد من الأول</button>' +
      '<a class="btn alt" href="wheel.html" target="_blank" rel="noopener" style="text-decoration:none">عجلة الأسماء</a>' +
      '<a class="btn alt" href="./" style="text-decoration:none">← رجوع للركن</a>' +
      '</div>';
    doneEl.classList.add('on');
    var ab = document.getElementById('againBtn');
    if (ab) ab.addEventListener('click', function () { restart(); });
    doneEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function restart() {
    solvedMap = {};
    revealedMap = {}; saveRevealed();
    attemptsMap = {};
    setOrder();
    doneEl.classList.remove('on');
    showGrid();
  }

  checkBtn.addEventListener('click', check);
  clearBtn.addEventListener('click', clearAll);
  hintBtn.addEventListener('click', hint);
  /* ===== روح لرقم ===== */
  function parseNum(t) {
    var map = {'٠':0,'١':1,'٢':2,'٣':3,'٤':4,'٥':5,'٦':6,'٧':7,'٨':8,'٩':9};
    var out = '';
    for (var i = 0; i < t.length; i++) {
      var ch = t.charAt(i);
      if (map[ch] !== undefined) out += map[ch];
      else if (/[0-9]/.test(ch)) out += ch;
    }
    return out ? parseInt(out, 10) : NaN;
  }
  function goToNum() {
    var inp = document.getElementById('gotoNum');
    if (!inp) return;
    var n = parseNum(inp.value);
    if (isNaN(n)) { inp.value = ''; inp.focus(); return; }
    n = Math.max(1, Math.min(WORDS.length, n));
    inp.value = '';
    openWord(order[n - 1] !== undefined ? order[n - 1] : (n - 1));
  }
  var gotoInput = document.getElementById('gotoNum');
  var gotoBtn = document.getElementById('gotoBtn');
  if (gotoBtn) gotoBtn.addEventListener('click', goToNum);
  if (gotoInput) {
    gotoInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.keyCode === 13) { e.preventDefault(); goToNum(); }
    });
  }

  if (revealBtn) revealBtn.addEventListener('click', reveal);
  if (backBtn) backBtn.addEventListener('click', showGrid);
  if (muteBtn) {
    var setMuteLabel = function () {
      muteBtn.textContent = muted ? '🔇 الصوت مقفول' : '🔊 الصوت';
    };
    setMuteLabel();
    muteBtn.addEventListener('click', function () {
      window.IMLA_SND.setMuted(!muted);
      muted = window.IMLA_SND.isMuted();
      setMuteLabel();
    });
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    if (wordView.hidden) return;
    if (solved) { var nb = document.getElementById('nextBtn'); if (nb) { ev.preventDefault(); nb.click(); } return; }
    if (!checkBtn.disabled) { ev.preventDefault(); check(); }
  });

  window.__dbg = function () { return { cur: cur, len: WORDS.length, w: (WORDS[cur] || {}).w || null, solved: solved, attempts: attempts }; };

  /* ترتيب عشوائي لكل تحميل — الترقيم يتسلسل ١ ٢ ٣ والمحتوى يتغيّر كل جلسة */
  setOrder();
  showGrid();
})();
