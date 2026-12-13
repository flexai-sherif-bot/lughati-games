// ===== لمسات جمالية عامة: توهج وظل متحرك + صوت لطيف لأي اختيار =====
(function () {
  'use strict';
  var LIGHT = window.matchMedia('(pointer: coarse)').matches &&
    ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4);
  if (LIGHT) document.documentElement.classList.add('spk-light');

  var CSS = ''
    + ':root{--spk-glow:rgba(255,216,77,.55);--spk-gold:#ffd84d;--spk-gold2:#ffb703}'
    /* حركة دخول ناعمة لكل صفحة */
    + 'html{scroll-behavior:smooth}'
    + 'body{animation:spkPageIn .45s ease-out both}'
    + '@keyframes spkPageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}'
    /* أساسيات اللمس */
    + 'a,button,[role="button"],.card,.tile,.btn,.lm-btn,.sh-fab,input[type="submit"],.sg-opt,.sg-btn,.sg-tab{'
    + '-webkit-tap-highlight-color:transparent;transition:transform .18s cubic-bezier(.2,.8,.3,1),box-shadow .3s ease,filter .22s ease}'
    + 'a:hover,button:hover,[role="button"]:hover,.card:hover,.tile:hover,.btn:hover,.lm-btn:hover,.sg-opt:hover{filter:brightness(1.06)}'
    + 'a:active,button:active,[role="button"]:active,.card:active,.tile:active,.btn:active,.sg-opt:active,.sg-btn:active{transform:scale(.975)}'
    + 'a:focus-visible,button:focus-visible,[role="button"]:focus-visible,.card:focus-visible,.sg-opt:focus-visible{outline:3px solid var(--spk-glow);outline-offset:3px}'
    /* هالة مضيئة حوالين الكروت */
    + '.card,.ncard,.nafscard{position:relative;isolation:isolate}'
    + '.card::before,.ncard::before{content:"";position:absolute;inset:-2px;border-radius:inherit;pointer-events:none;z-index:-1;'
    + 'background:radial-gradient(120% 80% at 50% 0%,rgba(255,216,77,.55),rgba(255,216,77,0) 62%);opacity:.35;'
    + 'animation:spkGlow 4.6s ease-in-out infinite alternate}'
    + '@keyframes spkGlow{from{opacity:.18;transform:translateY(2px) scale(.985)}to{opacity:.55;transform:translateY(-2px) scale(1.015)}}'
    /* دخول متتابع للكروت */
    + '.card,.ncard,.nafscard{animation:spkRise .55s cubic-bezier(.2,.8,.3,1) both}'
    + '.card:nth-child(2),.ncard:nth-child(2){animation-delay:.06s}'
    + '.card:nth-child(3),.ncard:nth-child(3){animation-delay:.12s}'
    + '.card:nth-child(4),.ncard:nth-child(4){animation-delay:.18s}'
    + '.card:nth-child(5),.ncard:nth-child(5){animation-delay:.24s}'
    + '.card:nth-child(6),.ncard:nth-child(6){animation-delay:.3s}'
    + '.card:nth-child(n+7){animation-delay:.36s}'
    + '@keyframes spkRise{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}'
    + '.card:hover,.ncard:hover,.nafscard:hover{transform:translateY(-4px) scale(1.012);'
    + 'box-shadow:0 18px 40px rgba(0,0,0,.5),0 0 0 2px rgba(255,216,77,.35),0 0 26px rgba(255,216,77,.22)}'
    /* لمعة تمر على الكارت عند الهوفر */
    + '.card::after,.ncard::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;'
    + 'background:linear-gradient(115deg,rgba(255,255,255,0) 35%,rgba(255,255,255,.22) 48%,rgba(255,255,255,0) 62%);'
    + 'transform:translateX(-120%);opacity:0}'
    + '.card:hover::after,.ncard:hover::after{animation:spkSheen .85s ease-out}'
    + '@keyframes spkSheen{0%{transform:translateX(-120%);opacity:0}30%{opacity:.9}100%{transform:translateX(120%);opacity:0}}'
    /* أزرار وأقراص */
    + '.chip,.card-meta,.badge{box-shadow:0 0 0 1px rgba(255,216,77,.25),0 6px 16px rgba(0,0,0,.3)}'
    + '.lm-btn,.btn,.sg-btn{box-shadow:0 8px 20px rgba(3,12,40,.45),inset 0 1px 0 rgba(255,255,255,.6)}'
    /* خيارات الأسئلة في الدرس */
    + '.sg-opt{border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.25);'
    + 'transition:transform .16s ease,box-shadow .28s ease,filter .2s ease}'
    + '.sg-opt:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(0,0,0,.45),0 0 0 2px rgba(255,255,255,.28)}'
    + '.sg-opt.right{animation:spkPop .5s ease-out;box-shadow:0 0 0 3px rgba(34,197,94,.55),0 0 28px rgba(34,197,94,.35)}'
    + '.sg-opt.wrong{animation:spkShake .42s ease-in-out}'
    + '@keyframes spkPop{0%{transform:scale(1)}45%{transform:scale(1.05)}100%{transform:scale(1)}}'
    + '@keyframes spkShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}'
    /* أقراص التابات ولوحة الأرقام */
    + '.sg-tab,.sg-tools .sg-btn{box-shadow:0 6px 16px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.5)}'
    + '.sg-tab:hover{transform:translateY(-1px)}'
    + '.spk-hit{animation:spkPulse .45s ease-out}'
    + '@keyframes spkPulse{0%{box-shadow:0 0 0 0 rgba(255,216,77,.55)}100%{box-shadow:0 0 0 16px rgba(255,216,77,0)}}'
    + '.card,.ncard,.nlink,.row{box-shadow:0 12px 25px rgba(2,9,36,.47),0 0 0 1px rgba(255,223,128,.23),0 0 17px rgba(255,191,63,.16),inset 0 1px 0 rgba(255,244,204,.33)}'
    + '.card::before,.ncard::before{opacity:.54}'
    + '.lm-btn,.sg-tab,.sg-btn,.sg-tile,.sg-opt{box-shadow:0 7px 16px rgba(2,10,34,.38),0 0 0 1px rgba(255,222,139,.21),inset 0 1px 0 rgba(255,248,224,.45)}'
    + '.hero,.about,.sg-qwrap{box-shadow:0 14px 34px rgba(2,8,32,.38),0 0 26px rgba(255,216,77,.18),inset 0 1px 0 rgba(255,246,201,.25)}'
    + '.spk-light{scroll-behavior:auto}'
    + '.sg-opt.sg-right{animation:spkPop .5s ease-out;box-shadow:0 0 0 3px rgba(34,197,94,.55),0 0 24px rgba(34,197,94,.32)}'
    + '.sg-opt.sg-wrong{animation:spkShake .42s ease-in-out;box-shadow:0 0 0 2px rgba(255,216,77,.5),0 0 18px rgba(255,216,77,.18)}'
    + '.card.spk-hit,.ncard.spk-hit{animation:none}'
    + '.card.spk-hit::after,.ncard.spk-hit::after{animation:spkSheen .55s ease-out}'
    + '.spk-light .card::before,.spk-light .ncard::before,.spk-light .lm-btn::after{animation-iteration-count:1;opacity:.48}'
    + '.spk-light .card,.spk-light .ncard{animation-delay:0s}';
  try {
    var st = document.createElement('style');
    st.id = 'spk-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  } catch (e) { }

  // صوت لطيف بدون ملفات
  var actx = null;
  function tick(kind) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!actx) actx = new AC();
      if (actx.state === 'suspended') actx.resume();
      var t = actx.currentTime;
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === 'nav' ? 'triangle' : 'sine';
      var f = kind === 'nav' ? 784 : 620;
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(kind === 'nav' ? 1046 : 880, t + 0.09);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.14);
      o.connect(g); g.connect(actx.destination);
      o.start(t); o.stop(t + 0.16);
    } catch (e) { }
  }

  function pickTarget(el) {
    var n = el;
    var depth = 0;
    while (n && n !== document.body && depth < 6) {
      if (n.matches && n.matches('a[href],button,[role="button"],.card,.tile,.btn,.lm-btn,.sh-fab')) return n;
      n = n.parentElement; depth++;
    }
    return null;
  }


  document.addEventListener('pointerdown', function (ev) {
    var t = pickTarget(ev.target);
    if (!t) return;
    {
      t.classList.remove('spk-hit');
      void t.offsetWidth;
      t.classList.add('spk-hit');
      setTimeout(function () { t.classList.remove('spk-hit'); }, 500);
    }
  }, { passive: true });
  document.addEventListener('click', function (ev) {
    if (!ev.isTrusted) return;
    var t = pickTarget(ev.target);
    if (!t || t.disabled || t.matches('.sg-opt,.sg-tools .sg-btn')) return;
    tick(t.matches('a[href]:not([href^="#"])') ? 'nav' : 'tap');
  }, true);
})();
