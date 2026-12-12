// ===== الشرح / الأسئلة / الفيديو: زراير في صفحة الدرس =====
(function () {
  var S = window.LESSON_SRC || {};
  var M = S.media || null;
  if (!M) return;
  var ex = M.explain || null, qs = M.questions || null, vd = M.video || null;
  if (!ex && !qs && !vd) return;

  var CSS = ''
    + '.lm-bar{position:fixed;left:6px;top:52px;z-index:9001;display:flex;flex-direction:column;gap:6px;align-items:stretch}'
    + '.lm-row{display:flex;flex-direction:column;gap:6px}'
    + '.lm-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-family:Cairo,Tahoma,sans-serif;'
    + 'font-weight:900;font-size:11.5px;line-height:1.2;color:#0a1f55;background:linear-gradient(135deg,#bfe0ff,#7cc4ff);border:0;'
    + 'border-radius:14px;padding:8px 9px;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.4);min-width:62px}'
    + '.lm-btn.qs{background:linear-gradient(135deg,#ffe9a8,#ffd84d)}'
    + '.lm-btn.vd{background:linear-gradient(135deg,#c7f9d8,#63d69a)}'
    + '.lm-btn:active{transform:scale(.97)}'
    + '.lm-mini{display:flex;flex-direction:column;gap:4px;align-items:center}'
    + '.lm-mini a{font-family:Cairo,Tahoma,sans-serif;font-weight:700;font-size:9.5px;white-space:nowrap;color:#bfe0ff;text-decoration:none;'
    + 'background:rgba(4,16,47,.7);border:1px solid rgba(124,196,255,.35);border-radius:10px;padding:3px 7px;text-align:center}'
    + '.lm-topbar{left:0!important;right:0!important;top:0!important;background:#04102f;padding:6px 8px 7px;'
    + 'border-bottom:2px solid rgba(124,196,255,.4);box-shadow:0 4px 14px rgba(0,0,0,.45);justify-content:flex-start!important}'
    + '@media(max-width:600px){.lm-bar{top:142px;left:8px;right:8px;flex-direction:row;justify-content:center;align-items:center}'
    + '.lm-row{flex-direction:row;flex:1 1 auto;justify-content:center}'
    + '.lm-btn{flex:1 1 0;max-width:120px;font-size:12px;padding:8px 6px;border-radius:12px}'
    + '.lm-mini{display:none}}'
    + '@media(min-width:900px){.lm-bar{top:64px;left:14px}.lm-btn{font-size:13px;min-width:86px;padding:10px 12px;border-radius:16px}'
    + '.lm-mini a{font-size:11px;max-width:96px}}'
    + '.lm-wrap{position:fixed;inset:0;z-index:99995;display:none;background:rgba(3,12,40,.96);font-family:Cairo,Tahoma,sans-serif}'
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

  var bar = null, row = null, mini = null;
  function place() {
    if (bar) return;
    bar = document.createElement('div'); bar.className = 'lm-bar';
    row = document.createElement('div'); row.className = 'lm-row';
    mini = document.createElement('div'); mini.className = 'lm-mini';
    btns.forEach(function (b) { row.appendChild(b); });
    [['explain', 'سلايدات الشرح'], ['questions', 'سلايدات الأسئلة']].forEach(function (p) {
      var m = (p[0] === 'questions') ? qs : ex;
      if (!m) return;
      var a = document.createElement('a');
      a.href = '#'; a.textContent = p[1];
      a.addEventListener('click', function (e) { e.preventDefault(); openSlides(p[0]); });
      mini.appendChild(a);
    });
    bar.appendChild(row);
    if (mini.childNodes.length) bar.appendChild(mini);
    document.body.appendChild(bar);
  }
  var tries = 0;
  place();

  function mobileLayout() {
    if (window.innerWidth > 600) return;
    var bar = document.querySelector('.gamebar');
    if (bar) bar.classList.add('lm-topbar');
    var app = null;
    Array.prototype.forEach.call(document.body.children, function (d) {
      if (app) return;
      var c = getComputedStyle(d);
      if (c.position === 'fixed' && d.getBoundingClientRect().height >= window.innerHeight * 0.85) app = d;
    });
    if (app) {
      app.style.top = '46px';
      app.style.height = 'calc(100vh - 46px)';
      app.style.minHeight = '0';
      app.style.maxHeight = 'calc(100vh - 46px)';
    }
  }
  mobileLayout();
  window.addEventListener('resize', function () {
    var bar = document.querySelector('.gamebar');
    if (window.innerWidth > 600) {
      if (bar) bar.classList.remove('lm-topbar');
      var app = null;
      Array.prototype.forEach.call(document.body.children, function (d) {
        if (app) return;
        var c = getComputedStyle(d);
        if (c.position === 'fixed' && d.getBoundingClientRect().height >= window.innerHeight * 0.85) app = d;
      });
      if (app) {
        app.style.top = ''; app.style.height = '';
        app.style.minHeight = ''; app.style.maxHeight = '';
      }
    } else mobileLayout();
  });
})();
