/* ===== تبديل ترتيب عرض الأسئلة كل جلسة =====
   الأرقام ١ ٢ ٣… تفضل بالترتيب، وكل رقم بيفتح سؤالًا مختلفًا كل جلسة،
   من غير تكرار داخل نفس الجلسة. لا يغيّر نص أي سؤال ولا اختياراته. */
(function () {
  try {
    var L = window.LESSON;
    if (!L || !L.all || !L.all.length) return;
    if (window.__qShuffled) return;
    window.__qShuffled = true;
    var a = L.all, i, j, t;
    // أسئلة «صحيح/خطأ» (علامتا ✔ و✘) تفضل في أول اللوحة عشان الطالب يلاقيها،
    // والباقي بيتخلط عشوائيًا زي الأول.
    var tf = [], rest = [], k;
    for (k = 0; k < a.length; k++) {
      var c = a[k] && a[k].correct;
      if (c === '\u0635\u064e\u062d\u0650\u064a\u062d\u064c' || c === '\u062e\u064e\u0637\u064e\u0623\u064c') tf.push(a[k]); else rest.push(a[k]);
    }
    for (i = rest.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = rest[i]; rest[i] = rest[j]; rest[j] = t;
    }
    if (tf.length) {
      a.length = 0;
      for (k = 0; k < tf.length; k++) a.push(tf[k]);
      for (k = 0; k < rest.length; k++) a.push(rest[k]);
    } else {
      for (i = a.length - 1; i > 0; i--) {
        j = Math.floor(Math.random() * (i + 1));
        t = a[i]; a[i] = a[j]; a[j] = t;
      }
    }
  } catch (e) {}
})();

