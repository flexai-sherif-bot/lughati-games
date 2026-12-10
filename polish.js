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
    + '.pol-flash{animation:polFlash .6s ease}@keyframes polFlash{0%{filter:brightness(1)}35%{filter:brightness(1.12)}100%{filter:brightness(1)}}';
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

  var seen = new WeakSet();
  var obs = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      var el = m.target;
      if (!el || el.nodeType !== 1) return;
      var cls = (el.className || '').toString();
      if (!cls) return;
      if (/\bsg-right\b/.test(cls) && !seen.has(el)) {
        seen.add(el);
        var b = el.getBoundingClientRect();
        burst(b.left + b.width / 2, b.top + b.height / 2, ['⭐', '✨', '🌟', '💫'], 9);
        var host = el.closest('.sg-qbox,.sg-qwrap,.sg-board') || document.body;
        host.classList.remove('pol-flash');
        void host.offsetWidth;
        host.classList.add('pol-flash');
      } else if (/\bsg-wrong\b/.test(cls) && !seen.has(el)) {
        seen.add(el);
        puff(el, 'rgba(220,38,38,.5)');
      } else if (/\bsg-win\b/.test(cls) && !seen.has(el)) {
        seen.add(el);
        confetti(40);
      }
    });
  });
  function start() {
    if (!document.body) return;
    obs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
    qObs.observe(document.body, { subtree: true, childList: true, characterData: true });
    qReveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
}());
