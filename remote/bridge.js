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

  var cur = 0;

  function hasAudio() {
    var a = [].slice.call(document.querySelectorAll('audio')).filter(function (e) { return e.currentSrc || e.getAttribute('src'); });
    if (a.length) return true;
    return allBtns().some(function (e) {
      return /replay|audio|speak|sound|voice|speaker/i.test(e.className) || /صوت|اسمع|سماع/.test(txt(e));
    });
  }

  function progressText() {
    var body = document.body ? document.body.innerText : '';
    var m = body.match(/أجبت عن[^\n]{0,48}/);
    return m ? m[0].replace(/\s+/g, ' ').trim() : '';
  }

  function state() {
    var ov = overlay();
    var qb = document.querySelector('.sg-qbox') || (ov ? ov.querySelector('.sgtf-q') : null);
    var openQ = !!findBtn(/العودة إلى اللوحة/) || !!ov;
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
      q: openQ && qb ? qb.innerText.trim().replace(/\s+/g, ' ').slice(0, 180) : '',
      progress: progressText(),
      tiles: tl.length,
      cur: cur,
      open: openQ,
      caps: {
        next: !!(findBtn(/السؤال التالي|السؤال التالية/) || tl.length),
        audio: hasAudio(),
        reveal: !!findBtn(/إظهار الحل|إظهار الإجابة/),
        reset: !!(findBtn(/حصة جديدة|إنهاء اللعبة/)),
        back: openQ
      },
      tabs: [].slice.call(document.querySelectorAll('.sg-tab')).filter(vis).map(function(t){ return t.innerText.trim().replace(/\s+/g,' ').slice(0,22); }),
      buttons: btns.slice(0, 28)
    };
  }

  function emit() {
    try { parent.postMessage({ __lr: 'state', s: state() }, '*'); } catch (e) {}
  }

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

  function overlay() { return document.querySelector('.sgtf-ov'); }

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
      return /replay|audio|speak|sound|voice|speaker/i.test(e.className);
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

  function openQish() { return !!overlay() || !!findBtn(/العودة إلى اللوحة/); }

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
      var w = findBtn(/دوّر/);
      if (w) w.click(); else r = 'no-wheel';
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