// ===== طبقة تحسين التجربة: احتفال وحركة — لا تلمس منطق اللعبة =====
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var CSS = ''
    + '.pol-star{position:fixed;pointer-events:none;z-index:9999;font-size:22px;line-height:1;'
    + 'transform:translate(-50%,-50%);animation:polStarFly .9s cubic-bezier(.2,.7,.3,1) forwards}'
    + '@keyframes polStarFly{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}'
    + '20%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.25) rotate(var(--rot))}}'
    + '.pol-puff{position:fixed;pointer-events:none;z-index:9999;width:14px;height:14px;border-radius:50%;'
    + 'transform:translate(-50%,-50%);animation:polPuff .5s ease-out forwards}'
    + '@keyframes polPuff{0%{opacity:.7;transform:translate(-50%,-50%) scale(.6)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.2)}}'
    + '.pol-confetti{position:fixed;top:-12px;width:9px;height:14px;border-radius:2px;pointer-events:none;z-index:9998;'
    + 'animation:polFall linear forwards}'
    + '@keyframes polFall{to{transform:translateY(110vh) rotate(720deg);opacity:.9}}'
    + '.pol-flash{animation:polFlash .6s ease}@keyframes polFlash{0%{filter:brightness(1)}35%{filter:brightness(1.12)}100%{filter:brightness(1)}}'
    + '.pol-final{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;padding:24px 20px 20px;'
    + 'border-radius:28px;background:linear-gradient(180deg,#fffdf6,#fff3cd);border:2px solid rgba(212,160,23,.5);'
    + 'box-shadow:0 26px 64px -32px rgba(28,22,48,.55),0 0 0 8px rgba(255,255,255,.55) inset;font-size:38px;line-height:1.2;'
    + 'animation:polFinalIn .65s cubic-bezier(.2,.8,.3,1) both}'
    + '@keyframes polFinalIn{0%{opacity:0;transform:translateY(20px) scale(.93)}100%{opacity:1;transform:none}}'
    + '.pol-final::before{content:"";position:absolute;inset:-3px;border-radius:30px;z-index:0;'
    + 'background:conic-gradient(from 0deg,rgba(246,211,101,0),rgba(246,211,101,.75),rgba(212,160,23,0) 40%,rgba(246,211,101,.6),rgba(246,211,101,0));'
    + 'filter:blur(12px);opacity:.6;animation:polSpinSlow 8s linear infinite}'
    + '.pol-final>*{position:relative;z-index:1}'
    + '.pol-final-ring{position:relative;width:124px;height:124px;display:grid;place-items:center;margin-top:2px}'
    + '.pol-final-ring svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}'
    + '.pol-ring-bg{fill:none;stroke:rgba(212,160,23,.2);stroke-width:11}'
    + '.pol-ring-fg{fill:none;stroke:#d4a017;stroke-width:11;stroke-linecap:round;transition:stroke-dashoffset 1.2s cubic-bezier(.2,.8,.3,1)}'
    + '.pol-final-pct{font-size:31px;font-weight:900;color:#8a5a00;text-shadow:0 2px 8px rgba(212,160,23,.35)}'
    + '.pol-final-cap{font-size:17px;font-weight:800;letter-spacing:.5px;color:#9a6a00;opacity:.95}'
    + '.pol-final .sg-big{font-size:26px;font-weight:900;color:#0a2f8f!important;background:none!important;'
    + '-webkit-text-fill-color:#0a2f8f!important;text-shadow:0 1px 0 rgba(255,255,255,.9)}'
    + '.pol-final-msg{font-size:25px;font-weight:900;color:#b45309;margin-top:2px;animation:polPulse2 1.8s ease-in-out infinite}'
    + '.pol-final-meta{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;align-items:center;margin-top:6px;'
    + 'padding-top:8px;border-top:1px dashed rgba(180,83,9,.35);width:100%}'
    + '.pol-final-meta span{font-size:16px;font-weight:800;color:#7c4a02;background:rgba(255,255,255,.7);'
    + 'border:1px solid rgba(212,160,23,.35);border-radius:999px;padding:3px 12px}'
    + '@keyframes polPulse2{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}';
  var st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  function burst(x, y, glyphs, n) {
    for (var i = 0; i < n; i += 1) {
      var s = document.createElement('span');
      s.className = 'pol-star';
      s.textContent = glyphs[i % glyphs.length];
      var a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
      var r = 46 + Math.random() * 54;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.setProperty('--dx', (Math.cos(a) * r).toFixed(1) + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * r - 24).toFixed(1) + 'px');
      s.style.setProperty('--rot', Math.round(Math.random() * 180 - 90) + 'deg');
      s.style.animationDelay = (Math.random() * 0.08).toFixed(2) + 's';
      document.body.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 1150); }(s));
    }
  }
  function puff(el, color) {
    var b = el.getBoundingClientRect();
    var p = document.createElement('div');
    p.className = 'pol-puff';
    p.style.left = (b.left + b.width / 2) + 'px';
    p.style.top = (b.top + b.height / 2) + 'px';
    p.style.background = color;
    document.body.appendChild(p);
    setTimeout(function () { p.remove(); }, 560);
  }
  function confetti(n) {
    var colors = ['#d4a017', '#f6d365', '#17a34a', '#2563eb', '#dc2626', '#9333ea'];
    for (var i = 0; i < n; i += 1) {
      var c = document.createElement('div');
      c.className = 'pol-confetti';
      c.style.left = (Math.random() * 100) + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = (1.6 + Math.random() * 1.6).toFixed(2) + 's';
      c.style.animationDelay = (Math.random() * 0.5).toFixed(2) + 's';
      document.body.appendChild(c);
      (function (el) { setTimeout(function () { el.remove(); }, 3600); }(c));
    }
  }


  // إعادة حركة دخول السؤال عند تغيّر نصّه
  var lastQ = '';
  function qReveal() {
    var box = document.querySelector('.sg-qbox,.sg-qwrap');
    if (!box) return;
    var txt = (box.innerText || '').slice(0, 160);
    if (txt === lastQ) return;
    lastQ = txt;
    box.classList.remove('pol-qin');
    void box.offsetWidth;
    box.classList.add('pol-qin');
    var opts = box.parentElement ? box.parentElement.querySelectorAll('.sg-opt') : [];
    [].forEach.call(opts, function (o, i) {
      o.classList.remove('pol-oin');
      void o.offsetWidth;
      o.style.animationDelay = (0.05 + i * 0.06).toFixed(2) + 's';
      o.classList.add('pol-oin');
    });
  }
  var qObs = new MutationObserver(function () { qReveal(); });


  function celebrate(el) {
    if (!el || el.dataset.polRight === '1') return;
    el.dataset.polRight = '1';
    var b = el.getBoundingClientRect();
    burst(b.left + b.width / 2, b.top + b.height / 2, ['⭐', '✨', '🌟', '💫'], 9);
    var host = el.closest('.sg-qbox,.sg-qwrap,.sg-board') || document.body;
    host.classList.remove('pol-flash');
    void host.offsetWidth;
    host.classList.add('pol-flash');
  }
  function markWrong(el) {
    if (!el || el.dataset.polWrong === '1') return;
    el.dataset.polWrong = '1';
    puff(el, 'rgba(220,38,38,.5)');
  }
  function cheer(el) {
    if (!el || el.dataset.polWin === '1') return;
    el.dataset.polWin = '1';
    confetti(40);
  }
  function toInt(s) {
    var map = { '\u0660': '0', '\u0661': '1', '\u0662': '2', '\u0663': '3', '\u0664': '4', '\u0665': '5', '\u0666': '6', '\u0667': '7', '\u0668': '8', '\u0669': '9' };
    var out = '';
    for (var i = 0; i < s.length; i += 1) {
      var c = s.charAt(i);
      out += (map[c] !== undefined ? map[c] : c);
    }
    return parseInt(out, 10) || 0;
  }
  function arNum(n) {
    var d = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
    return String(n).replace(/\d/g, function (x) { return d.charAt(+x); });
  }

  // شاشة النتيجة النهائية: حلقة نسبة + رسالة تشجيع + احتفال
  function enhanceFinal() {
    var host = document.querySelector('.sg-stars');
    if (!host || host.dataset.polFinal === '1') return;
    var big = host.querySelector('.sg-big');
    if (!big) return;
    var nums = (big.textContent || '').match(/[\u0660-\u06690-9]+/g) || [];
    if (nums.length < 2) return;
    var score = toInt(nums[0]);
    var total = toInt(nums[1]);
    if (!total) return;
    host.dataset.polFinal = '1';
    host.classList.add('pol-final');
    var pct = Math.round(score * 100 / total);
    var ring = document.createElement('div');
    ring.className = 'pol-final-ring';
    ring.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true">'
      + '<circle class="pol-ring-bg" cx="60" cy="60" r="50"></circle>'
      + '<circle class="pol-ring-fg" cx="60" cy="60" r="50"></circle></svg>'
      + '<span class="pol-final-pct">' + arNum(pct) + '\u066A</span>';
    var cap = document.createElement('div');
    cap.className = 'pol-final-cap';
    cap.textContent = 'النتيجة النهائية';
    host.insertBefore(cap, host.firstChild);
    host.insertBefore(ring, host.firstChild.nextSibling);
    var fg = ring.querySelector('.pol-ring-fg');
    var C = 2 * Math.PI * 50;
    fg.style.strokeDasharray = C.toFixed(1);
    fg.style.strokeDashoffset = C.toFixed(1);
    setTimeout(function () { fg.style.strokeDashoffset = (C * (1 - pct / 100)).toFixed(1); }, 120);
    var msg = document.createElement('div');
    msg.className = 'pol-final-msg';
    msg.textContent = pct >= 90 ? 'بطل! أداء مبهر \uD83C\uDFC6' : pct >= 80 ? 'ممتاز جدًا \uD83C\uDF1F' : pct >= 50 ? 'أحسنت، تقدّم جيد \uD83D\uDC4D' : 'حاول مرة تانية، أنت تقدر \uD83D\uDCAA';
    host.appendChild(msg);
    var turn = document.querySelector('.sg-turn');
    var nm = '';
    if (turn) {
      var tt = (turn.innerText || '').split(':');
      if (tt.length > 1) nm = tt.slice(1).join(':').replace(/[<>]/g, '').trim();
    }
    var ds = '';
    try {
      ds = new Date().toLocaleDateString('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e1) {
      try { ds = new Date().toLocaleDateString('ar-SA'); } catch (e2) { ds = ''; }
    }
    var meta = document.createElement('div');
    meta.className = 'pol-final-meta';
    meta.innerHTML = (nm ? '<span class="pol-final-name">\u0627\u0644\u0637\u0627\u0644\u0628: ' + nm + '</span>' : '')
      + (ds ? '<span class="pol-final-date">' + ds + '</span>' : '');
    if (meta.innerHTML) host.appendChild(meta);
    confetti(70);
    setTimeout(function () { confetti(35); }, 750);
  }

  function scan() {
    enhanceFinal();
    var opts = document.querySelectorAll('.sg-opt');
    for (var i = 0; i < opts.length; i += 1) {
      var c = opts[i].className || '';
      if (c.indexOf('sg-right') > -1) celebrate(opts[i]);
      else if (c.indexOf('sg-wrong') > -1) markWrong(opts[i]);
    }
    var wins = document.querySelectorAll('.sg-win');
    for (var j = 0; j < wins.length; j += 1) cheer(wins[j]);
  }

  var seen = new WeakSet();
  var obs = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      var el = m.target;
      if (!el || el.nodeType !== 1) return;
      var cls = (el.className || '').toString();
      if (!cls) return;
      if (/\bsg-right\b/.test(cls)) celebrate(el);
      else if (/\bsg-wrong\b/.test(cls)) markWrong(el);
      else if (/\bsg-win\b/.test(cls)) cheer(el);
    });
  });
  function start() {
    if (!document.body) return;
    obs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
    qObs.observe(document.body, { subtree: true, childList: true, characterData: true });
    setInterval(scan, 400);
    qReveal();
    enhanceFinal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
}());

