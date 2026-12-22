/* ===== صوت الأسئلة: يقرأ السؤال والأجوبة الثلاثة، ويقرأ الإجابة الصحيحة عند ظهورها =====
   صوت واحد ثابت (نفس صوت العروض)، مفتاح تشغيل/إيقاف، الافتراضي إيقاف.
   لا يغيّر التصميم: يضيف زر سماعة صغير داخل بطاقة السؤال فقط. */
(function () {
  if (window.__aqLoaded) return; window.__aqLoaded = true;
  var ONKEY = 'lughati.audio.v1';
  var on = false; try { on = localStorage.getItem(ONKEY) === '1'; } catch (e) {}
  var SLUG = location.pathname.split('/').filter(Boolean).pop() || '';
  var BASE = '/lughati-games/audio/';
  var audio = null, playing = false, chainP = Promise.resolve();

  var CSS = ''
    + '.aq-toggle{position:fixed;left:10px;bottom:14px;z-index:9992;display:inline-flex;align-items:center;gap:8px;'
    + 'font-family:Cairo,Tahoma,sans-serif;font-weight:900;font-size:15px;color:#0a1f55;background:linear-gradient(135deg,#ffd84d,#ffb703);'
    + 'border:3px solid #fff;border-radius:999px;padding:10px 18px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45)}'
    + '.aq-toggle.off{background:#e2e8f0;color:#334155;opacity:.75}'
    + '.aq-spk{position:absolute;bottom:10px;left:10px;z-index:6;width:46px;height:46px;border-radius:50%;cursor:pointer;'
    + 'background:#ffd84d;color:#0a1f55;font-size:24px;line-height:1;display:flex;align-items:center;justify-content:center;'
    + 'border:3px solid #fff;box-shadow:0 3px 12px rgba(0,0,0,.45);padding:0;touch-action:manipulation}'
    + '.aq-spk.playing{background:#0b7a3b;color:#fff}'
    + '.aq-spk[hidden]{display:none}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function srcList() { return (window.LESSON_SRC && window.LESSON_SRC.questions) || []; }
  function idxOf(text) {
    var L = srcList(), t = norm(text);
    for (var i = 0; i < L.length; i += 1) { if (norm(L[i] && L[i].q) === t) return i + 1; }
    return 0;
  }
  function play(url) {
    return new Promise(function (res) {
      var done = false;
      function fin() { if (done) return; done = true; res(true); }
      try {
        audio = new Audio(url); audio.preload = 'auto';
        audio.onended = fin; audio.onerror = fin;
        var p = audio.play();
        if (p && p.catch) p.catch(fin);
        var last = -1, still = 0;
        var wd = setInterval(function () {
          try {
            if (!audio) { clearInterval(wd); fin(); return; }
            var ct = audio.currentTime || 0;
            if (isFinite(audio.duration) && audio.duration > 0 && ct >= audio.duration - 0.15) { clearInterval(wd); fin(); return; }
            if (ct === last) { still++; if (still >= 6 && (audio.paused || audio.ended)) { clearInterval(wd); fin(); } } else { still = 0; last = ct; }
          } catch (e) {}
        }, 250);
        setTimeout(function () { clearInterval(wd); fin(); }, 25000);
      } catch (e) { fin(); }
    });
  }
  function stop() { try { if (audio) { audio.pause(); audio.currentTime = 0; } } catch (e) {} playing = false; }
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
    if (playing) { stop(); btn.classList.remove('playing'); return; }
    var i = card.getAttribute('data-aqi'); if (!i) return;
    playing = true; btn.classList.add('playing');
    var opts = Array.prototype.slice.call(card.querySelectorAll('.sg-opt')).map(function (o) { return norm(o.textContent); });
    var chain = loadMap().then(function (m) {
      var c = play(BASE + 'qa/' + SLUG + '/q' + i + '.mp3');
      opts.forEach(function (t) {
        c = c.then(function () { var h = m[t]; return h ? play(BASE + 'opt/' + h + '.mp3') : null; });
      });
      return c;
    });
    chainP = chain.then(function () { playing = false; btn.classList.remove('playing'); });
  }
  function speakAnswer(card) {
    if (!on) return;
    var i = card.getAttribute('data-aqi'); if (!i) return;
    chainP = chainP.then(function () { return play(BASE + 'qa/' + SLUG + '/a' + i + '.mp3'); });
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
      b.className = 'aq-spk'; b.type = 'button'; b.innerHTML = '🔊';
      b.setAttribute('aria-label', 'اقرأ السؤال والأجوبة'); b.hidden = !on || !AVAIL;
      b.onclick = function (ev) { ev.stopPropagation(); readQuestion(card, b); };
      card.appendChild(b);
      card.addEventListener('click', function (ev) {
        var t = ev.target;
        if (t && t.classList && t.classList.contains('sg-opt')) speakAnswer(card);
      }, true);
    }
  }
  var tg = document.createElement('button');
  tg.className = 'aq-toggle' + (on ? '' : ' off'); tg.type = 'button';
  tg.innerHTML = on ? '🔊 الصوت يعمل' : '🔇 الصوت متوقف';
  tg.setAttribute('aria-label', 'تشغيل أو إيقاف صوت الأسئلة');
  tg.onclick = function () {
    on = !on; try { localStorage.setItem(ONKEY, on ? '1' : '0'); } catch (e) {}
    tg.className = 'aq-toggle' + (on ? '' : ' off');
    tg.innerHTML = on ? '🔊 الصوت يعمل' : '🔇 الصوت متوقف';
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
      new MutationObserver(function () { decorate(); })
        .observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
