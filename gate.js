/* بوابة الموقع: جلسة تنتهي بعد ساعة من آخر استخدام */
(function () {
  var KEY = 'lughati_ok_v1';
  var TTL = 60 * 60 * 1000;
  var OK = ["612d8026dde179b4122a5bb6a2c452156e363d29d0029eb444d67e5d339fd7c4", "e0bc60c82713f64ef8a57c0c40d02ce24fd0141d5cc3086259c19b1e62a62bea"];
  var p = location.pathname;
  if (/\/login\.html$/.test(p)) return;

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (o && typeof o === 'object' && o.v && o.t) return o;
      return null;
    } catch (e) { return null; }
  }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function drop() { try { localStorage.removeItem(KEY); } catch (e) {} }

  var s = read();
  var alive = s && OK.indexOf(s.v) > -1 && (Date.now() - s.t) < TTL;

  if (!alive) {
    drop();
    var next = p + location.search + location.hash;
    location.replace('/lughati-games/login.html?next=' + encodeURIComponent(next));
    return;
  }

  s.t = Date.now(); write(s);

  var last = Date.now();
  function touch() {
    if (Date.now() - last < 60000) return;
    last = Date.now();
    var cur = read(); if (!cur) return;
    cur.t = Date.now(); write(cur);
  }
  ['click', 'keydown', 'touchstart', 'scroll', 'pointerdown'].forEach(function (ev) {
    document.addEventListener(ev, touch, { passive: true });
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) touch(); });
  window.addEventListener('pagehide', function () { var cur = read(); if (cur) { cur.t = Date.now(); write(cur); } });
})();
