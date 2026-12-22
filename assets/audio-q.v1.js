/* ===== صوت الأسئلة: يقرأ السؤال والأجوبة الثلاثة، ويقرأ الإجابة الصحيحة عند ظهورها =====
   صوت واحد ثابت (نفس صوت العروض)، مفتاح تشغيل/إيقاف، الافتراضي إيقاف.
   لا يغيّر التصميم: يضيف زر سماعة صغير داخل بطاقة السؤال فقط. */
(function () {
  if (window.__aqLoaded) return; window.__aqLoaded = true;
  var ONKEY = 'lughati.audio.v1';
  var on = false; try { on = localStorage.getItem(ONKEY) === '1'; } catch (e) {}
  var SLUG = location.pathname.split('/').filter(Boolean).pop() || '';
  var BASE = '/lughati-games/audio/';
  var playing = false, chainP = Promise.resolve();

  var CSS = ''
    + '.aq-toggle{position:fixed;left:10px;bottom:14px;z-index:9992;display:inline-flex;align-items:center;gap:8px;'
    + 'font-family:Cairo,Tahoma,sans-serif;font-weight:900;font-size:15px;color:#0a1f55;background:linear-gradient(135deg,#ffd84d,#ffb703);'
    + 'border:3px solid #fff;border-radius:999px;padding:10px 18px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45)}'
    + '.aq-toggle.off{background:#e2e8f0;color:#334155;opacity:.75}'
    + '.aq-spk{position:absolute;bottom:10px;left:10px;z-index:6;width:56px;height:56px;border-radius:50%;cursor:pointer;'
    + 'background:#ffd84d;color:#0a1f55;display:flex;align-items:center;justify-content:center;'
    + 'border:3px solid #fff;box-shadow:0 3px 12px rgba(0,0,0,.45);padding:0;touch-action:manipulation}'
    + '.aq-spk.playing{background:#0b7a3b;color:#fff}
    + '.aq-spk svg{width:30px;height:30px;display:block;pointer-events:none}'
    + '
    + '.aq-spk[hidden]{display:none}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function norm(s) {
    return (s || '').replace(/[\u064B-\u0652\u0670\u0653-\u0655\u0640]/g, '')
      .replace(/\u0623|\u0625|\u0622/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647')
      .replace(/\s+/g, ' ').trim();
  }
  function srcList() { return (window.LESSON_SRC && window.LESSON_SRC.questions) || []; }
  function idxOf(text) {
    var L = srcList(), t = norm(text);
    for (var i = 0; i < L.length; i += 1) { if (norm(L[i] && L[i].q) === t) return i + 1; }
    return 0;
  }
  function liveIdx(card) {
    var qbox = card.querySelector('.sg-qbox') || card;
    var i = idxOf(qbox.textContent);
    if (!i) i = parseInt(card.getAttribute('data-aqi') || '0', 10) || 0;
    return i;
  }
  function scopeOf(card) { return card.closest('.file-card') || card.parentElement || document; }
  function optsOf(card) {
    var sc = scopeOf(card);
    var list = sc.querySelectorAll('.sg-options .sg-opt');
    if (!list.length) list = sc.querySelectorAll('.sg-opt');
    return Array.prototype.slice.call(list);
  }
  var player = null, unlocked = false;
  function ensurePlayer() {
    if (player) return player;
    player = new Audio();
    player.preload = 'auto';
    player.setAttribute('playsinline', '');
    return player;
  }
  function unlock() {
    if (unlocked) return; unlocked = true;
    try {
      var p = ensurePlayer();
      p.src = 'data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCA';
      p.muted = true;
      var q = p.play();
      if (q && q.then) q.then(function () { p.pause(); p.muted = false; }).catch(function () { p.muted = false; });
      else { p.pause(); p.muted = false; }
    } catch (e) {}
  }
  var Q = [], qi = 0, wd = 0, curBtn = null, TM = 0, PEND = false, curCard = null;
  function nextClip() {
    try {
      if (qi >= Q.length) {
        if (PEND && curCard) { PEND = false; appendOpts(curCard); return; }
        finish();
        return;
      }
      var p = ensurePlayer();
      var url = Q[qi++];
      (window.__aqlog = window.__aqlog || []).push(url);
      p.src = url;
      var pr = p.play();
      if (pr && pr.catch) pr.catch(function (e) { (window.__aqerr = window.__aqerr || []).push(String(e)); });
      clearTimeout(TM);
      var wait = (isFinite(p.duration) && p.duration > 0) ? (p.duration * 1000 + 400) : 7000;
      TM = setTimeout(nextClip, wait);
    } catch (e) {}
  }
  function finish() {
    clearInterval(wd); clearTimeout(TM); playing = false;
    if (curBtn) curBtn.classList.remove('playing');
  }
  function appendOpts(card) {
    var list = optsOf(card);
    if (!list.length) {
      setTimeout(function () {
        if (!playing) return;
        var l2 = optsOf(card);
        if (!l2.length) { finish(); return; }
        buildOpts(card, l2);
      }, 350);
      return;
    }
    buildOpts(card, list);
  }
  function buildOpts(card, list) {
    loadMap().then(function (m) {
      var added = 0;
      list.forEach(function (o) { var h = m[norm(o.textContent)]; if (h) { Q.push(BASE + 'opt/' + h + '.mp3'); added += 1; } });
      if (!added) { finish(); return; }
      nextClip();
    });
  }
  function startQueue(urls, btn) {
    ensurePlayer();
    Q = urls; qi = 0; playing = true; curBtn = btn;
    window.__aqQ = urls.slice();
    clearInterval(wd);
    var p = ensurePlayer();
    p.onended = nextClip;
    p.onerror = nextClip;
    var last = -1, still = 0;
    wd = setInterval(function () {
      try {
        if (qi >= Q.length) { clearInterval(wd); return; }
        var ct = p.currentTime || 0;
        if (isFinite(p.duration) && p.duration > 0 && ct >= p.duration - 0.15) { nextClip(); last = -1; still = 0; return; }
        if (ct === last) { still++; if (still >= 8) { nextClip(); last = -1; still = 0; } } else { still = 0; last = ct; }
      } catch (e) {}
    }, 250);
    nextClip();
  }
  function stop() { try { if (player) { player.pause(); } } catch (e) {} clearTimeout(TM); playing = false; }
  var MAP = null;
  function loadMap() {
    if (MAP) return Promise.resolve(MAP);
    return fetch(BASE + 'qa/' + SLUG + '/map.json', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (m) { MAP = m || {}; return MAP; })
      .catch(function () { MAP = {}; return MAP; });
  }
  function readQuestion(card, btn) {
    if (!AVAIL) return;
    if (playing) { stop(); if (curBtn) curBtn.classList.remove('playing'); return; }
    var i = liveIdx(card); if (!i) return;
    card.setAttribute('data-aqi', String(i));
    btn.classList.add('playing');
    PEND = true; curCard = card;
    startQueue([BASE + 'qa/' + SLUG + '/q' + i + '.mp3'], btn);
  }
  function speakAnswer(card) {
    if (!on) return;
    var i = liveIdx(card); if (!i) return;
    card.setAttribute('data-aqi', String(i));
    if (card.getAttribute('data-ans') === String(i)) return;
    card.setAttribute('data-ans', String(i));
    var url = BASE + 'qa/' + SLUG + '/a' + i + '.mp3';
    if (playing && qi < Q.length) { Q = Q.slice(0, qi).concat([url]); return; }
    startQueue([url], null);
  }
  function maybeAnswer() {
    if (!on || !AVAIL) return;
    var card = document.querySelector('.sg-qwrap[data-aqi]');
    if (!card) return;
    if (document.body.innerText.indexOf('الإجابة الصحيحة') < 0) return;
    var i = liveIdx(card); if (!i) return;
    if (card.getAttribute('data-ans') === String(i)) return;
    card.setAttribute('data-ans', String(i));
    startQueue([BASE + 'qa/' + SLUG + '/a' + i + '.mp3'], null);
  }
  function decorate() {
    var cards = document.querySelectorAll('.sg-qwrap');
    for (var k = 0; k < cards.length; k += 1) {
      var card = cards[k];
      if (card.getAttribute('data-aq') === '1') continue;
      var qbox = card.querySelector('.sg-qbox') || card;
      var i = idxOf(qbox.textContent);
      if (!i) continue;
      card.setAttribute('data-aq', '1'); card.setAttribute('data-aqi', String(i));
      if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
      var b = document.createElement('button');
      b.className = 'aq-spk'; b.type = 'button';
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        + '<path d="M4 9.5h3.2L12 5.5v13L7.2 14.5H4z" fill="currentColor" stroke="currentColor"/>'
        + '<path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.2 5.8a8.6 8.6 0 0 1 0 12.4"/></svg>';
      b.setAttribute('aria-label', 'اقرأ السؤال والأجوبة'); b.hidden = !on || !AVAIL;
      b.onclick = function (ev) { ev.stopPropagation(); unlock(); readQuestion(card, b); };
      card.appendChild(b);
      var sc = scopeOf(card);
      var opts = sc.querySelectorAll('.sg-opt');
      for (var q = 0; q < opts.length; q += 1) {
        if (opts[q].getAttribute('data-aqo') === '1') continue;
        opts[q].setAttribute('data-aqo', '1');
        (function (el) {
          el.addEventListener('click', function () { speakAnswer(card); }, true);
        })(opts[q]);
      }
      if (sc && sc.setAttribute && sc.getAttribute('data-aqopt') !== '1') {
        sc.setAttribute('data-aqopt', '1');
        sc.addEventListener('click', function (ev) {
          var t = ev.target;
          if (t && t.classList && t.classList.contains('sg-opt')) {
            var c = sc.querySelector('.sg-qwrap[data-aqi]');
            if (c) speakAnswer(c);
          }
        }, true);
      }
    }
  }
  var tg = document.createElement('button');
  tg.className = 'aq-toggle' + (on ? '' : ' off'); tg.type = 'button';
  tg.textContent = on ? 'الصوت يعمل' : 'الصوت متوقف';
  tg.setAttribute('aria-label', 'تشغيل أو إيقاف صوت الأسئلة');
  tg.onclick = function () {
    unlock();
    on = !on; try { localStorage.setItem(ONKEY, on ? '1' : '0'); } catch (e) {}
    tg.className = 'aq-toggle' + (on ? '' : ' off');
    tg.textContent = on ? 'الصوت يعمل' : 'الصوت متوقف';
    var bs = document.querySelectorAll('.aq-spk');
    for (var j = 0; j < bs.length; j += 1) bs[j].hidden = !on;
    if (!on) stop();
  };
  var AVAIL = false;
  function boot() {
    if (!document.body) return setTimeout(boot, 200);
    try {
      fetch(BASE + 'qa/' + SLUG + '/q1.mp3', { method: 'HEAD' }).then(function (r) {
        AVAIL = !!r.ok; if (!AVAIL && tg) tg.style.display = 'none';
      }).catch(function () { if (tg) tg.style.display = 'none'; });
    } catch (e) {}
    document.body.appendChild(tg);
    decorate();
    try {
      new MutationObserver(function () { decorate(); maybeAnswer(); })
        .observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
