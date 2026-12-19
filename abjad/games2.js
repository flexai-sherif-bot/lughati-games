/* ===== ورشة القراءة والإملاء — محرّك الألعاب الجديدة ===== */
'use strict';
(() => {
  const DICT = window.ABJAD_DICT || { words: [], sentences: [] };
  const SYL = window.ABJAD_SYL || { syllables: [] };
  const NF = new Intl.NumberFormat('ar-SA');
  const n = x => NF.format(x);
  const S = (() => { try { return JSON.parse(localStorage.getItem('abjad-lughati-v1') || '{}') || {}; } catch { return {}; } })();
  const save = () => { try { localStorage.setItem('abjad-lughati-v1', JSON.stringify(S)); } catch {} };
  const syncTop = () => { const t = document.querySelector('#topscore'); if (t) t.textContent = `النِّقَاطُ: ${n(Number(S.points) || 0)}`; };
  const addPoints = x => { S.points = Math.max(0, (Number(S.points) || 0) + x); save(); syncTop(); };
  const scr = () => document.querySelector('#screen');
  const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- مؤثرات صوتية ---------- */
  let ac = null, master = null;
  const ctx = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); master = ac.createGain(); master.connect(ac.destination); } if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; };
  function beep(freq, at, dur, type = 'sine', vol = .16) {
    const c = ctx(); if (!c || S.mute) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, c.currentTime + at);
    g.gain.linearRampToValueAtTime(vol, c.currentTime + at + .02);
    g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + at + dur);
    o.connect(g); g.connect(master); o.start(c.currentTime + at); o.stop(c.currentTime + at + dur + .05);
  }
  const sfx = k => {
    if (k === 'right') { beep(660, 0, .16, 'triangle', .18); beep(880, .1, .2, 'triangle', .16); beep(1180, .2, .26, 'sine', .12); }
    else if (k === 'wrong') { beep(220, 0, .22, 'sawtooth', .1); beep(165, .12, .28, 'sawtooth', .09); }
    else if (k === 'streak') { beep(990, 0, .12, 'square', .09); beep(1320, .09, .16, 'square', .08); }
    else if (k === 'win') { [523, 659, 784, 1046].forEach((f, i) => beep(f, i * .13, .3, 'triangle', .15)); }
    else if (k === 'tap') { beep(440, 0, .07, 'sine', .07); }
  };

  /* ---------- تشغيل الصوت ---------- */
  let player = null;
  function play(src, ui) {
    try { if (player) { player.pause(); player = null; } } catch {}
    const a = new Audio(src);
    player = a;
    if (ui) ui(true);
    a.addEventListener('ended', () => ui && ui(false));
    a.addEventListener('error', () => ui && ui(false, true));
    a.play().catch(() => ui && ui(false, true));
    return a;
  }
  const SPK = '<svg viewBox="0 0 24 24" fill="#241a04"><path d="M3 9v6h4l6 5V4L7 9H3zm14.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM16 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';

  /* ---------- قواعد الإملاء بحسب نوع الخطأ ---------- */
  const RULES = {
    'هَمْزَة': 'الْهَمْزَةُ لَهَا رَسْمٌ ثَابِتٌ: «ء» عَلَى السَّطْرِ، أَوْ عَلَى أَلِفٍ «أ»، أَوْ عَلَى نَبْرَةٍ «ئ»، أَوْ عَلَى وَاوٍ «ؤ»، وَلَا تُبْدَلُ هَاءً وَلَا يَاءً.',
    'تَاءٌ مَرْبُوطَةٌ أَوْ مَفْتُوحَة': 'نَنْظُرُ إِلَى آخِرِ الْكَلِمَةِ: إِذَا نَطَقْنَا «ة» فَهِيَ تَاءٌ مَرْبُوطَةٌ، وَإِذَا نَطَقْنَا «ت» فَهِيَ تَاءٌ مَفْتُوحَةٌ.',
    'تَنْوِين': 'التَّنْوِينُ حَرَكَتَانِ مُضَعَّفَتَانِ فِي آخِرِ الْكَلِمَةِ: تَنْوِينُ ضَمٍّ «ـٌ»، وَتَنْوِينُ فَتْحٍ «ـً»، وَتَنْوِينُ كَسْرٍ «ـٍ»، وَيُكْتَبُ حَسَبَ مَوْقِعِ الْكَلِمَةِ فِي الْجُمْلَةِ، وَلَا نَكْتُبُ أَلِفَيْنِ.',
    'مَدّ': 'حُرُوفُ الْمَدِّ ثَلَاثَةٌ: الْأَلِفُ وَالْوَاوُ وَالْيَاءُ، وَلَا تُحْذَفُ مِنْ رَسْمِ الْكَلِمَةِ.',
    'شَدَّة': 'الشَّدَّةُ تُضَاعِفُ الْحَرْفَ، فَيُكْتَبُ الْحَرْفُ مَرَّةً وَاحِدَةً عَلَيْهَا شَدَّةٌ، لَا مَرَّتَيْنِ.'
  };
  const ruleOf = t => RULES[t] || 'رَاجِعْ رَسْمَ الْكَلِمَةِ فِي الْمُعْجَمِ.';

  /* ---------- فتح مقطع الكلمة ---------- */
  const MARKS = /[\u064B-\u0652]/;
  function opening(w) {
    const c = [...w]; const i = c.findIndex(x => !MARKS.test(x)); if (i < 0) return '';
    const L = c[i]; let j = i + 1, h = '';
    while (j < c.length && MARKS.test(c[j])) { if ('َُِ'.includes(c[j])) h = c[j]; j += 1; }
    let s = L + h; const nx = c[j];
    if (h === 'َ' && nx === 'ا') s += 'ا'; else if (h === 'ُ' && nx === 'و') s += 'و'; else if (h === 'ِ' && nx === 'ي') s += 'ي';
    return s;
  }

  /* ---------- بيانات اللعبتين ---------- */
  const dictItems = [
    ...DICT.words.map(x => ({ id: x.id, kind: 'w', text: x.word, target: x.word, options: x.options, answer: x.answer, type: x.error_type_ar })),
    ...DICT.sentences.map(x => ({ id: x.id, kind: 's', text: x.sentence, target: x.target, options: x.options, answer: x.answer, type: x.error_type_ar }))
  ];
  const sylAll = SYL.syllables.map((x, i) => ({ ...x, idx: i + 1 }));
  const sylStart = sylAll.filter(x => x.words.some(w => opening(w) === x.syllable));
  const allWords = [...new Set(sylStart.flatMap(x => x.words))];

  /* ---------- واجهة مشتركة ---------- */
  const hero = (kicker, title, em, desc, stats, cta) => `<section class="dx-hero">
      <span class="dx-kicker">◈ ${kicker}</span>
      <h1>${title} <em>${em}</em></h1>
      <p>${desc}</p>
      ${stats ? `<div class="dx-stats">${stats}</div>` : ''}
      <div class="dx-cta">${cta}</div>
    </section>`;

  /* ---------- مركز الورشة ---------- */
  function studio() {
    const tiles = [
      { h: '#dict', ic: '✎', t: 'الْإِمْلَاءُ الْمَسْمُوع', d: 'اِسْمَعِ الْكَلِمَةَ أَوِ الْجُمْلَةَ وَاخْتَرِ الْكِتَابَةَ الصَّحِيحَة.', on: true, tag: '٦٠ كَلِمَة · ٤٠ جُمْلَة' },
      { h: '#syl', ic: '◍', t: 'الْمَقَاطِعُ الصَّوْتِيَّة', d: 'اِسْمَعِ الْمَقْطَعَ وَاخْتَرِ الْكَلِمَةَ الَّتِي تَبْدَأُ بِهِ.', on: true, tag: '١٤٧ مَقْطَعًا' },
      { h: '#tashkeel', ic: 'َ', t: 'التَّشْكِيل', d: 'اِسْمَعِ الْكَلِمَةَ وَاخْتَرْ شَكْلَهَا الصَّحِيحَ بِالْحَرَكَات.', on: true, tag: '٦٠ كَلِمَة' },
      { h: '#write', ic: '✍', t: 'الْكِتَابَةُ عَلَى الشَّاشَة', d: 'اُرْسُمْ حَرْفَ الْيَوْمِ بِإِصْبَعِكَ فَوْقَ النَّمُوذَجِ الشَّفَّاف.', on: true, tag: '٢٨ حَرْفًا' },
      { h: '#keys', ic: '⌨', t: 'الْإِمْلَاءُ بِالْكِيبُورْد', d: 'اِسْمَعِ الْكَلِمَةَ وَاكْتُبْهَا بِنَفْسِكَ، وَنَقْبَلُ الْكِتَابَةَ بِدُونِ حَرَكَات.', on: true, tag: '٦٠ كَلِمَة' }
    ];
    scr().innerHTML = `<div class="dx">
      ${hero('وِرْشَةُ الْقِرَاءَةِ وَالْإِمْلَاء', 'وِرْشَةُ', 'الْقِرَاءَة', 'أَلْعَابٌ تَأْخُذُ بِيَدِكَ مِنْ مَعْرِفَةِ الْحَرْفِ إِلَى الْقِرَاءَةِ وَالْكِتَابَةِ الصَّحِيحَة، بِنِقَاطٍ وَتَحَدٍّ وَمُؤَثِّرَات.', '', '<a class="dx-btn gold" href="#dict">اِبْدَأْ بِالْإِمْلَاءِ الْمَسْمُوع</a><a class="dx-btn" href="#level4">رُجُوعٌ</a>')}
      <div class="dx-tiles">${tiles.map(t => `<article class="dx-tile${t.on ? '' : ' soon'}">
        <div class="dx-ico">${t.ic}</div>
        <small>${t.tag}</small>
        <h2>${t.t}</h2>
        <p>${t.d}</p>
        ${t.on ? `<a class="dx-btn gold" href="${t.h}">اِبْدَأِ اللَّعِب</a>` : '<span class="dx-btn" aria-disabled="true">قَرِيبًا</span>'}
      </article>`).join('')}</div>
    </div>`;
  }

  /* ---------- لعبة ١: الإملاء المسموع ---------- */
  function dictHome() {
    const best = Number(S.dictBest) || 0, stars = Number(S.dictStars) || 0, streak = Number(S.dictStreakBest) || 0;
    scr().innerHTML = `<div class="dx">
      ${hero('اللَّعِبَةُ الْأُولَى', 'الْإِمْلَاءُ', 'الْمَسْمُوع',
        'اِسْمَعِ الْكَلِمَةَ بِصَوْتِ أُسْتَاذِكَ، ثُمَّ اخْتَرِ الْكِتَابَةَ الصَّحِيحَةَ مِنْ بَيْنِ ثَلَاثِ كِتَابَات. كُلَّمَا تَابَعْتَ بِدُونِ خَطَأٍ اِشْتَعَلَتْ سِلْسِلَةُ التَّحَدِّي.',
        `<div class="dx-stat"><b>${n(best)}</b><span>أَفْضَلُ نَتِيجَة</span></div>
         <div class="dx-stat"><b>${n(stars)} ★</b><span>نُجُومُكَ</span></div>
         <div class="dx-stat"><b>${n(streak)}</b><span>أَطْوَلُ سِلْسِلَة</span></div>`,
        `<button class="dx-btn gold" id="dx-start">اِبْدَأِ الْجَوْلَةَ · ١٠ أَسْئِلَة</button><a class="dx-btn" href="#studio">رُجُوعٌ لِلْوِرْشَة</a>`)}
      <section class="dx-play" style="min-height:0">
        <div class="dx-bar"><span class="dx-pill">كَيْفَ نَلْعَب؟</span></div>
        <div class="dx-why" style="text-align:right;line-height:2">
          ١ · اِضْغَطِ الزِّرَّ الذَّهَبِيَّ لِتَسْمَعَ الْكَلِمَةَ أَوِ الْجُمْلَة.<br>
          ٢ · اِخْتَرِ الْكِتَابَةَ الصَّحِيحَةَ (يُمْكِنُكَ إِعَادَةُ السَّمَاعِ كُلَّمَا أَرَدْت).<br>
          ٣ · بَعْدَ كُلِّ إِجَابَةٍ نُخْبِرُكَ بِالْقَاعِدَةِ الْإِمْلَائِيَّةِ الَّتِي تُمَيِّزُ الْكِتَابَةَ الصَّحِيحَة.
        </div>
      </section>
    </div>`;
    document.querySelector('#dx-start').onclick = () => { sfx('tap'); dictGame(); };
  }

  function dictGame() {
    const pool = shuffle(dictItems).slice(0, 10);
    const st = { i: 0, score: 0, streak: 0, streakBest: 0, earned: 0 };
    function stage() {
      const it = pool[st.i];
      const opts = shuffle(it.options);
      const shown = it.kind === 's' ? it.text.replace(it.target, '﴿ … ﴾') : '';
      scr().innerHTML = `<div class="dx">
        <section class="dx-play" data-qid="${it.id}">
          <div class="dx-bar">
            <span class="dx-pill">سُؤَال ${n(st.i + 1)} / ${n(pool.length)}</span>
            <span class="dx-pill" id="dx-streak">🔥 ${n(st.streak)}</span>
            <span class="dx-pill" id="dx-pts">+${n(st.earned)}</span>
          </div>
          <div class="dx-prog"><i style="width:${Math.round((st.i / pool.length) * 100)}%"></i></div>
          <div class="dx-speaker-zone">
            <button class="dx-spk" id="dx-spk" aria-label="اِسْمَعِ الْكَلِمَة">${SPK}</button>
            <div class="dx-waves" id="dx-waves"><i></i><i></i><i></i><i></i><i></i></div>
            <div class="dx-hintline" id="dx-snd">اِضْغَطْ لِلسَّمَاع</div>
          </div>
          ${shown ? `<div class="dx-sentence">${shown}</div>` : ''}
          <div class="dx-opts" id="dx-opts">
            ${opts.map((o, k) => `<button class="dx-opt" data-v="${o}" data-k="${k + 1}"><span class="mark">✓</span>${o}</button>`).join('')}
          </div>
          <div class="dx-feedback" id="dx-fb"></div>
          <div class="dx-why" id="dx-why" hidden></div>
        </section>
      </div>`;
      const spk = document.querySelector('#dx-spk'), waves = document.querySelector('#dx-waves'), snd = document.querySelector('#dx-snd');
      const playIt = () => play(`audio/dict/${it.id}.mp3`, (on, err) => {
        spk.classList.toggle('on', !!on); waves.classList.toggle('on', !!on);
        snd.textContent = err ? 'الصَّوْتُ لَمْ يَصِلْ بَعْد' : (on ? 'جَارِي السَّمَاع…' : 'اِضْغَطْ لِلسَّمَاع مَرَّةً أُخْرَى');
      });
      spk.onclick = () => { sfx('tap'); playIt(); };
      setTimeout(playIt, 120);
      let locked = false;
      const choose = btn => {
        if (locked) return; locked = true;
        const correctText = it.options[it.answer];
        const ok = btn.dataset.v === correctText;
        document.querySelectorAll('.dx-opt').forEach(b => {
          b.disabled = true;
          if (b.dataset.v === correctText) { b.classList.add('ok'); b.querySelector('.mark').textContent = '✓'; }
          if (b === btn && !ok) { b.classList.add('bad'); b.querySelector('.mark').textContent = '✕'; }
        });
        const fb = document.querySelector('#dx-fb'), why = document.querySelector('#dx-why');
        why.hidden = false; why.innerHTML = `<b>نَوْعُ الْخَطَأِ: ${it.type}</b><br>${ruleOf(it.type)}`;
        if (ok) {
          st.score += 1; st.streak += 1; st.streakBest = Math.max(st.streakBest, st.streak);
          const bonus = st.streak >= 3 ? 3 : 0, gain = 5 + bonus;
          st.earned += gain; addPoints(gain);
          fb.className = 'dx-feedback good';
          fb.textContent = bonus ? `أَحْسَنْتَ! سِلْسِلَةٌ ×${n(st.streak)} · +${n(gain)}` : `أَحْسَنْتَ! +${n(gain)}`;
          sfx(st.streak >= 3 ? 'streak' : 'right');
          const p = document.querySelector('#dx-pts'); if (p) p.textContent = `+${n(st.earned)}`;
        } else {
          st.streak = 0;
          fb.className = 'dx-feedback bad';
          fb.textContent = `الْكِتَابَةُ الصَّحِيحَةُ: ${correctText}`;
          sfx('wrong');
        }
        const sp = document.querySelector('#dx-streak');
        if (sp) { sp.textContent = `🔥 ${n(st.streak)}`; sp.classList.toggle('hot', st.streak >= 3); sp.classList.add('pop'); setTimeout(() => sp.classList.remove('pop'), 460); }
        setTimeout(() => { st.i += 1; if (st.i >= pool.length) finish(); else stage(); }, 1700);
      };
      document.querySelectorAll('.dx-opt').forEach(b => { b.onclick = () => choose(b); });
    }
    function finish() {
      const pct = st.score / pool.length;
      const stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .5 ? 1 : 0;
      S.dictBest = Math.max(Number(S.dictBest) || 0, st.score);
      S.dictStars = Math.max(Number(S.dictStars) || 0, stars);
      S.dictStreakBest = Math.max(Number(S.dictStreakBest) || 0, st.streakBest);
      save(); syncTop();
      if (stars >= 2) sfx('win');
      scr().innerHTML = `<div class="dx"><section class="dx-play dx-end">
        <div class="dx-stars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'lit' : ''}" style="animation-delay:${k * .18}s">★</span>`).join('')}</div>
        <div class="dx-big">${n(st.score)} / ${n(pool.length)}</div>
        <div class="dx-badge">✦ رَبَحْتَ ${n(st.earned)} نُقْطَة · أَطْوَلُ سِلْسِلَة ${n(st.streakBest)}</div>
        <div class="dx-why">${stars === 3 ? 'مُمْتَاز! إِمْلَاؤُكَ قَوِيٌّ.' : stars === 2 ? 'جَيِّدٌ جِدًّا، بَقِيَ الْقَلِيل.' : stars === 1 ? 'بِدَايَةٌ طَيِّبَة، أَعِدِ الْمُحَاوَلَة.' : 'لَا بَأْس، اِسْمَعْ جَيِّدًا وَحَاوِلْ مَرَّةً أُخْرَى.'}</div>
        <div class="dx-cta" style="justify-content:center">
          <button class="dx-btn gold" id="dx-again">اِلْعَبْ مَرَّةً أُخْرَى</button>
          <a class="dx-btn" href="#dict">رُجُوعٌ</a>
        </div>
      </section></div>`;
      document.querySelector('#dx-again').onclick = () => { sfx('tap'); dictGame(); };
    }
    stage();
  }

  /* ---------- لعبة ٢: المقاطع الصوتية ---------- */
  function sylHome() {
    const best = Number(S.sylBest) || 0, stars = Number(S.sylStars) || 0;
    scr().innerHTML = `<div class="dx">
      ${hero('اللَّعِبَةُ الثَّانِيَة', 'الْمَقَاطِعُ', 'الصَّوْتِيَّة',
        'اِسْمَعِ الْمَقْطَعَ (حَرْفٌ وَحَرَكَة) ثُمَّ اخْتَرِ الْكَلِمَةَ الَّتِي تَبْدَأُ بِهِ. هَكَذَا تَنْتَقِلُ مِنْ مَعْرِفَةِ الْحَرْفِ إِلَى قِرَاءَةِ الْكَلِمَة.',
        `<div class="dx-stat"><b>${n(best)}</b><span>أَفْضَلُ نَتِيجَة</span></div>
         <div class="dx-stat"><b>${n(stars)} ★</b><span>نُجُومُكَ</span></div>
         <div class="dx-stat"><b>${n(sylStart.length)}</b><span>مَقْطَعًا</span></div>`,
        `<button class="dx-btn gold" id="sy-start">اِبْدَأِ الْجَوْلَةَ · ١٠ أَسْئِلَة</button><a class="dx-btn" href="#studio">رُجُوعٌ لِلْوِرْشَة</a>`)}
    </div>`;
    document.querySelector('#sy-start').onclick = () => { sfx('tap'); sylGame(); };
  }

  function sylGame() {
    const pool = shuffle(sylStart).slice(0, 10);
    const st = { i: 0, score: 0, streak: 0, streakBest: 0, earned: 0 };
    function stage() {
      const it = pool[st.i];
      const good = pick(it.words.filter(w => opening(w) === it.syllable));
      const bads = shuffle(allWords.filter(w => opening(w) !== it.syllable)).slice(0, 2);
      const opts = shuffle([good, ...bads]);
      scr().innerHTML = `<div class="dx"><section class="dx-play">
        <div class="dx-bar">
          <span class="dx-pill">سُؤَال ${n(st.i + 1)} / ${n(pool.length)}</span>
          <span class="dx-pill" id="dx-streak">🔥 ${n(st.streak)}</span>
          <span class="dx-pill" id="dx-pts">+${n(st.earned)}</span>
        </div>
        <div class="dx-prog"><i style="width:${Math.round((st.i / pool.length) * 100)}%"></i></div>
        <div class="dx-speaker-zone">
          <button class="dx-spk" id="sy-spk" aria-label="اِسْمَعِ الْمَقْطَع">${SPK}</button>
          <div class="dx-waves" id="sy-waves"><i></i><i></i><i></i><i></i><i></i></div>
          <div class="dx-hintline" id="sy-snd">اِسْمَعِ الْمَقْطَعَ ثُمَّ اخْتَرِ الْكَلِمَة</div>
        </div>
        <div class="dx-opts" id="sy-opts">
          ${opts.map(o => `<button class="dx-opt dx-word" data-v="${o}"><span class="mark">✓</span>${o}</button>`).join('')}
        </div>
        <div class="dx-feedback" id="sy-fb"></div>
        <div class="dx-why" id="sy-why" hidden></div>
      </section></div>`;
      const spk = document.querySelector('#sy-spk'), waves = document.querySelector('#sy-waves'), snd = document.querySelector('#sy-snd');
      const playIt = () => play(`audio/syl/${String(it.idx).padStart(3, '0')}.mp3`, (on, err) => {
        spk.classList.toggle('on', !!on); waves.classList.toggle('on', !!on);
        snd.textContent = err ? 'الصَّوْتُ لَمْ يَصِلْ بَعْد' : (on ? 'جَارِي السَّمَاع…' : 'اِضْغَطْ لِلسَّمَاع مَرَّةً أُخْرَى');
      });
      spk.onclick = () => { sfx('tap'); playIt(); };
      setTimeout(playIt, 120);
      let locked = false;
      document.querySelectorAll('.dx-opt').forEach(b => {
        b.onclick = () => {
          if (locked) return; locked = true;
          const ok = b.dataset.v === good;
          document.querySelectorAll('.dx-opt').forEach(x => {
            x.disabled = true;
            if (x.dataset.v === good) { x.classList.add('ok'); x.querySelector('.mark').textContent = '✓'; }
            if (x === b && !ok) { x.classList.add('bad'); x.querySelector('.mark').textContent = '✕'; }
          });
          const fb = document.querySelector('#sy-fb'), why = document.querySelector('#sy-why');
          why.hidden = false;
          why.innerHTML = `الْمَقْطَعُ: <b style="font-family:'Abjad Naskh',Arial;font-size:1.6em">${it.syllable}</b> · كَلِمَاتُهُ: ${it.words.filter(w => opening(w) === it.syllable).join(' · ')}`;
          if (ok) {
            st.score += 1; st.streak += 1; st.streakBest = Math.max(st.streakBest, st.streak);
            const bonus = st.streak >= 3 ? 3 : 0, gain = 5 + bonus;
            st.earned += gain; addPoints(gain);
            fb.className = 'dx-feedback good';
            fb.textContent = bonus ? `أَحْسَنْتَ! سِلْسِلَةٌ ×${n(st.streak)} · +${n(gain)}` : `أَحْسَنْتَ! +${n(gain)}`;
            sfx(st.streak >= 3 ? 'streak' : 'right');
            const p = document.querySelector('#dx-pts'); if (p) p.textContent = `+${n(st.earned)}`;
          } else {
            st.streak = 0; fb.className = 'dx-feedback bad';
            fb.textContent = `الصَّحِيحُ: ${good}`; sfx('wrong');
          }
          const sp = document.querySelector('#dx-streak');
          if (sp) { sp.textContent = `🔥 ${n(st.streak)}`; sp.classList.toggle('hot', st.streak >= 3); sp.classList.add('pop'); setTimeout(() => sp.classList.remove('pop'), 460); }
          setTimeout(() => { st.i += 1; if (st.i >= pool.length) finish(); else stage(); }, 1700);
        };
      });
    }
    function finish() {
      const pct = st.score / pool.length;
      const stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .5 ? 1 : 0;
      S.sylBest = Math.max(Number(S.sylBest) || 0, st.score);
      S.sylStars = Math.max(Number(S.sylStars) || 0, stars);
      save(); syncTop();
      if (stars >= 2) sfx('win');
      scr().innerHTML = `<div class="dx"><section class="dx-play dx-end">
        <div class="dx-stars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'lit' : ''}" style="animation-delay:${k * .18}s">★</span>`).join('')}</div>
        <div class="dx-big">${n(st.score)} / ${n(pool.length)}</div>
        <div class="dx-badge">✦ رَبَحْتَ ${n(st.earned)} نُقْطَة</div>
        <div class="dx-cta" style="justify-content:center">
          <button class="dx-btn gold" id="sy-again">اِلْعَبْ مَرَّةً أُخْرَى</button>
          <a class="dx-btn" href="#syl">رُجُوعٌ</a>
        </div>
      </section></div>`;
      document.querySelector('#sy-again').onclick = () => { sfx('tap'); sylGame(); };
    }
    stage();
  }


  /* ---------- لعبة ٣: التشكيل ---------- */
  const SHORT = ['َ', 'ُ', 'ِ'];
  const MARKSET = ['َ', 'ُ', 'ِ', 'ْ', 'ّ', 'ً', 'ٌ', 'ٍ'];
  function variants(word, k) {
    const chars = [...word];
    const slots = chars.map((c, i) => (SHORT.includes(c) ? i : -1)).filter(i => i >= 0);
    const out = new Set();
    let guard = 0;
    while (out.size < k && guard < 80) {
      guard += 1;
      if (!slots.length) break;
      const i = pick(slots);
      const alt = pick(SHORT.filter(x => x !== chars[i]));
      const copy = [...chars]; copy[i] = alt;
      const w = copy.join('');
      if (w !== word) out.add(w);
    }
    return [...out];
  }
  const tashItems = DICT.words.filter(x => variants(x.word, 2).length >= 2);
  const bareWord = w => w.split('').filter(c => !MARKSET.includes(c)).join('');

  function tashHome() {
    const best = Number(S.tashBest) || 0, stars = Number(S.tashStars) || 0;
    scr().innerHTML = `<div class="dx">
      ${hero('اللَّعِبَةُ الثَّالِثَة', 'التَّشْكِيل', '',
        'اِسْمَعِ الْكَلِمَةَ ثُمَّ اخْتَرِ الشَّكْلَ الصَّحِيحَ لِحُرُوفِهَا. الحَرَكَاتُ هِيَ رُوحُ الْكَلِمَة: بِهَا نَعْرِفُ كَيْفَ نَقْرَؤُهَا.',
        `<div class="dx-stat"><b>${n(best)}</b><span>أَفْضَلُ نَتِيجَة</span></div>
         <div class="dx-stat"><b>${n(stars)} ★</b><span>نُجُومُكَ</span></div>
         <div class="dx-stat"><b>${n(tashItems.length)}</b><span>كَلِمَةً</span></div>`,
        `<button class="dx-btn gold" id="th-start">اِبْدَأِ الْجَوْلَةَ · ١٠ أَسْئِلَة</button><a class="dx-btn" href="#studio">رُجُوعٌ لِلْوِرْشَة</a>`)}
    </div>`;
    document.querySelector('#th-start').onclick = () => { sfx('tap'); tashGame(); };
  }

  function tashGame() {
    const pool = shuffle(tashItems).slice(0, 10);
    const st = { i: 0, score: 0, streak: 0, streakBest: 0, earned: 0 };
    function stage() {
      const it = pool[st.i];
      const opts = shuffle([it.word, ...variants(it.word, 2)]);
      scr().innerHTML = `<div class="dx"><section class="dx-play">
        <div class="dx-bar">
          <span class="dx-pill">سُؤَال ${n(st.i + 1)} / ${n(pool.length)}</span>
          <span class="dx-pill" id="th-streak">🔥 ${n(st.streak)}</span>
          <span class="dx-pill" id="th-pts">+${n(st.earned)}</span>
        </div>
        <div class="dx-prog"><i style="width:${Math.round((st.i / pool.length) * 100)}%"></i></div>
        <div class="dx-speaker-zone">
          <button class="dx-spk" id="th-spk" aria-label="اِسْمَعِ الْكَلِمَة">${SPK}</button>
          <div class="dx-waves" id="th-waves"><i></i><i></i><i></i><i></i><i></i></div>
          <div class="dx-hintline" id="th-snd">اِسْمَعِ الْكَلِمَةَ ثُمَّ اخْتَرْ شَكْلَهَا</div>
        </div>
        <div class="dx-bare">${bareWord(it.word)}</div>
        <div class="dx-opts dx-opts3" id="th-opts">
          ${opts.map(o => `<button class="dx-opt dx-word" data-v="${o}"><span class="mark">✓</span>${o}</button>`).join('')}
        </div>
        <div class="dx-feedback" id="th-fb"></div>
      </section></div>`;
      const spk = document.querySelector('#th-spk'), waves = document.querySelector('#th-waves'), snd = document.querySelector('#th-snd');
      const playIt = () => play(`audio/dict/${it.id}.mp3`, (on, err) => {
        spk.classList.toggle('on', !!on); waves.classList.toggle('on', !!on);
        snd.textContent = err ? 'الصَّوْتُ لَمْ يَصِلْ بَعْد' : (on ? 'جَارِي السَّمَاع…' : 'اِضْغَطْ لِلسَّمَاع مَرَّةً أُخْرَى');
      });
      spk.onclick = () => { sfx('tap'); playIt(); };
      setTimeout(playIt, 120);
      let locked = false;
      document.querySelectorAll('.dx-opt').forEach(b => {
        b.onclick = () => {
          if (locked) return; locked = true;
          const ok = b.dataset.v === it.word;
          document.querySelectorAll('.dx-opt').forEach(x => {
            x.disabled = true;
            if (x.dataset.v === it.word) { x.classList.add('ok'); x.querySelector('.mark').textContent = '✓'; }
            if (x === b && !ok) { x.classList.add('bad'); x.querySelector('.mark').textContent = '✕'; }
          });
          const fb = document.querySelector('#th-fb');
          if (ok) {
            st.score += 1; st.streak += 1; st.streakBest = Math.max(st.streakBest, st.streak);
            const bonus = st.streak >= 3 ? 3 : 0, gain = 5 + bonus;
            st.earned += gain; addPoints(gain);
            fb.className = 'dx-feedback good';
            fb.textContent = bonus ? `أَحْسَنْتَ! سِلْسِلَةٌ ×${n(st.streak)} · +${n(gain)}` : `أَحْسَنْتَ! +${n(gain)}`;
            sfx(st.streak >= 3 ? 'streak' : 'right');
            const p = document.querySelector('#th-pts'); if (p) p.textContent = `+${n(st.earned)}`;
          } else { st.streak = 0; fb.className = 'dx-feedback bad'; fb.textContent = `الصَّحِيحُ: ${it.word}`; sfx('wrong'); }
          const sp = document.querySelector('#th-streak');
          if (sp) { sp.textContent = `🔥 ${n(st.streak)}`; sp.classList.toggle('hot', st.streak >= 3); sp.classList.add('pop'); setTimeout(() => sp.classList.remove('pop'), 460); }
          setTimeout(() => { st.i += 1; if (st.i >= pool.length) finish(); else stage(); }, 1700);
        };
      });
    }
    function finish() {
      const pct = st.score / pool.length;
      const stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .5 ? 1 : 0;
      S.tashBest = Math.max(Number(S.tashBest) || 0, st.score);
      S.tashStars = Math.max(Number(S.tashStars) || 0, stars);
      save(); syncTop();
      if (stars >= 2) sfx('win');
      scr().innerHTML = `<div class="dx"><section class="dx-play dx-end">
        <div class="dx-stars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'lit' : ''}" style="animation-delay:${k * .18}s">★</span>`).join('')}</div>
        <div class="dx-big">${n(st.score)} / ${n(pool.length)}</div>
        <div class="dx-badge">✦ رَبَحْتَ ${n(st.earned)} نُقْطَة</div>
        <div class="dx-cta" style="justify-content:center">
          <button class="dx-btn gold" id="th-again">اِلْعَبْ مَرَّةً أُخْرَى</button>
          <a class="dx-btn" href="#tashkeel">رُجُوعٌ</a>
        </div>
      </section></div>`;
      document.querySelector('#th-again').onclick = () => { sfx('tap'); tashGame(); };
    }
    stage();
  }


  /* ---------- لعبة ٥: الإملاء بالكيبورد ---------- */
  const norm = w => (w || '').normalize('NFC').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/\s+/g, '');
  const HARA = [['َ', 'فَتْحَة'], ['ُ', 'ضَمَّة'], ['ِ', 'كَسْرَة'], ['ْ', 'سُكُون'], ['ّ', 'شَدَّة'], ['ً', 'تَنْوِين فَتْح'], ['ٌ', 'تَنْوِين ضَم'], ['ٍ', 'تَنْوِين كَسْر']];
  const keyItems = DICT.words;

  function keyHome() {
    const best = Number(S.keyBest) || 0, stars = Number(S.keyStars) || 0;
    scr().innerHTML = `<div class="dx">
      ${hero('اللَّعِبَةُ الْخَامِسَة', 'الْإِمْلَاءُ', 'بِالْكِيبُورْد',
        'اِسْمَعِ الْكَلِمَةَ ثُمَّ اكْتُبْهَا بِنَفْسِكَ. نَقْبَلُ الْكِتَابَةَ بِدُونِ حَرَكَاتٍ، وَإِذَا ضَبَطْتَ الْحَرَكَاتِ كَامِلَةً تَأْخُذُ نُقْطَةَ إِتْقَانٍ زَائِدَة.',
        `<div class="dx-stat"><b>${n(best)}</b><span>أَفْضَلُ نَتِيجَة</span></div>
         <div class="dx-stat"><b>${n(stars)} ★</b><span>نُجُومُكَ</span></div>
         <div class="dx-stat"><b>${n(keyItems.length)}</b><span>كَلِمَةً</span></div>`,
        `<button class="dx-btn gold" id="kb-start">اِبْدَأِ الْجَوْلَةَ · ٨ كَلِمَات</button><a class="dx-btn" href="#studio">رُجُوعٌ لِلْوِرْشَة</a>`)}
    </div>`;
    document.querySelector('#kb-start').onclick = () => { sfx('tap'); keyGame(); };
  }

  function keyGame() {
    const pool = shuffle(keyItems).slice(0, 8);
    const st = { i: 0, score: 0, streak: 0, streakBest: 0, earned: 0 };
    function stage() {
      const it = pool[st.i];
      scr().innerHTML = `<div class="dx"><section class="dx-play" data-qid="${it.id}">
        <div class="dx-bar">
          <span class="dx-pill">كَلِمَة ${n(st.i + 1)} / ${n(pool.length)}</span>
          <span class="dx-pill" id="kb-streak">🔥 ${n(st.streak)}</span>
          <span class="dx-pill" id="kb-pts">+${n(st.earned)}</span>
        </div>
        <div class="dx-prog"><i style="width:${Math.round((st.i / pool.length) * 100)}%"></i></div>
        <div class="dx-speaker-zone">
          <button class="dx-spk" id="kb-spk" aria-label="اِسْمَعِ الْكَلِمَة">${SPK}</button>
          <div class="dx-waves" id="kb-waves"><i></i><i></i><i></i><i></i><i></i></div>
          <div class="dx-hintline" id="kb-snd">اِسْمَعْ ثُمَّ اكْتُبْ</div>
        </div>
        <div class="dx-typing">
          <input id="kb-in" class="dx-input" type="text" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="اُكْتُبِ الْكَلِمَةَ هُنَا" aria-label="اُكْتُبِ الْكَلِمَة">
          <div class="dx-hara">${HARA.map(([m, nm]) => `<button type="button" class="dx-hbtn" data-m="${m}" aria-label="${nm}">ـ${m}</button>`).join('')}</div>
        </div>
        <div class="dx-cta" style="justify-content:center"><button class="dx-btn gold" id="kb-ok">تَحَقَّقْ</button></div>
        <div class="dx-feedback" id="kb-fb"></div>
      </section></div>`;
      const spk = document.querySelector('#kb-spk'), waves = document.querySelector('#kb-waves'), snd = document.querySelector('#kb-snd');
      const playIt = () => play(`audio/dict/${it.id}.mp3`, (on, err) => {
        spk.classList.toggle('on', !!on); waves.classList.toggle('on', !!on);
        snd.textContent = err ? 'الصَّوْتُ لَمْ يَصِلْ بَعْد' : (on ? 'جَارِي السَّمَاع…' : 'اِضْغَطْ لِلسَّمَاع مَرَّةً أُخْرَى');
      });
      spk.onclick = () => { sfx('tap'); playIt(); };
      setTimeout(playIt, 120);
      const inp = document.querySelector('#kb-in');
      document.querySelectorAll('.dx-hbtn').forEach(b => { b.onclick = () => { const p = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, p) + b.dataset.m + inp.value.slice(p); inp.focus(); inp.setSelectionRange(p + 1, p + 1); sfx('tap'); }; });
      let locked = false;
      const check = () => {
        if (locked) return;
        const typed = inp.value.trim();
        if (!typed) { document.querySelector('#kb-fb').className = 'dx-feedback'; document.querySelector('#kb-fb').textContent = 'اُكْتُبِ الْكَلِمَةَ أَوَّلًا.'; return; }
        locked = true;
        const ok = norm(typed) === norm(it.word);
        const perfect = typed.normalize('NFC') === it.word.normalize('NFC');
        const fb = document.querySelector('#kb-fb');
        inp.disabled = true; document.querySelector('#kb-ok').disabled = true;
        if (ok) {
          st.score += 1; st.streak += 1; st.streakBest = Math.max(st.streakBest, st.streak);
          const bonus = (perfect ? 3 : 0) + (st.streak >= 3 ? 2 : 0), gain = 6 + bonus;
          st.earned += gain; addPoints(gain);
          fb.className = 'dx-feedback good';
          fb.textContent = (perfect ? 'إِتْقَان! كِتَابَةٌ وَضَبْطٌ صَحِيح · ' : 'أَحْسَنْتَ! ') + `+${n(gain)}`;
          sfx(perfect ? 'streak' : 'right');
          document.querySelector('#kb-pts').textContent = `+${n(st.earned)}`;
        } else {
          st.streak = 0; fb.className = 'dx-feedback bad';
          fb.textContent = `الصَّحِيحُ: ${it.word}`; sfx('wrong');
        }
        const sp = document.querySelector('#kb-streak');
        if (sp) { sp.textContent = `🔥 ${n(st.streak)}`; sp.classList.toggle('hot', st.streak >= 3); sp.classList.add('pop'); setTimeout(() => sp.classList.remove('pop'), 460); }
        setTimeout(() => { st.i += 1; if (st.i >= pool.length) finish(); else stage(); }, 1800);
      };
      document.querySelector('#kb-ok').onclick = check;
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    }
    function finish() {
      const pct = st.score / pool.length;
      const stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .5 ? 1 : 0;
      S.keyBest = Math.max(Number(S.keyBest) || 0, st.score);
      S.keyStars = Math.max(Number(S.keyStars) || 0, stars);
      save(); syncTop();
      if (stars >= 2) sfx('win');
      scr().innerHTML = `<div class="dx"><section class="dx-play dx-end">
        <div class="dx-stars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'lit' : ''}" style="animation-delay:${k * .18}s">★</span>`).join('')}</div>
        <div class="dx-big">${n(st.score)} / ${n(pool.length)}</div>
        <div class="dx-badge">✦ رَبَحْتَ ${n(st.earned)} نُقْطَة</div>
        <div class="dx-cta" style="justify-content:center">
          <button class="dx-btn gold" id="kb-again">اِلْعَبْ مَرَّةً أُخْرَى</button>
          <a class="dx-btn" href="#keys">رُجُوعٌ</a>
        </div>
      </section></div>`;
      document.querySelector('#kb-again').onclick = () => { sfx('tap'); keyGame(); };
    }
    stage();
  }


  /* ---------- لعبة ٤: الكتابة على الشاشة ---------- */
  const LETTERS = (window.ABJAD_DATA && window.ABJAD_DATA.letters) || [];
  const letterAudio = (i) => `audio/p${String(i + 1).padStart(2, '0')}.mp3`;

  function writeHome() {
    const best = Number(S.wrBest) || 0, stars = Number(S.wrStars) || 0;
    scr().innerHTML = `<div class="dx">
      ${hero('اللَّعِبَةُ الرَّابِعَة', 'الْكِتَابَةُ', 'عَلَى الشَّاشَة',
        'اِسْمَعْ صَوْتَ الْحَرْفِ، ثُمَّ ارْسُمْهُ بِإِصْبَعِكَ فَوْقَ النَّمُوذَجِ الشَّفَّاف. نُقَيِّمُ رَسْمَكَ بِنَفْسِنَا وَنُخْبِرُكَ إِنْ كَانَ الْحَرْفُ بَائِنًا.',
        `<div class="dx-stat"><b>${n(best)}</b><span>أَفْضَلُ نَتِيجَة</span></div>
         <div class="dx-stat"><b>${n(stars)} ★</b><span>نُجُومُكَ</span></div>
         <div class="dx-stat"><b>${n(LETTERS.length)}</b><span>حَرْفًا</span></div>`,
        `<button class="dx-btn gold" id="wr-start">اِبْدَأِ الْجَوْلَةَ · ٨ حُرُوف</button><a class="dx-btn" href="#studio">رُجُوعٌ لِلْوِرْشَة</a>`)}
    </div>`;
    document.querySelector('#wr-start').onclick = () => { sfx('tap'); writeGame(); };
  }

  function writeGame() {
    const idxs = shuffle(LETTERS.map((l, i) => i)).slice(0, 8);
    const st = { i: 0, score: 0, streak: 0, streakBest: 0, earned: 0 };
    function stage() {
      const li = idxs[st.i], L = LETTERS[li];
      scr().innerHTML = `<div class="dx"><section class="dx-play" data-qid="${L.id}">
        <div class="dx-bar">
          <span class="dx-pill">حَرْف ${n(st.i + 1)} / ${n(idxs.length)}</span>
          <span class="dx-pill" id="wr-streak">🔥 ${n(st.streak)}</span>
          <span class="dx-pill" id="wr-pts">+${n(st.earned)}</span>
        </div>
        <div class="dx-prog"><i style="width:${Math.round((st.i / idxs.length) * 100)}%"></i></div>
        <div class="dx-bar" style="justify-content:center;gap:10px">
          <button class="dx-btn" id="wr-say">◉ اِسْمَعْ صَوْتَ الْحَرْف</button>
          <button class="dx-btn" id="wr-ghost">أَظْهِرِ النَّمُوذَج</button>
        </div>
        <div class="dx-canvas-wrap"><canvas id="wr-ghostc"></canvas><canvas id="wr-draw"></canvas></div>
        <div class="dx-bar" style="justify-content:center;gap:10px">
          <button class="dx-btn" id="wr-clear">اِمْسَحْ</button>
          <button class="dx-btn gold" id="wr-check">تَحَقَّقْ مِنْ رَسْمِي</button>
        </div>
        <div class="dx-feedback" id="wr-fb"></div>
      </section></div>`;
      const ghost = document.querySelector('#wr-ghostc'), draw = document.querySelector('#wr-draw');
      const wrap = document.querySelector('.dx-canvas-wrap');
      const size = Math.min(430, wrap.clientWidth || 340);
      const W = size, H = Math.round(size * 0.82);
      [ghost, draw].forEach(c => { c.width = W; c.height = H; c.style.width = W + 'px'; c.style.height = H + 'px'; });
      const gctx = ghost.getContext('2d'), dctx = draw.getContext('2d');
      const glyph = L.letter;
      const drawGlyph = (ctx, color, alpha) => {
        ctx.clearRect(0, 0, W, H);
        ctx.save();
        ctx.fillStyle = color; ctx.globalAlpha = alpha; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(H * 0.82)}px 'Abjad Naskh', Arial`;
        ctx.fillText(glyph, W / 2, H * 0.54);
        ctx.restore();
      };
      drawGlyph(gctx, '#ffffff', .16);
      document.querySelector('#wr-say').onclick = () => play(letterAudio(li), () => {});
      document.querySelector('#wr-ghost').onclick = () => { drawGlyph(gctx, '#ffd56a', .85); sfx('tap'); };
      document.querySelector('#wr-clear').onclick = () => { dctx.clearRect(0, 0, W, H); sfx('tap'); };
      // الرسم
      let drawing = false, last = null, strokes = 0;
      const pos = e => { const r = draw.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return { x: (t.clientX - r.left) * (W / r.width), y: (t.clientY - r.top) * (H / r.height) }; };
      const line = { w: Math.max(9, Math.round(W * 0.085)), c: '#ffd56a' };
      const start = e => { e.preventDefault(); drawing = true; last = pos(e); strokes += 1; };
      const move = e => {
        if (!drawing) return; e.preventDefault();
        const p = pos(e);
        dctx.strokeStyle = line.c; dctx.lineWidth = line.w; dctx.lineCap = 'round'; dctx.lineJoin = 'round';
        dctx.beginPath(); dctx.moveTo(last.x, last.y); dctx.lineTo(p.x, p.y); dctx.stroke();
        last = p;
      };
      const end = e => { if (e) e.preventDefault(); drawing = false; last = null; };
      draw.addEventListener('pointerdown', start); draw.addEventListener('pointermove', move);
      draw.addEventListener('pointerup', end); draw.addEventListener('pointerleave', end);
      draw.addEventListener('touchstart', start, { passive: false }); draw.addEventListener('touchmove', move, { passive: false });
      draw.addEventListener('touchend', end, { passive: false });
      // التقييم
      function evaluate() {
        const N = 120;
        const mask = (src, isGhost) => {
          const t = document.createElement('canvas'); t.width = N; t.height = N;
          const c = t.getContext('2d');
          c.drawImage(src, 0, 0, N, N);
          const d = c.getImageData(0, 0, N, N).data; const m = new Uint8Array(N * N);
          for (let i = 0; i < N * N; i += 1) m[i] = d[i * 4 + 3] > (isGhost ? 30 : 40) ? 1 : 0;
          return m;
        };
        const g = mask(ghost, true), d = mask(draw, false);
        const near = (m, x, y, r) => {
          for (let dy = -r; dy <= r; dy += 1) for (let dx = -r; dx <= r; dx += 1) {
            const xx = x + dx, yy = y + dy;
            if (xx >= 0 && yy >= 0 && xx < N && yy < N && m[yy * N + xx]) return true;
          }
          return false;
        };
        let gTot = 0, gHit = 0, dTot = 0, dHit = 0;
        for (let y = 0; y < N; y += 1) for (let x = 0; x < N; x += 1) {
          const i = y * N + x;
          if (g[i]) { gTot += 1; if (near(d, x, y, 3)) gHit += 1; }
          if (d[i]) { dTot += 1; if (near(g, x, y, 3)) dHit += 1; }
        }
        return { recall: gTot ? gHit / gTot : 0, precision: dTot ? dHit / dTot : 0, drawn: dTot };
      }
      let locked = false;
      document.querySelector('#wr-check').onclick = () => {
        if (locked) return;
        const r = evaluate();
        const fb = document.querySelector('#wr-fb');
        if (r.drawn < 30) { fb.className = 'dx-feedback'; fb.textContent = 'اُرْسُمِ الْحَرْفَ أَوَّلًا.'; return; }
        locked = true;
        const pass = r.recall >= 0.5 && r.precision >= 0.5;
        drawGlyph(gctx, pass ? '#7ef0b8' : '#ffd56a', .5);
        if (pass) {
          st.score += 1; st.streak += 1; st.streakBest = Math.max(st.streakBest, st.streak);
          const bonus = st.streak >= 3 ? 2 : 0, gain = 6 + bonus;
          st.earned += gain; addPoints(gain);
          fb.className = 'dx-feedback good';
          fb.textContent = `رَسْمٌ جَمِيل! +${n(gain)}`;
          sfx('right');
          document.querySelector('#wr-pts').textContent = `+${n(st.earned)}`;
        } else {
          st.streak = 0; fb.className = 'dx-feedback bad';
          fb.textContent = r.recall < 0.5 ? 'لَمْ تُكْمِلْ كُلَّ الْحَرْف — اُرْسُمْ خُطُوطَهُ كَامِلَةً.' : 'الرَّسْمُ بَعِيدٌ عَنْ شَكْلِ الْحَرْف — اِبْدَأْ مِنْ أَعْلَى الْحَرْف.';
          sfx('wrong');
        }
        const sp = document.querySelector('#wr-streak');
        if (sp) { sp.textContent = `🔥 ${n(st.streak)}`; sp.classList.toggle('hot', st.streak >= 3); sp.classList.add('pop'); setTimeout(() => sp.classList.remove('pop'), 460); }
        setTimeout(() => { st.i += 1; if (st.i >= idxs.length) finish(); else stage(); }, 2000);
      };
    }
    function finish() {
      const pct = st.score / idxs.length;
      const stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .5 ? 1 : 0;
      S.wrBest = Math.max(Number(S.wrBest) || 0, st.score);
      S.wrStars = Math.max(Number(S.wrStars) || 0, stars);
      save(); syncTop();
      if (stars >= 2) sfx('win');
      scr().innerHTML = `<div class="dx"><section class="dx-play dx-end">
        <div class="dx-stars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'lit' : ''}" style="animation-delay:${k * .18}s">★</span>`).join('')}</div>
        <div class="dx-big">${n(st.score)} / ${n(idxs.length)}</div>
        <div class="dx-badge">✦ رَبَحْتَ ${n(st.earned)} نُقْطَة</div>
        <div class="dx-cta" style="justify-content:center">
          <button class="dx-btn gold" id="wr-again">اِلْعَبْ مَرَّةً أُخْرَى</button>
          <a class="dx-btn" href="#write">رُجُوعٌ</a>
        </div>
      </section></div>`;
      document.querySelector('#wr-again').onclick = () => { sfx('tap'); writeGame(); };
    }
    stage();
  }

  const ROUTES = { studio, dict: dictHome, syl: sylHome, tashkeel: tashHome, keys: keyHome, write: writeHome };
  window.ABJAD_GAMES2 = ROUTES;
  const boot = () => { const r = (location.hash || '').slice(1); if (ROUTES[r]) ROUTES[r](); };
  if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(boot, 0);
  else window.addEventListener('DOMContentLoaded', boot);
})();
