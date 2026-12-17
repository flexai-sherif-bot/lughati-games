/* ===== هوية ابن رشد داخل شاشة السؤال (موقع ألعاب لغتي الجميلة) =====
   يضيف: لوجو صغير ٣٨px في ركن بطاقة السؤال + سطر التوقيع واسم المدرسة أسفلها.
   لا يعدّل أي عنصر قائم: يضيف عنصرين فقط، مرة واحدة لكل بطاقة. */
(function () {
  if (window.__ibnBrandLg) return;
  window.__ibnBrandLg = true;

  var LOGO = '/lughati-games/img/ibn-roshd-logo.png';
  var SIG = 'إعداد أ/ شريف الدمرداش';
  var SCHOOL = 'ابتدائية ابن رشد بالمهدية أهلي بنين';

  var CSS = ''
    + '.sg-qwrap{position:relative}'
    + '.ibn-logo{position:absolute;top:6px;right:8px;height:38px;width:auto;background:#fff;'
    + 'border-radius:6px;padding:2px 4px;box-shadow:0 1px 3px rgba(0,0,0,.18);pointer-events:none;z-index:3}'
    + '.ibn-sig{margin-top:6px;padding:6px 10px 2px;border-top:1px dashed rgba(255,255,255,.45);'
    + 'text-align:center;font-family:Cairo,Tahoma,sans-serif;line-height:1.7;color:#fff;'
    + 'text-shadow:0 1px 3px rgba(0,0,0,.45)}'
    + '.ibn-sig .ibn-s1{display:block;font-size:12px;font-weight:700}'
    + '.ibn-sig .ibn-s2{display:block;font-size:11.5px;opacity:.95}'
    + '#lg-namebar{position:relative;z-index:6;display:flex;flex-wrap:wrap;align-items:center;'
    + 'justify-content:center;gap:2px 12px;padding:9px 14px;'
    + 'background:linear-gradient(180deg,#123a8f 0%,#0b2a6b 55%,#071c4a 100%);'
    + 'border-bottom:2px solid #ffd84d;box-shadow:0 6px 18px rgba(4,12,32,.35);'
    + 'text-align:center;line-height:1.55;font-family:Cairo,Tahoma,sans-serif}'
    + '#lg-namebar .nb-t{font-weight:900;font-size:clamp(16px,3.6vw,21px);color:#ffd84d;'
    + 'text-shadow:0 1px 0 rgba(0,0,0,.4)}'
    + '#lg-namebar .nb-s{font-weight:700;font-size:clamp(11px,2.6vw,13px);color:#dce6ff;opacity:.95}'
    + '#lg-namebar .nb-dot{width:5px;height:5px;border-radius:50%;background:#ffd84d;opacity:.9}'
    + '@media(max-width:480px){#lg-namebar{padding:7px 10px;gap:0 8px}#lg-namebar .nb-dot{display:none}}';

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
  }

  /* ---------- شريط اسم الأستاذ أعلى كل صفحة ---------- */
  function namebar() {
    if (document.getElementById('lg-namebar') || !document.body) return;
    style();
    var d = document.createElement('div');
    d.id = 'lg-namebar';
    var t = document.createElement('span'); t.className = 'nb-t'; t.textContent = 'أستاذ شريف الدمرداش';
    var dot = document.createElement('span'); dot.className = 'nb-dot'; dot.setAttribute('aria-hidden', 'true');
    var sc = document.createElement('span'); sc.className = 'nb-s'; sc.textContent = SCHOOL;
    d.appendChild(t); d.appendChild(dot); d.appendChild(sc);
    document.body.insertBefore(d, document.body.firstChild);
    // لو فيه شريط تنقّل ثابت فوق الصفحة، ننزّل شريط الاسم تحته ونزود مساحة فوق المحتوى
    var tries = 0;
    function offsetBar() {
      tries++;
      try {
        var gb = document.querySelector('.gamebar');
        if (gb && getComputedStyle(gb).position === 'fixed') {
          var h = Math.round(gb.getBoundingClientRect().height);
          if (h > 0) {
            document.body.style.paddingTop = h + 'px';
            return true;
          }
        }
      } catch (e) {}
      return false;
    }
    if (!offsetBar()) {
      var t1 = setInterval(function () { if (offsetBar() || tries > 20) clearInterval(t1); }, 250);
    }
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
   بيضيف زرار واحد تحت كل سؤال. لما يتضغط (أو لما المؤقّت يخلص) بيظهر صندوق الحل مرة واحدة.
   الحالة محفوظة على السؤال نفسه (.sg-qwrap) مش على الأب — عشان كشف حل سؤال ميقفلش باقي الأسئلة. */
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

  /* بيكشف الحل مرة واحدة على السؤال نفسه. بيرجّع true لو نجح. */
  function reveal(q, btn) {
    if (!q || q.getAttribute('data-lg-revealed') === '1') return true;
    var qbox = q.querySelector('.sg-qbox') || q;
    var item = findItem(qbox.textContent);
    if (!item) return false;
    ensureCSS();
    var opts = q.querySelectorAll('.sg-options button');
    for (var k = 0; k < opts.length; k++) {
      if (norm(opts[k].textContent) === norm(item.options[item.answer])) opts[k].classList.add('lg-reveal-ans');
    }
    if (!q.querySelector('.lg-reveal-box')) {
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
      d.appendChild(n);
      var row = q.querySelector('.sg-row');
      if (row && row.parentNode === q) q.insertBefore(d, row); else q.appendChild(d);
    }
    q.setAttribute('data-lg-revealed', '1');
    if (btn) btn.setAttribute('data-on', '1');
    return true;
  }

  function decorate(q) {
    if (!q || !q.getAttribute || q.getAttribute('data-lg-rv') === '1') return;
    if (!q.parentNode) return;
    q.setAttribute('data-lg-rv', '1');
    ensureCSS();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lg-reveal-btn';
    btn.textContent = 'إظهار الحل';
    btn.setAttribute('aria-label', 'إظهار الحل');
    q.__lgBtn = btn;
    q.parentNode.insertBefore(btn, q.nextSibling);
    btn.addEventListener('click', function (e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      reveal(q, btn);
    });
  }

  /* لو المؤقّت خلص من غير إجابة: نكشف الحل بنفس الصندوق ونشيل رسالة «انتهى الوقت» المكرّرة */
  function catchTimeout() {
    var fbs = document.querySelectorAll('.sg-fb');
    for (var i = 0; i < fbs.length; i++) {
      var fb = fbs[i];
      if (!fb.closest) continue;
      var q = fb.closest('.sg-qwrap');
      if (!q || q.getAttribute('data-lg-rv') !== '1' || q.getAttribute('data-lg-revealed') === '1') continue;
      var t = fb.textContent || '';
      if (t.indexOf('انتهى الوقت') === -1) continue;
      if (t.indexOf('إجابة صحيحة') !== -1 || t.indexOf('إجابة خاطئة') !== -1) continue;
      reveal(q, q.__lgBtn || null);
    }
  }

  var pending = false;
  function scan() {
    pending = false;
    var qs = document.querySelectorAll('.sg-qwrap');
    if (!qs.length) return;
    for (var i = 0; i < qs.length; i++) decorate(qs[i]);
    catchTimeout();
  }
  function later() {
    if (pending) return;
    pending = true;
    (window.requestAnimationFrame || window.setTimeout)(scan, 0);
  }

  /* بعد كشف الحل: الضغط على اختيارات نفس السؤال بس مش محسوب — باقي الأسئلة تفضل شغالة */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var q = t.closest('.sg-qwrap');
    if (!q || q.getAttribute('data-lg-revealed') !== '1') return;
    if (!t.closest('.sg-options')) return;
    e.preventDefault();
    e.stopPropagation();
    var bx = q.querySelector('.lg-reveal-box');
    if (bx) { bx.classList.remove('lg-reveal-flash'); void bx.offsetWidth; bx.classList.add('lg-reveal-flash'); }
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
  else later();
  try { new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); } catch (e) {}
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
    if (!card || card.getAttribute('data-lg-revealed') === '1') return true;
    var q = card.querySelector('.sg-qwrap');
    if (!q) return false;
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
      d.appendChild(n);
      var row = card.querySelector('.sg-row');
      if (row && row.parentNode === card) card.insertBefore(d, row); else card.appendChild(d);
    }
    card.setAttribute('data-lg-revealed', '1');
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
      if (!card || card.getAttribute('data-lg-revealed') === '1') continue;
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
    var card = t.closest('[data-lg-revealed="1"]');
    if (!card || !t.closest('.sg-options')) return;
    e.preventDefault();
    e.stopPropagation();
    var bx = card.querySelector('.lg-reveal-box');
    if (bx) { bx.classList.remove('lg-reveal-flash'); void bx.offsetWidth; bx.classList.add('lg-reveal-flash'); }
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
  else later();
  try { new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); } catch (e) {}
})();
