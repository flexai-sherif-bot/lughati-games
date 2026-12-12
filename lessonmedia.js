// ===== الشرح / الأسئلة / الفيديو: زراير في صفحة الدرس =====
(function () {
  var S = window.LESSON_SRC || {};
  var M = S.media || null;
  if (!M) return;
  var ex = M.explain || null, qs = M.questions || null, vd = M.video || null;
  if (!ex && !qs && !vd) return;

  var CSS = ''
    + '.lm-row{position:fixed;left:8px;right:8px;bottom:78px;z-index:9001;display:flex;gap:8px;justify-content:center}'
    + '.lm-row .lm-btn{flex:1 1 0;max-width:150px;justify-content:center}'
    + '.lm-mini{position:fixed;left:8px;right:8px;bottom:120px;z-index:9000;display:flex;gap:10px;justify-content:center;flex-wrap:wrap}'
    + '.lm-mini a{font-family:Cairo,Tahoma,sans-serif;font-weight:700;font-size:11.5px;color:#bfe0ff;text-decoration:none;'
    + 'background:rgba(4,16,47,.55);border:1px solid rgba(124,196,255,.35);border-radius:999px;padding:4px 10px}'
    + '@media(max-width:600px){.lm-mini{bottom:112px}}'
    + '.lm-btn{display:inline-flex;align-items:center;gap:6px;font-family:Cairo,Tahoma,sans-serif;font-weight:900;font-size:14px;'
    + 'color:#0a1f55;background:linear-gradient(135deg,#bfe0ff,#7cc4ff);border:0;border-radius:999px;padding:8px 16px;cursor:pointer;'
    + 'box-shadow:0 6px 16px rgba(0,0,0,.35)}'
    + '.lm-btn.qs{background:linear-gradient(135deg,#ffe9a8,#ffd84d)}'
    + '.lm-btn.vd{background:linear-gradient(135deg,#c7f9d8,#63d69a)}'
    + '.lm-btn:active{transform:scale(.98)}'
    + '@media(max-width:600px){.lm-btn{font-size:12.5px;padding:8px 10px;gap:4px}.lm-row{bottom:72px}}'
    + '.lm-fab{position:fixed;left:12px;bottom:64px;z-index:9990}'
    + '.lm-wrap{position:fixed;inset:0;z-index:99995;display:none;background:rgba(3,12,40,.96);'
    + 'font-family:Cairo,Tahoma,sans-serif}'
    + '.lm-wrap.on{display:flex;flex-direction:column}'
    + '.lm-head{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:10px 12px;background:rgba(255,255,255,.07);'
    + 'border-bottom:2px solid rgba(124,196,255,.55)}'
    + '.lm-title{flex:1;color:#dff0ff;font-weight:900;font-size:14.5px;line-height:1.4}'
    + '.lm-x{border:0;background:#7cc4ff;color:#0a1f55;font-weight:900;font-size:18px;border-radius:50%;'
    + 'width:38px;height:38px;cursor:pointer;flex:0 0 auto}'
    + '.lm-body{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;background:#04102f}'
    + '.lm-body iframe{display:block;width:100%;height:100%;border:0;background:#fff}'
    + '.lm-alt{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:8px 10px;background:rgba(255,255,255,.05)}'
    + '.lm-alt a{display:inline-block;text-decoration:none;font-weight:900;font-size:12.5px;color:#0a1f55;'
    + 'background:#ffd84d;border-radius:999px;padding:7px 14px}';

  var st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  // ملفات السلايدات: تفتح في تاب جديد (الآيفون مايعرضش PDF جوه iframe)
  function absUrl(u) { return new URL(u, location.href).href; }
  // الزرار الأساسي: تنزيل ملف البوربوينت نفسه (سمة download + ميم-تايب صح)
  function openPptx(kind) {
    var m = (kind === 'questions') ? qs : ex;
    var u = m && (m.pptx || m.pdf);
    if (!u) return;
    var slug = (location.pathname.split('/').filter(Boolean).pop() || 'lesson');
    var name = (kind === 'questions' ? 'اسئلة' : 'شرح') + '-' + slug + '.pptx';
    var a = document.createElement('a');
    a.href = absUrl(u);
    a.download = name;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  // الخيار التاني: عرض السلايدات جوه الصفحة
  function openSlides(kind) {
    var m = (kind === 'questions') ? qs : ex;
    var u = m && (m.pdf || m.pptx);
    if (!u) return;
    var t = (kind === 'questions') ? 'أسئلة الدرس — ' : 'شرح الدرس — ';
    location.href = '../assets/explain/viewer.html?f=' + encodeURIComponent(absUrl(u)) + '&t=' + encodeURIComponent(t + (S.title || ''));
  }

  var panel = null, frame = null, alt = null;
  function build() {
    var wrap = document.createElement('div'); wrap.className = 'lm-wrap';
    var head = document.createElement('div'); head.className = 'lm-head';
    var t = document.createElement('div'); t.className = 'lm-title';
    var x = document.createElement('button'); x.className = 'lm-x'; x.type = 'button';
    x.setAttribute('aria-label', 'إغلاق'); x.textContent = '✕';
    head.appendChild(t); head.appendChild(x);
    alt = document.createElement('div'); alt.className = 'lm-alt';
    var body = document.createElement('div'); body.className = 'lm-body';
    frame = document.createElement('iframe');
    frame.setAttribute('allow', 'autoplay; fullscreen; encrypted-media; picture-in-picture');
    frame.setAttribute('allowfullscreen', '');
    frame.setAttribute('referrerpolicy', 'no-referrer');
    body.appendChild(frame);
    wrap.appendChild(head); wrap.appendChild(alt); wrap.appendChild(body);
    document.body.appendChild(wrap);
    x.addEventListener('click', close);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    return wrap;
  }
  function openVideo() {
    if (!panel) panel = build();
    var title = panel.querySelector('.lm-title');
    while (alt.firstChild) alt.removeChild(alt.firstChild);
    title.textContent = '🎬 فيديو الدرس — ' + (S.title || '');
    frame.src = vd.embed || vd.file;
    if (vd.file) {
      var a = document.createElement('a');
      a.href = vd.file; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'فتح الفيديو في تاب جديد';
      alt.appendChild(a);
    }
    panel.classList.add('on');
  }
  function close() { if (panel) { panel.classList.remove('on'); frame.src = 'about:blank'; } }

  var btns = [];
  function mk(cls, label, fn) {
    var b = document.createElement('button');
    b.className = 'lm-btn' + (cls ? ' ' + cls : ''); b.type = 'button';
    b.innerHTML = label; b.addEventListener('click', fn);
    btns.push(b); return b;
  }
  if (ex) mk('', '📊 الشرح', function () { openPptx('explain'); });
  if (qs) mk('qs', '📝 الأسئلة', function () { openPptx('questions'); });
  if (vd) mk('vd', '🎬 الفيديو', openVideo);

  var row = null, mini = null;
  function place() {
    var bar = document.querySelector('.gamebar');
    btns.forEach(function (b) { b.classList.remove('lm-fab'); });
    if (bar) {
      if (!row) {
        row = document.createElement('div'); row.className = 'lm-row';
        document.body.appendChild(row);
        mini = document.createElement('div'); mini.className = 'lm-mini';
        [['explain', 'السلايدات جوه الصفحة: الشرح'], ['questions', 'الأسئلة']].forEach(function (p) {
          var m = (p[0] === 'questions') ? qs : ex;
          if (!m) return;
          var a = document.createElement('a');
          a.href = '#'; a.textContent = p[1];
          a.addEventListener('click', function (e) { e.preventDefault(); openSlides(p[0]); });
          mini.appendChild(a);
        });
        if (mini.childNodes.length) document.body.appendChild(mini);
      }
      btns.forEach(function (b) { if (b.parentNode !== row) row.appendChild(b); });
    } else {
      btns.forEach(function (b, i) {
        b.classList.add('lm-fab'); b.style.bottom = (64 + i * 52) + 'px';
        if (!b.isConnected) document.body.appendChild(b);
      });
    }
  }
  var tries = 0;
  var iv = setInterval(function () {
    place();
    var ok = btns.every(function (b) { return b.isConnected && ((row && b.parentNode === row) || b.classList.contains('lm-fab')); });
    if (ok || ++tries > 20) clearInterval(iv);
  }, 250);
  place();
})();