/* ===== شريط ثابت في كل شاشات اللعبة: «⌂ الرئيسية» + «← رجوع» ===== */
(function () {
  if (document.querySelector('.gamebar')) return;
  var CSS = '.gamebar{position:fixed;top:8px;left:12px;z-index:9000;display:flex;gap:8px;align-items:center;'
    + 'flex-wrap:wrap;row-gap:6px;max-width:calc(100vw - 24px);padding:2px 5px;border-radius:999px;'
    + 'background:linear-gradient(180deg,rgba(3,15,58,.92),rgba(10,42,138,.82));backdrop-filter:blur(8px);'
    + 'box-shadow:0 14px 30px -18px rgba(0,0,0,.9)}'
    + '.gamebar a{display:inline-block;color:#ffd84d;text-decoration:none;font-family:"Cairo","Tahoma",sans-serif;'
    + 'font-weight:900;font-size:14px;line-height:1;background:rgba(255,255,255,.12);border:1px solid rgba(255,216,77,.45);'
    + 'border-radius:999px;padding:8px 16px;backdrop-filter:blur(6px);box-shadow:0 6px 18px -10px rgba(0,0,0,.6);cursor:pointer}'
    + '.gamebar a:hover{background:rgba(255,255,255,.22)}'
    + '.gamebar a.home{border-color:rgba(34,211,238,.55);color:#a5f3fc}'
    + '.lmkids{display:flex;gap:5px;align-items:center;order:9;margin-inline-start:2px}'
    + '.lmkids img{width:30px;height:30px;border-radius:50%;object-fit:cover;display:block;'
    + 'border:2px solid rgba(255,216,77,.55);background:#0b2a6b;box-shadow:0 6px 14px -8px rgba(0,0,0,.7)}'
    + '@media (max-width:700px){.lmkids{display:none}}'
    + '@media (max-width:520px){.gamebar a{font-size:11px;padding:5px 8px;line-height:.95}.gamebar{top:2px;left:6px;gap:4px;max-width:calc(100vw - 12px)}}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  var IC_HOME='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:5px"><path d="M12 3 3 10.2V21h6v-6h6v6h6V10.2Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';
  var IC_BACK='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:5px"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var IC_LIST='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:5px"><path d="M8 6h12M8 12h12M8 18h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4" cy="6" r="1.6" fill="currentColor"/><circle cx="4" cy="12" r="1.6" fill="currentColor"/><circle cx="4" cy="18" r="1.6" fill="currentColor"/></svg>';
  var bar = document.createElement('div'); bar.className = 'gamebar';
  var home = document.createElement('a'); home.className = 'home'; home.href = '/lughati-games/';
  home.innerHTML = IC_HOME + 'الرئيسية'; home.setAttribute('aria-label', 'الصفحة الرئيسية');
  var back = document.createElement('a'); back.className = 'back'; back.href = '#';
  back.innerHTML = IC_BACK + 'رجوع'; back.setAttribute('aria-label', 'رجوع');
  back.onclick = function (ev) {
    ev.preventDefault();
    if (window.history.length > 1) window.history.back();
    else window.location.href = '/lughati-games/';
  };
  bar.appendChild(home); bar.appendChild(back);
  try {
    var sc = document.currentScript || [].slice.call(document.scripts).filter(function (x) { return /polish\.js/.test(x.src); })[0];
    var base = sc && sc.src ? sc.src.replace(/polish\.js.*$/, '') : '/lughati-games/';
    var host = bar;
    if (!host) return;
    var fig = document.createElement('div'); fig.className = 'lmkids'; fig.setAttribute('aria-hidden', 'true');
    ['img/kid-boy.webp', 'img/kid-teacher.webp', 'img/kid-check.webp', 'img/av-check.webp'].forEach(function (rel) {
      var im = document.createElement('img');
      im.src = base + rel; im.alt = '';
      fig.appendChild(im);
    });
    host.appendChild(fig);
  } catch (e) {}
  document.body.appendChild(bar);
  /* الشريط يتمحور على حافة كارت الدرس نفسها: الأفاتارات ما تخرجش عن الكارت */
  function alignBar() {
    try {
      var card = document.querySelector('.file-card');
      var gap = window.innerWidth <= 520 ? 8 : 12;
      if (!card) { bar.style.left = gap + 'px'; bar.style.maxWidth = ''; return; }
      var r = card.getBoundingClientRect();
      var left = Math.max(gap, Math.round(r.left + gap));
      bar.style.left = left + 'px';
      bar.style.maxWidth = Math.min(Math.round(r.width - gap * 2), window.innerWidth - left - gap) + 'px';
    } catch (e) {}
  }
  alignBar();
  [80, 400, 1200].forEach(function (t) { setTimeout(alignBar, t); });
  window.addEventListener('resize', alignBar);
  /* الشريط يختفي وأنت بتنزل، ويرجع لما تطلع — عشان ما يغطيش المحتوى أثناء القراءة */
  (function () {
    var sc = document.getElementById('root');
    var last = 0, hide = false;
    bar.style.transition = 'transform .22s ease, opacity .22s ease';
    function onScroll() {
      var y = sc ? sc.scrollTop : (window.scrollY || document.documentElement.scrollTop || 0);
      if (y > last + 6 && y > 70) {
        if (!hide) { hide = true; bar.style.transform = 'translateY(-160%)'; bar.style.opacity = '0'; bar.style.pointerEvents = 'none'; }
      } else if (y < last - 6 || y <= 70) {
        if (hide) { hide = false; bar.style.transform = ''; bar.style.opacity = ''; bar.style.pointerEvents = ''; }
      }
      last = y;
    }
    (sc || window).addEventListener('scroll', onScroll, { passive: true });
  })();

  window.addEventListener('orientationchange', alignBar);
})();

