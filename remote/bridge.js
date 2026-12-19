/* جسر التحكم — يُحقن داخل صفحة اللعبة، يقرأ الأزرار ويضغطها بأمر من الشاشة */
(function () {
  if (window.__LRB) return;
  window.__LRB = 1;

  var AR = '٠١٢٣٤٥٦٧٨٩';
  var ascii = function (s) { return String(s).replace(/[٠-٩]/g, function (d) { return AR.indexOf(d); }); };
  var vis = function (el) {
    try { var r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; } catch (e) { return false; }
  };
  var txt = function (el) {
    return String(el.getAttribute('aria-label') || el.innerText || '').trim().replace(/\s+/g, ' ');
  };
  var allBtns = function () {
    return [].slice.call(document.querySelectorAll('button,[role="button"]')).filter(vis);
  };
  var findBtn = function (re) { return allBtns().filter(function (e) { return re.test(txt(e)); })[0] || null; };
  var tiles = function () { return [].slice.call(document.querySelectorAll('.sg-tile')).filter(vis); };
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  var cur = 0, timerLeft = 0, timerId = null;

  function overlay() { return document.querySelector('.sgtf-ov'); }
  function openQish() { return !!overlay() || !!findBtn(/العودة إلى اللوحة/); }

  function hasAudio() {
    var a = [].slice.call(document.querySelectorAll('audio')).filter(function (e) { return e.currentSrc || e.getAttribute('src'); });
    if (a.length) return true;
    return allBtns().some(function (e) {
      return /replay|audio|speak|sound|voice|speaker|sgtf-spk/i.test(e.className) || /صوت|اسمع|سماع/.test(txt(e));
    });
  }

  function progressText() {
    var body = document.body ? document.body.innerText : '';
    var m = body.match(/أجبت عن[^\n]{0,48}/);
    return m ? m[0].replace(/\s+/g, ' ').trim() : '';
  }

  function students() {
    return [].slice.call(document.querySelectorAll('.sg-chip-pick')).map(function (el, i) {
      var parts = String(el.innerText || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      return { i: i, name: (parts[0] || '').slice(0, 22), pts: (parts[1] || '0').slice(0, 6) };
    });
  }

  function state() {
    var ov = overlay();
    var qb = document.querySelector('.sg-qbox') || (ov ? ov.querySelector('.sgtf-q') : null);
    var openQ = openQish();
    var tl = tiles();
    var btns = [];
    allBtns().forEach(function (el, i) {
      if (/sg-chip|sg-wheel|sg-tab|sg-tile/.test(el.className)) return;
      var t = txt(el).slice(0, 26);
      if (!t) return;
      el.setAttribute('data-lr', i);
      btns.push({ id: i, t: t });
    });
    var h1 = document.querySelector('h1');
    return {
      title: h1 ? h1.innerText.trim().replace(/\s+/g, ' ').slice(0, 70) : document.title,
      slug: (location.pathname.split('/').filter(Boolean).pop() || ''),
      q: openQ && qb ? qb.innerText.trim().replace(/\s+/g, ' ').slice(0, 180) : '',
      progress: progressText(),
      tiles: tl.length,
      cur: cur,
      open: openQ,
      timer: timerLeft,
      students: students().slice(0, 40),
      caps: {
        next: !!(findBtn(/السؤال التالي|السؤال التالية/) || tl.length),
        audio: hasAudio(),
        reveal: !!findBtn(/إظهار الحل|إظهار الإجابة/),
        reset: !!(findBtn(/حصة جديدة|إنهاء اللعبة/)),
        back: openQ,
        wheel: !!(findBtn(/دوّر/) || document.querySelector('.sg-wheel-go'))
      },
      tabs: [].slice.call(document.querySelectorAll('.sg-tab')).filter(vis).map(function (t) { return t.innerText.trim().replace(/\s+/g, ' ').slice(0, 22); }),
      buttons: btns.slice(0, 28)
    };
  }

  function emit() {
    try { parent.postMessage({ __lr: 'state', s: state() }, '*'); } catch (e) {}
  }

  /* ===== مؤقت السؤال ===== */
  function timerBox() {
    var b = document.getElementById('lr-timer');
    if (b) return b;
    b = document.createElement('div');
    b.id = 'lr-timer';
    b.style.cssText = 'position:fixed;top:10px;inset-inline-start:10px;z-index:99999;font-family:Tahoma,sans-serif;' +
      'font-weight:900;font-size:30px;padding:6px 16px;border-radius:16px;background:rgba(6,18,41,.92);color:#ffd84d;' +
      'box-shadow:0 6px 18px rgba(0,0,0,.4);border:2px solid rgba(255,216,77,.5);display:none;direction:ltr';
    (document.body || document.documentElement).appendChild(b);
    return b;
  }
  function timerRender() {
    var b = timerBox();
    if (timerLeft <= 0) { b.style.display = 'none'; return; }
    var m = Math.floor(timerLeft / 60), s = timerLeft % 60;
    b.textContent = m + ':' + (s < 10 ? '0' + s : s);
    b.style.display = 'block';
    b.style.color = timerLeft <= 10 ? '#ff6b6b' : '#ffd84d';
  }
  function timerStart(sec) {
    clearInterval(timerId);
    timerLeft = Math.max(0, parseInt(sec, 10) || 0);
    timerRender();
    timerId = setInterval(function () {
      timerLeft--;
      timerRender();
      if (timerLeft <= 0) { clearInterval(timerId); emit(); }
      else if (timerLeft % 5 === 0) emit();
    }, 1000);
    emit();
  }
  function timerStop() { clearInterval(timerId); timerLeft = 0; timerRender(); emit(); }

  function openTile(n) {
    var tl = tiles();
    if (!tl.length || n < 1 || n > tl.length) return false;
    tl[n - 1].click();
    cur = n;
    return true;
  }

  async function openTileRetry(n) {
    for (var i = 0; i < 5; i++) {
      if (openTile(n)) return true;
      await sleep(350);
    }
    return false;
  }

  function doBack() {
    var ov = overlay();
    if (ov) { var x = ov.querySelector('.sgtf-x'); if (x) { x.click(); return true; } ov.remove(); return true; }
    var b = findBtn(/العودة إلى اللوحة/);
    if (b) { b.click(); return true; }
    return false;
  }

  function doAudio() {
    var a = [].slice.call(document.querySelectorAll('audio')).filter(function (e) { return e.currentSrc || e.getAttribute('src'); });
    if (a.length) { try { a[0].currentTime = 0; a[0].play(); return true; } catch (e) {} }
    var el = allBtns().filter(function (e) {
      return /replay|audio|speak|sound|voice|speaker|sgtf-spk/i.test(e.className);
    })[0];
    if (!el) el = allBtns().filter(function (e) { return /صوت|اسمع|سماع|🔊/.test(txt(e)); })[0];
    if (el) { el.click(); return true; }
    return false;
  }

  function doReveal() {
    var b = findBtn(/إظهار الحل|إظهار الإجابة|اعرض الحل/);
    if (b) { b.click(); return true; }
    return false;
  }

  async function doReset() {
    var neu = findBtn(/حصة جديدة/);
    if (neu) { neu.click(); return 'reset'; }
    var end = findBtn(/إنهاء اللعبة/);
    if (!end) return 'none';
    end.click();
    await sleep(900);
    var neu2 = findBtn(/حصة جديدة/);
    if (neu2) { neu2.click(); return 'reset'; }
    return 'ended';
  }

  async function run(c) {
    var r = 'ok';
    if (c.c === 'goto') {
      if (openQish()) { doBack(); await sleep(500); }
      if (!(await openTileRetry(parseInt(c.n, 10)))) r = 'no-tile';
    } else if (c.c === 'next') {
      var nb = findBtn(/السؤال التالي/);
      if (nb && nb.offsetParent !== null) nb.click();
      else {
        if (openQish()) { doBack(); await sleep(500); }
        if (!(await openTileRetry(cur + 1))) r = 'no-next';
      }
    } else if (c.c === 'prev') {
      if (openQish()) { doBack(); await sleep(500); }
      if (!(await openTileRetry(Math.max(1, cur - 1)))) r = 'no-prev';
    } else if (c.c === 'audio') {
      if (!doAudio()) r = 'no-audio';
    } else if (c.c === 'reveal') {
      if (!doReveal()) r = 'no-reveal';
    } else if (c.c === 'reset') {
      r = await doReset();
    } else if (c.c === 'back') {
      if (!doBack()) r = 'no-back';
    } else if (c.c === 'pause') {
      var p = document.querySelector('.sg-pause') || findBtn(/إيقاف مؤقت|استئناف/);
      if (p) p.click(); else r = 'no-pause';
    } else if (c.c === 'wheel') {
      var w = document.querySelector('.sg-wheel-go') || findBtn(/دوّر/);
      if (w) w.click(); else r = 'no-wheel';
    } else if (c.c === 'student') {
      var st = document.querySelectorAll('.sg-chip-pick')[parseInt(c.i, 10)];
      if (st) st.click(); else r = 'no-student';
    } else if (c.c === 'timer') {
      timerStart(c.sec); r = 'timer';
    } else if (c.c === 'timerStop') {
      timerStop(); r = 'timer';
    } else if (c.c === 'tab') {
      var tb = allBtns().filter(function (e) { return /sg-tab/.test(e.className) && txt(e).indexOf(c.t) >= 0; })[0];
      if (tb) { tb.click(); cur = 0; } else r = 'no-tab';
    } else if (c.c === 'tap') {
      var el = document.querySelector('[data-lr="' + c.id + '"]');
      if (el) el.click(); else r = 'no-el';
    } else if (c.c === 'hello') {
      r = 'hello';
    } else {
      r = 'unknown';
    }
    await sleep(350);
    emit();
    try { parent.postMessage({ __lr: 'ack', c: c.c, r: r }, '*'); } catch (e) {}
  }

  window.addEventListener('message', function (ev) {
    var d = ev.data || {};
    if (d.__lr === 'cmd') run(d);
  });

  document.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('.sg-tile') : null;
    if (!t) return;
    var tl = tiles();
    var i = tl.indexOf(t);
    if (i >= 0) cur = i + 1;
  }, true);

  var timer = 0;
  try {
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(emit, 400);
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'aria-label'] });
  } catch (e) {}
  setInterval(emit, 2500);
  emit();
})();
