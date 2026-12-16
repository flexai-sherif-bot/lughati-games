/* ===== رسومات الركن: كلها SVG متولّدة داخل الصفحة، بلا أي صور من الإنترنت =====
   كل مشهد دالة بترجع شكل SVG بمقاس 0 0 120 90. عشان تعدّل لون مشهد، غيّر قيم c1/c2. */
(function () {
  function bg(id, c1, c2) {
    return '<defs><linearGradient id="g-' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
      '<rect width="120" height="90" rx="14" fill="url(#g-' + id + ')"/>';
  }
  function sun(x, y, r, c) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || '#fde047') + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 3) + '" fill="' + (c || '#fde047') + '" opacity=".25"/>';
  }
  function ground(y, c) { return '<path d="M0 ' + y + ' Q30 ' + (y - 6) + ' 60 ' + y + ' T120 ' + y + ' V90 H0 Z" fill="' + c + '"/>'; }
  function cloud(x, y, s, c) {
    return '<g fill="' + (c || '#ffffff') + '" opacity=".95"><circle cx="' + x + '" cy="' + y + '" r="' + (6 * s) + '"/>' +
      '<circle cx="' + (x + 9 * s) + '" cy="' + (y - 3 * s) + '" r="' + (8 * s) + '"/>' +
      '<circle cx="' + (x + 19 * s) + '" cy="' + y + '" r="' + (6 * s) + '"/></g>';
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
    return bg('hrt', '#ffe4e6', '#fda4af') + h(60, 44, 2.6, '#e11d48') + h(30, 30, 1.2, '#fb7185') + h(90, 34, 1.4, '#fb7185') +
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
    return bg('btf', '#fae8ff', '#e9d5ff') + sun(104, 14, 6, '#f9a8d4') +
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

  /* المشاهد المتاحة: استخدم مفتاح من المفاتيح دي في بيانات القطع */
  window.QIRAA_SCENES = S;
  window.qiraaSceneSVG = function (key, cls) {
    var f = S[key] || S.book;
    return '<svg class="' + (cls || 'q-scene') + '" viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + f() + '</svg>';
  };
})();