/* ===== «كل أسئلة الدرس»: قائمة نصية كاملة للبنك مع الإجابات ===== */
(function () {
  var CSS = ''
    + '.gamebar a.bank{border-color:rgba(255,216,77,.75);color:#ffe9a8;background:rgba(255,216,77,.18)}'
    + '#lbWrap{position:fixed;inset:0;z-index:9500;display:none;background:rgba(3,15,58,.86);backdrop-filter:blur(6px);padding:16px;overflow:auto}'
    + '#lbWrap.on{display:block}'
    + '.lb-card{max-width:860px;margin:0 auto;border-radius:24px;border:3px solid #ffd84d;background:linear-gradient(160deg,#04102f,#0a2a6a 70%,#061a4d);'
    + 'box-shadow:0 24px 60px rgba(0,0,0,.6);padding:18px 16px 22px;color:#fff;font-family:"Cairo","Tahoma",sans-serif;direction:rtl}'
    + '.lb-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:2px solid rgba(255,216,77,.35);padding-bottom:12px;margin-bottom:12px}'
    + '.lb-head h2{margin:0;font-family:"Aref Ruqaa","Cairo",serif;font-size:clamp(18px,3.4vw,26px);color:#ffd84d}'
    + '.lb-head .lb-n{font-size:13px;color:#bfe0ff;font-weight:700}'
    + '.lb-x{border:0;background:linear-gradient(180deg,#fff6cc,#ffd84d 50%,#ffb703);color:#241a00;font-weight:900;'
    + 'border-radius:999px;padding:8px 18px;cursor:pointer;font-family:"Cairo",sans-serif;font-size:15px}'
    + '.lb-list{display:grid;gap:10px}'
    + '.lb-i{background:rgba(255,255,255,.07);border:1.5px solid rgba(255,216,77,.35);border-radius:16px;padding:12px 14px}'
    + '.lb-q{font-weight:800;font-size:15.5px;line-height:1.85;margin:0 0 6px}'
    + '.lb-i .num{display:inline-block;min-width:26px;color:#ffd84d;font-weight:900}'
    + '.lb-cat{display:inline-block;font-size:11.5px;font-weight:800;color:#a5f3fc;border:1px solid rgba(34,211,238,.45);'
    + 'border-radius:999px;padding:1px 9px;margin-inline-start:6px;vertical-align:middle}'
    + '.lb-a{color:#9dffc4;font-weight:900;font-size:14.5px;margin:0}'
    + '.lb-o{color:#cfe0ff;font-size:12.5px;margin:4px 0 0;opacity:.9}'
    + '.lb-w{color:#ffe9a8;font-size:12.5px;margin:4px 0 0;opacity:.85}'
    + '@media (max-width:520px){.lb-card{padding:12px 10px 18px;border-radius:18px}.lb-q{font-size:14px}.lb-a{font-size:13.5px}}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  var wrap = null;
  function close() { if (wrap) { wrap.classList.remove('on'); document.documentElement.style.overflow = ''; } }
  function open(S) {
    if (!wrap) {
      wrap = document.createElement('div'); wrap.id = 'lbWrap';
      wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
      document.body.appendChild(wrap);
    }
    var rows = (S.questions || []).map(function (q, i) {
      var opts = [q.correct].concat(q.wrong || []);
      return '<div class="lb-i"><p class="lb-q"><span class="num">' + (i + 1) + '.</span>' + esc(q.q)
        + (q.cat ? '<span class="lb-cat">' + esc(q.cat) + '</span>' : '') + '</p>'
        + '<p class="lb-a">الإجابة: ' + esc(q.correct) + '</p>'
        + (opts.length > 1 ? '<p class="lb-o">الاختيارات: ' + opts.map(esc).join(' / ') + '</p>' : '')
        + (q.why ? '<p class="lb-w">' + esc(q.why) + '</p>' : '')
        + '</div>';
    }).join('');
    wrap.innerHTML = '<div class="lb-card"><div class="lb-head"><div><h2>كل أسئلة الدرس</h2>'
      + '<div class="lb-n">' + esc(S.title || '') + ' — ' + (S.questions || []).length + ' سؤالًا</div></div>'
      + '<button class="lb-x" type="button">إغلاق</button></div><div class="lb-list">' + rows + '</div></div>';
    wrap.querySelector('.lb-x').onclick = close;
    wrap.classList.add('on');
    wrap.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }
  var IC_LIST = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:5px"><path d="M8 6h12M8 12h12M8 18h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4" cy="6" r="1.6" fill="currentColor"/><circle cx="4" cy="12" r="1.6" fill="currentColor"/><circle cx="4" cy="18" r="1.6" fill="currentColor"/></svg>';
  function addBtn(S) {
    var bar = document.querySelector('.gamebar');
    if (!bar || document.getElementById('lbBtn')) return;
    var a = document.createElement('a');
    a.id = 'lbBtn'; a.className = 'bank'; a.href = '#';
    a.innerHTML = IC_LIST + 'كل الأسئلة (' + String((S.questions || []).length).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) + ')';
    a.onclick = function (ev) { ev.preventDefault(); open(S); };
    bar.appendChild(a);
  }
  function boot() {
    var tries = 0;
    (function wait() {
      var S = window.LESSON_SRC;
      if (S && S.questions && S.questions.length) { addBtn(S); return; }
      if (tries++ < 60) setTimeout(wait, 250);
    }());
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}());

