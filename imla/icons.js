/* ===== رسومات ركن الإملاء — كلها SVG متولّدة جوه الصفحة، مفيش صور من الإنترنت =====
   كل رسم: viewBox 0 0 200 200، خط خارجي واحد (#12203a) وسمك 5 عشان يبان على الموبايل.
   لو عايز تعدّل رسم: دوّر على مفتاح الكلمة (زي bee) وغيّر الألوان أو الأشكال. */
window.IMLA_ICONS = (function () {
  var OL = '#12203a';
  function svg(inner) {
    return '<svg class="ic" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + '</svg>';
  }
  function st(inner) {
    return '<g fill="none" stroke="' + OL + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' + inner + '</g>';
  }
  var I = {};

  /* 1 — نحلة */
  I.bee = svg(st(
    '<ellipse cx="84" cy="62" rx="34" ry="22" fill="#e6f4ff" transform="rotate(-24 84 62)"/>' +
    '<ellipse cx="114" cy="58" rx="28" ry="19" fill="#cfeaff" transform="rotate(-10 114 58)"/>' +
    '<ellipse cx="104" cy="116" rx="54" ry="38" fill="#ffd84d"/>' +
    '<clipPath id="beeC"><ellipse cx="104" cy="116" rx="54" ry="38"/></clipPath>' +
    '<g clip-path="url(#beeC)" stroke="none" fill="#3f3417">' +
    '<rect x="80" y="72" width="15" height="92" rx="5"/>' +
    '<rect x="110" y="72" width="15" height="92" rx="5"/>' +
    '<rect x="140" y="72" width="15" height="92" rx="5"/></g>' +
    '<ellipse cx="104" cy="116" rx="54" ry="38"/>' +
    '<circle cx="50" cy="112" r="26" fill="#ffd84d"/>' +
    '<path d="M42 88 q-8 -18 8 -26"/>' +
    '<circle cx="50" cy="58" r="6" fill="' + OL + '" stroke="none"/>' +
    '<circle cx="40" cy="108" r="5" fill="' + OL + '" stroke="none"/>' +
    '<path d="M156 116 l18 -8"/>' +
    '<path d="M96 152 v14 M120 150 v14"/>'
  ));

  /* 2 — شمس */
  I.sun = svg(
    '<g stroke="#ff9f1c" stroke-width="8" stroke-linecap="round">' +
    '<path d="M100 20 v22 M100 158 v22 M20 100 h22 M158 100 h22 M43 43 l16 16 M141 141 l16 16 M157 43 l-16 16 M59 141 l-16 16"/></g>' +
    st('<circle cx="100" cy="100" r="44" fill="#ffd84d"/>') +
    '<circle cx="84" cy="92" r="5" fill="' + OL + '"/><circle cx="116" cy="92" r="5" fill="' + OL + '"/>' +
    '<path d="M82 112 q18 16 36 0" fill="none" stroke="' + OL + '" stroke-width="5" stroke-linecap="round"/>'
  );

  /* 3 — قمر */
  I.moon = svg(st(
    '<path d="M120 26 A74 74 0 1 0 120 174 A58 58 0 1 1 120 26 Z" fill="#ffd84d"/>'
  ) +
    '<path d="M148 52 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6 z" fill="#fff3b0" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M166 116 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z" fill="#fff3b0" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>'
  );

  /* 4 — بيت */
  I.house = svg(st(
    '<rect x="132" y="52" width="16" height="30" fill="#b45309"/>' +
    '<path d="M26 100 L100 40 L174 100 Z" fill="#ef4444"/>' +
    '<rect x="42" y="100" width="116" height="76" fill="#ffe3b0"/>' +
    '<rect x="56" y="116" width="26" height="26" fill="#7dd3fc"/>' +
    '<path d="M56 129 h26 M69 116 v26"/>' +
    '<rect x="120" y="116" width="26" height="26" fill="#7dd3fc"/>' +
    '<path d="M120 129 h26 M133 116 v26"/>' +
    '<rect x="88" y="132" width="28" height="44" fill="#8b5a2b"/>' +
    '<circle cx="110" cy="156" r="4" fill="' + OL + '" stroke="none"/>'
  ));

  /* 5 — سمكة */
  I.fish = svg(st(
    '<path d="M148 100 l36 -30 v60 z" fill="#fb923c"/>' +
    '<ellipse cx="92" cy="100" rx="56" ry="36" fill="#ff9f1c"/>' +
    '<path d="M100 66 q16 -22 30 -6" fill="#fdba74"/>' +
    '<circle cx="62" cy="92" r="6" fill="' + OL + '" stroke="none"/>' +
    '<path d="M44 112 q10 8 20 0"/>'
  ) +
    '<circle cx="42" cy="62" r="7" fill="#bae6fd" stroke="' + OL + '" stroke-width="3"/>' +
    '<circle cx="24" cy="44" r="5" fill="#bae6fd" stroke="' + OL + '" stroke-width="3"/>'
  );

  /* 6 — وردة */
  I.flower = svg(st(
    '<path d="M100 176 V112" stroke="#15803d" stroke-width="9"/>' +
    '<path d="M100 146 q-30 -6 -34 -30 q26 2 34 30 z" fill="#22c55e"/>' +
    '<circle cx="100" cy="72" r="22" fill="#f472b6"/>' +
    '<circle cx="100" cy="34" r="22" fill="#f472b6"/>' +
    '<circle cx="136" cy="53" r="22" fill="#f472b6"/>' +
    '<circle cx="122" cy="96" r="22" fill="#f472b6"/>' +
    '<circle cx="78" cy="96" r="22" fill="#f472b6"/>' +
    '<circle cx="64" cy="53" r="22" fill="#f472b6"/>' +
    '<circle cx="100" cy="66" r="17" fill="#ffd84d"/>'
  ));

  /* 7 — كتاب */
  I.book = svg(st(
    '<path d="M100 62 q-30 -16 -60 -10 v88 q30 -6 60 10 q30 -16 60 -10 v-88 q-30 -6 -60 10 z" fill="#fff"/>' +
    '<path d="M100 62 v88"/>' +
    '<path d="M58 76 q18 -2 30 6 M58 96 q18 -2 30 6 M58 116 q18 -2 30 6" stroke="#93a5c4" stroke-width="4"/>' +
    '<path d="M142 76 q-18 -2 -30 6 M142 96 q-18 -2 -30 6 M142 116 q-18 -2 -30 6" stroke="#93a5c4" stroke-width="4"/>'
  ));

  /* 8 — قلم */
  I.pen = svg(st(
    '<g transform="rotate(-38 100 100)">' +
    '<rect x="86" y="34" width="28" height="22" rx="6" fill="#f472b6"/>' +
    '<rect x="86" y="56" width="28" height="80" fill="#ffd84d"/>' +
    '<path d="M86 136 h28 l-14 34 z" fill="#fde68a"/>' +
    '<path d="M95 158 h10 l-5 12 z" fill="' + OL + '" stroke="none"/>' +
    '<path d="M86 70 h28 M86 130 h28" stroke-width="4"/>' +
    '</g>'
  ));

  /* 9 — شجرة */
  I.tree = svg(st(
    '<rect x="88" y="118" width="24" height="58" rx="6" fill="#8b5a2b"/>' +
    '<circle cx="100" cy="82" r="36" fill="#22c55e"/>' +
    '<circle cx="66" cy="104" r="26" fill="#16a34a"/>' +
    '<circle cx="134" cy="104" r="26" fill="#16a34a"/>' +
    '<path d="M40 176 h120" stroke="#8b5a2b" stroke-width="6"/>'
  ));

  /* 10 — بطة */
  I.duck = svg(st(
    '<path d="M62 132 q-26 6 -40 -8 q10 -6 8 -18 q22 6 34 14 z" fill="#e2e8f0"/>' +
    '<ellipse cx="106" cy="122" rx="50" ry="34" fill="#fff"/>' +
    '<circle cx="64" cy="82" r="26" fill="#fff"/>' +
    '<path d="M40 78 q-24 4 -22 14 q2 8 24 6 z" fill="#ff9f1c"/>' +
    '<circle cx="66" cy="74" r="5" fill="' + OL + '" stroke="none"/>' +
    '<path d="M126 120 q20 -6 30 -22 q-4 26 -22 34 z" fill="#e2e8f0"/>' +
    '<path d="M96 154 v14 M124 154 v14"/>' +
    '<path d="M86 156 h20 M114 156 h20"/>'
  ));

  /* 11 — تفاحة */
  I.apple = svg(st(
    '<path d="M100 74 C 62 46, 22 78, 34 120 C 44 160, 78 176, 100 158 C 122 176, 156 160, 166 120 C 178 78, 138 46, 100 74 Z" fill="#ef4444"/>' +
    '<path d="M100 74 q2 -22 16 -30" stroke="#7c4a1e" stroke-width="7"/>' +
    '<path d="M118 44 q26 -12 30 12 q-24 12 -30 -12 z" fill="#22c55e"/>' +
    '<path d="M62 96 q-10 22 4 40" stroke="#fff" stroke-width="6" opacity=".55"/>'
  ));

  /* 12 — نجمة */
  I.star = svg(st(
    '<polygon points="100,42 115,83 159,85 125,112 136,154 100,130 64,154 75,112 41,85 85,83" fill="#ffd84d"/>'
  ) +
    '<path d="M160 30 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z" fill="#fff3b0" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>'
  );

  /* 13 — سحابة */
  I.cloud = svg(
    '<g stroke="' + OL + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
    '<circle cx="76" cy="106" r="30" fill="#fff"/><circle cx="124" cy="106" r="32" fill="#fff"/>' +
    '<circle cx="100" cy="84" r="32" fill="#fff"/>' +
    '<rect x="50" y="106" width="100" height="32" rx="16" fill="#fff"/>' +
    '</g>' +
    '<g stroke="' + OL + '" stroke-width="5" stroke-linecap="round" fill="none">' +
    '<path d="M72 152 l-6 20 M100 152 l-6 20 M128 152 l-6 20" stroke="#38bdf8"/></g>' +
    '<g stroke="' + OL + '" stroke-width="4" fill="#fff">' +
    '<circle cx="76" cy="106" r="30" stroke="none"/><circle cx="124" cy="106" r="32" stroke="none"/>' +
    '<circle cx="100" cy="84" r="32" stroke="none"/><rect x="50" y="106" width="100" height="32" rx="16" stroke="none"/>' +
    '</g>'
  );

  /* 14 — بحر */
  I.sea = svg(
    '<circle cx="60" cy="56" r="24" fill="#ffd84d" stroke="' + OL + '" stroke-width="5"/>' +
    '<g fill="none" stroke-width="10" stroke-linecap="round">' +
    '<path d="M14 104 q22 -18 44 0 t44 0 t44 0 t40 0" stroke="#0ea5e9"/>' +
    '<path d="M14 140 q22 -18 44 0 t44 0 t44 0 t40 0" stroke="#0284c7"/>' +
    '<path d="M14 172 q22 -18 44 0 t44 0 t44 0 t40 0" stroke="#0369a1"/>' +
    '</g>'
  );

  /* 15 — حقيبة */
  I.bag = svg(st(
    '<path d="M78 78 v-14 a22 22 0 0 1 44 0 v14" stroke-width="7"/>' +
    '<rect x="44" y="76" width="112" height="94" rx="16" fill="#3b82f6"/>' +
    '<path d="M44 110 h112" stroke-width="5"/>' +
    '<rect x="44" y="76" width="112" height="34" rx="16" fill="#2563eb"/>' +
    '<rect x="88" y="104" width="24" height="18" rx="5" fill="#ffd84d"/>' +
    '<path d="M100 122 v14" stroke-width="5"/>'
  ));

  /* 16 — ساعة */
  I.clock = svg(st(
    '<circle cx="100" cy="100" r="66" fill="#fff"/>' +
    '<circle cx="100" cy="100" r="54" fill="#f1f5f9" stroke-width="3"/>' +
    '<path d="M100 56 v10 M100 134 v10 M56 100 h10 M134 100 h10" stroke-width="6"/>' +
    '<path d="M100 100 V68" stroke-width="7"/>' +
    '<path d="M100 100 l26 16" stroke-width="6"/>' +
    '<circle cx="100" cy="100" r="7" fill="' + OL + '" stroke="none"/>' +
    '<path d="M74 34 h52" stroke-width="7"/>'
  ));

  /* 17 — مفتاح */
  I.key = svg(st(
    '<circle cx="60" cy="100" r="30" fill="#ffd84d"/>' +
    '<circle cx="60" cy="100" r="13" fill="#fff"/>' +
    '<path d="M90 100 h74" stroke-width="16" stroke="#ffd84d"/>' +
    '<path d="M136 100 v26 M162 100 v20" stroke-width="12" stroke="#ffd84d"/>' +
    '<path d="M90 100 h74" stroke-width="0"/>'
  ));

  /* 18 — أرنب */
  I.rabbit = svg(st(
    '<ellipse cx="74" cy="58" rx="15" ry="36" fill="#f8fafc" transform="rotate(-10 74 58)"/>' +
    '<ellipse cx="124" cy="58" rx="15" ry="36" fill="#f8fafc" transform="rotate(10 124 58)"/>' +
    '<ellipse cx="74" cy="60" rx="6" ry="22" fill="#fbcfe8" transform="rotate(-10 74 60)"/>' +
    '<ellipse cx="124" cy="60" rx="6" ry="22" fill="#fbcfe8" transform="rotate(10 124 60)"/>' +
    '<circle cx="100" cy="126" r="48" fill="#f8fafc"/>' +
    '<circle cx="84" cy="118" r="6" fill="' + OL + '" stroke="none"/>' +
    '<circle cx="116" cy="118" r="6" fill="' + OL + '" stroke="none"/>' +
    '<path d="M92 140 q8 8 16 0" fill="#f472b6"/>' +
    '<path d="M100 144 v8 M100 152 q-10 10 -20 2 M100 152 q10 10 20 2"/>' +
    '<path d="M66 132 l-22 -6 M66 144 l-22 8 M134 132 l22 -6 M134 144 l22 8" stroke-width="4"/>'
  ));

  /* 19 — أسد */
  I.lion = svg(st(
    '<polygon points="100.0,32.0 113.5,49.8 134.0,41.1 136.8,63.2 158.9,66.0 150.2,86.5 168.0,100.0 150.2,113.5 158.9,134.0 136.8,136.8 134.0,158.9 113.5,150.2 100.0,168.0 86.5,150.2 66.0,158.9 63.2,136.8 41.1,134.0 49.8,113.5 32.0,100.0 49.8,86.5 41.1,66.0 63.2,63.2 66.0,41.1 86.5,49.8" fill="#f59e0b"/>' +
    '<circle cx="100" cy="100" r="46" fill="#fcd34d"/>' +
    '<circle cx="84" cy="92" r="6" fill="' + OL + '" stroke="none"/>' +
    '<circle cx="116" cy="92" r="6" fill="' + OL + '" stroke="none"/>' +
    '<path d="M100 108 l-10 8 h20 z" fill="' + OL + '" stroke="none"/>' +
    '<path d="M100 116 v8 M100 124 q-10 8 -16 0 M100 124 q10 8 16 0"/>'
  ));

  /* 20 — عصفور */
  I.bird = svg(st(
    '<path d="M62 112 q-24 -4 -38 -20 q4 26 22 36 z" fill="#0284c7"/>' +
    '<ellipse cx="98" cy="112" rx="44" ry="34" fill="#38bdf8"/>' +
    '<circle cx="134" cy="80" r="26" fill="#38bdf8"/>' +
    '<path d="M158 76 l24 8 -24 10 z" fill="#ff9f1c"/>' +
    '<circle cx="140" cy="74" r="5" fill="' + OL + '" stroke="none"/>' +
    '<ellipse cx="90" cy="108" rx="24" ry="16" fill="#0ea5e9"/>' +
    '<path d="M92 146 v16 M112 146 v16 M84 162 h16 M104 162 h16"/>' +
    '<path d="M118 58 q8 -14 20 -14" stroke-width="4"/>'
  ));

  /* 21 — ماء */
  I.water = svg(st(
    '<path d="M100 28 C 100 28, 40 108, 40 134 a60 60 0 0 0 120 0 C 160 108, 100 28, 100 28 Z" fill="#38bdf8"/>' +
    '<path d="M74 128 q-4 26 12 34" stroke="#e0f2fe" stroke-width="9"/>'
  ));

  /* 22 — باب */
  I.door = svg(st(
    '<rect x="48" y="30" width="104" height="146" rx="8" fill="#f6e3c4"/>' +
    '<rect x="62" y="44" width="76" height="132" rx="6" fill="#8b5a2b"/>' +
    '<rect x="74" y="58" width="52" height="46" rx="4" fill="#a16a35"/>' +
    '<rect x="74" y="116" width="52" height="46" rx="4" fill="#a16a35"/>' +
    '<circle cx="122" cy="112" r="6" fill="#ffd84d"/>'
  ));

  /* 23 — مدرسة */
  I.school = svg(st(
    '<path d="M100 20 v22" stroke-width="5"/>' +
    '<path d="M100 20 h34 v16 h-34 z" fill="#ef4444"/>' +
    '<path d="M28 88 L100 44 L172 88 Z" fill="#ef4444"/>' +
    '<rect x="36" y="88" width="128" height="82" fill="#fde68a"/>' +
    '<rect x="86" y="126" width="28" height="44" fill="#8b5a2b"/>' +
    '<rect x="50" y="102" width="24" height="24" fill="#7dd3fc"/>' +
    '<rect x="126" y="102" width="24" height="24" fill="#7dd3fc"/>' +
    '<path d="M40 170 h120" stroke-width="6"/>'
  ));

  /* 24 — طاولة */
  I.table = svg(st(
    '<rect x="22" y="86" width="156" height="20" rx="8" fill="#b45309"/>' +
    '<rect x="38" y="106" width="16" height="64" rx="5" fill="#8b5a2b"/>' +
    '<rect x="146" y="106" width="16" height="64" rx="5" fill="#8b5a2b"/>' +
    '<rect x="66" y="106" width="12" height="56" rx="4" fill="#a16207"/>' +
    '<rect x="122" y="106" width="12" height="56" rx="4" fill="#a16207"/>'
  ));

  /* 25 — نافذة */
  I.window = svg(st(
    '<rect x="34" y="38" width="132" height="120" rx="8" fill="#bae6fd"/>' +
    '<circle cx="72" cy="72" r="18" fill="#ffd84d"/>' +
    '<path d="M40 140 q26 -18 44 -2 q22 18 42 -6" stroke="#fff" stroke-width="6" opacity=".85"/>' +
    '<rect x="34" y="38" width="132" height="120" rx="8" fill="none"/>' +
    '<path d="M100 38 v120 M34 98 h132" stroke-width="8"/>' +
    '<path d="M24 160 h152" stroke-width="10" stroke="#8b5a2b"/>'
  ));

  /* 26 — مصباح */
  I.lamp = svg(
    '<g stroke="' + OL + '" stroke-width="5" stroke-linecap="round">' +
    '<path d="M100 18 v14 M62 34 l8 12 M138 34 l-8 12 M40 66 l12 8 M160 66 l-12 8" stroke="#facc15" stroke-width="7"/>' +
    '</g>' +
    st('<path d="M100 40 a42 42 0 0 1 30 72 v12 h-60 v-12 A42 42 0 0 1 100 40 Z" fill="#fef08a"/>' +
      '<path d="M84 92 q16 -14 32 0" stroke-width="5"/>' +
      '<rect x="72" y="124" width="56" height="16" rx="5" fill="#94a3b8"/>' +
      '<rect x="80" y="140" width="40" height="14" rx="5" fill="#64748b"/>' +
      '<path d="M86 154 v10 h28 v-10" fill="#475569"/>')
  );

  /* 27 — سفينة */
  I.ship = svg(st(
    '<path d="M100 40 v92" stroke-width="7"/>' +
    '<path d="M106 48 L152 120 H106 Z" fill="#fff"/>' +
    '<path d="M94 60 L58 120 H94 Z" fill="#fca5a5"/>' +
    '<path d="M34 132 h132 l-20 34 h-92 z" fill="#b45309"/>' +
    '<path d="M64 132 v-14 h72 v14" stroke-width="5" fill="#8b5a2b"/>'
  ) +
    '<g fill="none" stroke="#0ea5e9" stroke-width="7" stroke-linecap="round">' +
    '<path d="M18 178 q20 -14 40 0 t40 0 t40 0 t44 0"/></g>'
  );

  /* 28 — فراشة */
  I.butterfly = svg(st(
    '<ellipse cx="70" cy="72" rx="32" ry="24" fill="#f472b6" transform="rotate(-26 70 72)"/>' +
    '<ellipse cx="130" cy="72" rx="32" ry="24" fill="#f472b6" transform="rotate(26 130 72)"/>' +
    '<ellipse cx="76" cy="128" rx="26" ry="21" fill="#a78bfa" transform="rotate(20 76 128)"/>' +
    '<ellipse cx="124" cy="128" rx="26" ry="21" fill="#a78bfa" transform="rotate(-20 124 128)"/>' +
    '<ellipse cx="100" cy="100" rx="10" ry="44" fill="#6d28d9"/>' +
    '<path d="M94 58 q-10 -20 -22 -24 M106 58 q10 -20 22 -24" stroke-width="4"/>' +
    '<circle cx="70" cy="66" r="6" fill="#fff" stroke="none"/>' +
    '<circle cx="130" cy="66" r="6" fill="#fff" stroke="none"/>'
  ));

  /* 29 — مظلة */
  I.umbrella = svg(st(
    '<path d="M24 106 a76 76 0 0 1 152 0 z" fill="#ef4444"/>' +
    '<path d="M100 30 v76 M62 106 q0 -50 38 -76 M138 106 q0 -50 -38 -76" stroke-width="4"/>' +
    '<path d="M100 106 v52 q0 16 16 16 q12 0 12 -14" stroke-width="7"/>' +
    '<circle cx="100" cy="26" r="7" fill="#ffd84d"/>'
  ));

  /* 30 — برتقال */
  I.orange = svg(st(
    '<circle cx="100" cy="110" r="58" fill="#fb923c"/>' +
    '<path d="M100 52 q0 -18 12 -24" stroke="#7c4a1e" stroke-width="7"/>' +
    '<path d="M112 34 q26 -12 32 10 q-24 12 -32 -10 z" fill="#22c55e"/>' +
    '<path d="M62 88 q-8 22 4 42" stroke="#fff" stroke-width="6" opacity=".5"/>'
  ));

  /* 31 — عنب */
  I.grapes = svg(st(
    '<path d="M100 44 q2 -14 14 -18" stroke="#7c4a1e" stroke-width="7"/>' +
    '<path d="M104 40 q28 -14 34 10 q-26 12 -34 -10 z" fill="#22c55e"/>' +
    '<g fill="#8b5cf6">' +
    '<circle cx="72" cy="80" r="16"/><circle cx="100" cy="74" r="16"/><circle cx="128" cy="80" r="16"/>' +
    '<circle cx="60" cy="110" r="16"/><circle cx="86" cy="104" r="16"/><circle cx="114" cy="104" r="16"/><circle cx="140" cy="110" r="16"/>' +
    '<circle cx="72" cy="136" r="16"/><circle cx="100" cy="134" r="16"/><circle cx="128" cy="136" r="16"/>' +
    '<circle cx="86" cy="160" r="15"/><circle cx="114" cy="160" r="15"/>' +
    '</g>'
  ));

  /* 32 — بطيخ */
  I.watermelon = svg(st(
    '<path d="M28 112 a72 72 0 0 0 144 0 z" fill="#22c55e"/>' +
    '<path d="M42 112 a58 58 0 0 0 116 0 z" fill="#fff"/>' +
    '<path d="M50 112 a50 50 0 0 0 100 0 z" fill="#ef4444"/>' +
    '<path d="M28 112 h144" stroke-width="5"/>' +
    '<g fill="' + OL + '" stroke="none">' +
    '<ellipse cx="78" cy="132" rx="4" ry="6"/><ellipse cx="100" cy="142" rx="4" ry="6"/>' +
    '<ellipse cx="122" cy="132" rx="4" ry="6"/><ellipse cx="90" cy="118" rx="4" ry="6"/>' +
    '<ellipse cx="112" cy="118" rx="4" ry="6"/></g>'
  ));

  /* 33 — جزرة */
  I.carrot = svg(st(
    '<path d="M74 66 h52 l-22 104 q-4 8 -8 0 z" fill="#f97316"/>' +
    '<path d="M100 22 q-18 20 -14 44 M100 22 q18 20 14 44 M100 20 v46" stroke="#22c55e" stroke-width="8"/>' +
    '<path d="M84 92 h30 M88 118 h24 M92 142 h18" stroke-width="4" opacity=".8"/>'
  ));

  /* 34 — خبز */
  I.bread = svg(st(
    '<path d="M40 122 q-6 -50 60 -54 q66 4 60 54 v30 q0 14 -14 14 h-92 q-14 0 -14 -14 z" fill="#d97706"/>' +
    '<path d="M72 96 q10 10 4 22 M100 92 q10 10 4 22 M128 96 q10 10 4 22" stroke="#fde68a" stroke-width="6"/>'
  ));

  /* 35 — حليب */
  I.milk = svg(st(
    '<path d="M68 46 h64 l-6 122 q-1 8 -10 8 h-32 q-9 0 -10 -8 z" fill="#e0f2fe"/>' +
    '<path d="M70 92 h60 l-4 76 q-1 8 -10 8 h-32 q-9 0 -10 -8 z" fill="#fff"/>' +
    '<path d="M68 46 h64" stroke-width="7"/>' +
    '<ellipse cx="100" cy="92" rx="30" ry="7" fill="#f8fafc"/>'
  ));

  /* 36 — بيض */
  I.eggs = svg(st(
    '<ellipse cx="100" cy="150" rx="66" ry="16" fill="#e2e8f0"/>' +
    '<ellipse cx="78" cy="106" rx="31" ry="42" fill="#fffbeb" transform="rotate(-9 78 106)"/>' +
    '<ellipse cx="126" cy="112" rx="31" ry="42" fill="#fffbeb" transform="rotate(9 126 112)"/>' +
    '<path d="M58 92 q-6 -16 6 -22" stroke="#fde68a" stroke-width="5"/>'
  ));

  /* 37 — عسل */
  I.honey = svg(st(
    '<rect x="54" y="70" width="92" height="102" rx="18" fill="#f59e0b"/>' +
    '<rect x="62" y="52" width="76" height="22" rx="8" fill="#b45309"/>' +
    '<rect x="76" y="98" width="48" height="42" rx="8" fill="#fffbeb"/>' +
    '<path d="M88 112 h24 M88 126 h24" stroke-width="4" stroke="#b45309"/>'
  ));

  /* 38 — نخلة */
  I.palm = svg(st(
    '<path d="M96 176 q8 -48 4 -84" stroke="#8b5a2b" stroke-width="15"/>' +
    '<path d="M100 94 q-46 -6 -62 -34 q34 6 62 26 z" fill="#22c55e"/>' +
    '<path d="M100 94 q40 -26 46 -56 q-30 18 -46 48 z" fill="#16a34a"/>' +
    '<path d="M100 94 q46 -6 62 -34 q-34 6 -62 26 z" fill="#22c55e"/>' +
    '<path d="M100 94 q-40 -26 -46 -56 q30 18 46 48 z" fill="#16a34a"/>' +
    '<path d="M100 94 q-14 -34 -4 -60 q14 26 16 58 z" fill="#22c55e"/>' +
    '<path d="M100 94 q14 -34 4 -60 q-14 26 -16 58 z" fill="#16a34a"/>' +
    '<circle cx="84" cy="112" r="7" fill="#b45309"/><circle cx="102" cy="118" r="7" fill="#b45309"/><circle cx="120" cy="110" r="7" fill="#b45309"/>'
  ));

  /* 39 — مقص */
  I.scissors = svg(st(
    '<path d="M52 40 L124 126" stroke="#94a3b8" stroke-width="14"/>' +
    '<path d="M148 40 L76 126" stroke="#94a3b8" stroke-width="14"/>' +
    '<circle cx="60" cy="146" r="20" fill="#ef4444"/>' +
    '<circle cx="140" cy="146" r="20" fill="#ef4444"/>' +
    '<circle cx="100" cy="100" r="8" fill="#64748b"/>'
  ));

  /* 40 — كرسي */
  I.chair = svg(st(
    '<rect x="62" y="34" width="76" height="80" rx="12" fill="#b45309"/>' +
    '<path d="M84 48 v52 M100 48 v52 M116 48 v52" stroke-width="4" stroke="#d97706"/>' +
    '<rect x="52" y="112" width="96" height="18" rx="8" fill="#d97706"/>' +
    '<rect x="60" y="130" width="14" height="42" rx="5" fill="#8b5a2b"/>' +
    '<rect x="126" y="130" width="14" height="42" rx="5" fill="#8b5a2b"/>'
  ));

  /* 41 — فيل */
  I.elephant = svg(st(
    '<ellipse cx="52" cy="96" rx="30" ry="38" fill="#cbd5e1"/>' +
    '<ellipse cx="148" cy="96" rx="30" ry="38" fill="#cbd5e1"/>' +
    '<circle cx="100" cy="100" r="50" fill="#94a3b8"/>' +
    '<path d="M100 140 q4 34 -16 38 q-18 2 -16 -20" stroke="#94a3b8" stroke-width="22"/>' +
    '<path d="M100 140 q4 34 -16 38 q-18 2 -16 -20" stroke="' + OL + '" stroke-width="5" fill="none" opacity=".9"/>' +
    '<path d="M74 138 q-8 18 4 22 q10 2 10 -10" fill="#fffbeb"/>' +
    '<circle cx="84" cy="90" r="6" fill="' + OL + '" stroke="none"/>' +
    '<circle cx="118" cy="90" r="6" fill="' + OL + '" stroke="none"/>'
  ));

  /* 42 — إبريق */
  I.pitcher = svg(st(
    '<path d="M58 88 q-10 58 12 76 q14 12 30 12 q16 0 30 -12 q22 -18 12 -76 z" fill="#38bdf8"/>' +
    '<path d="M62 94 L28 62 L44 50 L74 82 Z" fill="#0ea5e9"/>' +
    '<path d="M140 98 q28 10 22 36 q-4 18 -24 20" stroke-width="11" stroke="#0ea5e9"/>' +
    '<ellipse cx="100" cy="86" rx="42" ry="11" fill="#e0f2fe"/>' +
    '<circle cx="100" cy="70" r="10" fill="#ffd84d"/>' +
    '<path d="M78 128 q22 8 44 0" stroke="#e0f2fe" stroke-width="6"/>'
  ));

  /* 43 — مسطرة */
  I.ruler = svg(st(
    '<g transform="rotate(-18 100 100)">' +
    '<rect x="24" y="84" width="152" height="34" rx="6" fill="#fde68a"/>' +
    '<path d="M40 84 v14 M56 84 v22 M72 84 v14 M88 84 v22 M104 84 v14 M120 84 v22 M136 84 v14 M152 84 v22" stroke-width="4"/>' +
    '</g>'
  ));

  /* 44 — تلفاز */
  I.tv = svg(st(
    '<rect x="30" y="48" width="140" height="96" rx="12" fill="#1e293b"/>' +
    '<rect x="42" y="60" width="116" height="72" rx="6" fill="#38bdf8"/>' +
    '<path d="M84 48 l-16 -22 M116 48 l16 -22" stroke-width="5"/>' +
    '<rect x="86" y="144" width="28" height="14" fill="#64748b"/>' +
    '<rect x="64" y="158" width="72" height="12" rx="6" fill="#475569"/>'
  ));

  return I;
})();
