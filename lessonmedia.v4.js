// ===== الشرح / الأسئلة / الفيديو: زراير في صفحة الدرس =====
(function () {
  var IC_SLIDES = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="vertical-align:-3px;margin-inline-end:5px"><rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 16v4M8 20h8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  var IC_NOTE = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="vertical-align:-3px;margin-inline-end:5px"><path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 11h6M9 15h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var IC_PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="vertical-align:-3px;margin-inline-end:5px"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M10 8.6 16 12l-6 3.4z" fill="currentColor"/></svg>';
  var S = window.LESSON_SRC || {};
  var MI_V = '20261213a';
  var CFG = null;
  try {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', '../media-index.json?v=' + MI_V, false);
    xhr.send(null);
    if (xhr.status < 400 && xhr.responseText) CFG = JSON.parse(xhr.responseText);
  } catch (e) { CFG = null; }
  var FLAGS = (CFG && CFG.config) || {};
  var SEGS = location.pathname.split('/').filter(Boolean);
  var LAST = SEGS.length ? SEGS[SEGS.length - 1] : '';
  if (/\.html?$/i.test(LAST)) LAST = SEGS.length > 1 ? SEGS[SEGS.length - 2] : '';
  var SLUG = (LAST || '').replace(/\.html?$/i, '');
  var M = S.media || (CFG && CFG.lessons && CFG.lessons[SLUG]) || null;
  if (!M) return;
  function pick(o) {
    if (!o) return null;
    var u = o.mega || o.drive || o.pptx || o.pdf || null;
    return u ? { pptx: u, pdf: o.pdf || null } : null;
  }
  var ex = pick(M.explain), qs = pick(M.questions);
  var vlist = [];
  if (M.videos && M.videos.length) { vlist = M.videos.slice(); }
  else if (M.video) { vlist = [M.video]; }
  if (FLAGS.pptx === false) { ex = null; qs = null; }
  if (FLAGS.video === false) { vlist = []; }
  if (!ex && !qs && !vlist.length) return;
  var AR = ['\u0661', '\u0662', '\u0663', '\u0664', '\u0665', '\u0666'];
  try { if (!S.questions || !S.questions.length) { document.documentElement.classList.add('no-q'); var stq=document.createElement('style'); stq.textContent='.no-q .sg-tools ~ *{display:none !important}'; document.head.appendChild(stq); } } catch(e) {}

  var CSS = ''
    + '.lm-bar{position:fixed;right:10px;left:auto;top:96px;z-index:9001;display:flex;flex-direction:column;gap:6px;align-items:stretch;width:96px}'
    + '.lm-row{display:flex;flex-direction:column;gap:6px}'
    + '.lm-btn{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-family:Cairo,Tahoma,sans-serif;'
    + 'font-weight:900;font-size:11.5px;line-height:1.2;color:#062a5e;background:linear-gradient(150deg,#eef8ff,#a9d8ff 55%,#7cc4ff);'
    + 'border:1.5px solid rgba(255,255,255,.55);border-radius:14px;padding:9px 9px;cursor:pointer;min-width:62px;'
    + 'box-shadow:0 8px 18px rgba(3,12,40,.45),inset 0 1px 0 rgba(255,255,255,.75);'
    + 'transition:transform .18s ease,box-shadow .25s ease}'
    + '.lm-btn::after{content:"";position:absolute;left:-20%;right:-20%;bottom:-60%;height:120%;pointer-events:none;'
    + 'background:radial-gradient(circle at 50% 100%,rgba(255,255,255,.85),rgba(255,255,255,0) 62%);'
    + 'opacity:.22;animation:lmglow 3.6s ease-in-out infinite alternate}'
    + '@keyframes lmglow{from{opacity:.14;transform:translateY(8%) scale(.94)}to{opacity:.42;transform:translateY(-4%) scale(1.05)}}'
    + '.lm-btn:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(3,12,40,.5),0 0 0 3px rgba(255,255,255,.2),inset 0 1px 0 rgba(255,255,255,.85)}'
    + '.lm-btn:active{transform:scale(.95)}'
    + '.lm-mini{display:flex;flex-direction:column;gap:4px;align-items:stretch}'
    + '.lm-mini a{font-family:Cairo,Tahoma,sans-serif;font-weight:700;font-size:9.5px;white-space:nowrap;color:#bfe0ff;text-decoration:none;'
    + 'background:rgba(4,16,47,.7);border:1px solid rgba(124,196,255,.35);border-radius:10px;padding:3px 7px;text-align:center}'
    + '.lm-topbar{left:0!important;right:0!important;top:0!important;background:#04102f;padding:6px 8px 7px;'
    + 'border-bottom:2px solid rgba(124,196,255,.4);box-shadow:0 4px 14px rgba(0,0,0,.45);justify-content:flex-start!important}'
    + '@media(max-width:600px){.lm-bar{top:142px;left:8px;right:8px;width:auto;flex-direction:row;justify-content:center;align-items:center}'
    + '.lm-row{flex-direction:row;flex:1 1 auto;justify-content:center}'
    + '.lm-btn{flex:1 1 0;max-width:120px;font-size:12px;padding:8px 6px;border-radius:12px}'
    + '.lm-bar{flex-wrap:wrap}'
    + '.lm-mini{display:none}}'
    + '@media(min-width:900px){.lm-btn{font-size:13px;min-width:86px;padding:10px 12px;border-radius:16px}'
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
    + 'background:#ffd84d;border-radius:999px;padding:7px 14px}'
    + '.lm-alt a.lm-dl{background:#7cc4ff;color:#0a1f55}';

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
    var PSEG = location.pathname.split('/').filter(Boolean);
    var pLast = PSEG.length ? PSEG[PSEG.length - 1] : '';
    if (/\.html?$/i.test(pLast)) pLast = PSEG.length > 1 ? PSEG[PSEG.length - 2] : '';
    var slug = (pLast || 'lesson');
    var name = (kind === 'questions' ? 'اسئلة' : 'شرح') + '-' + slug + '.pptx';
    var a = document.createElement('a');
    a.href = absUrl(u);
    a.download = name;
    a.target = '_blank';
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
  function openVideo(idx) {
    var vd = vlist[idx] || vlist[0] || null;
    if (!vd) return;
    if (!panel) panel = build();
    var title = panel.querySelector('.lm-title');
    while (alt.firstChild) alt.removeChild(alt.firstChild);
    title.textContent = (vlist.length > 1 ? ('فيديو ' + (AR[idx] || (idx + 1)) + ' — ') : 'فيديو الدرس — ') + (S.title || '');
    frame.src = vd.embed || vd.file;
    if (vd.file) {
      var a = document.createElement('a');
      a.href = vd.file; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'فتح الفيديو في تاب جديد';
      alt.appendChild(a);
      var d = document.createElement('a');
      d.href = vd.file; d.target = '_blank'; d.rel = 'noopener';
      d.className = 'lm-dl';
      d.textContent = 'تحميل الفيديو';
      alt.appendChild(d);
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
  if (ex) mk('', (IC_SLIDES + 'شرح'), function () { openPptx('explain'); });
  if (qs) mk('qs', (IC_NOTE + 'أسئلة'), function () { openPptx('questions'); });
  vlist.forEach(function (v, i) {
    var lbl = (vlist.length === 1) ? (v.unit ? 'فيديو الوحدة' : 'الفيديو') : ('فيديو ' + (AR[i] || (i + 1)));
    mk('vd', (IC_PLAY + lbl), (function (k) { return function () { openVideo(k); }; })(i));
  });

  var bar = null, row = null, mini = null;
  function place() {
    if (bar) return;
    bar = document.createElement('div'); bar.className = 'lm-bar';
    row = document.createElement('div'); row.className = 'lm-row';
    mini = document.createElement('div'); mini.className = 'lm-mini';
    btns.forEach(function (b) { row.appendChild(b); });
    [['explain', 'معاينة الشرح'], ['questions', 'معاينة الأسئلة']].forEach(function (p) {
      var m = (p[0] === 'questions') ? qs : ex;
      if (!m || !m.pdf) return;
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
  function bannerBottom() {
    var best = 0, vw = window.innerWidth;
    Array.prototype.forEach.call(document.querySelectorAll('div,header,section'), function (el) {
      var r = el.getBoundingClientRect();
      if (r.top > 200 || r.width < vw * 0.55 || r.height < 30 || r.height > 200) return;
      var cs = getComputedStyle(el);
      var bg = cs.backgroundColor || '';
      var m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      var yellowish = false;
      if (m) { var R = +m[1], G = +m[2], B = +m[3]; yellowish = (R > 200 && G > 140 && B < 120); }
      var hasImg = (cs.backgroundImage && cs.backgroundImage !== 'none');
      if ((yellowish || hasImg) && r.bottom > best) best = r.bottom;
    });
    return best;
  }
  function dockTop() {
    if (!bar) return;
    bar.style.top = '';
  }
  dockTop();
  setTimeout(dockTop, 600);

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
      var off = 46;
      if (bar) off = Math.max(46, Math.round(bar.getBoundingClientRect().bottom) + 6);
      app.style.top = off + 'px';
      app.style.height = 'calc(100vh - ' + off + 'px)';
      app.style.minHeight = '0';
      app.style.maxHeight = 'calc(100vh - ' + off + 'px)';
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
    dockTop();
  });
})();