/* ===== أرقام العدّادات في «بابليس» ذهبية عشان الرقم يبان ===== */
(function () {
  var CSS = '.pol-num{display:inline-block;min-width:1.7em;padding:1px 8px;margin:0 3px;border-radius:999px;'
    + 'background:linear-gradient(180deg,#ffe27a,#f2b52e);color:#0a2a6b;font-weight:900;'
    + 'font-family:Cairo,Tahoma,sans-serif;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.25)}'
    + '.sg-cat{display:inline-block;padding:5px 16px;margin:0 auto 6px;border-radius:999px;'
    + 'background:linear-gradient(180deg,#123a8f,#0b2a6b);color:#ffe9a3 !important;border:1px solid rgba(255,216,77,.55);'
    + 'font:800 13.5px/1.6 Cairo,Tahoma,sans-serif;text-align:center;box-shadow:0 3px 10px rgba(0,0,0,.22)}';
  function ensure() {
    if (document.getElementById('pol-num-css')) return;
    var st = document.createElement('style');
    st.id = 'pol-num-css'; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  var RE = /[٠-٩0-9]+/g;
  function wrap(el) {
    if (!el || el.getAttribute('data-polnum') === '1') return;
    if (el.querySelector('.pol-num')) { el.setAttribute('data-polnum', '1'); return; }
    var html = el.innerHTML;
    if (!RE.test(html)) { RE.lastIndex = 0; return; }
    RE.lastIndex = 0;
    // بنلف الأرقام اللي برّه أي وسم موجود
    var out = '', i = 0, m;
    var tagRe = /<[^>]+>/g;
    var tokens = [];
    var last = 0;
    while ((m = tagRe.exec(html))) {
      tokens.push({ t: html.slice(last, m.index), tag: false });
      tokens.push({ t: m[0], tag: true });
      last = m.index + m[0].length;
    }
    tokens.push({ t: html.slice(last), tag: false });
    tokens.forEach(function (tk) {
      if (tk.tag) { out += tk.t; return; }
      out += tk.t.replace(RE, function (d) { return '<span class="pol-num">' + d + '</span>'; });
    });
    el.innerHTML = out;
    el.setAttribute('data-polnum', '1');
  }
  function run() {
    ensure();
    var list = document.querySelectorAll('.sg-hint, .sg-count, .sg-cat');
    for (var i = 0; i < list.length; i++) wrap(list[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  try { new MutationObserver(function () { run(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
})();

/* ===== إزالة أي إيموجي من نصوص الصفحة (بيطلع مربعات على أجهزة كتير) ===== */
(function () {
  var RE = /[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2460}-\u{24FF}\u{25A0}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu;
  function clean(node) {
    if (!node || !node.nodeValue) return;
    var v = node.nodeValue;
    if (!RE.test(v)) { RE.lastIndex = 0; return; }
    RE.lastIndex = 0;
    var n = v.replace(RE, '').replace(/\s{2,}/g, ' ').replace(/^[\s\-–—]+/, '');
    if (n !== v) node.nodeValue = n;
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { clean(root); return; }
    if (root.nodeType !== 1) return;
    var tag = root.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'svg' || tag === 'SVG') return;
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n; while ((n = tw.nextNode())) clean(n);
  }
  function run() { try { walk(document.body); } catch (e) {} }
  run();
  setTimeout(run, 800); setTimeout(run, 2500);
  var t = null;
  try {
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 250); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (e) {}
})();

/* ===== يفصل شريط التنقل العلوي عن اللافتة الصفراء (ديسكتوب) ===== */
(function () {
  function navBottom() {
    var els = document.querySelectorAll('div,header,nav,section'), i, best = 0;
    for (i = 0; i < els.length; i++) {
      var e = els[i], r = e.getBoundingClientRect();
      if (r.top < 90 && r.height >= 24 && r.height <= 90 && r.width > 120 && r.bottom < 200) {
        best = Math.max(best, r.bottom);
      }
    }
    return best;
  }
  function fixTop() {
    if (window.innerWidth <= 700) return;
    var el = document.querySelector('.sg-name');
    if (!el) return;
    var nb = navBottom();
    if (!nb) return;
    el.style.setProperty('margin-top', Math.round(nb + 10) + 'px', 'important');
  }
  [250, 700, 1400, 2500].forEach(function (t) { setTimeout(fixTop, t); });
  window.addEventListener('resize', function () { setTimeout(fixTop, 200); });
})();

/* ===== أسئلة «صَحِيح / خَطَأ»: تكبير علامتي ✔ و✘ وتسميتها لقارئ الشاشة ===== */
(function () {
  var CSS = ''
    + '.sg-opt.sg-tf{font-size:24px !important;line-height:1.1 !important;font-weight:900 !important;'
    + 'min-height:74px;display:flex;align-items:center;justify-content:center;padding:10px 8px !important}'
    + '.sg-opt.sg-tf-yes{color:#0b7a3b !important}'
    + '.sg-opt.sg-tf-no{color:#b91c1c !important}'
    + '.sg-tf-badge{display:block;font-size:13px;font-weight:900;line-height:1.4;opacity:.85;margin-top:2px}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  function tag() {
    var opts = document.querySelectorAll('.sg-opt');
    for (var i = 0; i < opts.length; i += 1) {
      var b = opts[i];
      if (b.dataset.tfDone === '1') continue;
      var t = (b.textContent || '').trim();
      if (t === '\u0635\u064e\u062d\u0650\u064a\u062d\u064c' || t === '\u0635\u062d\u064a\u062d') {
        b.classList.add('sg-tf', 'sg-tf-yes'); b.setAttribute('aria-label', '\u0635\u064e\u062d\u064a\u062d'); b.dataset.tfDone = '1';
      } else if (t === '\u062e\u064e\u0637\u064e\u0623\u064c' || t === '\u062e\u0637\u0623') {
        b.classList.add('sg-tf', 'sg-tf-no'); b.setAttribute('aria-label', '\u062e\u064e\u0637\u064e\u0623'); b.dataset.tfDone = '1';
      }
    }
  }
  setInterval(tag, 350);
  document.addEventListener('DOMContentLoaded', tag);
  tag();
})();

/* ===== لعبة «صح وخطأ» بدل «طابق الكلمات» — تالت ابتدائي ترم تاني فقط ===== */
(function () {
  if (!/\/g3-s2-/.test(location.pathname)) return;
  var TF_AUDIO = {"g3-s2-u5-taqweem5":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u5-ikhtibar5":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u6-l0":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u6-l1":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47],"g3-s2-u5-l0":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u6-taqweem6":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u6-ikhtibar6":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u6-l2":[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-murajaa":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u5-l1":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u5-l2":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u8-l0":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u8-l3":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u7-ikhtibar7":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u7-taqweem7":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u7-l2":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u7-l3":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u8-taqweem8":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38],"g3-s2-u7-l0":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u8-ikhtibar8":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u7-l1":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50],"g3-s2-u8-l2":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50]};
  var CSS = ''
    + '.sgtf-ov{position:fixed;inset:0;z-index:99999;background:rgba(8,12,30,.8);display:flex;align-items:center;justify-content:center;padding:14px}'
    + '.sgtf-panel{position:relative;background:#fff;border-radius:22px;max-width:640px;width:100%;padding:22px 18px;box-shadow:0 24px 60px rgba(0,0,0,.4);direction:rtl;text-align:center;max-height:92vh;overflow:auto}'
    + '.sgtf-ins{font-size:15px;font-weight:800;color:#475569;margin:2px 0 8px}'
    + '.sgtf-h{font-size:17px;font-weight:900;color:#0f4c81;margin-bottom:4px}'
    + '.sgtf-spk{display:none;margin:2px auto 0;width:56px;height:56px;border-radius:50%;border:2px solid #0f4c81;background:#e8f1fb;font-size:24px;cursor:pointer}'
    + '.sgtf-q{font-size:29px;font-weight:900;line-height:1.9;color:#12233d;margin:16px 0 20px}'
    + '.sgtf-b{display:flex;gap:12px;justify-content:center}'
    + '.sgtf-b button{flex:1;min-height:84px;border-radius:18px;border:2px solid #cbd5e1;background:#f8fafc;font-size:30px;font-weight:900;cursor:pointer}'
    + '.sgtf-b button.yes{color:#0f172a;border-color:#94a3b8;background:#f8fafc}'
    + '.sgtf-b button.no{color:#0f172a;border-color:#94a3b8;background:#f8fafc}'
    + '.sgtf-b button:disabled{opacity:.55;cursor:default}'
    + '.sgtf-fb{margin-top:16px;font-size:18px;font-weight:900;line-height:1.7}'
    + '.sgtf-ok{color:#0b7a3b}.sgtf-bad{color:#b91c1c}'
    + '.sgtf-why{font-size:15px;font-weight:700;color:#334155;margin-top:8px;line-height:1.8}'
    + '.sgtf-next{margin-top:16px;padding:13px 26px;border-radius:14px;border:0;background:#0f4c81;color:#fff;font-size:17px;font-weight:900;cursor:pointer}'
    + '.sgtf-x{position:absolute;top:10px;left:10px;width:38px;height:38px;border-radius:50%;border:0;background:#e2e8f0;font-size:18px;font-weight:900;cursor:pointer}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.charAt(+d); }); }
  function play(name) {
    try { var a = new Audio('/lughati-games/sounds/' + name + '.mp3'); a.volume = .95; a.play(); } catch (e) {}
  }
  function indexMap() {
    var src = (window.LESSON_SRC && window.LESSON_SRC.questions) || [], m = {}, k = 0, i;
    for (i = 0; i < src.length; i += 1) {
      if (src[i] && src[i].cat === '\u0635\u064e\u062d\u0650\u064a\u062d\u064c \u0623\u064e\u0645\u0652 \u062e\u064e\u0637\u064e\u0623\u064c') { k += 1; m[src[i].q] = k; }
    }
    return m;
  }
  function pool() {
    var L = window.LESSON, out = [], a, i, q, m = indexMap();
    if (!L || !L.all) return out;
    a = L.all;
    for (i = 0; i < a.length; i += 1) {
      q = a[i];
      if (q && q.cat === '\u0635\u064e\u062d\u0650\u064a\u062d\u064c \u0623\u064e\u0645\u0652 \u062e\u064e\u0637\u064e\u0623\u064c' && q.options && q.options.length === 2) if (m[q.q]) out.push({ q: q, n: m[q.q] });
    }
    for (i = out.length - 1; i > 0; i -= 1) { var j = Math.floor(Math.random() * (i + 1)), t = out[i]; out[i] = out[j]; out[j] = t; }
    return out.slice(0, 50);
  }
  function open() {
    var items = pool();
    if (!items.length) return;
    var i = 0, score = 0, b1v = '', b2v = '';
    var ov = document.createElement('div'); ov.className = 'sgtf-ov';
    var p = document.createElement('div'); p.className = 'sgtf-panel'; ov.appendChild(p);
    var x = document.createElement('button'); x.className = 'sgtf-x'; x.textContent = '\u00d7';
    x.onclick = function () { ov.remove(); };
    p.appendChild(x);
    var ins = document.createElement('div'); ins.className = 'sgtf-ins'; ins.textContent = '\u0627\u0642\u0652\u0631\u064e\u0623\u0650 \u0627\u0644\u0652\u0639\u0650\u0628\u064e\u0627\u0631\u064e\u0629\u064e\u060c \u062b\u064f\u0645\u0651\u064e \u0627\u062e\u0652\u062a\u064e\u0631\u0652: \u0635\u064e\u062d\u0650\u064a\u062d\u064c \u0623\u064e\u0645\u0652 \u062e\u064e\u0637\u064e\u0623\u064c.';
    var h = document.createElement('div'); h.className = 'sgtf-h';
    var qEl = document.createElement('div'); qEl.className = 'sgtf-q';
    var b1 = document.createElement('button'); b1.className = 'yes'; b1.textContent = '\u0635\u064e\u062d\u0650\u064a\u062d\u064c';
    var b2 = document.createElement('button'); b2.className = 'no'; b2.textContent = '\u062e\u064e\u0637\u064e\u0623\u064c';
    var bw = document.createElement('div'); bw.className = 'sgtf-b'; bw.appendChild(b1); bw.appendChild(b2);
    var spk = document.createElement('button'); spk.className = 'sgtf-spk'; spk.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="#0f4c81"><path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>'; spk.setAttribute('aria-label', '\u0627\u0633\u0645\u0639 \u0627\u0644\u0633\u0624\u0627\u0644');
    var SLUG = location.pathname.split('/').filter(Boolean).pop();
    spk.onclick = function () { try { var a = new Audio('/lughati-games/audio/tf/' + SLUG + '/q' + items[i].n + '.mp3'); a.play(); } catch (e) {} };
    if (!TF_AUDIO[SLUG]) { fetch('/lughati-games/audio/tf/' + SLUG + '/q1.mp3', { method: 'HEAD' }).then(function (r) { if (r.ok) { spk.style.display = 'inline-block'; spk.dataset.ok = '1'; } }).catch(function () {}); }
    var fb = document.createElement('div'); fb.className = 'sgtf-fb';
    var next = document.createElement('button'); next.className = 'sgtf-next'; next.textContent = '\u0627\u0644\u0633\u0651\u064f\u0624\u0627\u0644 \u0627\u0644\u062a\u0651\u064e\u0627\u0644\u064a'; next.style.display = 'none';
    p.appendChild(ins); p.appendChild(h); p.appendChild(spk); p.appendChild(qEl); p.appendChild(bw); p.appendChild(fb); p.appendChild(next);
    document.body.appendChild(ov);

    function render() {
      var q = items[i].q;
      h.textContent = '\u0635\u064e\u062d\u0650\u064a\u062d\u064c \u0623\u064e\u0645\u0652 \u062e\u064e\u0637\u064e\u0623\u064c \u00b7 ' + ar(i + 1) + '/' + ar(items.length);
      qEl.textContent = q.q;
      if (TF_AUDIO[SLUG]) { spk.style.display = (TF_AUDIO[SLUG].indexOf(items[i].n) >= 0) ? 'inline-block' : 'none'; }
      fb.textContent = ''; next.style.display = 'none';
      b1v = q.options[0]; b2v = q.options[1];
      b1.textContent = b1v; b2.textContent = b2v;
      [b1, b2].forEach(function (x) { x.style.borderColor = ''; x.style.background = ''; });
      b1.disabled = false; b2.disabled = false;
    }
    function answer(chosen) {
      var q = items[i].q, correct = q.options[q.answer], ok = (chosen === correct);
      b1.disabled = true; b2.disabled = true;
      var bset = [[b1v, b1], [b2v, b2]];
      bset.forEach(function (pr) { if (pr[0] === correct) { pr[1].style.borderColor = '#0b7a3b'; pr[1].style.background = '#dcfce7'; } else if (pr[0] === chosen) { pr[1].style.borderColor = '#b91c1c'; pr[1].style.background = '#fee2e2'; } });
      if (ok) { score += 1; fb.className = 'sgtf-fb sgtf-ok'; fb.textContent = '\u062c\u064e\u0648\u064e\u0627\u0628\u064c \u0635\u064e\u062d\u0650\u064a\u062d\u064c'; play('cheer'); }
      else { fb.className = 'sgtf-fb sgtf-bad'; fb.textContent = '\u0627\u0644\u0625\u0650\u062c\u064e\u0627\u0628\u064e\u0629\u064f \u0627\u0644\u0635\u0651\u064e\u062d\u0650\u064a\u062d\u064e\u0629\u064f: ' + correct; play('sad'); }
      if (q.why) { var w = document.createElement('div'); w.className = 'sgtf-why'; w.textContent = q.why; fb.appendChild(w); }
      next.style.display = 'inline-block';
    }
    b1.onclick = function () { answer(b1v); };
    b2.onclick = function () { answer(b2v); };
    next.onclick = function () {
      i += 1;
      if (i >= items.length) {
        h.textContent = '\u0627\u0646\u062a\u0647\u064e\u062a\u0650 \u0627\u0644\u0644\u0651\u064e\u0639\u0628\u0629';
        qEl.textContent = '\u0646\u064e\u062a\u0650\u064a\u062c\u064e\u062a\u064f\u0643: ' + ar(score) + ' \u0645\u0650\u0646\u0652 ' + ar(items.length);
        bw.style.display = 'none'; next.style.display = 'none'; fb.textContent = '';
        play('champ_intro');
        var again = document.createElement('button'); again.className = 'sgtf-next'; again.textContent = '\u0627\u0644\u0639\u064e\u0628\u0652 \u0645\u064e\u0631\u0651\u064e\u0629\u064b \u0623\u064f\u062e\u0631\u0649';
        again.onclick = function () { ov.remove(); open(); };
        p.appendChild(again);
        return;
      }
      render();
    };
    render();
  }

  function swap() {
    var btns = document.querySelectorAll('button'), i;
    for (i = 0; i < btns.length; i += 1) {
      var b = btns[i];
      if (b.dataset.sgtf === '1') continue;
      if (/\u0637\u0627\u0628\u0642 \u0627\u0644\u0643\u0644\u0645\u0627\u062a/.test(b.textContent || '')) {
        var nb = b.cloneNode(true);
        nb.dataset.sgtf = '1';
        nb.textContent = '\u2705 \u0635\u062d \u0648\u062e\u0637\u0623';
        nb.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); }, true);
        b.parentNode.replaceChild(nb, b);
        return;
      }
    }
  }
  setInterval(swap, 500);
  document.addEventListener('DOMContentLoaded', swap);
  swap();
})();
