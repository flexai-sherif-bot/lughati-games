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
    if (!card.querySelector('.ibn-sig')) {
      var d = document.createElement('div');
      d.className = 'ibn-sig';
      var a = document.createElement('span');
      a.className = 'ibn-s1';
      a.textContent = SIG;
      var b = document.createElement('span');
      b.className = 'ibn-s2';
      b.textContent = SCHOOL;
      d.appendChild(a);
      d.appendChild(b);
      card.appendChild(d);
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
