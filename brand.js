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
    + '.ibn-sig .ibn-s2{display:block;font-size:11.5px;opacity:.95}';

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

/* ===== زر «إظهار الحل» — مكوّن واحد لكل الموقع (بيشتغل جوّه بطاقة السؤال) =====
   بيضيف زرار واحد جنب السؤال، ولما يتضغط بيكشف الاختيار الصحيح + الشرح (why)،
   وبيعلّم البطاقة data-lg-revealed فالإجابة بعدها متتحسبش في النتيجة. */
(function () {
  if (window.__lgReveal) return;
  window.__lgReveal = true;

  var CSS = ''
    + '.lg-reveal-btn{display:inline-flex;align-items:center;gap:6px;margin:8px 0 4px;padding:7px 16px;'
    + 'border-radius:999px;border:1.5px solid rgba(255,216,77,.75);background:rgba(255,216,77,.10);'
    + 'color:#ffe9a3;font:700 14px/1 Cairo,Tahoma,sans-serif;cursor:pointer;'
    + 'transition:background .15s ease,transform .15s ease}'
    + '.lg-reveal-btn:hover{background:rgba(255,216,77,.22);transform:translateY(-1px)}'
    + '.lg-reveal-btn[data-on="1"]{opacity:.5;cursor:default}'
    + '.lg-reveal-ans{outline:3px solid #ffd84d !important;outline-offset:2px;'
    + 'background:linear-gradient(180deg,#fff6d6,#ffe79a) !important;color:#5a3d00 !important;font-weight:800 !important}'
    + '.lg-reveal-box{margin:10px 0 4px;padding:10px 14px;border-radius:14px;'
    + 'border:1.5px dashed rgba(255,216,77,.8);background:rgba(255,248,220,.96);color:#3a2a00;'
    + 'font:700 15px/1.9 Cairo,Tahoma,sans-serif;text-align:start}'
    + '.lg-reveal-box b{color:#8a5a00}'
    + '.lg-reveal-note{display:block;margin-top:6px;font-size:12.5px;font-weight:700;color:#7a5a12;opacity:.95}'
    + '.lg-reveal-flash{animation:lgRf .5s ease}'
    + '@keyframes lgRf{0%{filter:brightness(1)}50%{filter:brightness(1.25)}100%{filter:brightness(1)}}';

  function ensureCSS() {
    if (document.getElementById('lg-reveal-css')) return;
    var s = document.createElement('style');
    s.id = 'lg-reveal-css';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function norm(t) {
    return (t || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/\s+/g, ' ').trim();
  }

  function findItem(text) {
    var all = (window.LESSON && window.LESSON.all) || [];
    var n = norm(text);
    if (!n) return null;
    var hit = null, i;
    for (i = 0; i < all.length; i++) { if (norm(all[i].q) === n) { hit = all[i]; break; } }
    if (!hit && n.length > 20) {
      for (i = 0; i < all.length; i++) {
        if (norm(all[i].q).slice(0, 40) === n.slice(0, 40)) { hit = all[i]; break; }
      }
    }
    return hit;
  }

  function decorate(card) {
    if (!card || card.getAttribute('data-lg-rv') === '1') return;
    var q = card.querySelector('.sg-qwrap');
    if (!q) return;
    card.setAttribute('data-lg-rv', '1');
    ensureCSS();
    var box = q.querySelector('.sg-qbox') || q;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lg-reveal-btn';
    btn.textContent = 'إظهار الحل';
    btn.setAttribute('aria-label', 'إظهار الحل');
    if (q.parentNode === card) card.insertBefore(btn, q.nextSibling); else q.parentNode.appendChild(btn);
    btn.addEventListener('click', function () {
      var item = findItem(box.textContent);
      if (!item) return;
      var opts = card.querySelectorAll('.sg-options button');
      var k;
      for (k = 0; k < opts.length; k++) {
        if (norm(opts[k].textContent) === norm(item.options[item.answer])) opts[k].classList.add('lg-reveal-ans');
      }
      if (!card.querySelector('.lg-reveal-box')) {
        var d = document.createElement('div');
        d.className = 'lg-reveal-box';
        d.setAttribute('data-lg-reveal', '1');
        var b = document.createElement('b');
        b.textContent = 'الإجابة الصحيحة: «' + item.options[item.answer] + '»';
        var w = document.createElement('span');
        w.style.display = 'block';
        w.style.marginTop = '4px';
        w.textContent = item.why || '';
        var n = document.createElement('span');
        n.className = 'lg-reveal-note';
        n.textContent = 'هذا السؤال لا يُحسب صحيحًا في النتيجة.';
        d.appendChild(b); if (item.why) d.appendChild(w); d.appendChild(n);
        var row = card.querySelector('.sg-row');
        if (row && row.parentNode === card) card.insertBefore(d, row); else card.appendChild(d);
      }
      card.setAttribute('data-lg-revealed', '1');
      btn.setAttribute('data-on', '1');
    });
  }

  var pending = false;
  function scan() {
    pending = false;
    var qs = document.querySelectorAll('.sg-qwrap');
    if (!qs.length) return;
    for (var i = 0; i < qs.length; i++) decorate(qs[i].parentElement);
  }
  function later() {
    if (pending) return;
    pending = true;
    (window.requestAnimationFrame || window.setTimeout)(scan, 0);
  }

  /* بعد كشف الحل، الضغط على الاختيارات ميتحسبش (بنوقّف الحدث قبل ما يوصل للتطبيق) */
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
  try { new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
