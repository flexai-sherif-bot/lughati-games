// ===== قسم نافس: أسئلة مستوى نافس جوه صفحة الدرس (تبويب مستقل) =====
(function () {
  var S = window.LESSON_SRC || {};
  var N = S.nafis || [];
  if (!N.length) return;
  var PSEG = location.pathname.split('/').filter(Boolean);
  var pLast = PSEG.length ? PSEG[PSEG.length - 1] : '';
  if (/\.html?$/i.test(pLast)) pLast = PSEG.length > 1 ? PSEG[PSEG.length - 2] : '';
  var KEY = 'lughati_nafis_' + (pLast || 'lesson');
  var st = { i: 0, pick: {}, done: false };
  try { var raw = localStorage.getItem(KEY); if (raw) st = JSON.parse(raw) || st; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var CSS = ''
    + '.nf-btn{display:inline-flex;align-items:center;gap:6px;font-family:Cairo,Tahoma,sans-serif;font-weight:900;font-size:14px;'
    + 'color:#0a1f55;background:linear-gradient(135deg,#7ef29d,#34c759);border:0;border-radius:999px;padding:8px 16px;cursor:pointer;'
    + 'box-shadow:0 6px 16px rgba(0,0,0,.35);margin-inline-start:8px}'
    + '.nf-fab{position:fixed;left:12px;bottom:74px;z-index:9985}'
    + '.nf-wrap{position:fixed;inset:0;z-index:99991;display:none;background:rgba(3,12,40,.95);'
    + 'backdrop-filter:blur(6px);font-family:Cairo,Tahoma,sans-serif}'
    + '.nf-wrap.on{display:flex;flex-direction:column}'
    + '.nf-head{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:12px 14px;background:rgba(255,255,255,.06);'
    + 'border-bottom:2px solid rgba(126,242,157,.55)}'
    + '.nf-title{flex:1;color:#d8ffe4;font-weight:900;font-size:15px;line-height:1.5}'
    + '.nf-x{border:0;background:#7ef29d;color:#0a1f55;font-weight:900;font-size:18px;line-height:1;border-radius:50%;width:38px;height:38px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;flex:0 0 auto}'
    + '.nf-body{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:16px 12px 70px;text-align:center}'
    + '.nf-card{max-width:760px;margin:0 auto;background:rgba(255,255,255,.07);border:2px solid rgba(126,242,157,.35);border-radius:18px;padding:16px 14px}'
    + '.nf-meta{color:#a9d9ff;font-weight:800;font-size:12.5px;margin-bottom:8px}'
    + '.nf-q{color:#fff;font-weight:900;font-size:17px;line-height:1.9;margin:0 0 14px}'
    + '.nf-opt{display:block;width:100%;margin:9px 0;padding:12px 14px;border-radius:14px;border:2px solid rgba(255,255,255,.25);'
    + 'background:rgba(255,255,255,.10);color:#fff;font-family:inherit;font-weight:800;font-size:15px;line-height:1.7;cursor:pointer;text-align:start}'
    + '.nf-opt:hover{border-color:rgba(126,242,157,.7)}'
    + '.nf-opt.ok{background:rgba(52,199,89,.35);border-color:#34c759}'
    + '.nf-opt.no{background:rgba(255,69,58,.30);border-color:#ff453a}'
    + '.nf-opt:disabled{cursor:default;opacity:.95}'
    + '.nf-why{margin-top:12px;color:#ffe9a8;font-weight:800;font-size:14px;line-height:1.8;text-align:start;display:none}'
    + '.nf-why.on{display:block}'
    + '.nf-next{margin-top:14px;border:0;border-radius:999px;padding:11px 22px;font-family:inherit;font-weight:900;font-size:15px;'
    + 'color:#0a1f55;background:linear-gradient(135deg,#ffd84d,#ffb703);cursor:pointer;display:none}'
    + '.nf-next.on{display:inline-block}'
    + '.nf-score{color:#fff;font-weight:900;font-size:20px;line-height:2}'
    + '.nf-sub{color:#bfe0ff;font-weight:800;font-size:14px;line-height:1.9}';

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  var wrap, body, titleEl;
  function build() {
    wrap = document.createElement('div');
    wrap.className = 'nf-wrap';
    var head = document.createElement('div'); head.className = 'nf-head';
    titleEl = document.createElement('div'); titleEl.className = 'nf-title';
    titleEl.textContent = 'نافس — ' + (S.title || '');
    var x = document.createElement('button');
    x.className = 'nf-x'; x.type = 'button'; x.setAttribute('aria-label', 'إغلاق'); x.textContent = '✕';
    x.onclick = function () { wrap.classList.remove('on'); };
    head.appendChild(titleEl); head.appendChild(x);
    body = document.createElement('div'); body.className = 'nf-body';
    wrap.appendChild(head); wrap.appendChild(body);
    document.body.appendChild(wrap);
  }

  function render() {
    body.innerHTML = '';
    if (st.i >= N.length) { renderScore(); return; }
    var q = N[st.i];
    var card = document.createElement('div'); card.className = 'nf-card';
    var meta = document.createElement('div'); meta.className = 'nf-meta';
    meta.textContent = 'سؤال ' + toAr(st.i + 1) + ' من ' + toAr(N.length);
    var qt = document.createElement('p'); qt.className = 'nf-q'; qt.textContent = q.q;
    card.appendChild(meta); card.appendChild(qt);
    var opts = [q.correct].concat(q.wrong || []);
    var picked = st.pick[st.i];
    opts.forEach(function (o) {
      var b = document.createElement('button');
      b.className = 'nf-opt'; b.type = 'button'; b.textContent = o;
      if (picked != null) {
        b.disabled = true;
        if (o === q.correct) b.classList.add('ok');
        else if (o === picked) b.classList.add('no');
      } else {
        b.onclick = function () { st.pick[st.i] = o; save(); render(); };
      }
      card.appendChild(b);
    });
    var why = document.createElement('div'); why.className = 'nf-why';
    why.textContent = q.why || '';
    if (picked != null) why.classList.add('on');
    card.appendChild(why);
    var nx = document.createElement('button'); nx.className = 'nf-next'; nx.type = 'button';
    nx.textContent = (st.i === N.length - 1) ? 'النتيجة' : 'السؤال التالي';
    if (picked != null) nx.classList.add('on');
    nx.onclick = function () { st.i++; save(); render(); };
    card.appendChild(nx);
    body.appendChild(card);
  }

  function renderScore() {
    var right = 0;
    N.forEach(function (q, i) { if (st.pick[i] === q.correct) right++; });
    var card = document.createElement('div'); card.className = 'nf-card';
    var sc = document.createElement('div'); sc.className = 'nf-score';
    sc.textContent = 'نتيجتك في نافس: ' + toAr(right) + ' من ' + toAr(N.length);
    var sub = document.createElement('div'); sub.className = 'nf-sub';
    sub.textContent = right === N.length ? 'ممتاز! مستوى نافس متمكّن.' : 'راجع الأسئلة اللي أخطأت فيها وحاول تاني.';
    var again = document.createElement('button'); again.className = 'nf-next on'; again.type = 'button';
    again.textContent = 'إعادة المحاولة';
    again.onclick = function () { st = { i: 0, pick: {}, done: false }; save(); render(); };
    card.appendChild(sc); card.appendChild(sub); card.appendChild(again);
    body.appendChild(card);
  }

  function toAr(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  function fab() {
    var b = document.createElement('button');
    b.className = 'nf-btn nf-fab'; b.type = 'button'; b.textContent = 'نافس';
    b.onclick = function () { wrap.classList.add('on'); render(); };
    document.body.appendChild(b);
  }

  function init() { build(); fab(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
