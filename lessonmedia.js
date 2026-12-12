// ===== الشرح والفيديو: زرارين في صفحة الدرس =====
(function () {
  var S = window.LESSON_SRC || {};
  var M = S.media || null;
  if (!M) return;
  var ex = M.explain || null, vd = M.video || null;
  if (!ex && !vd) return;

  var CSS = ''
    + '.lm-btn{display:inline-flex;align-items:center;gap:6px;font-family:Cairo,Tahoma,sans-serif;font-weight:900;font-size:14px;'
    + 'color:#0a1f55;background:linear-gradient(135deg,#bfe0ff,#7cc4ff);border:0;border-radius:999px;padding:8px 16px;cursor:pointer;'
    + 'box-shadow:0 6px 16px rgba(0,0,0,.35);margin-inline-start:8px}'
    + '.lm-btn.vd{background:linear-gradient(135deg,#c7f9d8,#63d69a)}'
    + '.lm-btn:active{transform:scale(.98)}'
    + '.lm-row{position:fixed;top:62px;left:12px;z-index:9001;display:flex;gap:8px;flex-wrap:wrap;max-width:calc(100vw - 24px)}'
    + '@media(max-width:600px){.lm-row{top:56px;left:8px;gap:6px}.lm-btn{font-size:13px;padding:8px 13px}}'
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
    + '.lm-note{color:#bfe0ff;font-weight:800;font-size:12.5px;text-align:center;padding:10px 12px}'
    + '.lm-note a{color:#ffe9a8}'
    + '.lm-alt{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:8px 10px;background:rgba(255,255,255,.05)}'
    + '.lm-alt a{display:inline-block;text-decoration:none;font-weight:900;font-size:12.5px;color:#0a1f55;'
    + 'background:#ffd84d;border-radius:999px;padding:7px 14px}';

  var st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  var panel = null, frame = null, alt = null, row = null;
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
  function openPdf() {
    var u = (ex && ex.pdf) || (ex && ex.pptx);
    if (u) window.open(u, '_blank', 'noopener');
  }
  function open(kind) {
    if (panel === null && kind !== 'explain') panel = build();
    var title = panel.querySelector('.lm-title');
    while (alt.firstChild) alt.removeChild(alt.firstChild);
    if (kind === 'video') {
      title.textContent = '🎬 فيديو الدرس — ' + (S.title || '');
      frame.src = vd.embed || vd.file;
      if (vd.file) {
        var a = document.createElement('a');
        a.href = vd.file; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = 'فتح الفيديو في تاب جديد';
        alt.appendChild(a);
      }
    } else {
      title.textContent = '📊 شرح الدرس — ' + (S.title || '');
      frame.src = ex.pdf || '';
      if (ex.pdf) {
        var b = document.createElement('a');
        b.href = ex.pdf; b.target = '_blank'; b.rel = 'noopener';
        b.textContent = 'فتح الشرح في تاب جديد';
        alt.appendChild(b);
      }
      if (ex.pptx) {
        var c = document.createElement('a');
        c.href = ex.pptx; c.download = '';
        c.textContent = 'تحميل البوربوينت';
        alt.appendChild(c);
      }
    }
    panel.classList.add('on');
  }
  function close() { if (panel) { panel.classList.remove('on'); frame.src = 'about:blank'; } }

  var btns = [];
  if (ex) {
    var b1 = document.createElement('button');
    b1.className = 'lm-btn'; b1.type = 'button'; b1.innerHTML = '📊 الشرح';
    b1.addEventListener('click', openPdf);
    btns.push(b1);
  }
  if (vd) {
    var b2 = document.createElement('button');
    b2.className = 'lm-btn vd'; b2.type = 'button'; b2.innerHTML = '🎬 الفيديو';
    b2.addEventListener('click', function () { open('video'); });
    btns.push(b2);
  }

  function place() {
    var bar = document.querySelector('.gamebar');
    btns.forEach(function (b) { b.classList.remove('lm-fab'); });
    if (bar) {
      if (!row) {
        row = document.createElement('div'); row.className = 'lm-row';
        if (bar.parentNode) bar.parentNode.insertBefore(row, bar.nextSibling);
        else document.body.insertBefore(row, document.body.firstChild);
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
    var ok = btns.every(function (b) { return b.isConnected; }) && (!row || btns.every(function (b) { return b.parentNode === row; }));
    if (ok || ++tries > 20) clearInterval(iv);
  }, 250);
  place();
})();
