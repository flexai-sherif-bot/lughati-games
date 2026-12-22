/* ===== هوية ابن رشد داخل شاشة السؤال (موقع ألعاب لغتي الجميلة) =====
   يضيف: شريط الاسم الثابت أعلى الصفحة + لوجو المدرسة في بطاقة السؤال + سطر اسم المدرسة أسفل السؤال.
   لا يعدّل أي عنصر قائم: يضيف عناصر فقط، مرة واحدة لكل بطاقة. */
(function () {
  if (window.__ibnBrandLg) return;
  window.__ibnBrandLg = true;

  var LOGO = '/lughati-games/img/ibn-roshd-logo.png';
  var SIG = 'إعداد أ/ شريف الدمرداش';
  var SCHOOL = 'ابتدائية ابن رشد بالمهدية أهلي بنين';
  /* كلمة «نافس» الصغيرة جنب هوية المدرسة — للصف الثالث (ت١ وت٢) والسادس (ت١ وت٢) فقط */
  var NAFIS_SCOPE = /^\/lughati-games\/(g3-s1-|g3-s2-|g6-s1-|g6-s2-)/.test(location.pathname);

  var CSS = ''
    + '.sg-qwrap{position:relative}'
    + '.ibn-logo{position:absolute;top:4px;left:8px;right:auto;height:60px;width:auto;background:#fff;'
    + 'border:1px solid rgba(255,216,77,.95);border-radius:9px;padding:3px 6px;'
    + 'box-shadow:0 2px 7px rgba(0,0,0,.28);pointer-events:none;z-index:3}'
    + '[data-ibn="1"] .sg-qbox{padding-left:104px}'
    + '.ibn-sig{margin:8px 0 2px;padding:7px 10px 3px;border-top:1px dashed rgba(255,216,77,.55);'
    + 'text-align:center;font-family:Cairo,Tahoma,sans-serif;line-height:1.7}'
    + '.ibn-sig .ibn-s2{display:block;font-size:15px;font-weight:900;color:#ffd84d;'
    + 'text-shadow:0 1px 3px rgba(0,0,0,.5)}'
    + '.ibn-sig .ibn-s1{display:block;font-size:12px;font-weight:700;color:#eaf1ff;opacity:.95}'
    + '#lg-namebar{position:fixed;top:0;left:0;right:0;z-index:8999;display:flex;flex-wrap:wrap;align-items:center;'
    + 'justify-content:center;gap:2px 12px;padding:9px 14px;'
    + 'background:linear-gradient(180deg,#123a8f 0%,#0b2a6b 55%,#071c4a 100%);'
    + 'border-bottom:2px solid #ffd84d;box-shadow:0 6px 18px rgba(4,12,32,.35);'
    + 'text-align:center;line-height:1.55;font-family:Cairo,Tahoma,sans-serif}'
    + '#lg-namebar .nb-t{font-weight:900;font-size:clamp(16px,3.6vw,21px);color:#ffd84d;'
    + 'text-shadow:0 1px 0 rgba(0,0,0,.4)}'
    + '#lg-namebar .nb-s{font-weight:800;font-size:clamp(12px,2.8vw,14.5px);color:#ffe9a3;opacity:.98}'
    + '#lg-namebar .nb-dot{width:5px;height:5px;border-radius:50%;background:#ffd84d;opacity:.9}'
    + '#lg-namebar .nb-nafis{font-size:10.5px;font-weight:700;color:#ffe9a3;opacity:.5;letter-spacing:.4px;'
    + 'border:1px solid rgba(255,233,163,.3);border-radius:6px;padding:0 5px;line-height:1.65;text-shadow:none}'
    + '@media(max-width:480px){#lg-namebar{padding:7px 10px;gap:0 8px}#lg-namebar .nb-dot{display:none}'
    + '.ibn-logo{height:46px}[data-ibn="1"] .sg-qbox{padding-left:84px}}';

  function style() {
    if (document.getElementById('ibn-brand-css')) return;
    var s = document.createElement('style');
    s.id = 'ibn-brand-css';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function decorate(q) {
    var card = q.parentElement;
    if (!card || card.getAttribute('data-ibn') === '1') return;
    card.setAttribute('data-ibn', '1');
    if (!q.querySelector('.ibn-logo')) {
      var img = document.createElement('img');
      img.className = 'ibn-logo';
      img.src = LOGO;
      img.alt = 'ابن رشد';
      img.setAttribute('aria-hidden', 'true');
      q.appendChild(img);
    }
    if (!card.querySelector('.ibn-sig')) {
      var sig = document.createElement('div');
      sig.className = 'ibn-sig';
      var s2 = document.createElement('span'); s2.className = 'ibn-s2'; s2.textContent = SCHOOL;
      var s1 = document.createElement('span'); s1.className = 'ibn-s1'; s1.textContent = SIG;
      sig.appendChild(s2); sig.appendChild(s1);
      q.parentNode.insertBefore(sig, q.nextSibling);
    }
  }

  /* ---------- شريط اسم الأستاذ أعلى كل صفحة (ثابت لا يتحرك مع السكرول) ---------- */
  function namebar() {
    if (document.getElementById('lg-namebar') || !document.body) return;
    style();
    var d = document.createElement('div');
    d.id = 'lg-namebar';
    var t = document.createElement('span'); t.className = 'nb-t'; t.textContent = 'أستاذ شريف الدمرداش';
    var dot = document.createElement('span'); dot.className = 'nb-dot'; dot.setAttribute('aria-hidden', 'true');
    var sc = document.createElement('span'); sc.className = 'nb-s'; sc.textContent = SCHOOL;
    d.appendChild(t); d.appendChild(dot); d.appendChild(sc);
    if (NAFIS_SCOPE) { var nf = document.createElement('span'); nf.className = 'nb-nafis'; nf.textContent = 'نافس'; d.appendChild(nf); }
    document.body.insertBefore(d, document.body.firstChild);

    var tries = 0;
    function offsetBar() {
      tries++;
      var nh = Math.round(d.getBoundingClientRect().height) || 0;
      var gb = document.querySelector('.gamebar');
      var gh = 0, fixed = false;
      try {
        if (gb && getComputedStyle(gb).position === 'fixed') {
          fixed = true;
          gh = Math.round(gb.getBoundingClientRect().height) || 0;
          gb.style.top = (nh + 8) + 'px';
        }
      } catch (e) {}
      document.body.style.paddingTop = (nh + (fixed ? gh + 16 : 6)) + 'px';
      return nh > 0 && (tries > 12 || fixed || !gb);
    }
    if (!offsetBar()) {
      var t1 = setInterval(function () { if (offsetBar() || tries > 24) clearInterval(t1); }, 250);
    }
    window.addEventListener('resize', offsetBar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', namebar);
  else namebar();

  var pending = false;
  function scan() {
    pending = false;
    var qs = document.querySelectorAll('.sg-qwrap');
    if (!qs.length) return;
    style();
    for (var i = 0; i < qs.length; i++) decorate(qs[i]);
  }
  function later() {
    if (pending) return;
    pending = true;
    (window.requestAnimationFrame || window.setTimeout)(scan, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', later);
  } else {
    later();
  }
  try {
    new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();

/* ===== زر «إظهار الحل» — مكوّن واحد لكل الموقع =====
   بيضيف زرار واحد تحت كل سؤال. لما يتضغط (أو لما المؤقّت يخلص) بيظهر صندوق الحل مرة واحدة:
   الاختيار الصح بإطار ذهبي + الشرح + تنبيه إن السؤال مش هيتحسب. الأخضر يفضل لإجابة الطالب بس. */
(function () {
  if (window.__lgReveal) return;
  window.__lgReveal = true;

  var CSS = ''
    + '.lg-reveal-btn{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px auto 8px;padding:9px 24px;'
    + 'border-radius:999px;border:none;background:linear-gradient(180deg,#ffe27a,#f2b52e);'
    + 'color:#0a2a6b;font:800 15px/1 Cairo,Tahoma,sans-serif;cursor:pointer;width:max-content;max-width:100%;'
    + 'box-shadow:0 6px 16px rgba(0,0,0,.28);transition:filter .15s ease,transform .15s ease}'
    + '.lg-reveal-btn:hover{filter:brightness(1.06);transform:translateY(-1px)}'
    + '.lg-reveal-btn[data-on="1"]{opacity:.5;cursor:default}'
    + '.lg-reveal-ans{outline:3px solid #ffd84d !important;outline-offset:2px;'
    + 'background:linear-gradient(180deg,#fff6d6,#ffe79a) !important;color:#5a3d00 !important;font-weight:800 !important}'
    + '.lg-reveal-box{margin:10px 0 4px;padding:12px 16px;border-radius:16px;'
    + 'border:1.5px solid rgba(255,216,77,.85);background:linear-gradient(180deg,rgba(9,32,86,.96),rgba(6,22,62,.96));'
    + 'box-shadow:0 8px 22px rgba(3,12,34,.35);color:#eaf1ff;'
    + 'font:700 15px/1.9 Cairo,Tahoma,sans-serif;text-align:start}'
    + '.lg-reveal-box b{display:block;color:#ffd84d;font-size:15.5px}'
    + '.lg-reveal-box .lg-reveal-why{display:block;margin-top:6px;color:#eaf1ff;font-weight:600}'
    + '.lg-reveal-note{display:block;margin-top:8px;padding-top:6px;border-top:1px dashed rgba(255,216,77,.45);'
    + 'font-size:12.5px;font-weight:700;color:#ffe9a3;opacity:.95}'
    + '[data-lg-revealed="1"] .sg-options .sg-opt.sg-right{'
    + 'background:linear-gradient(180deg,#fff6d6,#ffe79a) !important;color:#5a3d00 !important;'
    + 'border-color:#ffd84d !important;outline:3px solid #ffd84d !important;outline-offset:2px}'
    + '[data-lg-revealed="1"] .sg-options .sg-opt.sg-wrong{filter:grayscale(.35) brightness(.92)}'
    + '[data-lg-revealed="1"] .sg-fb{display:none}';

  function ensureCSS() {
    if (document.getElementById('lg-reveal-css')) return;
    var st = document.createElement('style');
    st.id = 'lg-reveal-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function norm(t) {
    return (t || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/\s+/g, ' ').trim();
  }

  function findItem(text) {
    var all = (window.LESSON && window.LESSON.all) || [];
    var n = norm(text);
    if (!n) return null;
    var i, hit = null;
    for (i = 0; i < all.length; i++) { if (norm(all[i].q) === n) { hit = all[i]; break; } }
    if (!hit && n.length > 20) {
      for (i = 0; i < all.length; i++) {
        if (norm(all[i].q).slice(0, 40) === n.slice(0, 40)) { hit = all[i]; break; }
      }
    }
    return hit;
  }

  /* بيكشف الحل مرة واحدة على البطاقة. بيرجّع true لو نجح. */
  function reveal(card, btn) {
    if (!card) return false;
    var q = card.querySelector('.sg-qwrap');
    if (!q) return false;
    if (q.getAttribute('data-lg-revealed') === '1') return true;
    var qbox = q.querySelector('.sg-qbox') || q;
    var item = findItem(qbox.textContent);
    if (!item) return false;
    ensureCSS();
    var opts = card.querySelectorAll('.sg-options button');
    for (var k = 0; k < opts.length; k++) {
      if (norm(opts[k].textContent) === norm(item.options[item.answer])) opts[k].classList.add('lg-reveal-ans');
    }
    if (!card.querySelector('.lg-reveal-box')) {
      var d = document.createElement('div');
      d.className = 'lg-reveal-box';
      d.setAttribute('data-lg-reveal', '1');
      var b = document.createElement('b');
      b.textContent = 'الإجابة الصحيحة: «' + item.options[item.answer] + '»';
      d.appendChild(b);
      if (item.why) {
        var w = document.createElement('span');
        w.className = 'lg-reveal-why';
        w.textContent = item.why;
        d.appendChild(w);
      }
      var n = document.createElement('span');
      n.className = 'lg-reveal-note';
      n.textContent = 'هذا السؤال لا يُحسب صحيحًا في النتيجة.';
      try { var ob = card.querySelectorAll('.sg-options button'); for (var z = 0; z < ob.length; z++) { ob[z].disabled = true; ob[z].setAttribute('aria-disabled', 'true'); } } catch (e) {}
      d.appendChild(n);
      var row = card.querySelector('.sg-row');
      if (row && row.parentNode === card) card.insertBefore(d, row); else card.appendChild(d);
    }
    q.setAttribute('data-lg-revealed', '1');
    if (btn) btn.setAttribute('data-on', '1');
    return true;
  }

  function decorate(card) {
    if (!card || card.getAttribute('data-lg-rv') === '1') return;
    var q = card.querySelector('.sg-qwrap');
    if (!q) return;
    card.setAttribute('data-lg-rv', '1');
    ensureCSS();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lg-reveal-btn';
    btn.textContent = 'إظهار الحل';
    btn.setAttribute('aria-label', 'إظهار الحل');
    if (q.parentNode === card) card.insertBefore(btn, q.nextSibling); else q.parentNode.appendChild(btn);
    btn.addEventListener('click', function () { reveal(card, btn); });
  }

  /* لو المؤقّت خلص من غير إجابة: نكشف الحل بنفس الصندوق ونشيل رسالة «انتهى الوقت» المكرّرة */
  function catchTimeout() {
    var fbs = document.querySelectorAll('.sg-fb');
    for (var i = 0; i < fbs.length; i++) {
      var fb = fbs[i];
      if (!fb.closest) continue;
      var card = fb.closest('[data-lg-rv="1"]');
      if (!card) continue;
      var qq = card.querySelector('.sg-qwrap');
      if (!qq || qq.getAttribute('data-lg-revealed') === '1') continue;
      var t = fb.textContent || '';
      if (t.indexOf('انتهى الوقت') === -1) continue;
      if (t.indexOf('إجابة صحيحة') !== -1 || t.indexOf('إجابة خاطئة') !== -1) continue;
      reveal(card, card.querySelector('.lg-reveal-btn'));
    }
  }

  var pending = false;
  function scan() {
    pending = false;
    var qs = document.querySelectorAll('.sg-qwrap');
    if (!qs.length) return;
    for (var i = 0; i < qs.length; i++) decorate(qs[i].parentElement);
    catchTimeout();
  }
  function later() {
    if (pending) return;
    pending = true;
    (window.requestAnimationFrame || window.setTimeout)(scan, 0);
  }

  /* بعد كشف الحل: الضغط على الاختيارات ميتحسبش */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var q = t.closest('.sg-qwrap');
    if (!q || q.getAttribute('data-lg-revealed') !== '1' || !t.closest('.sg-options')) return;
    e.preventDefault();
    e.stopPropagation();
    var bx = q.parentNode ? q.parentNode.querySelector('.lg-reveal-box') : null;
    if (bx) { bx.classList.remove('lg-reveal-flash'); void bx.offsetWidth; bx.classList.add('lg-reveal-flash'); }
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
  else later();
  try { new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); } catch (e) {}
})();

/* ===== فوتر الاعتمادات: اسم المدرسة + إعداد + المشرف + الوكيل + المدير — بالذهب وبخط أكبر =====
   يظهر مرة واحدة أسفل الصفحة، ولو الصفحة فيها فوتر الاعتمادات الأصلي (.sg-credits) ما يتكررش. */
(function () {
  if (window.__lgFootCredits) return;
  window.__lgFootCredits = true;

  var SCHOOL = 'ابتدائية ابن رشد بالمهدية أهلي بنين';
  /* كلمة «نافس» الصغيرة جنب هوية المدرسة — للصف الثالث (ت١ وت٢) والسادس (ت١ وت٢) فقط */
  var NAFIS_SCOPE = /^\/lughati-games\/(g3-s1-|g3-s2-|g6-s1-|g6-s2-)/.test(location.pathname);
  var DEF = [SCHOOL, 'إعداد أ/ شريف الدمرداش', 'المشرف التربوي أ/ كارم إمبابي',
             'وكيل المدرسة: د/ عبد الرحمن الحداد', 'مدير المدرسة: أ/ سعد الشهراني'];

  var CSS = ''
    + '.lg-footcredits{margin:26px auto 18px;max-width:920px;padding:14px 18px;'
    + 'border-top:2px solid #ffd84d;border-radius:14px;'
    + 'background:linear-gradient(180deg,rgba(9,32,86,.94),rgba(6,22,62,.94));'
    + 'text-align:center;font-family:Cairo,Tahoma,sans-serif;line-height:1.95;'
    + 'box-shadow:0 6px 18px rgba(3,12,34,.3)}'
    + '.lg-footcredits .fc-school{font-size:18px;font-weight:900;color:#ffe9a3;'
    + 'text-shadow:0 1px 3px rgba(0,0,0,.45)}'
    + '.lg-footcredits .fc-line{font-size:16px;font-weight:800;color:#ffd84d}'
    + '@media(max-width:480px){.lg-footcredits .fc-school{font-size:16px}.lg-footcredits .fc-line{font-size:14px}}'
    + '.sg-credits{font-size:16.5px !important;font-weight:800 !important;color:#ffd84d !important;line-height:2 !important;gap:4px 18px !important}'
    + '.sg-credits>span:first-child{font-size:18.5px !important;font-weight:900 !important;color:#ffe9a3 !important}';

  function style() {
    if (document.getElementById('lg-foot-css')) return;
    var s = document.createElement('style');
    s.id = 'lg-foot-css';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function lines() {
    var cfg = window.SITE_CONFIG || {};
    var c = (cfg.credits && cfg.credits.length) ? cfg.credits : DEF;
    var teacher = cfg.teacher || DEF[1];
    var out = [];
    out.push(c[0] || SCHOOL);
    if (teacher && out.indexOf(teacher) === -1) out.push(teacher);
    for (var i = 1; i < c.length; i++) if (out.indexOf(c[i]) === -1) out.push(c[i]);
    return out;
  }

  function host() {
    var best = null, bestH = 0;
    var all = document.querySelectorAll('div,main,section');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      var cs;
      try { cs = getComputedStyle(el); } catch (e) { continue; }
      if (!/auto|scroll/.test(cs.overflowY)) continue;
      var h = el.scrollHeight - el.clientHeight;
      if (h > bestH) { bestH = h; best = el; }
    }
    return best || document.querySelector('main') || document.body;
  }

  function tick() {
    style();
    var existing = document.querySelector('.sg-credits');
    var mine = document.querySelector('.lg-footcredits');
    if (existing) {
      if (mine) mine.remove();
      var t = (window.SITE_CONFIG && window.SITE_CONFIG.teacher) || DEF[1];
      if (t && existing.textContent.indexOf(t) === -1) {
        var sp = document.createElement('span');
        sp.textContent = t;
        sp.setAttribute('data-lg-credit', '1');
        existing.appendChild(sp);
      }
      return;
    }
    if (mine && mine.isConnected) return;
    var h = host();
    if (!h || !h.appendChild) return;
    var box = document.createElement('div');
    box.className = 'lg-footcredits';
    var L = lines();
    for (var i = 0; i < L.length; i++) {
      var d = document.createElement('div');
      d.className = i === 0 ? 'fc-school' : 'fc-line';
      d.textContent = L[i];
      box.appendChild(d);
    }
    h.appendChild(box);
  }

  var p = false;
  function later() {
    if (p) return;
    p = true;
    setTimeout(function () { p = false; try { tick(); } catch (e) {} }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
  else later();
  try { new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();

/* ===== تحميل عدّاد أسماء الطلاب ===== */
(function () {
  if (window.__namesCounterLoader) return;
  window.__namesCounterLoader = true;
  var s = document.createElement('script');
  s.src = '/lughati-games/names-count.js?v=20261220b';
  s.defer = true;
  document.head.appendChild(s);
})();

/* ===== جسر نقاط الألعاب → سجل المتابعة ===== */
(function () {
  if (window.__mtbBridgeLoader) return;
  window.__mtbBridgeLoader = true;
  var s = document.createElement('script');
  s.src = '/lughati-games/mutaaba3a/bridge.js?v=1';
  s.defer = true;
  document.head.appendChild(s);
})();

/* ===== بطاقة «سجل المتابعة» في الصفحة الرئيسية ===== */
(function () {
  if (!/^\/lughati-games\/?(\?.*)?$/.test(location.pathname + location.search)) return;
  var LINK = '/lughati-games/mutaaba3a/';
  function inject() {
    var cards = [].slice.call(document.querySelectorAll('a.card'));
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.textContent.indexOf('مُسَابَقَةٌ صَفِّيَّة') < 0) continue;
      var parent = c.parentNode;
      if (!parent || parent.querySelector('.mtb-card')) continue;
      var a = document.createElement('a');
      a.className = 'card mtb-card';
      a.href = LINK;
      a.setAttribute('style', '--c1:#0a2a8a;--c2:#38bdf8;--c3:#ffd84d');
      a.innerHTML = '<span class="card-glow"></span><b>📋 سِجِلُّ الْمُتَابَعَة</b>' +
        '<span class="card-meta">حضور · واجبات · مشاركة · مشاريع — وطباعة الورقة</span>' +
        '<span class="card-go">افتح السجل ←</span>';
      parent.insertBefore(a, c.nextSibling);
    }
  }
  function start() {
    inject();
    try {
      new MutationObserver(function () { inject(); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
