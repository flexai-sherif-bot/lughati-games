/* ===== مكتبة الرسومات البارامترية لركن الإملاء =====
   كل عائلة دالة بتاخد شكل وألوان وتفاصيل، وبترجّع SVG واضح بنفس هوية الموقع.
   الرسومات بتتسجّل جوه window.IMLA_ICONS بمفاتيح زي fruit_apple عشان words.js يستخدمها. */
(function () {
  var OL = '#12203a';
  function svg(inner) {
    return '<svg class="ic" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + '</svg>';
  }
  function st(inner, w) {
    return '<g fill="none" stroke="' + OL + '" stroke-width="' + (w || 5) + '" stroke-linejoin="round" stroke-linecap="round">' + inner + '</g>';
  }
  var REG = {};

  /* ---------- فواكه ---------- */
  REG.fruit = function (o) {
    var c = o.c || '#ef4444', hi = o.hi || '#fff';
    var body = '';
    switch (o.shape) {
      case 'oval': body = '<ellipse cx="100" cy="112" rx="44" ry="54" fill="' + c + '"/>'; break;
      case 'pear': body = '<path d="M100 56 q26 6 30 34 q6 34 -30 34 q-36 0 -30 -34 q4 -28 30 -34 z" fill="' + c + '"/><path d="M100 56 q18 22 18 52 q0 30 -18 40 q-18 -10 -18 -40 q0 -30 18 -52 z" fill="' + c + '"/>'; break;
      case 'long': body = '<path d="M100 44 q30 0 34 34 q4 40 -14 60 q-10 12 -20 0 q-18 -20 -14 -60 q4 -34 14 -34 z" fill="' + c + '"/>'; break;
      case 'heart': body = '<path d="M100 66 C 62 40, 24 74, 36 116 C 46 156, 78 172, 100 154 C 122 172, 154 156, 164 116 C 176 74, 138 40, 100 66 Z" fill="' + c + '"/>'; break;
      case 'bunch': body = ''; break;
      default: body = '<circle cx="100" cy="110" r="54" fill="' + c + '"/>';
    }
    var extra = '';
    if (o.seeds) extra += '<g fill="' + OL + '" stroke="none"><ellipse cx="78" cy="128" rx="4" ry="6"/><ellipse cx="100" cy="138" rx="4" ry="6"/><ellipse cx="122" cy="128" rx="4" ry="6"/><ellipse cx="90" cy="114" rx="4" ry="6"/><ellipse cx="112" cy="114" rx="4" ry="6"/></g>';
    if (o.seg) extra += '<path d="M100 58 v104 M56 110 h88 M68 74 q32 36 0 72 M132 74 q-32 36 0 72" stroke="' + (o.segC || '#fdba74') + '" stroke-width="4" fill="none" opacity=".9"/>';
    if (o.slice) extra += '<path d="M46 110 a54 54 0 0 0 108 0 z" fill="' + (o.sliceC || '#fca5a5') + '"/>';
    if (o.stripes) extra += '<path d="M64 66 q-10 44 0 88 M100 60 q-10 50 0 100 M136 66 q10 44 0 88" stroke="#fde68a" stroke-width="5" fill="none" opacity=".7"/>';
    var stem = o.stem === 0 ? '' : '<path d="M100 58 q0 -16 10 -22" stroke="#7c4a1e" stroke-width="7" fill="none"/>';
    var leaf = o.leaf === 0 ? '' : '<path d="M110 34 q28 -12 34 12 q-26 12 -34 -12 z" fill="#22c55e"/>';
    var gloss = o.gloss === 0 ? '' : '<path d="M62 92 q-10 24 2 44" stroke="' + hi + '" stroke-width="7" opacity=".5" fill="none"/>';
    return svg(st(body + extra + stem + leaf + gloss));
  };

  /* ---------- خضار ---------- */
  REG.veg = function (o) {
    var c = o.c || '#f97316', extra = '';
    var body = '';
    switch (o.shape) {
      case 'carrot': body = '<path d="M74 66 h52 l-22 104 q-4 8 -8 0 z" fill="' + c + '"/>'; extra = '<path d="M100 22 q-18 20 -14 44 M100 22 q18 20 14 44 M100 20 v46" stroke="#22c55e" stroke-width="8" fill="none"/><path d="M84 92 h30 M88 118 h24 M92 142 h18" stroke-width="4"/>'; break;
      case 'tomato': body = '<circle cx="100" cy="112" r="50" fill="' + c + '"/>'; extra = '<path d="M100 62 l-16 -14 M100 62 l16 -14 M100 62 v-16" stroke="#16a34a" stroke-width="7" fill="none"/>'; break;
      case 'onion': body = '<path d="M100 58 q42 12 42 54 q0 42 -42 42 q-42 0 -42 -42 q0 -42 42 -54 z" fill="' + c + '"/>'; extra = '<path d="M100 58 q-6 -20 -16 -26 M100 58 q6 -20 16 -26" stroke="#16a34a" stroke-width="6" fill="none"/><path d="M78 96 q-8 30 0 46 M122 96 q8 30 0 46" stroke="#fff" stroke-width="4" opacity=".6" fill="none"/>'; break;
      case 'cucumber': body = '<rect x="72" y="36" width="56" height="128" rx="28" fill="' + c + '"/>'; extra = '<path d="M86 60 v80 M100 54 v92 M114 60 v80" stroke="#166534" stroke-width="4" opacity=".6" fill="none"/>'; break;
      case 'pepper': body = '<path d="M100 62 q34 -2 42 34 q8 38 -14 54 q-14 10 -28 0 q-22 -16 -14 -54 q8 -36 14 -34 z" fill="' + c + '"/>'; extra = '<path d="M100 62 q-2 -16 8 -22" stroke="#16a34a" stroke-width="9" fill="none"/><path d="M84 96 q-6 30 6 48" stroke="#fff" stroke-width="5" opacity=".45" fill="none"/>'; break;
      case 'eggplant': body = '<path d="M100 66 q40 0 40 48 q0 46 -40 46 q-40 0 -40 -46 q0 -48 40 -48 z" fill="' + c + '"/>'; extra = '<path d="M100 66 q-14 -6 -18 -20 q14 4 18 8 q4 -4 18 -8 q-4 14 -18 20 z" fill="#22c55e"/>'; break;
      case 'corn': body = '<path d="M100 34 q30 20 30 66 q0 46 -30 66 q-30 -20 -30 -66 q0 -46 30 -66 z" fill="' + c + '"/>'; extra = '<path d="M100 46 v106 M84 58 v82 M116 58 v82" stroke="#fde047" stroke-width="5" opacity=".8" fill="none"/><path d="M70 60 q-18 30 -6 70 q10 20 22 20" stroke="#22c55e" stroke-width="9" fill="none"/>'; break;
      case 'pumpkin': body = '<ellipse cx="100" cy="116" rx="62" ry="48" fill="' + c + '"/>'; extra = '<path d="M100 68 v96 M76 72 q-12 44 0 88 M124 72 q12 44 0 88" stroke="#c2410c" stroke-width="4" fill="none"/><path d="M100 68 q0 -16 12 -20" stroke="#16a34a" stroke-width="8" fill="none"/>'; break;
      case 'potato': body = '<ellipse cx="100" cy="110" rx="58" ry="42" fill="' + c + '" transform="rotate(-12 100 110)"/>'; extra = '<g fill="' + OL + '" stroke="none"><circle cx="82" cy="100" r="4"/><circle cx="112" cy="94" r="4"/><circle cx="118" cy="120" r="4"/><circle cx="90" cy="126" r="4"/></g>'; break;
      default: body = '<circle cx="100" cy="110" r="52" fill="' + c + '"/>';
    }
    return svg(st(body + extra));
  };

  /* ---------- طيور ---------- */
  REG.bird = function (o) {
    var c = o.c || '#38bdf8', w = o.w || '#0ea5e9', beak = o.beak || '#ff9f1c';
    var head = o.head === 'up' ? '<circle cx="128" cy="72" r="26" fill="' + c + '"/>' : '<circle cx="132" cy="82" r="25" fill="' + c + '"/>';
    var tail = '<path d="M62 112 q-26 -6 -40 -22 q4 28 24 38 z" fill="' + w + '"/>';
    var comb = o.comb ? '<path d="M120 50 q6 -14 14 -6 q4 -14 12 -4 q6 -10 10 2 q-8 8 -20 10 z" fill="#ef4444"/>' : '';
    var crest = o.crest ? '<path d="M132 58 q10 -22 22 -18 q-6 10 -12 20 z" fill="' + (o.crestC || '#ef4444') + '"/>' : '';
    var legs = '<path d="M92 146 v18 M114 146 v18 M84 164 h18 M106 164 h18"/>';
    return svg(st(
      tail +
      '<ellipse cx="100" cy="112" rx="44" ry="34" fill="' + c + '"/>' +
      head + comb + crest +
      '<path d="M152 76 l26 8 -26 12 z" fill="' + beak + '"/>' +
      '<circle cx="' + (o.head === 'up' ? 136 : 140) + '" cy="' + (o.head === 'up' ? 66 : 76) + '" r="5" fill="' + OL + '" stroke="none"/>' +
      '<ellipse cx="90" cy="108" rx="24" ry="16" fill="' + w + '"/>' +
      legs +
      (o.long ? '<path d="M148 96 q18 26 4 40" stroke="' + c + '" stroke-width="12" fill="none"/>' : '')
    ));
  };

  /* ---------- أسماك وبحر ---------- */
  REG.fishy = function (o) {
    var c = o.c || '#ff9f1c', w = o.w || '#fb923c';
    if (o.kind === 'octopus') {
      return svg(st('<path d="M100 40 q44 0 44 52 q0 30 -12 34 q-6 2 -8 -8 q-4 16 -12 16 q-8 0 -12 -16 q-4 16 -12 16 q-8 0 -12 -16 q-4 16 -10 8 q-12 -4 -12 -34 q0 -52 44 -52 z" fill="' + c + '"/><circle cx="84" cy="76" r="6" fill="' + OL + '" stroke="none"/><circle cx="116" cy="76" r="6" fill="' + OL + '" stroke="none"/>'));
    }
    if (o.kind === 'crab') {
      return svg(st('<ellipse cx="100" cy="116" rx="46" ry="34" fill="' + c + '"/><path d="M54 96 q-26 -14 -34 6 q18 14 34 4"/><path d="M146 96 q26 -14 34 6 q-18 14 -34 4"/><path d="M74 148 l-14 22 M126 148 l14 22"/><circle cx="86" cy="104" r="6" fill="' + OL + '" stroke="none"/><circle cx="114" cy="104" r="6" fill="' + OL + '" stroke="none"/>'));
    }
    if (o.kind === 'whale') {
      return svg(st('<path d="M40 120 q20 -44 70 -44 q56 0 70 44 q-30 24 -70 24 q-40 0 -70 -24 z" fill="' + c + '"/><path d="M170 100 l20 -14 v34 z" fill="' + w + '"/><circle cx="70" cy="106" r="6" fill="' + OL + '" stroke="none"/><path d="M60 74 q0 -18 12 -24 M74 74 q0 -18 12 -24"/>'));
    }
    return svg(st(
      '<path d="M148 100 l36 -30 v60 z" fill="' + w + '"/>' +
      '<ellipse cx="92" cy="100" rx="56" ry="36" fill="' + c + '"/>' +
      '<path d="M100 66 q16 -22 30 -6" fill="' + (o.fin || '#fdba74') + '"/>' +
      '<circle cx="62" cy="92" r="6" fill="' + OL + '" stroke="none"/>' +
      '<path d="M44 112 q10 8 20 0"/>'
    ));
  };

  /* ---------- حشرات ---------- */
  REG.insect = function (o) {
    var c = o.c || '#ffd84d';
    if (o.kind === 'butterfly') {
      return svg(st('<ellipse cx="70" cy="72" rx="32" ry="24" fill="' + c + '" transform="rotate(-26 70 72)"/><ellipse cx="130" cy="72" rx="32" ry="24" fill="' + c + '" transform="rotate(26 130 72)"/><ellipse cx="76" cy="128" rx="26" ry="21" fill="' + (o.c2 || '#a78bfa') + '" transform="rotate(20 76 128)"/><ellipse cx="124" cy="128" rx="26" ry="21" fill="' + (o.c2 || '#a78bfa') + '" transform="rotate(-20 124 128)"/><ellipse cx="100" cy="100" rx="10" ry="44" fill="#6d28d9"/><path d="M94 58 q-10 -20 -22 -24 M106 58 q10 -20 22 -24" stroke-width="4"/>'));
    }
    if (o.kind === 'ant') {
      return svg(st('<circle cx="56" cy="104" r="20" fill="' + c + '"/><circle cx="100" cy="104" r="16" fill="' + c + '"/><ellipse cx="140" cy="104" rx="24" ry="18" fill="' + c + '"/><path d="M74 116 l-6 30 M100 120 v28 M126 118 l8 28 M74 92 l-10 -24 M104 88 l6 -26 M132 90 l14 -22" stroke-width="4"/><circle cx="44" cy="98" r="4" fill="' + OL + '" stroke="none"/>'));
    }
    if (o.kind === 'ladybug') {
      return svg(st('<ellipse cx="100" cy="108" rx="48" ry="42" fill="' + c + '"/><path d="M100 66 v84" stroke-width="4"/><circle cx="100" cy="62" r="20" fill="#1f2937"/><circle cx="76" cy="100" r="6" fill="#1f2937" stroke="none"/><circle cx="124" cy="100" r="6" fill="#1f2937" stroke="none"/><circle cx="80" cy="128" r="6" fill="#1f2937" stroke="none"/><circle cx="120" cy="128" r="6" fill="#1f2937" stroke="none"/><path d="M88 44 l-8 -14 M112 44 l8 -14" stroke-width="4"/>'));
    }
    if (o.kind === 'spider') {
      return svg(st('<circle cx="100" cy="106" r="34" fill="' + c + '"/><path d="M70 90 q-30 -18 -44 -4 M70 106 q-32 0 -46 12 M72 122 q-28 16 -34 34 M130 90 q30 -18 44 -4 M130 106 q32 0 46 12 M128 122 q28 16 34 34" stroke-width="5"/><circle cx="88" cy="98" r="5" fill="' + OL + '" stroke="none"/><circle cx="112" cy="98" r="5" fill="' + OL + '" stroke="none"/>'));
    }
    /* نحلة */
    return svg(st(
      '<ellipse cx="84" cy="62" rx="34" ry="22" fill="#e6f4ff" transform="rotate(-24 84 62)"/>' +
      '<ellipse cx="114" cy="58" rx="28" ry="19" fill="#cfeaff" transform="rotate(-10 114 58)"/>' +
      '<ellipse cx="104" cy="116" rx="54" ry="38" fill="' + c + '"/>' +
      '<clipPath id="insC"><ellipse cx="104" cy="116" rx="54" ry="38"/></clipPath>' +
      '<g clip-path="url(#insC)" stroke="none" fill="#3f3417"><rect x="80" y="72" width="15" height="92" rx="5"/><rect x="110" y="72" width="15" height="92" rx="5"/><rect x="140" y="72" width="15" height="92" rx="5"/></g>' +
      '<ellipse cx="104" cy="116" rx="54" ry="38"/>' +
      '<circle cx="50" cy="112" r="26" fill="' + c + '"/>' +
      '<path d="M42 88 q-8 -18 8 -26"/><circle cx="50" cy="58" r="6" fill="' + OL + '" stroke="none"/>' +
      '<circle cx="40" cy="108" r="5" fill="' + OL + '" stroke="none"/>' +
      '<path d="M156 116 l18 -8"/>'
    ));
  };

  /* ---------- حيوانات (منظر جانبي: جسم + أرجل + رقبة + رأس) ---------- */
  REG.quad = function (o) {
    var c = o.c || '#f59e0b', dk = o.dk || '#d97706';
    var parts = '';
    /* أرجل */
    parts += '<rect x="64" y="140" width="15" height="34" rx="6" fill="' + dk + '"/>' +
             '<rect x="88" y="142" width="15" height="32" rx="6" fill="' + c + '"/>' +
             '<rect x="118" y="142" width="15" height="32" rx="6" fill="' + c + '"/>' +
             '<rect x="142" y="140" width="15" height="34" rx="6" fill="' + dk + '"/>';
    /* ذيل */
    if (o.tail !== 0) {
      parts += o.tail === 'long'
        ? '<path d="M160 108 q26 -6 24 -34" stroke="' + dk + '" stroke-width="9" fill="none"/>'
        : '<path d="M160 106 q22 2 20 22" stroke="' + dk + '" stroke-width="9" fill="none"/>';
    }
    /* جسم */
    parts += '<ellipse cx="104" cy="116" rx="56" ry="34" fill="' + c + '"/>';
    if (o.hump) parts += '<path d="M104 84 q26 -26 46 2 q-24 -8 -46 -2 z" fill="' + c + '"/>';
    if (o.spots) parts += '<g fill="#1f2937" stroke="none" opacity=".5"><circle cx="92" cy="110" r="8"/><circle cx="120" cy="104" r="7"/><circle cx="136" cy="122" r="6"/><circle cx="108" cy="130" r="6"/></g>';
    if (o.stripes) parts += '<path d="M84 90 q-8 24 0 50 M104 86 q-8 28 0 56 M124 90 q-8 24 0 50" stroke="#1f2937" stroke-width="6" fill="none" opacity=".65"/>';
    /* رقبة */
    var neckH = o.neck || 0;
    if (neckH) parts += '<path d="M64 100 q-6 -' + neckH + ' 4 -' + neckH + ' h26 q4 0 6 ' + neckH + ' z" fill="' + c + '"/>';
    /* رأس */
    var hx = 52, hy = 100 - neckH;
    if (o.trunk) {
      parts += '<circle cx="' + (hx + 6) + '" cy="' + (hy - 6) + '" r="30" fill="' + c + '"/>' +
        '<path d="M' + (hx + 6) + ' ' + (hy + 18) + ' q4 34 -16 38 q-18 2 -16 -20" stroke="' + c + '" stroke-width="22" fill="none"/>' +
        '<path d="M' + (hx + 6) + ' ' + (hy + 18) + ' q4 34 -16 38 q-18 2 -16 -20" stroke="' + OL + '" stroke-width="5" fill="none"/>' +
        '<path d="M' + (hx + 26) + ' ' + (hy + 10) + ' q16 6 10 22" fill="#fffbeb"/>';
    } else {
      parts += '<circle cx="' + hx + '" cy="' + hy + '" r="' + (o.bigHead ? 34 : 28) + '" fill="' + c + '"/>' +
        '<ellipse cx="' + (hx - 16) + '" cy="' + (hy + 14) + '" rx="18" ry="13" fill="' + dk + '"/>';
    }
    /* ودان */
    if (o.ear === 'pointy') parts += '<path d="M' + (hx - 6) + ' ' + (hy - 24) + ' l-4 -24 20 10 z" fill="' + c + '"/><path d="M' + (hx + 18) + ' ' + (hy - 24) + ' l6 -24 -20 10 z" fill="' + c + '"/>';
    if (o.ear === 'long') parts += '<ellipse cx="' + (hx - 6) + '" cy="' + (hy - 34) + '" rx="11" ry="26" fill="' + c + '"/><ellipse cx="' + (hx + 16) + '" cy="' + (hy - 34) + '" rx="11" ry="26" fill="' + c + '"/>';
    if (o.ear === 'round') parts += '<circle cx="' + (hx - 4) + '" cy="' + (hy - 22) + '" r="14" fill="' + c + '"/><circle cx="' + (hx + 20) + '" cy="' + (hy - 22) + '" r="14" fill="' + c + '"/>';
    if (o.horns) parts += '<path d="M' + (hx - 12) + ' ' + (hy - 22) + ' q-10 -22 6 -26 q6 12 2 24 M' + (hx + 14) + ' ' + (hy - 22) + ' q10 -22 -6 -26 q-6 12 -2 24" stroke="#e5e7eb" stroke-width="7" fill="none"/>';
    if (o.mane) parts += '<polygon points="' + (hx) + ',' + (hy - 30) + ' ' + (hx + 16) + ',' + (hy - 14) + ' ' + (hx + 34) + ',' + (hy - 22) + ' ' + (hx + 30) + ',' + (hy) + ' ' + (hx + 40) + ',' + (hy + 16) + ' ' + (hx + 24) + ',' + (hy + 24) + ' ' + (hx + 22) + ',' + (hy + 44) + ' ' + (hx) + ',' + (hy + 34) + ' ' + (hx - 18) + ',' + (hy + 44) + ' ' + (hx - 18) + ',' + (hy + 24) + ' ' + (hx - 32) + ',' + (hy + 14) + ' ' + (hx - 24) + ',' + (hy) + ' ' + (hx - 34) + ',' + (hy - 18) + ' ' + (hx - 14) + ',' + (hy - 14) + '" fill="' + (o.maneC || '#f59e0b') + '"/>';
    /* عين وأنف */
    parts += '<circle cx="' + (hx - 2) + '" cy="' + (hy - 4) + '" r="5" fill="' + OL + '" stroke="none"/>' +
      '<circle cx="' + (hx - 22) + '" cy="' + (hy + 12) + '" r="4" fill="' + OL + '" stroke="none"/>';
    return svg(st(parts));
  };

  /* ---------- نباتات ---------- */
  REG.plant = function (o) {
    if (o.kind === 'palm') {
      return svg(st('<path d="M96 176 q8 -48 4 -84" stroke="#8b5a2b" stroke-width="15"/><path d="M100 94 q-46 -6 -62 -34 q34 6 62 26 z" fill="#22c55e"/><path d="M100 94 q40 -26 46 -56 q-30 18 -46 48 z" fill="#16a34a"/><path d="M100 94 q46 -6 62 -34 q-34 6 -62 26 z" fill="#22c55e"/><path d="M100 94 q-40 -26 -46 -56 q30 18 46 48 z" fill="#16a34a"/><circle cx="84" cy="112" r="7" fill="#b45309"/><circle cx="102" cy="118" r="7" fill="#b45309"/><circle cx="120" cy="110" r="7" fill="#b45309"/>'));
    }
    if (o.kind === 'cactus') {
      return svg(st('<rect x="84" y="46" width="32" height="126" rx="16" fill="' + (o.c || '#16a34a') + '"/><path d="M84 96 q-24 0 -24 -24 q0 -16 14 -16 q10 0 10 16 v24" fill="' + (o.c || '#16a34a') + '"/><path d="M116 116 q24 0 24 -24 q0 -16 -14 -16 q-10 0 -10 16 v24" fill="' + (o.c || '#16a34a') + '"/><path d="M100 70 v78" stroke="#166534" stroke-width="3" fill="none"/>'));
    }
    if (o.kind === 'flower') {
      var pc = o.c || '#f472b6';
      return svg(st('<path d="M100 176 V112" stroke="#15803d" stroke-width="9"/><path d="M100 146 q-30 -6 -34 -30 q26 2 34 30 z" fill="#22c55e"/><circle cx="100" cy="72" r="22" fill="' + pc + '"/><circle cx="100" cy="34" r="22" fill="' + pc + '"/><circle cx="136" cy="53" r="22" fill="' + pc + '"/><circle cx="122" cy="96" r="22" fill="' + pc + '"/><circle cx="78" cy="96" r="22" fill="' + pc + '"/><circle cx="64" cy="53" r="22" fill="' + pc + '"/><circle cx="100" cy="66" r="17" fill="#ffd84d"/>'));
    }
    if (o.kind === 'leaf') {
      return svg(st('<path d="M40 150 q10 -80 100 -110 q10 80 -40 106 q-34 16 -60 4 z" fill="' + (o.c || '#22c55e') + '"/><path d="M56 140 q34 -46 78 -92" stroke="#166534" stroke-width="5" fill="none"/><path d="M74 118 q16 -6 22 -20 M92 100 q16 -6 22 -20 M110 82 q16 -6 20 -18" stroke="#166534" stroke-width="3" fill="none"/>'));
    }
    /* شجرة */
    return svg(st(
      '<rect x="88" y="118" width="24" height="58" rx="6" fill="#8b5a2b"/>' +
      '<circle cx="100" cy="82" r="36" fill="#22c55e"/>' +
      '<circle cx="66" cy="104" r="26" fill="#16a34a"/>' +
      '<circle cx="134" cy="104" r="26" fill="#16a34a"/>' +
      '<path d="M40 176 h120" stroke="#8b5a2b" stroke-width="6"/>' +
      (o.fruit ? '<g fill="#ef4444" stroke="none"><circle cx="78" cy="92" r="8"/><circle cx="112" cy="80" r="8"/><circle cx="126" cy="110" r="8"/><circle cx="92" cy="112" r="8"/></g>' : '')
    ));
  };

  /* ---------- سماء وطبيعة ---------- */
  REG.sky = function (o) {
    if (o.kind === 'moon') {
      return svg(st('<path d="M120 26 A74 74 0 1 0 120 174 A58 58 0 1 1 120 26 Z" fill="#ffd84d"/>') +
        '<path d="M148 52 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6 z" fill="#fff3b0" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M166 116 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z" fill="#fff3b0" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>');
    }
    if (o.kind === 'star') {
      return svg(st('<polygon points="100,42 115,83 159,85 125,112 136,154 100,130 64,154 75,112 41,85 85,83" fill="#ffd84d"/>') +
        '<path d="M160 30 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z" fill="#fff3b0" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>');
    }
    if (o.kind === 'cloud') {
      return svg('<g stroke="' + OL + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><circle cx="76" cy="106" r="30" fill="#fff"/><circle cx="124" cy="106" r="32" fill="#fff"/><circle cx="100" cy="84" r="32" fill="#fff"/><rect x="50" y="106" width="100" height="32" rx="16" fill="#fff"/></g>' +
        '<g stroke="' + OL + '" stroke-width="5" stroke-linecap="round" fill="none"><path d="M72 152 l-6 20 M100 152 l-6 20 M128 152 l-6 20" stroke="#38bdf8"/></g>' +
        '<g stroke="none" fill="#fff"><circle cx="76" cy="106" r="30"/><circle cx="124" cy="106" r="32"/><circle cx="100" cy="84" r="32"/><rect x="50" y="106" width="100" height="32" rx="16"/></g>');
    }
    if (o.kind === 'rainbow') {
      return svg('<path d="M24 150 a76 76 0 0 1 152 0" fill="none" stroke="#ef4444" stroke-width="14"/><path d="M38 150 a62 62 0 0 1 124 0" fill="none" stroke="#f59e0b" stroke-width="14"/><path d="M52 150 a48 48 0 0 1 96 0" fill="none" stroke="#22c55e" stroke-width="14"/><path d="M66 150 a34 34 0 0 1 68 0" fill="none" stroke="#3b82f6" stroke-width="14"/>');
    }
    if (o.kind === 'snow') {
      return svg('<g stroke="#38bdf8" stroke-width="7" stroke-linecap="round"><path d="M100 34 v132 M44 66 l112 68 M156 66 L44 134"/><path d="M100 58 l-14 -12 M100 58 l14 -12 M100 142 l-14 12 M100 142 l14 12"/></g>');
    }
    if (o.kind === 'rain') {
      return svg(st('<path d="M40 96 a34 34 0 0 1 34 -34 q8 -22 34 -22 q28 0 32 26 q26 2 26 30 q0 22 -24 22 h-78 q-24 0 -24 -22 z" fill="#cbd5e1"/>') +
        '<path d="M62 136 l-10 34 M96 136 l-10 34 M130 136 l-10 34" stroke="#3b82f6" stroke-width="7"/>');
    }
    /* شمس */
    return svg('<g stroke="#ff9f1c" stroke-width="8" stroke-linecap="round"><path d="M100 20 v22 M100 158 v22 M20 100 h22 M158 100 h22 M43 43 l16 16 M141 141 l16 16 M157 43 l-16 16 M59 141 l-16 16"/></g>' +
      st('<circle cx="100" cy="100" r="44" fill="#ffd84d"/>') +
      '<circle cx="84" cy="92" r="5" fill="' + OL + '"/><circle cx="116" cy="92" r="5" fill="' + OL + '"/>' +
      '<path d="M82 112 q18 16 36 0" fill="none" stroke="' + OL + '" stroke-width="5" stroke-linecap="round"/>');
  };


  /* ===== طبقة الجودة: تدرجات + ظل ناعم + خلفية مشهد + لمعة ===== */
  var GID = 0;
  function hexToRgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function shade(hex, amt) {
    var c = hexToRgb(hex).map(function (v) {
      var x = amt > 0 ? v + (255 - v) * amt : v * (1 + amt);
      return Math.max(0, Math.min(255, Math.round(x)));
    });
    return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  }
  window.IMLA_PREMIUM = function (svgStr, opts) {
    opts = opts || {};
    if (!svgStr || svgStr.indexOf('<svg') !== 0) return svgStr;
    var id = 'px' + (++GID);
    var seen = {};
    var body = svgStr.slice(svgStr.indexOf('>') + 1, svgStr.lastIndexOf('</svg>'));
    body = body.replace(/fill="(#[0-9a-fA-F]{3,6})"/g, function (m, hex) {
      seen[hex.replace('#', '')] = hex;
      return 'fill="url(#' + id + '-f' + hex.replace('#', '') + ')"';
    });
    var grads = Object.keys(seen).map(function (k) {
      var hex = seen[k];
      return '<linearGradient id="' + id + '-f' + k + '" x1="0.1" y1="0" x2="0.35" y2="1">' +
        '<stop offset="0" stop-color="' + shade(hex, 0.3) + '"/>' +
        '<stop offset="0.5" stop-color="' + hex + '"/>' +
        '<stop offset="1" stop-color="' + shade(hex, -0.2) + '"/>' +
        '</linearGradient>';
    }).join('');
    var defs = '<defs>' + grads +
      '<linearGradient id="' + id + '-sky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#ffffff"/><stop offset="0.62" stop-color="#f2f9ff"/>' +
      '<stop offset="1" stop-color="#dcecff"/></linearGradient>' +
      '<radialGradient id="' + id + '-shd" cx="0.5" cy="0.5" r="0.5">' +
      '<stop offset="0" stop-color="#0a1f55" stop-opacity="0.34"/>' +
      '<stop offset="0.65" stop-color="#0a1f55" stop-opacity="0.12"/>' +
      '<stop offset="1" stop-color="#0a1f55" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + id + '-glo" cx="0.35" cy="0.3" r="0.7">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity="0.38"/>' +
      '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    var scene = '<rect x="0" y="0" width="200" height="200" fill="url(#' + id + '-sky)"/>' +
      '<ellipse cx="100" cy="178" rx="62" ry="11" fill="url(#' + id + '-shd)"/>' +
      '<ellipse cx="74" cy="48" rx="66" ry="42" fill="url(#' + id + '-glo)" opacity="0.55"/>';
    var open = svgStr.slice(0, svgStr.indexOf('>') + 1);
    return open + defs + scene + body + '</svg>';
  };


  /* ---------- مدرسة وأدوات ---------- */
  REG.school = function (o) {
    var k = o.kind || 'book', c = o.c || '#3b82f6', parts = '';
    if (k === 'book' || k === 'notebook') {
      parts = '<path d="M100 62 q-30 -16 -60 -10 v88 q30 -6 60 10 q30 -16 60 -10 v-88 q-30 -6 -60 10 z" fill="' + (k === 'notebook' ? '#fef3c7' : '#ffffff') + '"/>' +
        '<path d="M100 62 v88"/>' +
        '<path d="M58 78 q18 -2 30 6 M58 98 q18 -2 30 6 M58 118 q18 -2 30 6 M142 78 q-18 -2 -30 6 M142 98 q-18 -2 -30 6 M142 118 q-18 -2 -30 6" stroke="#94a3b8" stroke-width="4"/>';
      if (k === 'notebook') parts += '<g fill="#94a3b8" stroke="' + OL + '" stroke-width="3"><circle cx="42" cy="70" r="6"/><circle cx="42" cy="90" r="6"/><circle cx="42" cy="110" r="6"/><circle cx="42" cy="130" r="6"/></g>';
    } else if (k === 'pen') {
      parts = '<g transform="rotate(-38 100 100)"><rect x="88" y="34" width="24" height="22" rx="8" fill="#38bdf8"/><rect x="88" y="56" width="24" height="74" fill="#0ea5e9"/><path d="M88 130 h24 l-12 34 z" fill="#e0f2fe"/><path d="M95 152 h10 l-5 12 z" fill="' + OL + '" stroke="none"/></g>';
    } else if (k === 'pencil') {
      parts = '<g transform="rotate(-38 100 100)"><rect x="86" y="34" width="28" height="22" rx="6" fill="#f472b6"/><rect x="86" y="56" width="28" height="80" fill="#ffd84d"/><path d="M86 136 h28 l-14 34 z" fill="#fde68a"/><path d="M95 158 h10 l-5 12 z" fill="' + OL + '" stroke="none"/><path d="M86 70 h28 M86 130 h28" stroke-width="4"/></g>';
    } else if (k === 'ruler') {
      parts = '<g transform="rotate(-18 100 100)"><rect x="24" y="84" width="152" height="34" rx="6" fill="#fde68a"/><path d="M40 84 v14 M56 84 v22 M72 84 v14 M88 84 v22 M104 84 v14 M120 84 v22 M136 84 v14 M152 84 v22" stroke-width="4"/></g>';
    } else if (k === 'scissors') {
      parts = '<path d="M52 40 L124 126" stroke="#94a3b8" stroke-width="14"/><path d="M148 40 L76 126" stroke="#94a3b8" stroke-width="14"/><circle cx="60" cy="146" r="20" fill="#ef4444"/><circle cx="140" cy="146" r="20" fill="#ef4444"/><circle cx="100" cy="100" r="8" fill="#64748b"/>';
    } else if (k === 'bag') {
      parts = '<path d="M78 78 v-14 a22 22 0 0 1 44 0 v14" stroke-width="7"/>' +
        '<rect x="44" y="76" width="112" height="94" rx="18" fill="' + c + '"/>' +
        '<rect x="44" y="76" width="112" height="34" rx="18" fill="#2563eb"/>' +
        '<rect x="80" y="112" width="40" height="30" rx="8" fill="#1e40af"/><path d="M80 112 v-8 h40 v8" stroke-width="4"/>';
    } else if (k === 'board') {
      parts = '<rect x="26" y="44" width="148" height="104" rx="10" fill="#166534"/>' +
        '<rect x="26" y="44" width="148" height="104" rx="10" fill="none" stroke="#a16207" stroke-width="9"/>' +
        '<path d="M56 78 h70 M56 100 h50 M56 122 h60" stroke="#f8fafc" stroke-width="6"/>' +
        '<rect x="84" y="148" width="32" height="10" fill="#a16207"/>';
    } else if (k === 'eraser') {
      parts = '<rect x="46" y="80" width="108" height="52" rx="10" fill="#f472b6" transform="rotate(-12 100 106)"/>' +
        '<rect x="46" y="80" width="108" height="24" rx="10" fill="#e0f2fe" transform="rotate(-12 100 106)"/>';
    } else if (k === 'sharpener') {
      parts = '<rect x="58" y="70" width="84" height="64" rx="10" fill="#a78bfa"/><circle cx="100" cy="102" r="18" fill="#f8fafc"/><circle cx="100" cy="102" r="8" fill="#64748b"/><path d="M58 86 h84" stroke-width="4"/>';
    } else if (k === 'calculator') {
      parts = '<rect x="54" y="42" width="92" height="120" rx="12" fill="#64748b"/><rect x="64" y="52" width="72" height="28" rx="5" fill="#a7f3d0"/>' +
        '<g fill="#e2e8f0" stroke="' + OL + '" stroke-width="3"><rect x="66" y="90" width="18" height="16" rx="4"/><rect x="91" y="90" width="18" height="16" rx="4"/><rect x="116" y="90" width="18" height="16" rx="4"/><rect x="66" y="114" width="18" height="16" rx="4"/><rect x="91" y="114" width="18" height="16" rx="4"/><rect x="116" y="114" width="18" height="16" rx="4"/><rect x="66" y="138" width="43" height="14" rx="4"/><rect x="116" y="138" width="18" height="14" rx="4"/></g>';
    } else if (k === 'globe') {
      parts = '<circle cx="100" cy="92" r="54" fill="#38bdf8"/><path d="M100 38 v108 M46 92 h108" stroke-width="4"/><path d="M64 62 q36 20 72 0 M64 122 q36 -20 72 0" stroke-width="4"/><path d="M76 148 h48 l-8 16 h-32 z" fill="#a16207"/><rect x="62" y="164" width="76" height="10" rx="5" fill="#a16207"/>';
    } else if (k === 'flag') {
      parts = '<path d="M62 34 v132" stroke="#8b5a2b" stroke-width="9"/><path d="M66 40 q34 -12 60 6 v52 q-28 -18 -60 -6 z" fill="#16a34a"/><path d="M66 40 q34 -12 60 6 v52 q-28 -18 -60 -6 z" fill="none"/><path d="M78 60 h34 M78 78 h28" stroke="#fff" stroke-width="4"/>';
    } else if (k === 'bell') {
      parts = '<path d="M100 40 q34 0 34 44 v34 h-68 v-34 q0 -44 34 -44 z" fill="#fbbf24"/><rect x="58" y="118" width="84" height="12" rx="6" fill="#d97706"/><circle cx="100" cy="140" r="10" fill="#d97706"/><path d="M100 40 v-12" stroke-width="6"/>';
    } else if (k === 'chalk') {
      parts = '<rect x="52" y="84" width="96" height="30" rx="12" fill="#f8fafc" transform="rotate(-14 100 100)"/><path d="M60 150 q20 -12 40 0 t40 0" stroke="#f8fafc" stroke-width="7" fill="none"/>';
    } else if (k === 'glue') {
      parts = '<path d="M74 70 h52 v82 q0 10 -10 10 h-32 q-10 0 -10 -10 z" fill="#f8fafc"/><rect x="82" y="46" width="36" height="26" rx="6" fill="#f97316"/><path d="M100 46 v-14" stroke-width="6"/><rect x="74" y="96" width="52" height="24" fill="#38bdf8" stroke="none"/>';
    } else if (k === 'map') {
      parts = '<path d="M40 60 l40 -14 40 14 40 -14 v94 l-40 14 -40 -14 -40 14 z" fill="#dbeafe"/><path d="M80 46 v94 M120 60 v94" stroke-width="4"/><path d="M56 92 q22 -10 40 6 t40 4" stroke="#ef4444" stroke-width="5" fill="none"/>';
    } else { /* desk */
      parts = '<rect x="22" y="86" width="156" height="18" rx="6" fill="#b45309"/><rect x="38" y="104" width="16" height="66" rx="5" fill="#8b5a2b"/><rect x="146" y="104" width="16" height="66" rx="5" fill="#8b5a2b"/><rect x="60" y="104" width="80" height="34" rx="5" fill="#a16207"/><circle cx="100" cy="121" r="6" fill="#ffd84d"/>';
    }
    return svg(st(parts));
  };

  /* ---------- البيت ---------- */
  REG.home = function (o) {
    var k = o.kind || 'door', c = o.c || '#b45309', parts = '';
    switch (k) {
      case 'window':
        parts = '<rect x="34" y="38" width="132" height="120" rx="8" fill="#bae6fd"/><circle cx="72" cy="72" r="18" fill="#ffd84d"/><rect x="34" y="38" width="132" height="120" rx="8" fill="none"/><path d="M100 38 v120 M34 98 h132" stroke-width="8"/><path d="M24 160 h152" stroke-width="10" stroke="#8b5a2b"/>'; break;
      case 'bed':
        parts = '<rect x="28" y="86" width="20" height="76" rx="6" fill="#8b5a2b"/><rect x="150" y="104" width="20" height="58" rx="6" fill="#8b5a2b"/><rect x="30" y="104" width="140" height="26" rx="10" fill="#f8fafc"/><rect x="30" y="90" width="60" height="22" rx="10" fill="#fff"/><rect x="120" y="94" width="50" height="34" rx="10" fill="#f472b6"/><path d="M30 132 h140" stroke-width="4"/>'; break;
      case 'sofa':
        parts = '<rect x="30" y="96" width="140" height="46" rx="12" fill="' + c + '"/><rect x="38" y="72" width="124" height="30" rx="12" fill="#a16207"/><rect x="24" y="102" width="18" height="40" rx="8" fill="#8b5a2b"/><rect x="158" y="102" width="18" height="40" rx="8" fill="#8b5a2b"/><path d="M92 96 v46" stroke-width="4"/>'; break;
      case 'chair':
        parts = '<rect x="62" y="34" width="76" height="80" rx="12" fill="' + c + '"/><path d="M84 48 v52 M100 48 v52 M116 48 v52" stroke-width="4" stroke="#d97706"/><rect x="52" y="112" width="96" height="18" rx="8" fill="#d97706"/><rect x="60" y="130" width="14" height="42" rx="5" fill="#8b5a2b"/><rect x="126" y="130" width="14" height="42" rx="5" fill="#8b5a2b"/>'; break;
      case 'table':
        parts = '<rect x="22" y="86" width="156" height="20" rx="8" fill="#b45309"/><rect x="38" y="106" width="16" height="64" rx="5" fill="#8b5a2b"/><rect x="146" y="106" width="16" height="64" rx="5" fill="#8b5a2b"/><rect x="66" y="106" width="12" height="56" rx="4" fill="#a16207"/><rect x="122" y="106" width="12" height="56" rx="4" fill="#a16207"/>'; break;
      case 'lamp':
        parts = '<path d="M100 40 a42 42 0 0 1 30 72 v12 h-60 v-12 A42 42 0 0 1 100 40 Z" fill="#fef08a"/><path d="M84 92 q16 -14 32 0" stroke-width="5"/><rect x="72" y="124" width="56" height="16" rx="5" fill="#94a3b8"/><rect x="80" y="140" width="40" height="14" rx="5" fill="#64748b"/><path d="M86 154 v10 h28 v-10" fill="#475569"/>'; break;
      case 'clock':
        parts = '<circle cx="100" cy="100" r="66" fill="#fff"/><circle cx="100" cy="100" r="54" fill="#f1f5f9" stroke-width="3"/><path d="M100 56 v10 M100 134 v10 M56 100 h10 M134 100 h10" stroke-width="6"/><path d="M100 100 V68" stroke-width="7"/><path d="M100 100 l26 16" stroke-width="6"/><circle cx="100" cy="100" r="7" fill="' + OL + '" stroke="none"/>'; break;
      case 'key':
        parts = '<circle cx="60" cy="100" r="30" fill="#ffd84d"/><circle cx="60" cy="100" r="13" fill="#fff"/><path d="M90 100 h74" stroke-width="16" stroke="#ffd84d"/><path d="M136 100 v26 M162 100 v20" stroke-width="12" stroke="#ffd84d"/>'; break;
      case 'mirror':
        parts = '<ellipse cx="100" cy="92" rx="52" ry="62" fill="#bae6fd"/><ellipse cx="100" cy="92" rx="52" ry="62" fill="none" stroke="#a16207" stroke-width="10"/><path d="M74 66 q-14 26 0 52" stroke="#fff" stroke-width="7" opacity=".7" fill="none"/><path d="M100 154 v16" stroke-width="8" stroke="#a16207"/><path d="M76 174 h48" stroke-width="8" stroke="#a16207"/>'; break;
      case 'carpet':
        parts = '<path d="M28 84 h144 l-14 76 h-116 z" fill="' + c + '"/><path d="M44 100 h112 M40 122 h120" stroke="#fde68a" stroke-width="5"/><path d="M28 84 h144" stroke-width="6"/>'; break;
      case 'bucket':
        parts = '<path d="M58 76 h84 l-10 84 q-2 10 -12 10 h-40 q-10 0 -12 -10 z" fill="#38bdf8"/><ellipse cx="100" cy="76" rx="42" ry="12" fill="#bae6fd"/><path d="M66 76 q34 -40 68 0" stroke-width="6" fill="none"/>'; break;
      case 'broom':
        parts = '<path d="M116 30 l14 14 -60 74 -16 -12 z" fill="#a16207"/><path d="M54 106 q26 -8 40 8 l-14 42 q-30 10 -46 -6 z" fill="#fcd34d"/><path d="M62 126 l-10 30 M78 130 l-8 28 M94 132 l-6 26" stroke-width="4"/>'; break;
      case 'jug':
        parts = '<path d="M58 88 q-10 58 12 76 q14 12 30 12 q16 0 30 -12 q22 -18 12 -76 z" fill="#38bdf8"/><path d="M62 94 L28 62 L44 50 L74 82 Z" fill="#0ea5e9"/><path d="M140 98 q28 10 22 36 q-4 18 -24 20" stroke-width="11" stroke="#0ea5e9"/><ellipse cx="100" cy="86" rx="42" ry="11" fill="#e0f2fe"/><circle cx="100" cy="70" r="10" fill="#ffd84d"/>'; break;
      case 'cup':
        parts = '<path d="M56 74 h80 l-8 74 q-2 14 -16 14 h-32 q-14 0 -16 -14 z" fill="#fff"/><path d="M56 74 h80" stroke-width="6"/><path d="M136 92 q26 4 22 28 q-4 20 -24 20" stroke-width="10" fill="none"/><ellipse cx="96" cy="96" rx="34" ry="9" fill="#f1f5f9"/>'; break;
      case 'plate':
        parts = '<circle cx="100" cy="108" r="66" fill="#fff"/><circle cx="100" cy="108" r="48" fill="#f1f5f9" stroke-width="3"/><circle cx="100" cy="108" r="30" fill="#e2e8f0" stroke-width="3"/>'; break;
      case 'spoon':
        parts = '<ellipse cx="100" cy="62" rx="26" ry="34" fill="#cbd5e1"/><path d="M100 96 v76" stroke-width="14" stroke="#cbd5e1"/><path d="M100 96 v76" stroke-width="0"/>'; break;
      case 'fork':
        parts = '<path d="M84 34 v40 M100 34 v40 M116 34 v40" stroke-width="9" stroke="#cbd5e1"/><path d="M84 74 q16 16 32 0" stroke-width="9" stroke="#cbd5e1" fill="none"/><path d="M100 84 v88" stroke-width="12" stroke="#cbd5e1"/>'; break;
      case 'knife':
        parts = '<path d="M96 30 q22 40 18 78 h-18 z" fill="#cbd5e1"/><path d="M96 108 v64" stroke-width="14" stroke="#94a3b8"/>'; break;
      case 'fridge':
        parts = '<rect x="58" y="30" width="84" height="140" rx="12" fill="#e2e8f0"/><path d="M58 92 h84" stroke-width="6"/><path d="M122 52 v22 M122 108 v22" stroke-width="6"/>'; break;
      case 'fan':
        parts = '<circle cx="100" cy="100" r="60" fill="none" stroke="#94a3b8" stroke-width="8"/><g fill="#bae6fd"><ellipse cx="100" cy="66" rx="18" ry="28"/><ellipse cx="130" cy="116" rx="28" ry="18"/><ellipse cx="70" cy="116" rx="28" ry="18"/></g><circle cx="100" cy="100" r="12" fill="#64748b"/><path d="M100 160 v14 h30" stroke-width="7" fill="none"/>'; break;
      case 'tv':
        parts = '<rect x="30" y="48" width="140" height="96" rx="12" fill="#1e293b"/><rect x="42" y="60" width="116" height="72" rx="6" fill="#38bdf8"/><path d="M84 48 l-16 -22 M116 48 l16 -22" stroke-width="5"/><rect x="86" y="144" width="28" height="14" fill="#64748b"/><rect x="64" y="158" width="72" height="12" rx="6" fill="#475569"/>'; break;
      case 'phone':
        parts = '<rect x="66" y="26" width="68" height="148" rx="14" fill="#1e293b"/><rect x="74" y="42" width="52" height="108" rx="6" fill="#7dd3fc"/><circle cx="100" cy="160" r="7" fill="#94a3b8"/>'; break;
      case 'pillow':
        parts = '<path d="M40 66 q60 -16 120 0 q16 60 0 68 q-60 16 -120 0 q-16 -60 0 -68 z" fill="#fff"/><path d="M58 84 q42 -10 84 0" stroke-width="4" stroke="#cbd5e1"/>'; break;
      default: /* باب */
        parts = '<rect x="48" y="30" width="104" height="146" rx="8" fill="#f6e3c4"/><rect x="62" y="44" width="76" height="132" rx="6" fill="' + c + '"/><rect x="74" y="58" width="52" height="46" rx="4" fill="#a16a35"/><rect x="74" y="116" width="52" height="46" rx="4" fill="#a16a35"/><circle cx="122" cy="112" r="6" fill="#ffd84d"/>';
    }
    return svg(st(parts));
  };

  /* ---------- طعام ---------- */
  REG.food = function (o) {
    var k = o.kind || 'bread', parts = '';
    switch (k) {
      case 'milk':
        parts = '<path d="M70 40 h60 l-6 128 q-1 8 -10 8 h-28 q-9 0 -10 -8 z" fill="#e0f2fe"/><path d="M72 92 h56 l-4 76 q-1 8 -10 8 h-28 q-9 0 -10 -8 z" fill="#fff"/><path d="M70 40 h60" stroke-width="7"/><ellipse cx="100" cy="92" rx="28" ry="7" fill="#f8fafc"/>'; break;
      case 'egg':
        parts = '<path d="M100 34 q40 0 40 60 q0 56 -40 56 q-40 0 -40 -56 q0 -60 40 -60 z" fill="#fffbeb"/><path d="M76 76 q-6 24 4 40" stroke="#fde68a" stroke-width="6" fill="none"/>'; break;
      case 'cheese':
        parts = '<path d="M34 132 L120 66 L166 96 L166 138 q0 10 -10 10 H44 q-10 0 -10 -10 z" fill="#fcd34d"/><path d="M34 132 L120 66 L120 100 L34 148 z" fill="#fde68a"/><g fill="#f59e0b" stroke="none"><circle cx="132" cy="112" r="8"/><circle cx="150" cy="128" r="6"/><circle cx="116" cy="132" r="6"/></g>'; break;
      case 'butter':
        parts = '<path d="M40 108 h100 v40 h-100 z" fill="#fde68a"/><path d="M40 108 l24 -22 h100 l-24 22 z" fill="#fef3c7"/><path d="M140 108 l24 -22 v40 l-24 22 z" fill="#fcd34d"/>'; break;
      case 'honey':
        parts = '<rect x="54" y="70" width="92" height="102" rx="18" fill="#f59e0b"/><rect x="62" y="52" width="76" height="22" rx="8" fill="#b45309"/><rect x="76" y="98" width="48" height="42" rx="8" fill="#fffbeb"/><path d="M88 112 h24 M88 126 h24" stroke-width="4" stroke="#b45309"/>'; break;
      case 'rice':
        parts = '<path d="M32 100 q68 40 136 0 l-12 46 q-56 30 -112 0 z" fill="#fff"/><path d="M32 100 q68 -40 136 0" fill="#f8fafc"/><path d="M40 96 q60 -30 120 0" stroke-width="4"/><path d="M74 74 q8 -18 26 -18 q18 0 26 18 z" fill="#fef3c7"/>'; break;
      case 'cake':
        parts = '<path d="M40 84 h120 v70 q0 10 -10 10 H50 q-10 0 -10 -10 z" fill="#fcd34d"/><path d="M40 84 q60 -18 120 0 v18 q-60 -14 -120 0 z" fill="#f472b6"/><circle cx="100" cy="52" r="10" fill="#ef4444"/><path d="M100 62 v14" stroke-width="5"/>'; break;
      case 'juice':
        parts = '<path d="M62 60 h76 l-8 100 q-2 12 -14 12 h-32 q-12 0 -14 -12 z" fill="#fdba74"/><path d="M66 84 h68 l-6 76 q-2 8 -10 8 h-36 q-8 0 -10 -8 z" fill="#fb923c"/><path d="M120 44 l-16 30" stroke="#ef4444" stroke-width="7"/>'; break;
      case 'tea':
        parts = '<path d="M56 88 h80 l-8 62 q-2 12 -14 12 h-36 q-12 0 -14 -12 z" fill="#fff"/><path d="M56 88 h80" stroke-width="6"/><path d="M136 104 q22 4 18 24 q-4 16 -20 16" stroke-width="9" fill="none"/><path d="M84 66 q-8 -14 4 -22 M108 66 q-8 -14 4 -22" stroke="#94a3b8" stroke-width="5" fill="none"/>'; break;
      case 'water':
        parts = '<path d="M70 60 h60 l-6 100 q-2 12 -14 12 h-20 q-12 0 -14 -12 z" fill="#bae6fd"/><path d="M74 92 h52 l-5 68 q-1 8 -10 8 h-22 q-9 0 -10 -8 z" fill="#38bdf8"/>'; break;
      case 'dates':
        parts = '<ellipse cx="100" cy="140" rx="66" ry="16" fill="#e2e8f0"/><g fill="#7c2d12"><ellipse cx="78" cy="112" rx="16" ry="22"/><ellipse cx="110" cy="106" rx="16" ry="22"/><ellipse cx="132" cy="122" rx="15" ry="20"/><ellipse cx="92" cy="130" rx="15" ry="20"/></g>'; break;
      case 'olives':
        parts = '<path d="M40 96 q60 34 120 0 l-12 40 q-48 24 -96 0 z" fill="#e2e8f0"/><g fill="#65a30d"><ellipse cx="76" cy="104" rx="14" ry="16"/><ellipse cx="104" cy="98" rx="14" ry="16"/><ellipse cx="130" cy="108" rx="14" ry="16"/></g>'; break;
      case 'meat':
        parts = '<path d="M56 96 q0 -34 34 -34 q30 0 34 26 q28 0 28 26 q0 30 -34 30 q-14 20 -34 10 q-28 -12 -28 -58 z" fill="#b91c1c"/><path d="M76 92 q14 -10 28 0 q10 8 4 18" stroke="#fca5a5" stroke-width="6" fill="none"/>'; break;
      case 'soup':
        parts = '<path d="M34 96 q66 34 132 0 l-10 44 q-56 30 -112 0 z" fill="#fff"/><path d="M40 96 q60 -28 120 0" fill="#fbbf24"/><path d="M120 58 l-22 34" stroke="#94a3b8" stroke-width="7"/><ellipse cx="96" cy="92" rx="18" ry="6" fill="#fb923c"/>'; break;
      case 'salad':
        parts = '<path d="M36 104 q64 34 128 0 l-10 40 q-54 28 -108 0 z" fill="#fff"/><g><circle cx="74" cy="94" r="14" fill="#22c55e"/><circle cx="102" cy="86" r="15" fill="#ef4444"/><circle cx="128" cy="96" r="13" fill="#22c55e"/></g>'; break;
      case 'biscuit':
        parts = '<circle cx="100" cy="106" r="58" fill="#d97706"/><g fill="#7c2d12" stroke="none"><circle cx="82" cy="88" r="6"/><circle cx="116" cy="94" r="6"/><circle cx="94" cy="118" r="6"/><circle cx="124" cy="126" r="6"/><circle cx="70" cy="120" r="5"/></g>'; break;
      case 'chocolate':
        parts = '<rect x="46" y="58" width="108" height="92" rx="8" fill="#7c2d12"/><path d="M46 88 h108 M46 118 h108 M82 58 v92 M118 58 v92" stroke="#451a03" stroke-width="5"/>'; break;
      case 'candy':
        parts = '<circle cx="100" cy="100" r="38" fill="#f472b6"/><path d="M64 86 l-30 -18 v64 l30 -18 z" fill="#f9a8d4"/><path d="M136 86 l30 -18 v64 l-30 -18 z" fill="#f9a8d4"/><path d="M84 88 q16 24 32 0" stroke="#fff" stroke-width="6" fill="none"/>'; break;
      case 'salt':
        parts = '<path d="M66 80 h68 v72 q0 12 -12 12 h-44 q-12 0 -12 -12 z" fill="#f8fafc"/><path d="M66 80 h68 l-6 -22 h-56 z" fill="#cbd5e1"/><g fill="#94a3b8" stroke="none"><circle cx="88" cy="76" r="3"/><circle cx="100" cy="72" r="3"/><circle cx="112" cy="76" r="3"/></g>'; break;
      case 'oil':
        parts = '<path d="M78 54 h44 v26 q18 12 18 40 q0 44 -40 44 q-40 0 -40 -44 q0 -28 18 -40 z" fill="#fde047"/><rect x="86" y="34" width="28" height="20" rx="5" fill="#a16207"/><rect x="74" y="106" width="52" height="26" rx="6" fill="#fffbeb"/>'; break;
      case 'nuts':
        parts = '<g fill="#d97706"><ellipse cx="82" cy="96" rx="20" ry="26" transform="rotate(-16 82 96)"/><ellipse cx="118" cy="92" rx="20" ry="26" transform="rotate(14 118 92)"/><ellipse cx="100" cy="132" rx="20" ry="26" transform="rotate(-6 100 132)"/></g>'; break;
      default: /* خبز */
        parts = '<path d="M40 122 q-6 -50 60 -54 q66 4 60 54 v30 q0 14 -14 14 h-92 q-14 0 -14 -14 z" fill="#d97706"/><path d="M72 96 q10 10 4 22 M100 92 q10 10 4 22 M128 96 q10 10 4 22" stroke="#fde68a" stroke-width="6"/>';
    }
    return svg(st(parts));
  };

  /* ---------- ملابس ---------- */
  REG.cloth = function (o) {
    var k = o.kind || 'shirt', c = o.c || '#3b82f6', parts = '';
    switch (k) {
      case 'trousers':
        parts = '<path d="M62 40 h76 v34 l-10 100 h-22 l-6 -68 -6 68 h-22 l-10 -100 z" fill="' + c + '"/><path d="M62 40 h76 v14 h-76 z" fill="#1e40af"/><path d="M100 54 v68" stroke-width="4"/>'; break;
      case 'dress':
        parts = '<path d="M76 34 h48 l-6 30 26 84 q-44 18 -88 0 l26 -84 z" fill="' + c + '"/><path d="M86 34 q14 14 28 0" stroke-width="4"/><path d="M70 110 h60" stroke-width="4" stroke="#fff" opacity=".6"/>'; break;
      case 'shoe':
        parts = '<path d="M34 128 q0 -30 26 -30 q18 0 26 14 q10 16 34 20 q30 4 30 22 v10 H34 z" fill="' + c + '"/><path d="M34 148 h116" stroke-width="6"/><path d="M60 116 q10 6 22 6" stroke-width="4"/>'; break;
      case 'sock':
        parts = '<path d="M74 34 h44 v70 q0 26 -26 40 q-30 14 -44 -8 q-12 -18 6 -30 q20 -12 20 -32 z" fill="' + c + '"/><path d="M74 34 h44 v16 h-44 z" fill="#fff"/>'; break;
      case 'hat':
        parts = '<path d="M62 104 q0 -60 38 -60 q38 0 38 60 z" fill="' + c + '"/><ellipse cx="100" cy="108" rx="66" ry="14" fill="' + c + '"/><path d="M62 88 h76" stroke-width="4" stroke="#fff" opacity=".6"/>'; break;
      case 'scarf':
        parts = '<path d="M56 60 q44 -18 88 0 v30 q-44 18 -88 0 z" fill="' + c + '"/><path d="M112 86 l16 76 h-24 l-8 -70 z" fill="' + c + '"/><path d="M64 74 q36 -12 72 0" stroke-width="4" stroke="#fff" opacity=".55"/>'; break;
      case 'glove':
        parts = '<path d="M66 92 v-30 q0 -10 10 -10 q10 0 10 10 v20 M86 82 v-40 q0 -10 10 -10 q10 0 10 10 v40 M106 82 v-30 q0 -10 10 -10 q10 0 10 10 v50 q0 40 -30 48 q-30 8 -40 -24 q-6 -20 0 -34 z" fill="' + c + '"/>'; break;
      case 'coat':
        parts = '<path d="M62 46 h76 l14 110 h-40 l-12 -50 -12 50 H48 z" fill="' + c + '"/><path d="M100 46 v110" stroke-width="4"/><circle cx="92" cy="86" r="4" fill="#ffd84d"/><circle cx="92" cy="112" r="4" fill="#ffd84d"/>'; break;
      case 'belt':
        parts = '<rect x="30" y="86" width="140" height="26" rx="6" fill="#7c2d12"/><rect x="86" y="80" width="34" height="38" rx="6" fill="#fbbf24"/><rect x="96" y="90" width="14" height="18" rx="3" fill="#7c2d12"/>'; break;
      case 'tie':
        parts = '<path d="M84 34 h32 l-8 24 16 74 -20 28 -20 -28 16 -74 z" fill="' + c + '"/><path d="M84 34 h32 l-4 12 h-24 z" fill="#1e40af"/>'; break;
      case 'glasses':
        parts = '<circle cx="68" cy="100" r="26" fill="#bae6fd"/><circle cx="132" cy="100" r="26" fill="#bae6fd"/><path d="M94 100 h12" stroke-width="7"/><path d="M42 92 l-14 -10 M158 92 l14 -10" stroke-width="6"/>'; break;
      case 'watch':
        parts = '<rect x="78" y="24" width="44" height="152" rx="14" fill="#1e293b"/><circle cx="100" cy="100" r="38" fill="#e2e8f0"/><path d="M100 100 V78 M100 100 l16 12" stroke-width="5"/><circle cx="100" cy="100" r="5" fill="' + OL + '" stroke="none"/>'; break;
      case 'ring':
        parts = '<circle cx="100" cy="122" r="44" fill="none" stroke="#fbbf24" stroke-width="16"/><path d="M100 44 l22 24 -22 26 -22 -26 z" fill="#bae6fd"/>'; break;
      default: /* قميص */
        parts = '<path d="M74 44 l26 12 26 -12 30 20 -14 26 -14 -8 v66 H72 V82 l-14 8 -14 -26 z" fill="' + c + '"/><path d="M88 44 q12 16 24 0" stroke-width="4"/>';
    }
    return svg(st(parts));
  };

  /* ---------- مواصلات ---------- */
  REG.vehicle = function (o) {
    var k = o.kind || 'car', c = o.c || '#ef4444', parts = '';
    switch (k) {
      case 'bus':
        parts = '<rect x="28" y="52" width="144" height="90" rx="12" fill="' + c + '"/><g fill="#bae6fd" stroke="' + OL + '" stroke-width="4"><rect x="40" y="64" width="34" height="26" rx="4"/><rect x="82" y="64" width="34" height="26" rx="4"/><rect x="124" y="64" width="34" height="26" rx="4"/></g><path d="M28 108 h144" stroke-width="4"/><circle cx="66" cy="148" r="16" fill="#1f2937"/><circle cx="134" cy="148" r="16" fill="#1f2937"/>'; break;
      case 'bike':
        parts = '<circle cx="58" cy="130" r="34" fill="none" stroke="#1f2937" stroke-width="8"/><circle cx="142" cy="130" r="34" fill="none" stroke="#1f2937" stroke-width="8"/><path d="M58 130 l30 -50 h34 l20 50 M88 80 h34 M100 80 l-12 50" stroke="' + c + '" stroke-width="8" fill="none"/><path d="M84 66 h20" stroke-width="8" stroke="#1f2937"/>'; break;
      case 'plane':
        parts = '<path d="M28 110 q60 -18 120 -22 q30 -2 30 10 q0 10 -26 14 l-40 6 -18 32 -14 -2 6 -30 -40 6 z" fill="' + c + '"/><path d="M96 88 l10 -34 12 2 -2 32" fill="#1e40af"/><path d="M60 128 l-6 26 10 2 10 -26" fill="#1e40af"/>'; break;
      case 'ship':
        parts = '<path d="M28 122 h144 l-18 40 h-108 z" fill="' + c + '"/><rect x="64" y="96" width="72" height="26" fill="#e2e8f0"/><path d="M100 40 v56" stroke-width="7"/><path d="M106 46 l40 46 h-40 z" fill="#fff"/><path d="M94 58 l-30 34 h30 z" fill="#fca5a5"/>'; break;
      case 'boat':
        parts = '<path d="M40 118 q60 30 120 0 l-14 34 h-92 z" fill="' + c + '"/><path d="M100 46 v72" stroke-width="6"/><path d="M106 52 l44 60 h-44 z" fill="#fff"/>'; break;
      case 'train':
        parts = '<rect x="46" y="52" width="88" height="76" rx="10" fill="' + c + '"/><rect x="134" y="72" width="40" height="56" rx="8" fill="#1e40af"/><rect x="58" y="64" width="30" height="24" rx="4" fill="#bae6fd"/><rect x="96" y="64" width="26" height="24" rx="4" fill="#bae6fd"/><path d="M46 100 h88" stroke-width="4"/><circle cx="72" cy="140" r="14" fill="#1f2937"/><circle cx="118" cy="140" r="14" fill="#1f2937"/><circle cx="154" cy="140" r="12" fill="#1f2937"/>'; break;
      case 'rocket':
        parts = '<path d="M100 26 q30 40 30 84 v24 h-60 v-24 q0 -44 30 -84 z" fill="#e2e8f0"/><path d="M70 110 q-22 14 -22 44 q22 -6 22 -6 z" fill="' + c + '"/><path d="M130 110 q22 14 22 44 q-22 -6 -22 -6 z" fill="' + c + '"/><circle cx="100" cy="76" r="14" fill="#38bdf8"/><path d="M86 140 q14 34 28 0 q-6 24 -14 30 q-8 -6 -14 -30 z" fill="#fb923c"/>'; break;
      case 'truck':
        parts = '<rect x="24" y="64" width="92" height="70" rx="6" fill="' + c + '"/><path d="M116 84 h34 l22 30 v20 h-56 z" fill="#1e40af"/><rect x="124" y="92" width="24" height="18" rx="3" fill="#bae6fd"/><circle cx="58" cy="140" r="14" fill="#1f2937"/><circle cx="142" cy="140" r="14" fill="#1f2937"/>'; break;
      case 'ambulance':
        parts = '<rect x="24" y="60" width="100" height="74" rx="8" fill="#fff"/><path d="M124 82 h26 l22 28 v24 h-48 z" fill="#fff"/><path d="M60 82 v34 M43 99 h34" stroke="#ef4444" stroke-width="10"/><rect x="130" y="90" width="20" height="16" rx="3" fill="#bae6fd"/><circle cx="58" cy="142" r="14" fill="#1f2937"/><circle cx="146" cy="142" r="14" fill="#1f2937"/>'; break;
      case 'taxi':
        parts = '<path d="M40 118 q0 -22 20 -26 l10 -18 h60 l10 18 q20 4 20 26 v22 H40 z" fill="' + c + '"/><rect x="82" y="58" width="36" height="12" rx="4" fill="#ffd84d"/><circle cx="70" cy="142" r="14" fill="#1f2937"/><circle cx="130" cy="142" r="14" fill="#1f2937"/><path d="M74 100 h52" stroke="#bae6fd" stroke-width="8"/>'; break;
      case 'helicopter':
        parts = '<ellipse cx="104" cy="104" rx="46" ry="30" fill="' + c + '"/><path d="M146 100 l34 -6 v10 l-34 6 z" fill="' + c + '"/><path d="M44 62 h120" stroke-width="6"/><path d="M104 62 v14" stroke-width="6"/><path d="M78 134 h56" stroke-width="7"/><path d="M78 134 v14 M134 134 v14" stroke-width="7"/><circle cx="88" cy="100" r="12" fill="#bae6fd"/>'; break;
      default: /* سيارة */
        parts = '<path d="M34 120 q0 -22 22 -26 l12 -20 h64 l12 20 q22 4 22 26 v20 H34 z" fill="' + c + '"/><path d="M74 96 l8 -14 h36 l8 14 z" fill="#bae6fd"/><circle cx="66" cy="142" r="15" fill="#1f2937"/><circle cx="134" cy="142" r="15" fill="#1f2937"/><circle cx="66" cy="142" r="6" fill="#94a3b8"/><circle cx="134" cy="142" r="6" fill="#94a3b8"/>';
    }
    return svg(st(parts));
  };

  window.IMLA_ART = REG;
})();
