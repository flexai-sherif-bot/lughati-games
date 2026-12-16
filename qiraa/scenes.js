/* ===== رسومات الركن: كلها SVG متولّدة داخل الصفحة، بلا أي صور من الإنترنت =====
   كل مشهد دالة بترجع شكل SVG بمقاس 0 0 120 90. عشان تعدّل لون مشهد، غيّر قيم c1/c2. */
(function () {
  /* ===== أدوات الرسم: خلفية متعدّدة الطبقات، شمس بهالة، أرض بطبقتين وظل ناعم ===== */
  function hex2rgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgb2hex(r, g, b) {
    function c(v) { v = Math.max(0, Math.min(255, Math.round(v))); return ('0' + v.toString(16)).slice(-2); }
    return '#' + c(r) + c(g) + c(b);
  }
  function mix(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return rgb2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  }
  function shade(c, k) {
    var A = hex2rgb(c);
    if (k >= 1) return rgb2hex(A[0] + (255 - A[0]) * (k - 1), A[1] + (255 - A[1]) * (k - 1), A[2] + (255 - A[2]) * (k - 1));
    return rgb2hex(A[0] * k, A[1] * k, A[2] * k);
  }
  window.__qiraaMix = mix;

  function bg(id, c1, c2) {
    var mid = mix(c1, c2, .62), deep = shade(c2, .78);
    return '<defs>' +
      '<linearGradient id="g-' + id + '" x1="0" y1="0" x2=".35" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset=".52" stop-color="' + mid + '"/>' +
      '<stop offset="1" stop-color="' + deep + '"/></linearGradient>' +
      '<radialGradient id="l-' + id + '" cx=".24" cy=".12" r=".85">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity=".10"/>' +
      '<stop offset=".45" stop-color="#ffffff" stop-opacity=".03"/>' +
      '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="v-' + id + '" cx=".5" cy=".5" r=".78">' +
      '<stop offset=".6" stop-color="#0b1a3a" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#0b1a3a" stop-opacity=".16"/></radialGradient>' +
      '</defs>' +
      '<rect width="120" height="90" rx="16" fill="url(#g-' + id + ')"/>' +

      '<rect width="120" height="90" rx="16" fill="url(#v-' + id + ')"/>';
  }

  function sun(x, y, r, c) {
    c = c || '#fde047';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 2.3).toFixed(1) + '" fill="' + c + '" opacity=".13"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.5).toFixed(1) + '" fill="' + c + '" opacity=".2"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>' +
      '<circle cx="' + (x - r * .3).toFixed(1) + '" cy="' + (y - r * .3).toFixed(1) + '" r="' + (r * .45).toFixed(1) + '" fill="#ffffff" opacity=".5"/>';
  }

  function ground(y, c) {
    var light = shade(c, 1.1), dark = shade(c, .72);
    return '<path d="M0 ' + (y + 3) + ' Q30 ' + (y - 7) + ' 62 ' + (y + 1) + ' T120 ' + (y + 2) + ' V90 H0 Z" fill="' + light + '"/>' +
      '<path d="M0 ' + (y + 9) + ' Q36 ' + (y + 2) + ' 66 ' + (y + 9) + ' T120 ' + (y + 11) + ' V90 H0 Z" fill="' + c + '"/>' +
      '<path d="M0 ' + (y + 18) + ' Q44 ' + (y + 11) + ' 84 ' + (y + 18) + ' T120 ' + (y + 20) + ' V90 H0 Z" fill="' + dark + '" opacity=".55"/>' +
      '<ellipse cx="60" cy="' + (y + 15) + '" rx="44" ry="7" fill="#0b1a3a" opacity=".09"/>';
  }

  function cloud(x, y, s, c) {
    c = c || '#ffffff';
    var d = shade(c, .88);
    return '<g opacity=".95">' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (6 * s) + '" fill="' + d + '"/>' +
      '<circle cx="' + (x + 9 * s) + '" cy="' + (y - 3 * s) + '" r="' + (8 * s) + '" fill="' + c + '"/>' +
      '<circle cx="' + (x + 19 * s) + '" cy="' + y + '" r="' + (6 * s) + '" fill="' + d + '"/>' +
      '<ellipse cx="' + (x + 9 * s) + '" cy="' + (y - 5 * s) + '" rx="' + (5 * s) + '" ry="' + (2.6 * s) + '" fill="#ffffff" opacity=".85"/></g>';
  }

  /* عناصر مساعدة خفيفة (نقاط ضوء/عصافير بعيدة) بتتغيّر من مشهد لمشهد */
  function ambience(seed, y) {
    var h = 0, i;
    for (i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 9973;
    var out = '';
    var dots = 3 + (h % 3);
    for (i = 0; i < dots; i++) {
      var dx = 12 + ((h * (i + 7) * 13) % 96);
      var dy = 10 + ((h * (i + 3) * 7) % 40);
      var rr = .8 + ((h + i) % 3) * .5;
      out += '<circle cx="' + dx + '" cy="' + dy + '" r="' + rr + '" fill="#ffffff" opacity="' + (.18 + (i % 3) * .08).toFixed(2) + '"/>';
    }
    if (h % 2 === 0) {
      var bx = 14 + (h % 40), by = 18 + (h % 14);
      out += '<path d="M' + bx + ' ' + by + ' q4 -3 8 0 q4 -3 8 0" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
    }
    return out;
  }

  var S = {};

  S.cat = function () {
    return bg('cat', '#fef3c7', '#fcd34d') + sun(102, 16, 8) + ground(72, '#86efac') +
      '<ellipse cx="60" cy="70" rx="22" ry="12" fill="#f8fafc"/>' +
      '<path d="M80 66 q14 -6 10 -18" stroke="#f8fafc" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="46" cy="58" r="12" fill="#f8fafc"/>' +
      '<path d="M38 50 l-2 -9 8 4 z" fill="#f8fafc"/><path d="M54 50 l2 -9 -8 4 z" fill="#f8fafc"/>' +
      '<circle cx="42" cy="57" r="1.6" fill="#0f172a"/><circle cx="50" cy="57" r="1.6" fill="#0f172a"/>' +
      '<path d="M46 61 q2 2 4 0" stroke="#0f172a" stroke-width="1.2" fill="none"/>' +
      '<path d="M36 60 h-6 M36 63 h-6 M56 60 h6 M56 63 h6" stroke="#94a3b8" stroke-width="1"/>';
  };

  S.bee = function () {
    return bg('bee', '#fef9c3', '#fde047') + sun(100, 14, 7) + ground(74, '#86efac') +
      '<g><path d="M30 74 q0 -18 8 -18 q8 0 8 18" stroke="#22c55e" stroke-width="3" fill="none"/>' +
      '<circle cx="38" cy="46" r="9" fill="#fb7185"/>' +
      '<circle cx="30" cy="44" r="7" fill="#f472b6"/><circle cx="46" cy="44" r="7" fill="#f472b6"/>' +
      '<circle cx="38" cy="36" r="7" fill="#fda4af"/><circle cx="38" cy="46" r="4" fill="#fde047"/></g>' +
      '<g><ellipse cx="80" cy="40" rx="13" ry="8" fill="#fbbf24"/>' +
      '<path d="M74 33 v14 M80 32 v16 M86 33 v14" stroke="#1f2937" stroke-width="2.4"/>' +
      '<circle cx="94" cy="38" r="5" fill="#1f2937"/>' +
      '<ellipse cx="78" cy="29" rx="7" ry="4" fill="#e0f2fe" opacity=".9" transform="rotate(-20 78 29)"/>' +
      '<ellipse cx="86" cy="29" rx="7" ry="4" fill="#e0f2fe" opacity=".9" transform="rotate(10 86 29)"/></g>';
  };

  S.flowers = function () {
    function fl(x, y, c) {
      return '<path d="M' + x + ' ' + y + ' v14" stroke="#16a34a" stroke-width="2.4"/>' +
        '<circle cx="' + x + '" cy="' + (y - 3) + '" r="3.4" fill="' + c + '"/>' +
        '<circle cx="' + (x - 5) + '" cy="' + (y + 1) + '" r="3.4" fill="' + c + '"/>' +
        '<circle cx="' + (x + 5) + '" cy="' + (y + 1) + '" r="3.4" fill="' + c + '"/>' +
        '<circle cx="' + x + '" cy="' + (y + 5) + '" r="3.4" fill="' + c + '"/>' +
        '<circle cx="' + x + '" cy="' + (y + 1) + '" r="2" fill="#fef08a"/>';
    }
    return bg('flw', '#dcfce7', '#86efac') + sun(16, 16, 8) + ground(66, '#4ade80') +
      fl(30, 44, '#ef4444') + fl(52, 38, '#a855f7') + fl(74, 46, '#f97316') + fl(94, 40, '#ec4899') +
      '<path d="M20 76 q10 -6 20 0 M60 78 q10 -6 20 0" stroke="#22c55e" stroke-width="2" fill="none"/>';
  };

  S.school = function () {
    return bg('sch', '#dbeafe', '#93c5fd') + sun(18, 16, 8) + ground(74, '#a3e635') +
      '<rect x="30" y="34" width="60" height="40" rx="4" fill="#f8fafc"/>' +
      '<path d="M26 34 L60 16 L94 34 Z" fill="#ef4444"/>' +
      '<rect x="54" y="52" width="14" height="22" rx="2" fill="#1d4ed8"/>' +
      '<rect x="36" y="42" width="12" height="10" rx="2" fill="#60a5fa"/>' +
      '<rect x="72" y="42" width="12" height="10" rx="2" fill="#60a5fa"/>' +
      '<rect x="86" y="26" width="2" height="26" fill="#64748b"/><path d="M88 26 h12 v7 h-12 z" fill="#22c55e"/>';
  };

  S.heart = function () {
    function h(x, y, s, c) {
      return '<path d="M' + x + ' ' + (y + 6 * s) + ' C' + (x - 9 * s) + ' ' + (y - 2 * s) + ' ' + (x - 4 * s) + ' ' + (y - 10 * s) + ' ' + x + ' ' + (y - 4 * s) +
        ' C' + (x + 4 * s) + ' ' + (y - 10 * s) + ' ' + (x + 9 * s) + ' ' + (y - 2 * s) + ' ' + x + ' ' + (y + 6 * s) + ' Z" fill="' + c + '"/>';
    }
    return bg('hrt', '#ffe4e6', '#fb7185') + h(60, 44, 2.6, '#e11d48') + h(30, 30, 1.2, '#fb7185') + h(90, 34, 1.4, '#fb7185') +
      '<circle cx="24" cy="62" r="2" fill="#fff1f2"/><circle cx="96" cy="64" r="2.4" fill="#fff1f2"/><circle cx="66" cy="70" r="1.8" fill="#fff1f2"/>';
  };

  S.rain = function () {
    var drops = '';
    for (var i = 0; i < 5; i++) {
      drops += '<path d="M' + (34 + i * 12) + ' 34 l-3 9" stroke="#3b82f6" stroke-width="2.4" stroke-linecap="round"/>';
    }
    return bg('rain', '#cbd5e1', '#94a3b8') + cloud(44, 24, 1.5) + drops + ground(70, '#4ade80') +
      '<path d="M58 70 q0 -12 6 -16" stroke="#15803d" stroke-width="2.6" fill="none"/>' +
      '<ellipse cx="64" cy="52" rx="5" ry="7" fill="#22c55e"/>' +
      '<ellipse cx="40" cy="78" rx="18" ry="4" fill="#60a5fa" opacity=".7"/>';
  };

  S.palm = function () {
    return bg('plm', '#fef3c7', '#fdba74') + sun(96, 18, 9, '#fb923c') + ground(70, '#fbbf24') +
      '<path d="M60 72 q-4 -22 0 -34" stroke="#92400e" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<g stroke="#16a34a" stroke-width="4" fill="none" stroke-linecap="round">' +
      '<path d="M60 38 q-14 -8 -22 -4"/><path d="M60 38 q14 -8 22 -4"/>' +
      '<path d="M60 38 q-10 4 -16 12"/><path d="M60 38 q10 4 16 12"/><path d="M60 38 q0 -12 0 -14"/></g>' +
      '<circle cx="54" cy="42" r="2.4" fill="#b45309"/><circle cx="66" cy="42" r="2.4" fill="#b45309"/>';
  };

  S.friends = function () {
    function kid(x, c) {
      return '<circle cx="' + x + '" cy="40" r="8" fill="#fcd9b6"/>' +
        '<path d="M' + (x - 9) + ' 36 q9 -10 18 0" stroke="#1f2937" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<rect x="' + (x - 8) + '" y="49" width="16" height="20" rx="6" fill="' + c + '"/>' +
        '<circle cx="' + (x - 3) + '" cy="39" r="1.3" fill="#1f2937"/><circle cx="' + (x + 3) + '" cy="39" r="1.3" fill="#1f2937"/>' +
        '<path d="M' + (x - 2) + ' 44 q2 2 4 0" stroke="#1f2937" stroke-width="1.2" fill="none"/>';
    }
    return bg('frd', '#e0f2fe', '#7dd3fc') + sun(100, 16, 7) + ground(70, '#86efac') +
      kid(42, '#f97316') + kid(70, '#3b82f6') +
      '<circle cx="56" cy="72" r="7" fill="#fde047" stroke="#f59e0b" stroke-width="1.5"/>' +
      '<path d="M50 72 h12 M56 66 v12" stroke="#f59e0b" stroke-width="1"/>';
  };

  S.moon = function () {
    var st = '';
    var pts = [[20, 20], [40, 12], [88, 16], [104, 30], [30, 44], [96, 56], [16, 60], [70, 24]];
    pts.forEach(function (p) {
      st += '<path d="M' + p[0] + ' ' + (p[1] - 3) + ' l1.6 2.4 2.8 .4 -2 2 .5 2.8 -2.5 -1.4 -2.5 1.4 .5 -2.8 -2 -2 2.8 -.4 z" fill="#fde68a"/>';
    });
    return bg('mn', '#1e1b4b', '#312e81') + st +
      '<path d="M74 34 a16 16 0 1 0 0 32 a13 13 0 1 1 0 -32 z" fill="#fef9c3"/>' +
      '<circle cx="60" cy="80" r="30" fill="#0f172a" opacity=".18"/>';
  };

  S.farm = function () {
    var rows = '';
    for (var i = 0; i < 3; i++) rows += '<path d="M62 ' + (64 + i * 6) + ' H114" stroke="#65a30d" stroke-width="2" opacity=".5"/>';
    return bg('frm', '#ecfccb', '#bef264') + sun(20, 16, 8) + ground(64, '#a3e635') + rows +
      '<rect x="76" y="40" width="32" height="24" rx="3" fill="#fca5a5"/>' +
      '<path d="M72 40 L92 24 L112 40 Z" fill="#dc2626"/>' +
      '<rect x="86" y="50" width="10" height="14" rx="2" fill="#fff7ed"/>' +
      '<g><ellipse cx="36" cy="58" rx="13" ry="7.5" fill="#f8fafc"/>' +
      '<circle cx="30" cy="56" r="2.6" fill="#1f2937"/><circle cx="40" cy="59" r="2" fill="#1f2937"/>' +
      '<circle cx="48" cy="55" r="4.6" fill="#f8fafc"/><circle cx="50" cy="54" r="1" fill="#1f2937"/>' +
      '<path d="M47 50 q2 -4 4 -1" stroke="#cbd5e1" stroke-width="1.6" fill="none"/>' +
      '<rect x="29" y="64" width="3.2" height="7" rx="1" fill="#cbd5e1"/>' +
      '<rect x="39" y="64" width="3.2" height="7" rx="1" fill="#cbd5e1"/></g>' +
      '<g><ellipse cx="18" cy="70" rx="6.5" ry="4.5" fill="#fde047"/>' +
      '<circle cx="22" cy="65" r="3.2" fill="#fde047"/><path d="M25 65 l3.4 1.4 -3.4 1.4 z" fill="#f97316"/>' +
      '<circle cx="23" cy="64" r=".9" fill="#111827"/><path d="M14 66 l-3 -2 M14 68 l-3 1" stroke="#f59e0b" stroke-width="1.4"/></g>' +
      '<path d="M54 74 q6 -4 12 0" stroke="#65a30d" stroke-width="2" fill="none"/>';
  };

  S.butterfly = function () {
    return bg('btf', '#f5d0fe', '#d8b4fe') + sun(104, 14, 6, '#f9a8d4') +
      '<g transform="translate(60 46)">' +
      '<path d="M0 0 C-16 -18 -30 -8 -22 4 C-16 12 -6 8 0 4 Z" fill="#a855f7"/>' +
      '<path d="M0 0 C16 -18 30 -8 22 4 C16 12 6 8 0 4 Z" fill="#c084fc"/>' +
      '<path d="M0 4 C-12 14 -20 22 -12 26 C-6 28 -2 16 0 10 Z" fill="#f0abfc"/>' +
      '<path d="M0 4 C12 14 20 22 12 26 C6 28 2 16 0 10 Z" fill="#e879f9"/>' +
      '<rect x="-1.6" y="-8" width="3.2" height="26" rx="1.6" fill="#4c1d95"/>' +
      '<path d="M-1 -8 q-6 -8 -9 -9 M1 -8 q6 -8 9 -9" stroke="#4c1d95" stroke-width="1.4" fill="none"/>' +
      '<circle cx="-1.5" cy="-10" r="1" fill="#4c1d95"/><circle cx="1.5" cy="-10" r="1" fill="#4c1d95"/></g>' +
      '<circle cx="20" cy="70" r="3" fill="#f9a8d4"/><circle cx="100" cy="66" r="4" fill="#f9a8d4"/>';
  };

  S.tooth = function () {
    return bg('tth', '#e0f2fe', '#bae6fd') + sun(100, 16, 7) +
      '<path d="M48 26 c-10 0 -16 8 -16 18 c0 8 4 10 5 18 c1 8 3 10 6 10 c4 0 3 -10 7 -10 c4 0 3 10 7 10 c3 0 5 -2 6 -10 c1 -8 5 -10 5 -18 c0 -10 -6 -18 -16 -18 z" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>' +
      '<circle cx="56" cy="42" r="2" fill="#93c5fd"/><circle cx="66" cy="50" r="2" fill="#93c5fd"/>' +
      '<g transform="rotate(-20 92 66)"><rect x="86" y="60" width="22" height="6" rx="3" fill="#60a5fa"/>' +
      '<rect x="104" y="58" width="8" height="10" rx="2" fill="#f8fafc" stroke="#93c5fd"/></g>' +
      '<path d="M30 60 q6 -8 12 0" stroke="#38bdf8" stroke-width="2" fill="none"/>';
  };

  S.wallet = function () {
    return bg('wlt', '#fef9c3', '#fde68a') + sun(102, 14, 7) + ground(74, '#fcd34d') +
      '<rect x="34" y="40" width="52" height="30" rx="6" fill="#b45309"/>' +
      '<rect x="34" y="46" width="52" height="6" fill="#92400e"/>' +
      '<rect x="74" y="50" width="16" height="12" rx="3" fill="#fde047"/>' +
      '<circle cx="80" cy="56" r="2" fill="#92400e"/>' +
      '<circle cx="28" cy="70" r="6" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.4"/>' +
      '<circle cx="44" cy="76" r="5" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.4"/>';
  };

  S.car = function () {
    return bg('car', '#dbeafe', '#a5b4fc') + sun(20, 14, 8) + cloud(74, 20, .9) +
      '<path d="M0 66 H120 V90 H0 Z" fill="#475569"/><path d="M0 66 H120" stroke="#e2e8f0" stroke-width="1.4" stroke-dasharray="6 6"/>' +
      '<g><path d="M30 62 l8 -14 h26 l10 14 z" fill="#38bdf8"/>' +
      '<rect x="24" y="60" width="64" height="12" rx="5" fill="#0ea5e9"/>' +
      '<circle cx="40" cy="74" r="7" fill="#1e293b"/><circle cx="40" cy="74" r="3" fill="#cbd5e1"/>' +
      '<circle cx="76" cy="74" r="7" fill="#1e293b"/><circle cx="76" cy="74" r="3" fill="#cbd5e1"/>' +
      '<rect x="42" y="50" width="10" height="8" rx="2" fill="#e0f2fe"/><rect x="56" y="50" width="10" height="8" rx="2" fill="#e0f2fe"/></g>';
  };

  S.tea = function () {
    return bg('tea', '#ffedd5', '#fed7aa') + sun(100, 14, 7, '#fdba74') +
      '<ellipse cx="60" cy="76" rx="30" ry="5" fill="#fdba74" opacity=".6"/>' +
      '<path d="M36 44 h44 v14 a22 14 0 0 1 -44 0 z" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.6"/>' +
      '<path d="M80 48 q12 2 12 8 q0 6 -12 6" stroke="#e2e8f0" stroke-width="3" fill="none"/>' +
      '<path d="M46 38 q4 -8 0 -12 M58 38 q4 -8 0 -12 M70 38 q4 -8 0 -12" stroke="#fdba74" stroke-width="2" fill="none" opacity=".8"/>' +
      '<ellipse cx="58" cy="52" rx="18" ry="5" fill="#a16207" opacity=".65"/>';
  };

  S.bird = function () {
    return bg('brd', '#ecfeff', '#a5f3fc') + sun(18, 16, 8) + ground(72, '#86efac') +
      '<path d="M18 62 q26 -8 44 0" stroke="#92400e" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="66" cy="52" rx="14" ry="10" fill="#38bdf8"/>' +
      '<circle cx="80" cy="46" r="8" fill="#0ea5e9"/>' +
      '<path d="M88 46 l7 3 -7 3 z" fill="#f59e0b"/>' +
      '<circle cx="81" cy="44" r="1.6" fill="#0f172a"/>' +
      '<path d="M58 50 q10 -10 18 0" fill="#0284c7" opacity=".7"/>' +
      '<path d="M60 60 l-6 8 M68 60 l2 9" stroke="#f59e0b" stroke-width="1.6"/>' +
      '<path d="M52 46 q-6 -6 -10 -4 q4 6 10 4" fill="#38bdf8"/>';
  };

  S.sea = function () {
    var w = '';
    for (var i = 0; i < 3; i++) {
      w += '<path d="M0 ' + (58 + i * 10) + ' q15 -6 30 0 t30 0 t30 0 t30 0 V90 H0 Z" fill="' + ['#22d3ee', '#0ea5e9', '#0284c7'][i] + '" opacity="' + (0.9 - i * 0.15) + '"/>';
    }
    return bg('sea', '#cffafe', '#67e8f9') + sun(24, 18, 9, '#fde047') + w +
      '<path d="M70 46 h20 l-4 10 h-12 z" fill="#f8fafc"/><path d="M80 46 v-12 l10 12 z" fill="#ef4444"/>';
  };

  S.book = function () {
    return bg('bok', '#eef2ff', '#c7d2fe') + sun(102, 14, 6, '#a5b4fc') +
      '<path d="M20 40 q20 -8 40 0 v34 q-20 -8 -40 0 z" fill="#f8fafc" stroke="#818cf8" stroke-width="2"/>' +
      '<path d="M100 40 q-20 -8 -40 0 v34 q20 -8 40 0 z" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>' +
      '<path d="M60 40 v34" stroke="#818cf8" stroke-width="2"/>' +
      '<path d="M30 50 h20 M30 56 h20 M30 62 h14 M70 50 h20 M70 56 h20 M70 62 h14" stroke="#c7d2fe" stroke-width="2"/>' +
      '<path d="M60 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#fbbf24"/>';
  };

  S.elephant = function () {
    return bg('elv', '#e0e7ff', '#a5b4fc') + sun(18, 16, 8) + ground(72, '#86efac') +
      '<ellipse cx="62" cy="58" rx="24" ry="17" fill="#94a3b8"/>' +
      '<circle cx="44" cy="50" r="13" fill="#a8b3c4"/>' +
      '<path d="M34 54 q-6 12 2 18 q4 3 5 -3" stroke="#94a3b8" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="46" cy="46" rx="9" ry="11" fill="#b6c0d0"/>' +
      '<circle cx="40" cy="46" r="1.8" fill="#0f172a"/>' +
      '<rect x="52" y="70" width="7" height="12" rx="3" fill="#94a3b8"/>' +
      '<rect x="70" y="70" width="7" height="12" rx="3" fill="#94a3b8"/>' +
      '<path d="M84 56 q8 -4 8 -12" stroke="#94a3b8" stroke-width="3" fill="none"/>';
  };

  S.city = function () {
    function b(x, w, h, c) { return '<rect x="' + x + '" y="' + (78 - h) + '" width="' + w + '" height="' + h + '" rx="3" fill="' + c + '"/>'; }
    var wins = '';
    [[24, 20], [50, 34], [74, 22], [96, 40]].forEach(function (p) {
      for (var y = 78 - p[1] + 8; y < 74; y += 10) wins += '<rect x="' + (p[0] + 4) + '" y="' + y + '" width="5" height="5" rx="1" fill="#fde68a" opacity=".9"/>';
    });
    return bg('cty', '#dbeafe', '#93c5fd') + sun(104, 14, 7) + ground(78, '#cbd5e1') +
      b(14, 26, 34, '#64748b') + b(44, 24, 50, '#475569') + b(72, 22, 36, '#64748b') + b(94, 20, 56, '#475569') + wins;
  };

  S.eid = function () {
    return bg('eid', '#fef3c7', '#fcd34d') + sun(100, 16, 8, '#fbbf24') +
      '<path d="M34 26 a10 10 0 1 0 0 20 a8 8 0 1 1 0 -20 z" fill="#fef9c3"/>' +
      '<g><path d="M58 30 h20 v26 h-20 z" fill="#f59e0b"/><path d="M56 30 h24 v5 h-24 z" fill="#b45309"/>' +
      '<path d="M58 56 h20 v4 h-20 z" fill="#b45309"/><path d="M68 34 v18" stroke="#b45309" stroke-width="2"/></g>' +
      '<rect x="20" y="60" width="18" height="14" rx="3" fill="#ef4444"/><path d="M20 64 h18" stroke="#fde68a" stroke-width="2"/>' +
      '<rect x="86" y="62" width="16" height="12" rx="3" fill="#22c55e"/><path d="M86 66 h16" stroke="#fde68a" stroke-width="2"/>' +
      '<circle cx="38" cy="52" r="2" fill="#fbbf24"/><circle cx="84" cy="50" r="2" fill="#fbbf24"/>';
  };

  S.kaaba = function () {
    return bg('kab', '#e0f2fe', '#bae6fd') + sun(104, 14, 7, '#fde047') +
      '<rect x="40" y="34" width="40" height="40" rx="2" fill="#1f2937"/>' +
      '<rect x="40" y="44" width="40" height="6" fill="#fbbf24"/>' +
      '<path d="M40 34 h40" stroke="#fbbf24" stroke-width="2"/>' +
      '<rect x="56" y="60" width="8" height="14" rx="1" fill="#fbbf24"/>' +
      '<rect x="18" y="30" width="8" height="44" rx="2" fill="#f8fafc"/><path d="M18 30 q4 -8 8 0" fill="#22c55e"/>' +
      '<rect x="94" y="30" width="8" height="44" rx="2" fill="#f8fafc"/><path d="M94 30 q4 -8 8 0" fill="#22c55e"/>' +
      '<rect x="8" y="74" width="104" height="6" rx="3" fill="#cbd5e1"/>';
  };

  S.recycle = function () {
    return bg('rcy', '#dcfce7', '#86efac') + sun(18, 14, 7) + ground(74, '#4ade80') +
      '<rect x="26" y="42" width="24" height="32" rx="4" fill="#3b82f6"/>' +
      '<rect x="58" y="42" width="24" height="32" rx="4" fill="#22c55e"/>' +
      '<rect x="24" y="38" width="28" height="6" rx="3" fill="#1d4ed8"/>' +
      '<rect x="56" y="38" width="28" height="6" rx="3" fill="#15803d"/>' +
      '<path d="M36 58 l4 -6 4 6" stroke="#dbeafe" stroke-width="2" fill="none"/>' +
      '<path d="M68 58 l4 -6 4 6" stroke="#dcfce7" stroke-width="2" fill="none"/>' +
      '<circle cx="94" cy="60" r="5" fill="#fbbf24"/><circle cx="102" cy="70" r="4" fill="#fbbf24"/>';
  };

  S.sport = function () {
    return bg('spr', '#d1fae5', '#6ee7b7') + sun(100, 16, 7) + ground(70, '#34d399') +
      '<circle cx="46" cy="34" r="8" fill="#fcd9b6"/>' +
      '<path d="M46 42 v16 M46 48 l-10 8 M46 48 l10 6 M46 58 l-6 12 M46 58 l6 12" stroke="#0f766e" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<circle cx="76" cy="62" r="10" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>' +
      '<path d="M76 56 l4 6 -4 6 -4 -6 z" fill="#0f172a"/>';
  };

  S.computer = function () {
    return bg('cmp', '#e0e7ff', '#c7d2fe') + sun(104, 14, 6, '#a5b4fc') +
      '<rect x="26" y="28" width="68" height="40" rx="5" fill="#1e293b"/>' +
      '<rect x="31" y="33" width="58" height="30" rx="3" fill="#38bdf8"/>' +
      '<path d="M38 42 h20 M38 48 h34 M38 54 h24" stroke="#0c4a6e" stroke-width="2.4" stroke-linecap="round"/>' +
      '<rect x="20" y="68" width="80" height="8" rx="4" fill="#475569"/>' +
      '<rect x="52" y="60" width="16" height="6" fill="#334155"/>';
  };

  S.doctor = function () {
    return bg('doc', '#cffafe', '#a5f3fc') + sun(102, 14, 7) +
      '<circle cx="60" cy="42" r="16" fill="#f8fafc" stroke="#0ea5e9" stroke-width="2"/>' +
      '<path d="M60 34 v16 M52 42 h16" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M44 66 q16 -10 32 0" stroke="#0ea5e9" stroke-width="4" fill="none"/>' +
      '<circle cx="38" cy="62" r="4" fill="#0ea5e9"/><circle cx="82" cy="62" r="4" fill="#0ea5e9"/>' +
      '<path d="M22 76 q10 -6 20 0" stroke="#38bdf8" stroke-width="2" fill="none"/>';
  };

  S.swim = function () {
    var w = '';
    for (var i = 0; i < 3; i++) w += '<path d="M0 ' + (56 + i * 11) + ' q15 -6 30 0 t30 0 t30 0 t30 0 V90 H0 Z" fill="' + ['#67e8f9', '#22d3ee', '#0ea5e9'][i] + '"/>';
    return bg('swm', '#ecfeff', '#a5f3fc') + sun(20, 16, 8) + w +
      '<circle cx="56" cy="46" r="8" fill="#fcd9b6"/>' +
      '<path d="M64 50 q12 -6 22 0" stroke="#fcd9b6" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M40 52 q10 -4 16 0" stroke="#0e7490" stroke-width="3" fill="none"/>';
  };

  S.mountain = function () {
    return bg('mtn', '#dbeafe', '#93c5fd') +
      '<path d="M0 74 L34 30 L60 62 L80 40 L120 74 Z" fill="#64748b"/>' +
      '<path d="M34 30 L46 46 L22 46 Z" fill="#f1f5f9"/>' +
      '<path d="M80 40 L90 52 L70 52 Z" fill="#e2e8f0"/>' +
      '<ellipse cx="60" cy="56" rx="34" ry="5" fill="#f8fafc" opacity=".65"/>' +
      '<rect x="70" y="60" width="14" height="12" rx="2" fill="#b45309"/>' +
      '<path d="M68 60 L77 52 L86 60 Z" fill="#dc2626"/>' +
      '<path d="M0 74 H120 V90 H0 Z" fill="#4ade80"/>';
  };

  S.vase = function () {
    return bg('vas', '#ffe4e6', '#fecdd3') + sun(100, 14, 7, '#fda4af') +
      '<path d="M50 40 q10 8 10 20 q0 12 -10 12 q-10 0 -10 -12 q0 -12 10 -20 z" fill="#60a5fa"/>' +
      '<path d="M40 44 h20" stroke="#1d4ed8" stroke-width="2"/>' +
      '<path d="M50 40 q-6 -10 -2 -16 M50 40 q6 -10 2 -16" stroke="#22c55e" stroke-width="2" fill="none"/>' +
      '<circle cx="48" cy="22" r="4" fill="#f472b6"/><circle cx="54" cy="24" r="4" fill="#fb7185"/>' +
      '<path d="M84 66 l6 6 -6 6 -6 -6 z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<circle cx="88" cy="52" r="7" fill="#fde047" stroke="#f59e0b" stroke-width="1.5"/>' +
      '<path d="M84 52 h8 M88 48 v8" stroke="#f59e0b" stroke-width="1"/>';
  };

  /* --- مشاهد مضافة بعد مراجعة مطابقة الرسمة للنص --- */

  /* شجرة ليمون: تاج مدوّر وثمار صفراء (قطعة «شجرة جدي») */
  S.lemon = function () {
    var fruit = '';
    [[46, 42], [60, 33], [72, 44], [52, 52], [66, 52], [38, 50]].forEach(function (p) {
      fruit += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="4.2" ry="5.2" fill="#facc15" stroke="#eab308" stroke-width="1"/>';
    });
    return bg('lmn', '#fef9c3', '#bef264') + sun(102, 15, 7) + ground(72, '#65a30d') +
      '<path d="M60 74 v-22" stroke="#8b5a2b" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="50" cy="44" r="14" fill="#22c55e"/><circle cx="70" cy="44" r="14" fill="#22c55e"/>' +
      '<circle cx="60" cy="32" r="14" fill="#16a34a"/><circle cx="60" cy="46" r="15" fill="#22c55e"/>' + fruit +
      '<path d="M18 76 q10 -5 20 0" stroke="#4d7c0f" stroke-width="2" fill="none"/>';
  };

  /* جمل: سنام وأقدام واسعة (قطعة «سفينة الصحراء») */
  S.camel = function () {
    return bg('cml', '#fef3c7', '#fdba74') + sun(102, 16, 8, '#fb923c') +
      '<path d="M0 66 q22 -10 44 0 q20 8 40 -2 q20 -8 36 2 V90 H0 Z" fill="#e8b878"/>' +
      '<g fill="#c98a4b">' +
      '<ellipse cx="64" cy="52" rx="19" ry="10"/>' +
      '<path d="M55 46 q9 -15 18 0 z"/>' +
      '<ellipse cx="40" cy="31" rx="7.5" ry="5.5"/>' +
      '</g>' +
      '<path d="M48 50 q-9 -6 -7 -17" stroke="#c98a4b" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<circle cx="38" cy="29" r="1.3" fill="#3b2410"/>' +
      '<path d="M34 26 q-2 -3 1 -4" stroke="#a9713f" stroke-width="1.6" fill="none"/>' +
      '<rect x="53" y="60" width="4" height="13" rx="2" fill="#b87b3f"/>' +
      '<rect x="61" y="62" width="4" height="11" rx="2" fill="#b87b3f"/>' +
      '<rect x="71" y="60" width="4" height="13" rx="2" fill="#b87b3f"/>' +
      '<rect x="78" y="62" width="4" height="11" rx="2" fill="#b87b3f"/>' +
      '<path d="M83 48 q7 3 5 11" stroke="#c98a4b" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  };

  /* بيوت الطين: بيوت سطوحها مسطّحة ونخلة (قطعة «بيوت الطين») */
  S.village = function () {
    return bg('vlg', '#fdf6e3', '#fcd9a8') + sun(16, 15, 8) +
      '<path d="M0 72 H120 V90 H0 Z" fill="#e9c88f"/>' +
      '<rect x="18" y="46" width="34" height="26" rx="2" fill="#d9a76a"/>' +
      '<rect x="15" y="41" width="40" height="6" rx="2" fill="#a9713f"/>' +
      '<rect x="30" y="58" width="9" height="14" rx="1" fill="#7c4a1e"/>' +
      '<rect x="21" y="50" width="7" height="6" rx="1" fill="#4b2e12"/>' +
      '<rect x="43" y="50" width="7" height="6" rx="1" fill="#4b2e12"/>' +
      '<rect x="60" y="52" width="28" height="20" rx="2" fill="#cf9a5d"/>' +
      '<rect x="57" y="47" width="34" height="6" rx="2" fill="#8f5f34"/>' +
      '<rect x="70" y="62" width="8" height="10" rx="1" fill="#7c4a1e"/>' +
      '<path d="M100 72 v-18" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>' +
      '<g stroke="#16a34a" stroke-width="3.4" fill="none" stroke-linecap="round">' +
      '<path d="M100 54 q-9 -5 -14 -2"/><path d="M100 54 q9 -5 14 -2"/>' +
      '<path d="M100 54 q-6 3 -9 8"/><path d="M100 54 q6 3 9 8"/></g>' +
      '<path d="M10 76 q6 -3 12 0 M84 78 q6 -3 12 0" stroke="#c8a26a" stroke-width="2" fill="none"/>';
  };

  /* تعاون في الفصل: ثلاثة تلاميذ حول طاولة وأوراق (قطعة «التعاون في الفصل») */
  S.group = function () {
    function kid(x, shirt, hair) {
      return '<circle cx="' + x + '" cy="36" r="7.5" fill="#fcd9b6"/>' +
        '<path d="M' + (x - 8) + ' 33 q8 -9 16 0" stroke="' + hair + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="' + (x - 2.6) + '" cy="36" r="1.2" fill="#1f2937"/><circle cx="' + (x + 2.6) + '" cy="36" r="1.2" fill="#1f2937"/>' +
        '<path d="M' + (x - 2) + ' 40 q2 1.8 4 0" stroke="#1f2937" stroke-width="1.1" fill="none"/>' +
        '<rect x="' + (x - 9) + '" y="45" width="18" height="15" rx="6" fill="' + shirt + '"/>';
    }
    return bg('grp', '#e0f2fe', '#a5b4fc') + sun(102, 14, 7) +
      kid(34, '#f97316', '#3f2a1a') + kid(60, '#22c55e', '#1f2937') + kid(86, '#3b82f6', '#4a3520') +
      '<rect x="16" y="60" width="88" height="8" rx="3" fill="#b45309"/>' +
      '<rect x="24" y="68" width="5" height="13" fill="#92400e"/>' +
      '<rect x="91" y="68" width="5" height="13" fill="#92400e"/>' +
      '<rect x="30" y="53" width="17" height="9" rx="1" fill="#ffffff" stroke="#cbd5e1"/>' +
      '<path d="M33 56 h11 M33 59 h8" stroke="#cbd5e1" stroke-width="1.2"/>' +
      '<rect x="62" y="53" width="17" height="9" rx="1" fill="#ffffff" stroke="#cbd5e1"/>' +
      '<path d="M65 56 h11 M65 59 h8" stroke="#cbd5e1" stroke-width="1.2"/>' +
      '<g><rect x="52" y="52" width="7" height="2.4" rx="1.2" fill="#ef4444"/>' +
      '<rect x="52" y="55.5" width="7" height="2.4" rx="1.2" fill="#f59e0b"/>' +
      '<rect x="52" y="59" width="7" height="2.4" rx="1.2" fill="#22c55e"/></g>';
  };

  /* أسراب الطيور المهاجرة (قطعة «الطيور المهاجرة») */
  S.migration = function () {
    function bird(x, y, s) {
      return '<path d="M' + x + ' ' + y + ' q' + (s * 0.5) + ' -' + (s * 0.7) + ' ' + s + ' 0 q' + (s * 0.5) + ' -' + (s * 0.7) + ' ' + s + ' 0" ' +
        'stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>';
    }
    return bg('mgr', '#e0f2fe', '#93c5fd') + sun(102, 16, 8) + cloud(26, 18, .9) +
      bird(56, 24, 7) + bird(44, 34, 7) + bird(68, 34, 7) +
      bird(32, 44, 7) + bird(80, 44, 7) + bird(20, 54, 7) + bird(92, 54, 7) +
      '<path d="M0 76 q30 -8 60 0 t60 0 V90 H0 Z" fill="#4ade80"/>';
  };

  /* ===== تحسينات بعد مراجعة الكروت كارت كارت: رسمة مطابقة لكل عنوان ===== */

  /* ملعب: أرجوحة وزحليقة وكرة (قطعة «في الملعب») */
  S.play = function () {
    return bg('ply', '#e0f2fe', '#7dd3fc') + sun(104, 15, 8) + ground(64, '#4ade80') +
      '<g stroke="#475569" stroke-width="3" stroke-linecap="round">' +
      '<path d="M22 74 L30 44"/><path d="M54 74 L46 44"/><path d="M28 44 H48"/></g>' +
      '<g stroke="#94a3b8" stroke-width="1.6"><path d="M33 45 V58"/><path d="M43 45 V58"/></g>' +
      '<rect x="28" y="58" width="20" height="4" rx="2" fill="#f59e0b"/>' +
      '<path d="M86 74 V48" stroke="#475569" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M84 48 h10" stroke="#475569" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M94 50 L108 74 H100 L88 50 Z" fill="#60a5fa"/>' +
      '<path d="M84 56 h6 M84 64 h6" stroke="#94a3b8" stroke-width="2"/>' +
      '<circle cx="64" cy="78" r="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
      '<circle cx="64" cy="78" r="1.7" fill="#1f2937"/>' +
      '<path d="M12 80 q8 -4 16 0" stroke="#22c55e" stroke-width="2" fill="none"/>';
  };

  /* الماء سر الحياة: قطرة كبيرة وكوب ونبتة (قطعة «الماء سر الحياة») */
  S.water = function () {
    function drop(x, y, s, c) {
      return '<path d="M' + x + ' ' + (y - 17 * s) + ' C' + x + ' ' + (y - 17 * s) + ' ' + (x - 13 * s) + ' ' + (y - 3 * s) + ' ' + (x - 13 * s) + ' ' + (y + 3 * s) +
        ' a' + (13 * s) + ' ' + (13 * s) + ' 0 0 0 ' + (26 * s) + ' 0 C' + (x + 13 * s) + ' ' + (y - 3 * s) + ' ' + x + ' ' + (y - 17 * s) + ' ' + x + ' ' + (y - 17 * s) + ' z" fill="' + c + '"/>' +
        '<ellipse cx="' + (x - 4 * s) + '" cy="' + (y + 1 * s) + '" rx="' + (3 * s) + '" ry="' + (4.6 * s) + '" fill="#ffffff" opacity=".5"/>';
    }
    return bg('wat', '#e0f2fe', '#bae6fd') + sun(104, 14, 7) + ground(78, '#4ade80') +
      drop(56, 48, 1.55, '#0ea5e9') + drop(88, 28, .62, '#38bdf8') + drop(26, 26, .5, '#7dd3fc') +
      '<path d="M96 56 h18 l-2.4 22 h-13.2 z" fill="#ffffff" opacity=".9" stroke="#93c5fd" stroke-width="1.2"/>' +
      '<path d="M98 65 h14 l-1.6 11 h-10.8 z" fill="#38bdf8"/>' +
      '<path d="M16 78 q0 -16 2 -20" stroke="#16a34a" stroke-width="2.6" fill="none"/>' +
      '<ellipse cx="11" cy="58" rx="5" ry="3.4" fill="#22c55e"/><ellipse cx="24" cy="63" rx="5" ry="3.4" fill="#22c55e"/>';
  };

  /* مكتبة: رفوف مليانة كتب (قطعة «في المكتبة») */
  S.library = function () {
    var books = '', cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#f97316'];
    for (var row = 0; row < 3; row++) {
      var y = 26 + row * 18, x = 27;
      for (var i = 0; i < 8; i++) {
        var w = 5 + (i % 2) * 1.6, h = 11 + ((i + row) % 3);
        books += '<rect x="' + x + '" y="' + (y + 14 - h) + '" width="' + w + '" height="' + h + '" rx="1" fill="' + cols[(i + row) % 8] + '"/>';
        x += w + 1.5;
      }
    }
    return bg('lib', '#fef3c7', '#fcd34d') + sun(104, 14, 6, '#fbbf24') +
      '<rect x="20" y="18" width="80" height="60" rx="4" fill="#a16207"/>' +
      '<rect x="24" y="22" width="72" height="52" rx="2" fill="#7c4a1e"/>' +
      books +
      '<g stroke="#a16207" stroke-width="2.6"><path d="M24 44 H96"/><path d="M24 62 H96"/></g>' +
      '<rect x="34" y="68" width="52" height="4" rx="2" fill="#a16207"/>';
  };

  /* القراءة تفتح العقول: كتاب مفتوح ومصباح أفكار (قطعة «القراءة تفتح العقول») */
  S.reading = function () {
    return bg('rdg', '#ede9fe', '#c4b5fd') + sun(104, 14, 6, '#c4b5fd') +
      '<circle cx="60" cy="24" r="10" fill="#fde047" stroke="#f59e0b" stroke-width="1.6"/>' +
      '<path d="M57 34 h6" stroke="#f59e0b" stroke-width="2"/>' +
      '<g stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round">' +
      '<path d="M60 8 v-4"/><path d="M45 13 l-3 -3"/><path d="M75 13 l3 -3"/><path d="M41 24 h-4"/><path d="M79 24 h4"/></g>' +
      '<path d="M24 60 q18 -8 36 0 q18 -8 36 0 v20 q-18 -7 -36 0 q-18 -7 -36 0 z" fill="#f8fafc" stroke="#a78bfa" stroke-width="1.6"/>' +
      '<path d="M60 60 v20" stroke="#c4b5fd" stroke-width="1.4"/>' +
      '<g stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round">' +
      '<path d="M30 66 h24 M30 71 h22 M66 66 h24 M66 71 h22"/></g>';
  };

  /* فصل الربيع: شجرة مزهرة وفراشة (قطعة «فصل الربيع») */
  S.spring = function () {
    var bl = '';
    [[46, 40], [58, 32], [70, 40], [52, 48], [66, 48], [58, 44]].forEach(function (p) {
      bl += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#f9a8d4"/>';
    });
    return bg('spr', '#ecfccb', '#bef264') + sun(104, 15, 8) + ground(74, '#65a30d') +
      '<path d="M60 76 v-26" stroke="#8b5a2b" stroke-width="6" stroke-linecap="round"/>' + bl +
      '<g transform="translate(94 54) scale(.42)">' +
      '<path d="M0 0 C-16 -18 -30 -8 -22 4 C-16 12 -6 8 0 4 Z" fill="#a855f7"/>' +
      '<path d="M0 0 C16 -18 30 -8 22 4 C16 12 6 8 0 4 Z" fill="#c084fc"/>' +
      '<rect x="-1.4" y="-8" width="2.8" height="18" rx="1.4" fill="#4c1d95"/></g>' +
      '<path d="M16 24 q4 -4 8 0 q4 -4 8 0" stroke="#475569" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M14 80 q8 -4 16 0" stroke="#4d7c0f" stroke-width="2" fill="none"/>';
  };

  /* محفظة: محفظة جلدية وعملات (قطعة «الولد الأمين») */
  S.wallet = function () {
    return bg('wlt', '#fef9c3', '#fde68a') + sun(104, 14, 7) + ground(78, '#fcd34d') +
      '<rect x="30" y="44" width="58" height="32" rx="7" fill="#b45309"/>' +
      '<path d="M30 51 q0 -7 7 -7 h44 q7 0 7 7 v2 H30 z" fill="#92400e"/>' +
      '<rect x="72" y="55" width="18" height="12" rx="3" fill="#fbbf24"/>' +
      '<circle cx="81" cy="61" r="2.2" fill="#92400e"/>' +
      '<path d="M37 46 v26" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="2 2" opacity=".55"/>' +
      '<circle cx="24" cy="72" r="6" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.4"/>' +
      '<circle cx="38" cy="80" r="4.6" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.4"/>';
  };

  /* يوم على الشاطئ: رمل وشمسية وبحر وقارب بعيد (قطعة «يوم على الشاطئ») */
  S.sea = function () {
    var w = '';
    for (var i = 0; i < 3; i++) w += '<path d="M0 ' + (54 + i * 8) + ' q15 -6 30 0 t30 0 t30 0 t30 0 V90 H0 Z" fill="' + ['#67e8f9', '#22d3ee', '#0ea5e9'][i] + '"/>';
    return bg('sea', '#e0f2fe', '#7dd3fc') + sun(98, 16, 9) + cloud(26, 16, .85) + w +
      '<path d="M0 90 V74 q28 -8 56 -2 q28 6 64 2 V90 Z" fill="#fde68a"/>' +
      '<path d="M30 76 v-14" stroke="#92400e" stroke-width="2.4"/>' +
      '<path d="M14 62 q16 -15 32 0 z" fill="#ef4444"/>' +
      '<path d="M30 62 v-4" stroke="#92400e" stroke-width="2"/>' +
      '<circle cx="58" cy="82" r="5" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>' +
      '<circle cx="72" cy="84" r="3.4" fill="#f472b6"/>' +
      '<g><path d="M66 36 h12 l-2.4 5 h-7.2 z" fill="#f8fafc"/><path d="M72 36 v-9 l7 7 z" fill="#f97316"/></g>';
  };

  /* لا أيأس: طفل يتعلّم السباحة (قطعة «لا أيأس») */
  S.swim = function () {
    var w = '';
    for (var i = 0; i < 3; i++) w += '<path d="M0 ' + (50 + i * 10) + ' q15 -6 30 0 t30 0 t30 0 t30 0 V90 H0 Z" fill="' + ['#67e8f9', '#22d3ee', '#0ea5e9'][i] + '"/>';
    return bg('swm', '#ecfeff', '#a5f3fc') + sun(18, 16, 8) + w +
      '<circle cx="56" cy="40" r="9" fill="#fcd9b6"/>' +
      '<path d="M47 38 q9 -9 18 0 q-9 -3 -18 0 z" fill="#0ea5e9"/>' +
      '<circle cx="53" cy="41" r="1.4" fill="#1f2937"/><circle cx="60" cy="41" r="1.4" fill="#1f2937"/>' +
      '<path d="M54 45 q2 2 4 0" stroke="#1f2937" stroke-width="1.2" fill="none"/>' +
      '<path d="M65 46 q10 -11 17 -5" stroke="#fcd9b6" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M47 46 q-8 -6 -14 -2" stroke="#fcd9b6" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<g stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".85">' +
      '<path d="M28 52 q6 -4 12 0"/><path d="M70 54 q6 -4 12 0"/><path d="M44 58 q6 -4 12 0"/></g>';
  };

  /* عيد الفطر: بيت وهلال وفانوس وهدايا (قطعة «عيد الفطر في بيتنا») */
  S.eid = function () {
    return bg('eid', '#312e81', '#4c1d95') +
      '<circle cx="94" cy="20" r="10" fill="#fde68a"/><circle cx="99" cy="17" r="9" fill="#4c1d95"/>' +
      '<g fill="#fde68a"><circle cx="22" cy="18" r="1.4"/><circle cx="42" cy="12" r="1.1"/><circle cx="62" cy="20" r="1.2"/><circle cx="78" cy="12" r="1"/></g>' +
      '<path d="M14 76 V50 l28 -17 28 17 V76 Z" fill="#f8fafc"/>' +
      '<path d="M10 52 L42 30 L74 52 Z" fill="#0ea5e9"/>' +
      '<rect x="36" y="58" width="12" height="18" rx="2" fill="#b45309"/>' +
      '<rect x="22" y="58" width="9" height="9" rx="1" fill="#fde047"/><rect x="53" y="58" width="9" height="9" rx="1" fill="#fde047"/>' +
      '<path d="M88 24 v6" stroke="#fbbf24" stroke-width="1.6"/>' +
      '<rect x="82" y="30" width="12" height="3" rx="1.5" fill="#fbbf24"/>' +
      '<path d="M82 33 h12 l2 12 h-16 z" fill="#f59e0b"/>' +
      '<path d="M86 45 h4" stroke="#fbbf24" stroke-width="2"/>' +
      '<rect x="10" y="70" width="15" height="10" rx="2" fill="#ef4444"/><rect x="16.5" y="70" width="2" height="10" fill="#fde047"/>' +
      '<rect x="28" y="72" width="11" height="8" rx="2" fill="#22c55e"/><rect x="32.5" y="72" width="2" height="8" fill="#fde047"/>';
  };

  /* الصدق منجاة: زهرية متشققة وكرة (قطعة «الصدق منجاة») */
  S.vase = function () {
    return bg('vas', '#ffe4e6', '#fecdd3') + sun(102, 14, 7, '#fda4af') +
      '<path d="M46 40 q12 8 12 22 q0 12 -12 12 q-12 0 -12 -12 q0 -14 12 -22 z" fill="#60a5fa"/>' +
      '<path d="M34 44 h24" stroke="#1d4ed8" stroke-width="2"/>' +
      '<path d="M46 46 l5 9 -6 6 5 8" stroke="#1e3a8a" stroke-width="1.6" fill="none" opacity=".75"/>' +
      '<path d="M46 40 q-7 -12 -2 -20 M46 40 q7 -12 2 -20" stroke="#22c55e" stroke-width="2" fill="none"/>' +
      '<circle cx="43" cy="18" r="4.4" fill="#f472b6"/><circle cx="51" cy="20" r="4.4" fill="#fb7185"/>' +
      '<circle cx="84" cy="70" r="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/>' +
      '<circle cx="84" cy="70" r="2.2" fill="#94a3b8"/>' +
      '<path d="M18 76 q8 -4 16 0" stroke="#fda4af" stroke-width="2" fill="none"/>';
  };

  /* مدرستي: مبنى المدرسة بعلم ولوحة (قطعة «مدرستي الجميلة») */
  S.school = function () {
    return bg('sch', '#dbeafe', '#93c5fd') + sun(18, 16, 8) + ground(76, '#a3e635') +
      '<rect x="28" y="34" width="64" height="42" rx="4" fill="#f8fafc"/>' +
      '<path d="M24 34 L60 16 L96 34 Z" fill="#ef4444"/>' +
      '<rect x="54" y="52" width="14" height="24" rx="2" fill="#1d4ed8"/>' +
      '<rect x="34" y="42" width="12" height="10" rx="2" fill="#60a5fa"/>' +
      '<rect x="74" y="42" width="12" height="10" rx="2" fill="#60a5fa"/>' +
      '<rect x="40" y="24" width="40" height="9" rx="2" fill="#fde047" stroke="#f59e0b" stroke-width="1"/>' +
      '<g stroke="#f59e0b" stroke-width="1.4"><path d="M47 26 h26 M47 30 h20"/></g>' +
      '<rect x="88" y="24" width="2" height="28" fill="#64748b"/><path d="M90 24 h12 v7 h-12 z" fill="#22c55e"/>';
  };

  /* حلم الطبيب: طفل بمعطف أبيض وسماعة وصليب طبي (قطعة «حلم الطبيب») */
  S.doctor = function () {
    return bg('doc', '#cffafe', '#a5f3fc') + sun(102, 14, 7) + ground(80, '#7dd3fc') +
      '<circle cx="56" cy="34" r="10" fill="#fcd9b6"/>' +
      '<path d="M46 32 q10 -9 20 0" stroke="#1f2937" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="52" cy="34" r="1.3" fill="#1f2937"/><circle cx="60" cy="34" r="1.3" fill="#1f2937"/>' +
      '<path d="M53 38 q3 2 6 0" stroke="#1f2937" stroke-width="1.2" fill="none"/>' +
      '<path d="M45 46 h22 q4 0 4 5 v20 h-30 V51 q0 -5 4 -5 z" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>' +
      '<path d="M56 46 v25" stroke="#e2e8f0" stroke-width="1.4"/>' +
      '<path d="M52 46 l4 7 4 -7" fill="#38bdf8"/>' +
      '<path d="M46 50 q-7 11 4 13 q10 2 13 -6" stroke="#0ea5e9" stroke-width="2.4" fill="none"/>' +
      '<circle cx="64" cy="59" r="3" fill="#0ea5e9"/>' +
      '<circle cx="88" cy="32" r="11" fill="#ffffff" stroke="#ef4444" stroke-width="2"/>' +
      '<path d="M88 26 v12 M82 32 h12" stroke="#ef4444" stroke-width="3.4" stroke-linecap="round"/>';
  };

  /* جاري الطيب: بيتان متجاوران وجار يقدّم طبقًا (قطعة «جاري الطيب») */
  S.neighbor = function () {
    return bg('nbr', '#e0f2fe', '#bfdbfe') + sun(20, 15, 8) + ground(74, '#86efac') +
      '<rect x="12" y="46" width="34" height="30" rx="3" fill="#f8fafc"/>' +
      '<path d="M8 46 L29 30 L50 46 Z" fill="#0ea5e9"/>' +
      '<rect x="24" y="58" width="10" height="18" rx="2" fill="#1d4ed8"/>' +
      '<rect x="16" y="50" width="7" height="6" rx="1" fill="#93c5fd"/>' +
      '<rect x="74" y="46" width="34" height="30" rx="3" fill="#f8fafc"/>' +
      '<path d="M70 46 L91 30 L112 46 Z" fill="#22c55e"/>' +
      '<rect x="86" y="58" width="10" height="18" rx="2" fill="#15803d"/>' +
      '<rect x="97" y="50" width="7" height="6" rx="1" fill="#86efac"/>' +
      '<circle cx="60" cy="44" r="7.5" fill="#fcd9b6"/>' +
      '<path d="M52 42 q8 -8 16 0" stroke="#1f2937" stroke-width="3.6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="57" cy="44" r="1.1" fill="#1f2937"/><circle cx="63" cy="44" r="1.1" fill="#1f2937"/>' +
      '<path d="M58 48 q2 1.6 4 0" stroke="#1f2937" stroke-width="1" fill="none"/>' +
      '<rect x="52" y="52" width="16" height="18" rx="6" fill="#f97316"/>' +
      '<ellipse cx="60" cy="62" rx="9" ry="3.4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>' +
      '<path d="M51 62 q9 -6 18 0" stroke="#cbd5e1" stroke-width="1" fill="none"/>' +
      '<circle cx="60" cy="59" r="2.2" fill="#ef4444"/><circle cx="56" cy="60" r="1.8" fill="#22c55e"/>';
  };

  /* محفظة أوضح: محفظة جلدية وبطاقة وعملات (قطعة «الولد الأمين») */
  S.wallet = function () {
    return bg('wlt', '#fef9c3', '#fde68a') + sun(104, 14, 7) + ground(78, '#fcd34d') +
      '<rect x="48" y="38" width="26" height="14" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>' +
      '<rect x="48" y="42" width="26" height="3.4" fill="#fbbf24"/>' +
      '<rect x="34" y="48" width="52" height="28" rx="6" fill="#8b5a2b"/>' +
      '<rect x="34" y="48" width="52" height="9" rx="6" fill="#6b4423"/>' +
      '<rect x="34" y="55" width="52" height="3" fill="#6b4423"/>' +
      '<rect x="72" y="58" width="18" height="11" rx="3" fill="#fbbf24"/>' +
      '<circle cx="81" cy="63.5" r="2.2" fill="#8b5a2b"/>' +
      '<path d="M40 50 v24" stroke="#fbbf24" stroke-width="1.1" stroke-dasharray="2 2" opacity=".5"/>' +
      '<circle cx="24" cy="72" r="6" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.4"/>' +
      '<circle cx="38" cy="80" r="4.6" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.4"/>';
  };

  /* الرياضة والصحة: طفل يجري وبجانبه كرة (قطعة «الرياضة والصحة») */
  S.sport = function () {
    return bg('spt', '#dcfce7', '#86efac') + sun(20, 15, 8) + ground(72, '#4ade80') +
      '<circle cx="52" cy="34" r="8" fill="#fcd9b6"/>' +
      '<path d="M44 32 q8 -8 16 0" stroke="#1f2937" stroke-width="3.6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="49" cy="34" r="1.2" fill="#1f2937"/><circle cx="55" cy="34" r="1.2" fill="#1f2937"/>' +
      '<path d="M50 38 q2 1.6 4 0" stroke="#1f2937" stroke-width="1" fill="none"/>' +
      '<path d="M44 44 h16 q4 0 4 4 v10 h-24 v-10 q0 -4 4 -4 z" fill="#f97316"/>' +
      '<path d="M42 48 l-8 6 M62 48 l8 5" stroke="#fcd9b6" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M50 58 l-7 12 M58 58 l8 11" stroke="#1d4ed8" stroke-width="4.4" stroke-linecap="round"/>' +
      '<path d="M43 70 h-6 M66 69 h6" stroke="#f8fafc" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="88" cy="72" r="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<circle cx="88" cy="72" r="2" fill="#94a3b8"/>' +
      '<path d="M14 78 q8 -4 16 0" stroke="#22c55e" stroke-width="2" fill="none"/>';
  };

  /* القراءة تفتح العقول: كتاب مفتوح ومصباح مضيء (قطعة «القراءة تفتح العقول») */
  S.reading = function () {
    return bg('rdg', '#ede9fe', '#c4b5fd') + sun(104, 14, 6, '#c4b5fd') +
      '<circle cx="60" cy="24" r="16" fill="#fde047" opacity=".18"/>' +
      '<circle cx="60" cy="24" r="9.5" fill="#fde047" stroke="#f59e0b" stroke-width="1.4"/>' +
      '<path d="M56 26 q4 -6 8 0" stroke="#f59e0b" stroke-width="1.4" fill="none"/>' +
      '<rect x="56" y="32" width="8" height="4" rx="1" fill="#f59e0b"/>' +
      '<path d="M57 36 h6" stroke="#f59e0b" stroke-width="1.6"/>' +
      '<path d="M24 60 q18 -8 36 0 q18 -8 36 0 v20 q-18 -7 -36 0 q-18 -7 -36 0 z" fill="#f8fafc" stroke="#a78bfa" stroke-width="1.6"/>' +
      '<path d="M60 60 v20" stroke="#c4b5fd" stroke-width="1.4"/>' +
      '<g stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round">' +
      '<path d="M30 66 h24 M30 71 h22 M66 66 h24 M66 71 h22"/></g>';
  };

  /* محفظة مسطّحة بجلد وإبزيم وعملات (قطعة «الولد الأمين») */
  S.wallet = function () {
    return bg('wlt', '#fef9c3', '#fde68a') + sun(104, 14, 7) + ground(78, '#fcd34d') +
      '<rect x="34" y="50" width="54" height="24" rx="6" fill="#6b4423"/>' +
      '<rect x="34" y="46" width="54" height="22" rx="6" fill="#8b5a2b"/>' +
      '<path d="M34 55 h54" stroke="#5c3a1c" stroke-width="1.4" opacity=".55"/>' +
      '<path d="M42 47 v19" stroke="#fbbf24" stroke-width="1.1" stroke-dasharray="2 2" opacity=".55"/>' +
      '<rect x="72" y="52" width="15" height="10" rx="3" fill="#fbbf24"/>' +
      '<circle cx="79.5" cy="57" r="2" fill="#6b4423"/>' +
      '<circle cx="22" cy="70" r="6" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.4"/>' +
      '<circle cx="34" cy="80" r="4.6" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.4"/>';
  };

  /* جمل أوضح: سنام عالٍ ورقبة طويلة وبطانية ملوّنة (قطعة «سفينة الصحراء») */
  S.camel = function () {
    return bg('cml', '#fef3c7', '#fdba74') + sun(102, 16, 8, '#fb923c') +
      '<path d="M0 62 q20 -14 42 -4 q24 12 44 0 q18 -10 34 2 V90 H0 Z" fill="#f5d3a3"/>' +
      '<path d="M0 74 q26 -8 52 -2 q26 6 68 0 V90 H0 Z" fill="#e8b878"/>' +
      /* أرجل */
      '<rect x="50" y="58" width="6" height="20" rx="3" fill="#b87b3f"/>' +
      '<rect x="61" y="60" width="6" height="18" rx="3" fill="#b87b3f"/>' +
      '<rect x="76" y="58" width="6" height="20" rx="3" fill="#b87b3f"/>' +
      '<rect x="85" y="60" width="6" height="18" rx="3" fill="#b87b3f"/>' +
      /* جسم */
      '<ellipse cx="70" cy="52" rx="22" ry="11" fill="#c98a4b"/>' +
      /* سنام */
      '<path d="M56 45 q10 -19 24 -1 z" fill="#c98a4b"/>' +
      /* بطانية ملوّنة على السنام */
      '<path d="M60 42 q8 -12 16 -1 l-2 4 q-6 -8 -12 0 z" fill="#dc2626"/>' +
      '<path d="M62 44 l12 0" stroke="#fbbf24" stroke-width="1.6"/>' +
      /* رقبة ورقبة طويلة */
      '<path d="M52 48 q-12 -4 -16 -20" stroke="#c98a4b" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      /* رأس */
      '<ellipse cx="35" cy="26" rx="8.5" ry="6" fill="#c98a4b"/>' +
      '<path d="M29 22 q-3 -5 2 -5" stroke="#a9713f" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M40 21 q4 -4 6 0" stroke="#a9713f" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="37" cy="25" r="1.5" fill="#3b2410"/>' +
      '<path d="M28 29 q-2 2 1 3" stroke="#8b5a2b" stroke-width="1.6" fill="none"/>' +
      /* ذيل */
      '<path d="M91 48 q8 4 6 12" stroke="#b87b3f" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  };

  /* المشاهد المتاحة: استخدم مفتاح من المفاتيح دي في بيانات القطع */
  window.QIRAA_SCENES = S;

  var uid = 0;
  window.qiraaSceneSVG = function (key, cls, mode) {
    var f = S[key] || S.book;
    var id = (key || 'sc') + (++uid);
    var hero = mode === 'hero';
    var body = f();
    if (mode === 'card') body = '<g transform="translate(60 45) scale(1.13) translate(-60 -45)">' + body + '</g>';
    var defs = '';
    var filt = '';
    defs += '<filter id="ds' + id + '" x="-12%" y="-12%" width="124%" height="128%" color-interpolation-filters="sRGB">' +
      '<feDropShadow dx="0" dy="' + (hero ? 1.8 : 1.1) + '" stdDeviation="' + (hero ? 1.6 : 1) + '" flood-color="#0b1a3a" flood-opacity="' + (hero ? 0.26 : 0.18) + '"/></filter>';
    filt = ' filter="url(#ds' + id + ')"';
    defs += '<linearGradient id="sh' + id + '" x1="0" y1="0" x2=".7" y2="1">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity=".12"/>' +
      '<stop offset=".5" stop-color="#ffffff" stop-opacity=".03"/>' +
      '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>' +
      '<clipPath id="cp' + id + '"><rect width="120" height="90" rx="16"/></clipPath>';
    return '<svg class="' + (cls || 'q-scene') + '" viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<defs>' + defs + '</defs>' +
      '<g clip-path="url(#cp' + id + ')">' +
      '<g' + filt + '>' + body + '</g>' +

      '<rect x=".8" y=".8" width="118.4" height="88.4" rx="15.4" fill="none" stroke="#ffffff" stroke-opacity=".4" stroke-width="1.4"/>' +
      '</g></svg>';
  };
})();
