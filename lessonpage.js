// ===== صفحة الدرس: عرض صور صفحات الكتاب داخل اللعبة =====
(function () {
  var S = window.LESSON_SRC || {};
  var pages = S.pages || [];
  if (!pages.length) return;
  var PSEG = location.pathname.split('/').filter(Boolean);
  var pLast = PSEG.length ? PSEG[PSEG.length - 1] : '';
  if (/\.html?$/i.test(pLast)) pLast = PSEG.length > 1 ? PSEG[PSEG.length - 2] : '';
  var slug = (pLast || 'lesson');
  var KEY = 'lughati_pg_' + slug;
  var st = { o: 0, s: 0, z: -1 };
  try { var raw = localStorage.getItem(KEY); if (raw) st = JSON.parse(raw) || st; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var CSS = ''
    + '.lp-btn{display:inline-flex;align-items:center;gap:6px;font-family:Cairo,Tahoma,sans-serif;font-weight:900;font-size:14px;'
    + 'color:#0a1f55;background:linear-gradient(135deg,#ffd84d,#ffb703);border:0;border-radius:999px;padding:8px 16px;cursor:pointer;'
    + 'box-shadow:0 6px 16px rgba(0,0,0,.35);margin-inline-start:8px}'
    + '.lp-btn:active{transform:scale(.98)}'
    + '.lp-fab{position:fixed;left:12px;bottom:16px;z-index:9990}'
    + '.lp-wrap{position:fixed;inset:0;z-index:99990;display:none;background:rgba(3,12,40,.94);'
    + 'backdrop-filter:blur(6px);font-family:Cairo,Tahoma,sans-serif}'
    + '.lp-wrap.on{display:flex;flex-direction:column}'
    + '.lp-head{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:12px 14px;background:rgba(255,255,255,.06);'
    + 'border-bottom:2px solid rgba(255,216,77,.5)}'
    + '.lp-title{flex:1;color:#ffe9a8;font-weight:900;font-size:15px;line-height:1.5}'
    + '.lp-x{border:0;background:#ffd84d;color:#0a1f55;font-weight:900;font-size:18px;line-height:1;border-radius:50%;width:38px;height:38px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;flex:0 0 auto}'
    + '.lp-body{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:14px 10px 60px;text-align:center}'
    + '.lp-img{display:block;margin:0 auto 14px;width:100%;max-width:860px;height:auto;border-radius:14px;'
    + 'border:3px solid rgba(255,216,77,.55);box-shadow:0 12px 30px rgba(0,0,0,.5);cursor:zoom-in;background:#fff}'
    + '.lp-img.zoom{max-width:none;width:auto;cursor:zoom-out}'
    + '.lp-cap{color:#bfe0ff;font-weight:800;font-size:12.5px;margin:-8px 0 16px}'
    + '.lp-empty{color:#ffe9a8;font-weight:800;padding:30px}';

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  function buildPanel() {
    var wrap = document.createElement('div');
    wrap.className = 'lp-wrap';
    var head = document.createElement('div');
    head.className = 'lp-head';
    var t = document.createElement('div');
    t.className = 'lp-title';
    t.textContent = 'صفحة الدرس — ' + (S.title || '');
    var x = document.createElement('button');
    x.className = 'lp-x'; x.type = 'button'; x.setAttribute('aria-label', 'إغلاق'); x.textContent = '✕';
    head.appendChild(t); head.appendChild(x);
    var body = document.createElement('div');
    body.className = 'lp-body';
    pages.forEach(function (p, i) {
      var src = (typeof p === 'string') ? p : (p.src || '');
      var label = (typeof p === 'string') ? '' : (p.label || '');
      if (!label) {
        var mm = String(src).match(/-p(\d+)\.(jpg|jpeg|png|webp)$/i);
        if (mm) label = 'ص' + String(mm[1]).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
      }
      var im = document.createElement('img');
      im.className = 'lp-img'; im.loading = 'lazy'; im.src = src; im.alt = label || ('صفحة ' + (i + 1));
      im.addEventListener('click', function () {
        im.classList.toggle('zoom');
        st.z = im.classList.contains('zoom') ? i : -1;
        save();
      });
      body.appendChild(im);
      if (label) { var c = document.createElement('div'); c.className = 'lp-cap'; c.textContent = label; body.appendChild(c); }
    });
    wrap.appendChild(head); wrap.appendChild(body);
    x.addEventListener('click', function () { close(); });
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    body.addEventListener('scroll', function () { st.s = body.scrollTop; save(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.body.appendChild(wrap);
    return { wrap: wrap, body: body };
  }

  var panel = null;
  function open() {
    if (!panel) panel = buildPanel();
    panel.wrap.classList.add('on');
    st.o = 1; save();
    requestAnimationFrame(function () { panel.body.scrollTop = st.s || 0; });
  }
  function close() {
    if (panel) panel.wrap.classList.remove('on');
    st.o = 0; save();
  }

  var btn = document.createElement('button');
  btn.className = 'lp-btn'; btn.type = 'button';
  btn.innerHTML = '📄 صفحة الدرس';
  btn.addEventListener('click', open);

  function place() {
    var bar = document.querySelector('.gamebar');
    if (bar) { btn.classList.remove('lp-fab'); bar.appendChild(btn); }
    else { btn.classList.add('lp-fab'); if (!btn.isConnected) document.body.appendChild(btn); }
  }
  var tries = 0;
  var iv = setInterval(function () { place(); if (btn.isConnected || ++tries > 20) clearInterval(iv); }, 250);
  place();
  if (st.o) setTimeout(open, 600);
})();
