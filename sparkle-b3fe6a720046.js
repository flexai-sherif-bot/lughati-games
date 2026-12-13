// ===== لمسات جمالية عامة: توهج وظل متحرك + صوت لطيف لأي اختيار =====
(function () {
  'use strict';
  var LIGHT = window.matchMedia('(pointer: coarse)').matches &&
    ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4);
  if (LIGHT) document.documentElement.classList.add('spk-light');

  var CSS = ''
    + ':root{--spk-glow:rgba(255,216,77,.55);--spk-gold:#ffd84d;--spk-gold2:#ffb703}'
    /* حركة دخول ناعمة لكل صفحة */
    + 'html{scroll-behavior:smooth}'
    + 'body{animation:spkPageIn .45s ease-out both}'
    + '@keyframes spkPageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}'
    /* أساسيات اللمس */
    + 'a,button,[role="button"],.card,.tile,.btn,.lm-btn,.sh-fab,input[type="submit"],.sg-opt,.sg-btn,.sg-tab{'
    + '-webkit-tap-highlight-color:transparent;transition:transform .18s cubic-bezier(.2,.8,.3,1),box-shadow .3s ease,filter .22s ease}'
    + 'a:hover,button:hover,[role="button"]:hover,.card:hover,.tile:hover,.btn:hover,.lm-btn:hover,.sg-opt:hover{filter:brightness(1.06)}'
    + 'a:active,button:active,[role="button"]:active,.card:active,.tile:active,.btn:active,.sg-opt:active,.sg-btn:active{transform:scale(.975)}'
    + 'a:focus-visible,button:focus-visible,[role="button"]:focus-visible,.card:focus-visible,.sg-opt:focus-visible{outline:3px solid var(--spk-glow);outline-offset:3px}'
    /* هالة مضيئة حوالين الكروت */
    + '.card,.ncard,.nafscard{position:relative;isolation:isolate}'
    + '.card::before,.ncard::before{content:"";position:absolute;inset:-2px;border-radius:inherit;pointer-events:none;z-index:-1;'
    + 'background:radial-gradient(120% 80% at 50% 0%,rgba(255,216,77,.55),rgba(255,216,77,0) 62%);opacity:.35;'
    + 'animation:spkGlow 4.6s ease-in-out infinite alternate}'
    + '@keyframes spkGlow{from{opacity:.18;transform:translateY(2px) scale(.985)}to{opacity:.55;transform:translateY(-2px) scale(1.015)}}'
    /* دخول متتابع للكروت */
    + '.card,.ncard,.nafscard{animation:spkRise .55s cubic-bezier(.2,.8,.3,1) both}'
    + '.card:nth-child(2),.ncard:nth-child(2){animation-delay:.06s}'
    + '.card:nth-child(3),.ncard:nth-child(3){animation-delay:.12s}'
    + '.card:nth-child(4),.ncard:nth-child(4){animation-delay:.18s}'
    + '.card:nth-child(5),.ncard:nth-child(5){animation-delay:.24s}'
    + '.card:nth-child(6),.ncard:nth-child(6){animation-delay:.3s}'
    + '.card:nth-child(n+7){animation-delay:.36s}'
    + '@keyframes spkRise{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}'
    + '.card:hover,.ncard:hover,.nafscard:hover{transform:translateY(-4px) scale(1.012);'
    + 'box-shadow:0 18px 40px rgba(0,0,0,.5),0 0 0 2px rgba(255,216,77,.35),0 0 26px rgba(255,216,77,.22)}'
    /* لمعة تمر على الكارت عند الهوفر */
    + '.card::after,.ncard::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;'
    + 'background:linear-gradient(115deg,rgba(255,255,255,0) 35%,rgba(255,255,255,.22) 48%,rgba(255,255,255,0) 62%);'
    + 'transform:translateX(-120%);opacity:0}'
    + '.card:hover::after,.ncard:hover::after{animation:spkSheen .85s ease-out}'
    + '@keyframes spkSheen{0%{transform:translateX(-120%);opacity:0}30%{opacity:.9}100%{transform:translateX(120%);opacity:0}}'
    /* أزرار وأقراص */
    + '.chip,.card-meta,.badge{box-shadow:0 0 0 1px rgba(255,216,77,.25),0 6px 16px rgba(0,0,0,.3)}'
    + '.lm-btn,.btn,.sg-btn{box-shadow:0 8px 20px rgba(3,12,40,.45),inset 0 1px 0 rgba(255,255,255,.6)}'
    /* خيارات الأسئلة في الدرس */
    + '.sg-opt{border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.25);'
    + 'transition:transform .16s ease,box-shadow .28s ease,filter .2s ease}'
    + '.sg-opt:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(0,0,0,.45),0 0 0 2px rgba(255,255,255,.28)}'
    + '.sg-opt.right{animation:spkPop .5s ease-out;box-shadow:0 0 0 3px rgba(34,197,94,.55),0 0 28px rgba(34,197,94,.35)}'
    + '.sg-opt.wrong{animation:spkShake .42s ease-in-out}'
    + '@keyframes spkPop{0%{transform:scale(1)}45%{transform:scale(1.05)}100%{transform:scale(1)}}'
    + '@keyframes spkShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}'
    /* أقراص التابات ولوحة الأرقام */
    + '.sg-tab,.sg-tools .sg-btn{box-shadow:0 6px 16px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.5)}'
    + '.sg-tab:hover{transform:translateY(-1px)}'
    + '.spk-hit{animation:spkPulse .45s ease-out}'
    + '@keyframes spkPulse{0%{box-shadow:0 0 0 0 rgba(255,216,77,.55)}100%{box-shadow:0 0 0 16px rgba(255,216,77,0)}}'
    + '.card,.ncard,.nlink,.row{box-shadow:0 12px 25px rgba(2,9,36,.47),0 0 0 1px rgba(255,223,128,.23),0 0 17px rgba(255,191,63,.16),inset 0 1px 0 rgba(255,244,204,.33)}'
    + '.card::before,.ncard::before{opacity:.54}'
    + '.lm-btn,.sg-tab,.sg-btn,.sg-tile,.sg-opt{box-shadow:0 7px 16px rgba(2,10,34,.38),0 0 0 1px rgba(255,222,139,.21),inset 0 1px 0 rgba(255,248,224,.45)}'
    + '.hero,.about,.sg-qwrap{box-shadow:0 14px 34px rgba(2,8,32,.38),0 0 26px rgba(255,216,77,.18),inset 0 1px 0 rgba(255,246,201,.25)}'
    + '.spk-light{scroll-behavior:auto}'
    + '.sg-opt.sg-right{animation:spkPop .5s ease-out;box-shadow:0 0 0 3px rgba(34,197,94,.55),0 0 24px rgba(34,197,94,.32)}'
    + '.sg-opt.sg-wrong{animation:spkShake .42s ease-in-out;box-shadow:0 0 0 2px rgba(255,216,77,.5),0 0 18px rgba(255,216,77,.18)}'
    + '.card.spk-hit,.ncard.spk-hit{animation:none}'
    + '.card.spk-hit::after,.ncard.spk-hit::after{animation:spkSheen .55s ease-out}'
    + '.spk-light .card::before,.spk-light .ncard::before,.spk-light .lm-btn::after{animation-iteration-count:1;opacity:.48}'
    + '.spk-light .card,.spk-light .ncard{animation-delay:0s}';
  try {
    var st = document.createElement('style');
    st.id = 'spk-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  } catch (e) { }

  // Shared classroom scenes; the sign-in page retains its approved artwork.
  var currentScript = document.currentScript;
  var officialSlugs = ["g1-s1-u0-l1","nafs-g1-reading","nafs-g1-taste","nafs-g1-vocab","g1-s1-u0-l10","g1-s1-u0-l11","g1-s1-u0-l12","g1-s1-u0-l2","g1-s1-u0-l3","g1-s1-u0-l4","g1-s1-u0-l5","g1-s1-u0-l6","g1-s1-u0-l7","g1-s1-u0-l8","g1-s1-u0-l9","g1-s1-u1-l0","g1-s1-u1-l1","g1-s1-u1-l2","g1-s1-u1-l3","g1-s1-u1-l4","g1-s1-u1-l5","g1-s1-u1-l6","g1-s1-u1-madkhal","g1-s1-u1-taq1","g1-s1-u2-l1","g1-s1-u2-l2","g1-s1-u2-l3","g1-s1-u2-l4","g1-s1-u2-l5","g1-s1-u2-l6","g1-s1-u2-madkhal","g1-s1-u2-taq2","g1-s1-u3-l1","g1-s1-u3-l2","g1-s1-u3-l3","g1-s1-u3-l4","g1-s1-u3-l5","g1-s1-u3-l6","g1-s1-u3-madkhal","g1-s1-u3-taq3","g1-s2-u1-l1","g1-s2-u1-l2","g1-s2-u1-l3","g1-s2-u1-l4","g1-s2-u1-l5","g1-s2-u1-l6","g1-s2-u1-taqweem4","g1-s2-u4-l1","g1-s2-u4-l2","g1-s2-u4-l3","g1-s2-u4-l4","g1-s2-u4-l5","g1-s2-u4-l6","g1-s2-u4-madkhal","g1-s2-u4-nasheed","g1-s2-u4-taqweem4","g1-s2-u5-l1","g1-s2-u5-l2","g1-s2-u5-l3","g1-s2-u5-l4","g1-s2-u5-nasheed","g1-s2-u5-taqweem5","g1-s2-u6-l1","g1-s2-u6-l2","g1-s2-u6-l3","g1-s2-u6-l4","g1-s2-u6-nasheed","g1-s2-u6-taqweem6","g1-s2-u7-l1","g1-s2-u7-l2","g1-s2-u7-l3","g1-s2-u7-l4","g1-s2-u7-nasheed","g1-s2-u7-taqweem7","g1-s2-u8-l1","g1-s2-u8-l2","g1-s2-u8-l3","g1-s2-u8-l4","g1-s2-u8-nasheed","g1-s2-u8-taqweem8","g2-s1-murajaa","nafs-g2-reading","nafs-g2-taste","nafs-g2-vocab","g2-s1-qiraa","g2-s1-u1-istima","g2-s1-u1-l1","g2-s1-u1-l2","g2-s1-u1-tahdia","g2-s1-u1-taqweem1","g2-s1-u2-istima","g2-s1-u2-l1","g2-s1-u2-l2","g2-s1-u2-tahdia","g2-s1-u2-taq2","g2-s1-u3-asarati","g2-s1-u3-istima","g2-s1-u3-l1","g2-s1-u3-l2","g2-s1-u3-madkhal","g2-s1-u3-tahdia","g2-s1-u3-taq3","g2-s1-u4-istima","g2-s1-u4-l1","g2-s1-u4-l2","g2-s1-u4-madkhal","g2-s1-u4-tahdia","g2-s1-u4-taq4","g2-s2-u5-l0","g2-s2-u5-l1","g2-s2-u5-l2","g2-s2-u5-taqweem5","g2-s2-u6-l0","g2-s2-u6-l1","g2-s2-u6-l2","g2-s2-u6-taqweem6","g2-s2-u7-l0","g2-s2-u7-l1","g2-s2-u7-l2","g2-s2-u7-taqweem7","g2-s2-u7-taqweem7b","g2-s2-u8-ithrai","g2-s2-u8-l0","g2-s2-u8-l1","g2-s2-u8-l2","g2-s2-u8-mulhaq","g2-s2-u8-taqweem8","g3-s1-murajaa","nafs-g3-reading","nafs-g3-taste","nafs-g3-vocab","g3-s1-u1-l0","g3-s1-u1-l1","g3-s1-u1-l2","g3-s1-u1-l3","g3-s1-u1-l4","g3-s1-u2-l0","g3-s1-u2-l1","g3-s1-u2-l2","g3-s1-u2-l3","g3-s1-u2-l4","g3-s1-u3-l0","g3-s1-u3-l1","g3-s1-u3-l2","g3-s1-u3-l3","g3-s1-u3-l4","g3-s1-u4-l0","g3-s1-u4-l1","g3-s1-u4-l3","g3-s1-u4-satellites","g3-s2-murajaa","g3-s2-u5-ikhtibar5","g3-s2-u5-l0","g3-s2-u5-l1","g3-s2-u5-l2","g3-s2-u5-taqweem5","g3-s2-u6-ikhtibar6","g3-s2-u6-l0","g3-s2-u6-l1","g3-s2-u6-l2","g3-s2-u6-taqweem6","g3-s2-u7-ikhtibar7","g3-s2-u7-l0","g3-s2-u7-l1","g3-s2-u7-l2","g3-s2-u7-l3","g3-s2-u7-taqweem7","g3-s2-u8-ikhtibar8","g3-s2-u8-l0","g3-s2-u8-l1","g3-s2-u8-l2","g3-s2-u8-l3","g3-s2-u8-taqweem8","g4-s1-murajaa","nafs-g4-reading","nafs-g4-taste","nafs-g4-vocab","g4-s1-rasm","g4-s1-u1-l1","g4-s1-u1-l10","g4-s1-u1-l11","g4-s1-u1-l12","g4-s1-u1-l13","g4-s1-u1-l14","g4-s1-u1-l15","g4-s1-u1-l16","g4-s1-u1-l17","g4-s1-u1-l18","g4-s1-u1-l19","g4-s1-u1-l2","g4-s1-u1-l3","g4-s1-u1-l4","g4-s1-u1-l5","g4-s1-u1-l6","g4-s1-u1-l7","g4-s1-u1-l8","g4-s1-u1-l9","g4-s2-madkhal","g4-s2-murajaa","g4-s2-rasm","g4-s2-u1-l1","g4-s2-u1-l10","g4-s2-u1-l11","g4-s2-u1-l12","g4-s2-u1-l13","g4-s2-u1-l14","g4-s2-u1-l15","g4-s2-u1-l16","g4-s2-u1-l2","g4-s2-u1-l3","g4-s2-u1-l4","g4-s2-u1-l5","g4-s2-u1-l6","g4-s2-u1-l7","g4-s2-u1-l8","g4-s2-u1-l9","g4-s2-u1-mashru","g5-s1-madkhal","nafs-g5-reading","nafs-g5-taste","nafs-g5-vocab","g5-s1-tahdia","g5-s1-u1-khotwat","g5-s1-u1-l1","g5-s1-u1-l10","g5-s1-u1-l11","g5-s1-u1-l2","g5-s1-u1-l3","g5-s1-u1-l4","g5-s1-u1-l5","g5-s1-u1-l6","g5-s1-u1-l7","g5-s1-u1-l8","g5-s1-u1-l9","g5-s1-u1-layla","g5-s1-u1-maharat","g5-s1-u1-muwajjaha","g5-s1-u2-l1","g5-s1-u2-l10","g5-s1-u2-l11","g5-s1-u2-l12","g5-s1-u2-l13","g5-s1-u2-l14","g5-s1-u2-l15","g5-s1-u2-l16","g5-s1-u2-l2","g5-s1-u2-l3","g5-s1-u2-l4","g5-s1-u2-l5","g5-s1-u2-l6","g5-s1-u2-l7","g5-s1-u2-l8","g5-s1-u2-l9","g5-s1-u2-mashru","g5-s2-tawasul","g5-s2-u2-ikhtibar2","g5-s2-u2-ithrai","g5-s2-u2-l1","g5-s2-u2-l2","g5-s2-u2-l3","g5-s2-u2-l4","g5-s2-u2-madkhal","g5-s2-u2-qiraa","g5-s2-u2-qissa","g5-s2-u2-tahdia","g5-s2-u3-l1","g5-s2-u3-l2","g5-s2-u3-l3","g5-s2-u3-l4","g5-s2-u3-nasheed","g5-s2-u3-wasfi","g5-s2-wasf-tadrib","g6-s1-rasm","nafs-g6-reading","nafs-g6-analysis","nafs-g6-vocab","g6-s1-u1-l1","g6-s1-u1-l10","g6-s1-u1-l11","g6-s1-u1-l12","g6-s1-u1-l13","g6-s1-u1-l14","g6-s1-u1-l16","g6-s1-u1-l17","g6-s1-u1-l18","g6-s1-u1-l19","g6-s1-u1-l2","g6-s1-u1-l20","g6-s1-u1-l21","g6-s1-u1-l22","g6-s1-u1-l3","g6-s1-u1-l4","g6-s1-u1-l5","g6-s1-u1-l6","g6-s1-u1-l7","g6-s1-u1-l8","g6-s1-u1-l9","g6-s2-hiwar","g6-s2-u2-ikhtibar","g6-s2-u2-l1","g6-s2-u2-l10","g6-s2-u2-l11","g6-s2-u2-l12","g6-s2-u2-l13","g6-s2-u2-l14","g6-s2-u2-l15","g6-s2-u2-l16","g6-s2-u2-l2","g6-s2-u2-l3","g6-s2-u2-l4","g6-s2-u2-l5","g6-s2-u2-l6","g6-s2-u2-l7","g6-s2-u2-l8","g6-s2-u2-l9","g6-s2-u3-l1","g6-s2-u3-l2","g6-s2-u3-l4","g6-s2-u3-l5","g6-s2-u3-l6","g6-s2-u3-l7","g6-s2-u3-l8"];
  var pageKey = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '').split('/').pop();
  var pathname = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '');
  var paintHash = Array.from(pathname).reduce(function (h,c) { return ((h*31)+c.charCodeAt(0))>>>0; }, 0);
  var palette = ["bg-01-desk-books-c3e7b81f.webp", "bg-02-arabic-whiteboard-ecf0bdeb.webp", "bg-03-saudi-classroom-84b20fb7.webp", "bg-04-bookshelf-1990b641.webp", "bg-05-school-supplies-19f4e1ca.webp", "sherif-09-bright-white-0a1ebaf6.webp"];
  var pupils = ["boy-01-reading-book-14207506.webp", "boy-03-raising-hand-d14fe017.webp", "boy-04-two-discussing-36850597.webp", "boy-06-notebook-writing-0fc84277.webp", "boy-09-two-reading-15d08b56.webp", "boy-10-bookshelf-07257c2a.webp"];
  var portraits = ["sherif-01-standing-papers-b255fddc.webp", "sherif-02-pointing-left-f1b8f055.webp", "sherif-03-desk-books-955b18c5.webp", "sherif-04-whiteboard-82b8a373.webp", "sherif-05-correcting-classroom-e8b7be43.webp", "sherif-06-holding-textbook-1fc66967.webp", "sherif-07-arms-crossed-0935a565.webp", "sherif-08-pointer-chart-fe5a4fce.webp", "sherif-09-bright-white-0a1ebaf6.webp"];
  var fullScenes = ["teacher2-01-explaining-de8a6dd6.webp", "teacher2-02-marking-papers-2b7cad87.webp", "teacher2-03-pointing-board-51158202.webp", "teacher2-04-certificate-87936d29.webp", "teacher2-05-among-students-fe0e184d.webp", "teacher2-06-reading-book-f4be2c3a.webp", "teacher2-07-writing-board-45ca7757.webp", "teacher2-08-handshake-student-6a2a858f.webp", "teacher2-09-podium-46ab2693.webp", "teacher2-10-ruler-explain-3a03031f.webp"];
  var designIndex = officialSlugs.indexOf(pageKey);
  var curriculumIndex = officialSlugs.filter(function(slug) { return /^g[1-6]-/.test(slug) && slug !== 'g3-s1-u4-l3'; }).indexOf(pageKey);
  var fullSceneIndex = curriculumIndex >= 0 && curriculumIndex % 2 === 0 ? Math.floor(curriculumIndex / 2) % fullScenes.length : -1;
  var sceneIndex = designIndex >= 0 ? designIndex : paintHash;
  var isPilot = pageKey === 'g3-s1-u4-l3';
  var scene = isPilot ? palette[2] : palette[sceneIndex % palette.length];
  function illustration(name) { return new URL('img/'+name,currentScript.src).href; }
  if (!/\/login\.html$/.test(location.pathname) && currentScript) {
    document.documentElement.classList.add('lg-illustrated');
    document.documentElement.style.setProperty('--lg-scene', 'url("'+illustration(scene)+'")');
  }

  // Shared stage lighting, without changing the lesson layouts or controls.
  if (!/\/login\.html$/.test(location.pathname)) {
    var pageDecor = document.createElement('style');
    pageDecor.textContent = `
      html.lg-illustrated body{background-image:linear-gradient(160deg,rgba(4,21,57,.66),rgba(9,32,62,.78)),var(--lg-scene)!important;background-size:cover!important;background-position:center!important;background-attachment:fixed!important}
      .lg-lesson-scene{isolation:isolate;position:relative;overflow:hidden;width:100%;height:clamp(190px,39vw,355px);margin:20px auto 24px;border:2px solid #ffd365;border-radius:22px;display:grid;align-items:end;justify-items:center;background:linear-gradient(100deg,rgba(6,20,39,.13),rgba(6,20,39,.30)),var(--lg-scene) center 47%/cover no-repeat;box-shadow:0 0 24px rgba(255,201,85,.48),0 13px 23px rgba(0,0,0,.36);animation:lgPortraitGold 4.4s ease-in-out infinite alternate}
      .lg-lesson-scene.lg-full-lesson-scene{height:auto;aspect-ratio:16/9;max-height:555px}
      .lg-lesson-scene .lg-full-image{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;object-position:center 7%}
      .lg-lesson-scene .lg-full-image.lg-four-three{object-position:center top}
      .lg-lesson-scene.lg-full-lesson-scene::after{display:none}
      .lg-lesson-scene .lg-teacher-image{width:56%;height:96%;min-height:0;max-height:100%;object-fit:contain;object-position:center bottom;position:absolute;bottom:0;left:9%;filter:drop-shadow(0 5px 8px rgba(9,22,40,.45))}
      .lg-lesson-wide .lg-teacher-image{width:67%;height:100%;left:0;object-position:center}
      .lg-lesson-scene .lg-pupil-image{width:27%;height:66%;position:absolute;right:3%;bottom:3%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 4px 6px rgba(9,22,40,.34))}
      .lg-lesson-swap .lg-teacher-image{right:9%;left:auto}.lg-lesson-wide.lg-lesson-swap .lg-teacher-image{right:0}.lg-lesson-swap .lg-pupil-image{left:3%;right:auto}
      @media(max-width:520px){.lg-lesson-wide .lg-teacher-image{width:65%;object-fit:contain}.lg-lesson-scene .lg-pupil-image{width:29%}}
      .lg-lesson-scene::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(116deg,transparent 38%,rgba(255,243,189,.22) 50%,transparent 62%);animation:lgPortraitShine 7s ease-in-out infinite}
      @keyframes lgPortraitGold{to{box-shadow:0 0 35px rgba(255,201,85,.64),0 13px 23px rgba(0,0,0,.4)}}
      @keyframes lgPortraitShine{0%,35%{transform:translateX(-105%)}73%,100%{transform:translateX(105%)}}
      @media(max-width:1000px){body:has(#root .lg-lesson-scene) .lm-bar:not(.lm-topbar){top:60px;left:8px;right:8px;width:auto;flex-direction:row;justify-content:center;align-items:center;flex-wrap:wrap}body:has(#root .lg-lesson-scene) .lm-bar:not(.lm-topbar) .lm-row{flex-direction:row;justify-content:center}body:has(#root .lg-lesson-scene) .lm-bar:not(.lm-topbar) .lm-mini{display:none}body:has(.lm-bar:not(.lm-topbar)) #root .lg-lesson-scene{margin-top:117px}}
      @media(max-width:768px){body:has(.lg-lesson-scene) #root{max-width:100%!important;width:100%!important;margin-inline:0!important}body:has(.lg-lesson-scene) main.file-card{width:100%!important;max-width:none!important;box-sizing:border-box}}
      /* Keep the illustration beside gameplay; leave the original scene and controls intact. */
      html:has(main.file-card .sg-tabs),body:has(main.file-card .sg-tabs){overflow-x:hidden}
      main.file-card > .lg-media-row,.lg-media-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:0 0 10px;order:-1!important;width:100%}
      .lg-media-row a,.lg-media-row button{flex:1 1 110px;max-width:240px;display:flex;align-items:center;justify-content:center;gap:6px;font-family:Cairo,Tahoma,sans-serif;font-size:16px!important;font-weight:800!important;line-height:1.3!important;padding:14px 12px!important;border-radius:16px!important;background:linear-gradient(180deg,#2b86e8,#0b3f6b)!important;color:#fff!important;border:2px solid #b8dcff!important;box-shadow:0 6px 14px rgba(3,12,30,.42)!important;text-decoration:none!important;position:static!important;width:auto!important;min-width:0!important;height:auto!important;max-width:none!important}
      @media(max-width:520px){.lg-media-row a,.lg-media-row button{font-size:15px!important;padding:12px 8px!important;flex:1 1 90px}}
      /* Explain, questions and video buttons stay visible and large on narrow or zoomed screens. */
      body:has(main.file-card .sg-tabs) .lm-bar:not(.lm-topbar) .lm-mini,
      body:has(main.file-card > .lesson-portrait) .lm-bar:not(.lm-topbar) .lm-mini{display:flex!important;flex-direction:row!important;flex-wrap:wrap;gap:8px!important;justify-content:center;align-items:stretch;width:100%;margin-top:6px}
      body:has(main.file-card .sg-tabs) .lm-mini a,
      body:has(main.file-card > .lesson-portrait) .lm-mini a{font-size:15px!important;font-weight:800!important;line-height:1.3!important;padding:11px 14px!important;border-radius:14px!important;background:linear-gradient(180deg,#2b86e8,#0b3f6b)!important;color:#fff!important;border:2px solid #b8dcff!important;box-shadow:0 6px 14px rgba(3,12,30,.42)!important;flex:1 1 92px;max-width:none!important;white-space:nowrap!important;text-align:center}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)):has(> .sg-tabs){gap:10px}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)):has(> .sg-tabs) > *{order:6}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)):has(> .sg-tabs) > :is(.lg-lesson-scene,.lesson-portrait){order:0;margin-bottom:0;flex-shrink:0;height:clamp(150px,21vw,230px);max-height:230px}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .lg-full-lesson-scene{aspect-ratio:auto}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-tabs{order:1;margin:0}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-tabs + div{order:2;margin:0;min-width:0}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-class{order:3;margin:0}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-name{order:4;margin:16px 0 0}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .file-header{order:5;margin:0}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-tools{order:7;margin:0}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-credits{order:8}
      main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) :is(.sg-board,.sg-qwrap,.sg-wheel-wrap){scroll-margin-top:124px}
      @media(max-width:768px){
        main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-tabs + div > .sg-cat{margin:2px 0 0;font-size:13px;line-height:17px}
        main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-tabs + div > .sg-timer{margin:4px 0;gap:8px}
        main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-tabs + div > .sg-timer .sg-ring{width:38px;height:38px;font-size:13px}
        main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-tabs + div > .sg-timer .sg-pause{min-height:0;padding:4px 8px;font-size:12px;line-height:16px}
        main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) > .sg-tabs + div > .sg-qwrap{margin-top:4px}
      }
      @media(max-width:768px){main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)):has(> .sg-tabs){gap:7px}main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)):has(> .sg-tabs) > :is(.lg-lesson-scene,.lesson-portrait){border-radius:18px}main.file-card:has(> :is(.lg-lesson-scene,.lesson-portrait)) .sg-tabs + div .sg-stat{margin-block:4px 6px}}
      @media(prefers-reduced-motion:reduce){.lg-lesson-scene,.lg-lesson-scene::after{animation:none}}
      .lg-atmos{position:fixed;inset:0;z-index:2;overflow:hidden;pointer-events:none}
      .lg-atmos::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.10;background-image:linear-gradient(180deg,rgba(10,19,47,.15),rgba(4,13,35,.69)),var(--lg-photo);background-size:cover;background-position:center var(--lg-photo-y,center)}
      .lg-atmos::before{content:"";position:absolute;inset:-25%;opacity:.63;
        background:radial-gradient(ellipse at 12% 33%,rgba(74,196,255,.22),transparent 26%),radial-gradient(ellipse at 82% 14%,rgba(179,115,255,.24),transparent 30%),radial-gradient(ellipse at 81% 81%,rgba(255,193,76,.18),transparent 27%);
        animation:lgAurora 12s ease-in-out infinite alternate}
      @keyframes lgAurora{from{transform:translate3d(-3%,2%,0) scale(1)}to{transform:translate3d(4%,-2%,0) scale(1.09)}}
      .lg-atmos b{position:absolute;bottom:-20px;left:var(--x);width:var(--sz);height:var(--sz);border-radius:50%;background:#fff0ad;
        box-shadow:0 0 10px 2px #ffc96a;animation:lgEmber var(--time) linear var(--delay) infinite;opacity:0}
      @keyframes lgEmber{0%{opacity:0;transform:translate3d(0,0,0)}16%,72%{opacity:.7}100%{opacity:0;transform:translate3d(var(--dx),-110vh,0)}}
      .hero.lg-spot-host{isolation:isolate}
      .lg-spot{position:absolute;z-index:-1;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .25s ease;
        background:radial-gradient(ellipse 290px 220px at var(--spot-x,50%) var(--spot-y,35%),rgba(255,222,127,.45),rgba(143,159,255,.10) 60%,transparent 100%)}
      .lg-spot-host:hover>.lg-spot{opacity:1}
      .lg-tilt{will-change:transform;animation:none!important;transform:perspective(850px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(-4px) scale(1.012)!important;
        box-shadow:0 18px 37px rgba(3,7,27,.66),0 0 27px rgba(255,209,76,.35)!important}
      .card,.ncard,.nlink{outline:1px solid rgba(255,220,108,.44);outline-offset:-2px}
      .card:focus-visible,.ncard:focus-visible,.nlink:focus-visible{outline:3px solid #ffe99a;outline-offset:2px}
      .card::before,.ncard::before{box-shadow:inset 0 0 0 1px rgba(255,245,187,.78),inset 0 0 32px rgba(255,211,78,.37)}
      .chip,.card-meta,.stat,.sg-stat,.sg-tile{box-shadow:0 0 0 1px rgba(255,223,105,.47),0 0 15px rgba(255,202,66,.31),inset 0 1px 0 rgba(255,251,216,.56)}
      .chip,.card-go,.sh-btn,.lm-btn.qs{background-size:180% 100%;transition:background-position .58s ease,transform .18s ease,box-shadow .2s ease}
      .chip:hover,.card:hover .card-go,.sh-btn:hover,.lm-btn.qs:hover,.lm-btn.qs:focus-visible{background-position:100% 0;box-shadow:0 0 22px rgba(255,216,84,.66),inset 0 0 10px rgba(255,245,197,.44)}
      .sh-wrap.on canvas{box-shadow:inset 0 0 25px rgba(255,204,79,.28)}
      .sh-wrap.on::after{content:"";position:absolute;inset:0;z-index:4;pointer-events:none;
        background:radial-gradient(ellipse at 7% 84%,rgba(255,211,79,.20),transparent 27%),radial-gradient(ellipse at 91% 23%,rgba(139,169,255,.18),transparent 24%);animation:lgGameGlow 5s infinite alternate ease-in-out}
      @keyframes lgGameGlow{from{opacity:.42}to{opacity:1}}
      .spk-light .sh-wrap.on::after{animation-iteration-count:1}
      .sh-btn,.lm-btn.qs{position:relative;overflow:hidden}
      .sh-btn::before,.lm-btn.qs::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 36%,rgba(255,255,255,.55) 50%,transparent 64%);transform:translateX(-110%)}
      .sh-btn:hover::before,.lm-btn.qs:hover::before,.sh-btn:focus-visible::before,.lm-btn.qs:focus-visible::before{animation:spkSheen .72s ease-out}
      .lg-reveal-in{animation:lgReveal .65s cubic-bezier(.22,.68,.31,1) both}
      @keyframes lgReveal{from{opacity:.22;transform:translate3d(0,13px,0)}to{opacity:1;transform:none}}
      .spk-light .lg-atmos::before{animation:none;opacity:.52}
      @media(pointer:coarse){.lg-atmos{opacity:.7}.lg-atmos::after{opacity:.09}}
    `;
    document.head.appendChild(pageDecor);
    var stage = document.createElement('div'); stage.className = 'lg-atmos'; stage.setAttribute('aria-hidden','true');
    if(currentScript){stage.style.setProperty('--lg-photo','url("'+illustration(scene)+'")');stage.style.setProperty('--lg-photo-y',(26+paintHash%38)+'%');}
    var coarse = matchMedia('(pointer:coarse)').matches;
    for(var j=0; j<(LIGHT?4:coarse?7:16); j++) {
      var ember=document.createElement('b'); ember.style.cssText='--x:'+((j*37+9)%100)+'%;--sz:'+(2+j%4)+'px;--time:'+(9+j%7)+'s;--delay:-'+(j*.81)+'s;--dx:'+(j%2?34:-45)+'px'; stage.appendChild(ember);
    }
    document.body.prepend(stage);
    var hero=document.querySelector('.hero');
    if(hero){hero.classList.add('lg-spot-host');var glow=document.createElement('i');glow.className='lg-spot';glow.setAttribute('aria-hidden','true');hero.prepend(glow);}
    if (!coarse) {
      var cardTilt=null,spotFrame=0,moveEvent=null;
      document.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;moveEvent=e;if(spotFrame)return;spotFrame=requestAnimationFrame(function(){spotFrame=0;var ev=moveEvent,t=ev.target;
        if(hero&&hero.contains(t)){var h=hero.getBoundingClientRect();hero.style.setProperty('--spot-x',(ev.clientX-h.left)+'px');hero.style.setProperty('--spot-y',(ev.clientY-h.top)+'px');}
        var c=t.closest?.('.card,.ncard,.nlink');if(cardTilt&&cardTilt!==c)cardTilt.classList.remove('lg-tilt');cardTilt=c;
        if(c){var r=c.getBoundingClientRect();c.style.setProperty('--rx',(3-(ev.clientY-r.top)/r.height*6)+'deg');c.style.setProperty('--ry',((ev.clientX-r.left)/r.width*8-4)+'deg');c.classList.add('lg-tilt');}
      });},{passive:true});
      document.documentElement.addEventListener('pointerleave',function(){if(cardTilt)cardTilt.classList.remove('lg-tilt');cardTilt=null;});
    }
    if ('IntersectionObserver' in window) {
      var reveal=new IntersectionObserver(function(entries){entries.forEach(function(x){if(!x.isIntersecting)return;reveal.unobserve(x.target);x.target.classList.add('lg-reveal-in');x.target.addEventListener('animationend',function(){x.target.classList.remove('lg-reveal-in');},{once:true});});},{threshold:.14});
      document.querySelectorAll('.about,.card,.ncard,.nlink,.credits,.stat,.sg-stat').forEach(function(x){if(x.getBoundingClientRect().top>innerHeight*.6)reveal.observe(x);});
    }
  }

  var standalonePortrait=document.querySelector('.lesson-portrait');
  if(standalonePortrait){
    var root=document.getElementById('root');
    function mountPortrait(){var card=root.querySelector('main.file-card');if(!card)return false;if(card.firstElementChild!==standalonePortrait)card.prepend(standalonePortrait);return true;}
    if(!mountPortrait()){var portraitMount=new MutationObserver(function(){if(mountPortrait())portraitMount.disconnect();});portraitMount.observe(root,{childList:true,subtree:true});}
  }

  function mountMediaRow(){
    try{
      var card=document.querySelector('main.file-card');
      if(!card) return false;
      var row=card.querySelector('.lg-media-row');
      var btns=[].slice.call(document.querySelectorAll('.lm-bar a.lm-btn, .lm-bar button.lm-btn, .lm-bar a, .lm-bar button'));
      var want=btns.filter(function(b){return /^\s*(شرح|أسئلة|الفيديو|فيديو)\s*$/.test(b.textContent||'');});
      if(want.length<2) return false;
      if(row) return true;
      row=document.createElement('div'); row.className='lg-media-row';
      want.slice(0,3).forEach(function(b){ b.classList.add('lg-media-btn'); row.appendChild(b); });
      var art=card.querySelector(':scope > .lesson-portrait, :scope > .lg-lesson-scene');
      if(art) card.insertBefore(row,art); else card.prepend(row);
      return true;
    }catch(e){return false;}
  }
  [0,200,500,900,1600,2600].forEach(function(t){setTimeout(function(){mountMediaRow();fitArtTop();},t);});
  addEventListener('load',function(){mountMediaRow();fitArtTop();});

  function fitArtTop(){
    try{
      var card=document.querySelector('main.file-card');
      if(!card) return;
      var art=card.querySelector(':scope > .lesson-portrait, :scope > .lg-lesson-scene');
      if(!art) return;
      var bottom=0;
      [].forEach.call(document.querySelectorAll('.lm-bar,.lm-topbar'),function(b){
        var st=getComputedStyle(b);
        if(st.position!=='fixed'||st.display==='none')return;
        if(b.getBoundingClientRect().width<innerWidth*0.5)return;
        bottom=Math.max(bottom,b.getBoundingClientRect().bottom);
      });
      if(!bottom) return;
      if(card.dataset.lmBasePad===undefined) card.dataset.lmBasePad=String(parseFloat(getComputedStyle(card).paddingTop)||0);
      var base=parseFloat(card.dataset.lmBasePad)||0;
      var need=bottom+10-card.getBoundingClientRect().top;
      card.style.paddingTop=Math.max(base,need)+'px';
      art.style.marginTop='0px';
    }catch(e){}
  }
  [0,120,350,700,1200,2200].forEach(function(t){setTimeout(fitArtTop,t);});
  addEventListener('resize',fitArtTop);
  addEventListener('load',fitArtTop);

  if (currentScript && window.LESSON_SRC && !document.querySelector('.lesson-portrait')) {
    var personIndex = sceneIndex % portraits.length;
    var pilotIndex = officialSlugs.indexOf('g3-s1-u4-l3');
    if (pilotIndex >= 0 && Math.abs(designIndex - pilotIndex) === 1 && personIndex === 5) personIndex = 2;
    var standalone = document.createElement('div'); standalone.className = 'lg-lesson-scene';
    if (fullSceneIndex >= 0) {
      standalone.classList.add('lg-full-lesson-scene');
      var fullImage = document.createElement('img'); fullImage.className = 'lg-full-image';
      if ([0,1,5,8].includes(fullSceneIndex)) fullImage.classList.add('lg-four-three');
      fullImage.alt = 'الأستاذ شريف في مشهد تعليمي';
      fullImage.src = illustration(fullScenes[fullSceneIndex]); fullImage.fetchPriority = 'high';
      standalone.append(fullImage);
    } else {
      if ([2,3,4,7,8].includes(personIndex)) standalone.classList.add('lg-lesson-wide');
      var person = document.createElement('img'); person.className = 'lg-teacher-image'; person.alt = 'الأستاذ شريف في مشهد تعليمي';
      person.src = illustration(portraits[personIndex]); person.fetchPriority = 'high'; standalone.append(person);
      var pupilIndex = sceneIndex % pupils.length;
      var pupil = document.createElement('img'); pupil.alt = ''; pupil.className = 'lg-pupil-image';
      if (Math.floor(sceneIndex / 2) % 2) standalone.classList.add('lg-lesson-swap');
      pupil.src = illustration(pupils[pupilIndex]); standalone.append(pupil);
    }
    var lessonRoot = document.getElementById('root');
    if (lessonRoot) {
      var mountScene = function () { var card = lessonRoot.querySelector('main.file-card'); if (!card) return false; if (card.firstElementChild !== standalone) card.prepend(standalone); return true; };
      if (!mountScene()) { var sceneWatch = new MutationObserver(function () { if (mountScene()) sceneWatch.disconnect(); }); sceneWatch.observe(lessonRoot,{subtree:true,childList:true}); }
    } else if (/\/nafs\//.test(location.pathname)) {
      var app = document.querySelector('.wrap > #app'); if(app) app.before(standalone);
    }
  }

  // صوت لطيف بدون ملفات
  var actx = null;
  function tick(kind) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!actx) actx = new AC();
      if (actx.state === 'suspended') actx.resume();
      var t = actx.currentTime;
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === 'nav' ? 'triangle' : 'sine';
      var f = kind === 'nav' ? 784 : 620;
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(kind === 'nav' ? 1046 : 880, t + 0.09);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.14);
      o.connect(g); g.connect(actx.destination);
      o.start(t); o.stop(t + 0.16);
    } catch (e) { }
  }

  function pickTarget(el) {
    var n = el;
    var depth = 0;
    while (n && n !== document.body && depth < 6) {
      if (n.matches && n.matches('a[href],button,[role="button"],.card,.tile,.btn,.lm-btn,.sh-fab')) return n;
      n = n.parentElement; depth++;
    }
    return null;
  }


  document.addEventListener('pointerdown', function (ev) {
    var t = pickTarget(ev.target);
    if (!t) return;
    {
      t.classList.remove('spk-hit');
      void t.offsetWidth;
      t.classList.add('spk-hit');
      setTimeout(function () { t.classList.remove('spk-hit'); }, 500);
    }
  }, { passive: true });
  document.addEventListener('click', function (ev) {
    if (!ev.isTrusted) return;
    var t = pickTarget(ev.target);
    if (!t || t.disabled || t.matches('.sg-opt,.sg-tools .sg-btn')) return;
    tick(t.matches('a[href]:not([href^="#"])') ? 'nav' : 'tap');
  }, true);
})();
