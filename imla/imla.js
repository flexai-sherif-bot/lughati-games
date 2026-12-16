/* ===== محرّك ركن التدريب على الإملاء والكتابة =====
   الفكرة: صورة الكلمة + حروفها مبعثرة. الطالب يختار الحروف بالترتيب،
   و«تحقق» يوريه الحرف الغلط بالظبط، ويشيله ويختار غيره ويحاول تاني من غير ما يخسر تقدّمه. */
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

  /* ===== الصوت — نفس ملفات الموقع (cheer + extra03..extra26 للمدح، sad/sad-alt للغلط) ===== */
  var muted = false;
  try { muted = localStorage.getItem('imla-mute') === '1'; } catch (e) {}
  var cur = null, lastPraise = -1, actx = null;

  function actxGet() {
    try {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      if (!actx) actx = new C();
      if (actx.state === 'suspended') { var r = actx.resume(); if (r && r.catch) r.catch(function () {}); }
      return actx;
    } catch (e) { return null; }
  }
  /* نغمة بديلة لو ملفات الصوت مش متاحة — نفس فكرة الموقع */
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
    cur = a;
    var moved = false;
    function next() { if (moved) return; moved = true; if (cur === a) playList(srcs, i + 1, fallback); }
    a.onerror = next;
    try {
      var p = a.play();
      if (p && p.catch) p.catch(next);
    } catch (e) { next(); }
  }
  function stopSound() { if (cur) { try { cur.pause(); } catch (e) {} cur = null; } }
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
  var muteBtn = document.getElementById('mute');
  var progText = document.getElementById('progText');
  var barEl = document.getElementById('bar');
  var starsEl = document.getElementById('stars');
  var doneEl = document.getElementById('done');

  if (!WORDS.length) {
    if (msgEl) msgEl.innerHTML = '<div class="msg-bad">مفيش كلمات متسجّلة للصف ده في ملف words.js</div>';
    return;
  }

  /* ===== الحالة ===== */
  var idx = 0, target = [], slots = [], pool = [], attempts = 0, marked = [], solved = false;
  var stars = 0, firstTry = 0, done = false;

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

  function renderWord() {
    var w = WORDS[idx];
    target = strip(w.w).split('');
    slots = new Array(target.length).fill(null);
    pool = target.map(function (ch, i) { return { id: i, ch: ch, used: false }; });
    shufflePool(pool, target);
    attempts = 0; marked = []; solved = false;
    picEl.innerHTML = ICONS[w.icon] || '';
    catEl.textContent = w.cat || '';
    msgEl.innerHTML = '';
    renderSlots(); renderPool(); renderMeta();
    doneEl.classList.remove('on');
  }

  function renderMeta() {
    progText.textContent = 'الكلمة ' + ar(idx + 1) + ' من ' + ar(WORDS.length);
    barEl.style.width = Math.round((idx / WORDS.length) * 100) + '%';
    starsEl.textContent = '⭐ ' + ar(stars);
    checkBtn.disabled = solved || slots.indexOf(null) > -1;
  }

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
        if (solved) b.classList.add('good');
        if (marked.indexOf(i) > -1) b.classList.add('bad');
        b.setAttribute('aria-label', 'الحرف ' + ORD[i] + ' — اضغط عشان تشيله');
        b.addEventListener('click', function () { removeAt(i); });
      }
      slotsEl.appendChild(b);
    });
  }

  function renderPool() {
    poolEl.innerHTML = '';
    if (solved) {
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
      b.disabled = t.used || solved;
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

  function check() {
    if (solved) return;
    if (slots.indexOf(null) > -1) return;
    var bad = [];
    slots.forEach(function (t, i) { if (!t || t.ch !== target[i]) bad.push(i); });
    if (!bad.length) { success(); return; }
    marked = bad;
    attempts++;
    sadSound();
    var names = bad.map(function (i) { return ORD[i]; });
    var list = names.length === 1
      ? names[0]
      : names.slice(0, -1).join('، ') + ' و' + names[names.length - 1];
    msgEl.innerHTML = '<div class="msg-bad">✕ ' +
      (bad.length === 1 ? 'في حرف غلط في المكان ' + list : 'في حروف غلط في الأماكن ' + list) +
      '.<br>اضغط على الحرف الغلط عشان يشيله، واختار حرف صح مكانه، وبعدين «تحقق» تاني.</div>';
    renderSlots(); renderMeta();
  }

  function success() {
    solved = true;
    if (attempts === 0) { stars++; firstTry++; }
    praiseSound();
    var w = WORDS[idx];
    var text = attempts === 0 ? pick(PRAISE) : pick(PRAISE_AGAIN);
    var rule = w.rule ? '<span class="rule">قاعدة الكلمة: ' + w.rule + '</span>' : '';
    msgEl.innerHTML = '<div class="msg-ok">★ ' + text +
      '<span class="word">' + w.w + '</span>' + rule +
      '<span class="nextwrap"><button type="button" class="btn" id="nextBtn">' +
      (idx + 1 < WORDS.length ? 'الكلمة التالية ←' : 'شوف النتيجة') + '</button></span></div>';
    renderSlots(); renderPool(); renderMeta();
    var nb = document.getElementById('nextBtn');
    if (nb) { nb.addEventListener('click', advance); nb.focus(); }
  }

  function advance() {
    if (idx + 1 < WORDS.length) { idx++; renderWord(); }
    else finish();
  }

  function finish() {
    done = true;
    msgEl.innerHTML = '';
    barEl.style.width = '100%';
    var pct = Math.round((firstTry / WORDS.length) * 100);
    var line = pct >= 90 ? 'ممتاز جدًا! شغلك في الإملاء قوي'
      : pct >= 70 ? 'كويس جدًا! كمّل تدريب وهتبقى أحسن'
      : pct >= 40 ? 'مجتهد! جرّب تاني وهتغلط أقل'
      : 'خلّصت كل الكلمات، وده أهم حاجة. جرّب تاني وهتلاقي نفسك أحسن';
    doneEl.innerHTML = '<h2>خلصت كل الكلمات</h2>' +
      '<p>كتبت <b>' + ar(WORDS.length) + '</b> كلمة.</p>' +
      '<p>كلمات صح من أول محاولة: <b>' + ar(firstTry) + '</b> من ' + ar(WORDS.length) + ' — ⭐ ' + ar(stars) + '</p>' +
      '<p>' + line + '</p>' +
      '<div class="row" style="margin-top:14px">' +
      '<button type="button" class="btn" id="againBtn">أعد من الأول</button>' +
      '<a class="btn alt" href="wheel.html" target="_blank" rel="noopener" style="text-decoration:none">عجلة الأسماء</a>' +
      '<a class="btn alt" href="./" style="text-decoration:none">← رجوع للركن</a>' +
      '</div>';
    doneEl.classList.add('on');
    var ab = document.getElementById('againBtn');
    if (ab) ab.addEventListener('click', restart);
    doneEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function restart() {
    idx = 0; stars = 0; firstTry = 0; done = false;
    doneEl.classList.remove('on');
    renderWord();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  checkBtn.addEventListener('click', check);
  clearBtn.addEventListener('click', clearAll);
  hintBtn.addEventListener('click', hint);
  muteBtn.addEventListener('click', function () {
    muted = !muted;
    try { localStorage.setItem('imla-mute', muted ? '1' : '0'); } catch (e) {}
    if (muted) stopSound();
    muteBtn.textContent = muted ? '🔇 الصوت مقفول' : '🔊 الصوت';
  });
  if (muted) muteBtn.textContent = '🔇 الصوت مقفول';

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    if (solved) { ev.preventDefault(); advance(); return; }
    if (!checkBtn.disabled) { ev.preventDefault(); check(); }
  });

  renderWord();
})();
