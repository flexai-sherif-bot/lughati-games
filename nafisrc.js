/* ===== نص المصدر فوق سؤال نافس =====
   يعرض النص الأصلي من كتاب لغتي في بلوك «النَّصّ» فوق السؤال، وتحته سطر المصدر والصفحة.
   لا يغيّر نص أي سؤال ولا اختياراته ولا شرحه. البيانات في nafis-src.js (مشفّرة عبر الـ sw). */
(function () {
  var data = window.NAFIS_SRC;
  if (!data) return;
  var parts = location.pathname.split('/').filter(Boolean);
  var slug = parts[parts.length - 1] || '';
  var list = data[slug];
  if (!list || !list.length) return;
  var DIA = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;
  function norm(s) {
    return String(s || '').replace(DIA, '').replace(/\s+/g, ' ').trim();
  }
  var map = {};
  for (var i = 0; i < list.length; i++) map[norm(list[i].q)] = list[i];
  function css() {
    if (document.getElementById('nafis-src-css')) return;
    var s = document.createElement('style');
    s.id = 'nafis-src-css';
    s.textContent = [
      '.nafis-src{box-sizing:border-box;max-width:860px;margin:0 auto 10px;padding:8px 12px 10px;',
      'border:2px solid #e0b93f;border-radius:16px;background:linear-gradient(180deg,#fffdf4,#fff7e0);',
      'box-shadow:0 6px 18px rgba(0,0,0,.18);direction:rtl;text-align:right;font-family:Tahoma,Arial,sans-serif}',
      '.nafis-src .ns-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 6px}',
      '.nafis-src .ns-t{font-size:15px;font-weight:900;color:#8a5b00}',
      '.nafis-src .ns-b{border:0;background:#0a2f8f;color:#ffe9a8;border-radius:999px;padding:4px 12px;',
      'font-size:12px;font-weight:700;cursor:pointer;font-family:inherit}',
      '.nafis-src .ns-x{max-height:32vh;overflow:auto;white-space:pre-wrap;font-size:16px;line-height:2;',
      'color:#17233d;padding:2px 2px 4px}',
      '.nafis-src .ns-x[hidden]{display:none}',
      '.nafis-src .ns-f{margin-top:6px;padding-top:5px;border-top:1px dashed #d8c48a;font-size:12px;color:#6b5a2a}',
      '@media (max-width:520px){.nafis-src .ns-x{font-size:15px;line-height:1.95;max-height:38vh}}'
    ].join('');
    document.head.appendChild(s);
  }
  function build(it) {
    var d = document.createElement('div');
    d.className = 'nafis-src';
    d.setAttribute('data-k', it.q);
    var h = document.createElement('div');
    h.className = 'ns-h';
    var t = document.createElement('div');
    t.className = 'ns-t';
    t.textContent = 'النَّصّ';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ns-b';
    b.textContent = 'إخفاء النص';
    h.appendChild(t);
    h.appendChild(b);
    var x = document.createElement('div');
    x.className = 'ns-x';
    x.textContent = it.t;
    var f = document.createElement('div');
    f.className = 'ns-f';
    // المدى «١٥١-١٥٦» بيتعرض معكوس في RTL، فنكتبه «١٥١ و١٥٦» + عزل اتجاهي
    var pgs = String(it.p || '').replace(/([٠-٩]+)\s*-\s*([٠-٩]+)/g, '$1 و$2');
    f.textContent = 'المصدر: كتاب لغتي — صفحة ' + '\u2066' + pgs + '\u2069';
    b.onclick = function () {
      if (x.hasAttribute('hidden')) { x.removeAttribute('hidden'); b.textContent = 'إخفاء النص'; }
      else { x.setAttribute('hidden', ''); b.textContent = 'إظهار النص'; }
    };
    d.appendChild(h);
    d.appendChild(x);
    d.appendChild(f);
    return d;
  }
  var busy = false;
  function scan() {
    if (busy) return;
    busy = true;
    try {
      var wrap = document.querySelector('.sg-qwrap');
      if (!wrap) return;
      var qbox = wrap.querySelector('.sg-qbox');
      if (!qbox) return;
      // البلوك بيتحط فوق صف السؤال كله (مش جواه) لأن الصف flex وبيتزق لو دخلنا عنصر جواه
      var host = wrap.parentElement || wrap;
      var it = map[norm(qbox.textContent)];
      var cur = host.querySelector('.nafis-src');
      if (!it) { if (cur) cur.parentNode.removeChild(cur); return; }
      if (cur && cur.getAttribute('data-k') === it.q) return;
      if (cur) cur.parentNode.removeChild(cur);
      css();
      host.insertBefore(build(it), wrap);
    } finally {
      setTimeout(function () { busy = false; }, 0);
    }
  }
  try {
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  } catch (e) {}
  scan();
})();
