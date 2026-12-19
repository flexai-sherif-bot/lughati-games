/* ===== ورشة القراءة والإملاء — محرّك الألعاب الجديدة ===== */
'use strict';
(() => {
  const DATA = window.ABJAD_DICT || { items: [] };
  const NF = new Intl.NumberFormat('ar-SA');
  const n = x => NF.format(x);
  const S = (() => { try { return JSON.parse(localStorage.getItem('abjad-lughati-v1') || '{}') || {}; } catch { return {}; } })();
  const save = () => { try { localStorage.setItem('abjad-lughati-v1', JSON.stringify(S)); } catch {} };
  const syncTop = () => { const t = document.querySelector('#topscore'); if (t) t.textContent = `النِّقَاطُ: ${n(Number(S.points) || 0)}`; };
  const addPoints = x => { S.points = Math.max(0, (Number(S.points) || 0) + x); save(); syncTop(); };
  const screenEl = () => document.querySelector('#screen');
  const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const back = (label) => `<a class="btn" href="#level4" style="margin-bottom:12px;display:inline-flex">‹ ${label}</a>`;

  /* ---------- مؤثرات صوتية ---------- */
  let ac = null, master = null;
  const ctx = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); master = ac.createGain(); master.connect(ac.destination); } if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; };
  function beep(freq, at, dur, type = 'sine', vol = .18) {
    const c = ctx(); if (!c || S.mute) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, c.currentTime + at);
    g.gain.linearRampToValueAtTime(vol, c.currentTime + at + .02);
    g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + at + dur);
    o.connect(g); g.connect(master); o.start(c.currentTime + at); o.stop(c.currentTime + at + dur + .05);
  }
  const sfx = k => {
    if (k === 'right') { beep(660, 0, .16, 'triangle', .2); beep(880, .1, .2, 'triangle', .18); beep(1180, .2, .26, 'sine', .14); }
    else if (k === 'wrong') { beep(220, 0, .22, 'sawtooth', .12); beep(165, .12, .28, 'sawtooth', .1); }
    else if (k === 'streak') { beep(990, 0, .12, 'square', .1); beep(1320, .09, .16, 'square', .09); }
    else if (k === 'win') { [523, 659, 784, 1046].forEach((f, i) => beep(f, i * .13, .3, 'triangle', .16)); }
    else if (k === 'tap') { beep(440, 0, .07, 'sine', .08); }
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

  /* ---------- الصفحة التعريفية ---------- */
  function dictHome() {
    const best = Number(S.dictBest) || 0;
    const stars = Number(S.dictStars) || 0;
    const streak = Number(S.dictStreakBest) || 0;
    screenEl().innerHTML = `<div class="dx">
      <section class="dx-hero">
        <span class="dx-kicker">◈ وِرْشَةُ الْقِرَاءَةِ وَالْإِمْلَاءِ</span>
        <h1>الْإِمْلَاءُ <em>الْمَسْمُوعُ</em></h1>
        <p>اِسْمَعِ الْكَلِمَةَ بِصَوْتِ أُسْتَاذِكَ، ثُمَّ اخْتَرِ الْكِتَابَةَ الصَّحِيحَةَ مِنْ بَيْنِ أَرْبَعِ كِتَابَاتٍ. كُلَّمَا أَجَبْتَ صَحِيحًا زَادَتْ نِقَاطُكَ، وَإِذَا تَابَعْتَ بِدُونِ خَطَأٍ اِشْتَعَلَتْ سِلْسِلَةُ التَّحَدِّي.</p>
        <div class="dx-stats">
          <div class="dx-stat"><b>${n(best)}</b><span>أَفْضَلُ نَتِيجَة</span></div>
          <div class="dx-stat"><b>${n(stars)} ★</b><span>نُجُومُكَ</span></div>
          <div class="dx-stat"><b>${n(streak)}</b><span>أَطْوَلُ سِلْسِلَة</span></div>
        </div>
        <div class="dx-cta">
          <button class="dx-btn gold" id="dx-start">اِبْدَأِ الْجَوْلَةَ · ١٠ أَسْئِلَة</button>
          <a class="dx-btn" href="#level4">رُجُوعٌ لِلْمُسْتَوَى الرَّابِعِ</a>
        </div>
      </section>
      <section class="dx-play" style="min-height:0">
        <div class="dx-bar"><span class="dx-pill">كَيْفَ نَلْعَب؟</span></div>
        <div class="dx-why" style="text-align:right;line-height:2">
          ١ · اِضْغَطِ الزِّرَّ الذَّهَبِيَّ لِتَسْمَعَ الْكَلِمَة.<br>
          ٢ · اِخْتَرِ الْكِتَابَةَ الصَّحِيحَةَ (يُمْكِنُكَ سَمَاعُهَا مَرَّةً أُخْرَى كُلَّمَا أَرَدْت).<br>
          ٣ · بَعْدَ كُلِّ إِجَابَةٍ نُخْبِرُكَ بِالْقَاعِدَةِ الْإِمْلَائِيَّةِ الَّتِي تُمَيِّزُ الْكِتَابَةَ الصَّحِيحَة.
        </div>
      </section>
    </div>`;
    document.querySelector('#dx-start').onclick = () => { sfx('tap'); dictGame(); };
  }

  /* ---------- اللعبة ---------- */
  function dictGame() {
    const pool = shuffle(DATA.items).slice(0, 10);
    const st = { i: 0, score: 0, streak: 0, streakBest: 0, earned: 0 };
    const stage = () => {
      const it = pool[st.i];
      const opts = shuffle([it.w, ...it.d]);
      screenEl().innerHTML = `<div class="dx">
        <section class="dx-play">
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
          <div class="dx-opts" id="dx-opts">
            ${opts.map((o, k) => `<button class="dx-opt" data-v="${o}" data-k="${k + 1}"><span class="mark">✓</span>${o}</button>`).join('')}
          </div>
          <div class="dx-feedback" id="dx-fb"></div>
          <div class="dx-why" id="dx-why" hidden></div>
        </section>
      </div>`;
      const spk = document.querySelector('#dx-spk');
      const waves = document.querySelector('#dx-waves');
      const snd = document.querySelector('#dx-snd');
      const playIt = () => play(`audio/dict/${it.id}.mp3`, (on, err) => {
        spk.classList.toggle('on', !!on); waves.classList.toggle('on', !!on);
        snd.textContent = err ? 'الصَّوْتُ لَمْ يَصِلْ بَعْد' : (on ? 'جَارِي السَّمَاع…' : 'اِضْغَطْ لِلسَّمَاع مَرَّةً أُخْرَى');
      });
      spk.onclick = () => { sfx('tap'); playIt(); };
      setTimeout(playIt, 120);
      let locked = false;
      const choose = (btn) => {
        if (locked) return; locked = true;
        const ok = btn.dataset.v === it.w;
        document.querySelectorAll('.dx-opt').forEach(b => {
          b.disabled = true;
          if (b.dataset.v === it.w) { b.classList.add('ok'); b.querySelector('.mark').textContent = '✓'; }
          if (b === btn && !ok) { b.classList.add('bad'); b.querySelector('.mark').textContent = '✕'; }
        });
        const fb = document.querySelector('#dx-fb');
        const why = document.querySelector('#dx-why');
        why.hidden = false; why.textContent = it.why;
        if (ok) {
          st.score += 1; st.streak += 1; st.streakBest = Math.max(st.streakBest, st.streak);
          const bonus = st.streak >= 3 ? 3 : 0;
          const gain = 5 + bonus;
          st.earned += gain; addPoints(gain);
          fb.className = 'dx-feedback good';
          fb.textContent = bonus ? `أَحْسَنْتَ! سِلْسِلَةٌ ×${n(st.streak)} · +${n(gain)}` : `أَحْسَنْتَ! +${n(gain)}`;
          sfx(streak >= 3 ? 'streak' : 'right');
          const p = document.querySelector('#dx-pts'); if (p) p.textContent = `+${n(st.earned)}`;
        } else {
          st.streak = 0;
          fb.className = 'dx-feedback bad';
          fb.textContent = `الْكِتَابَةُ الصَّحِيحَةُ: ${it.w}`;
          sfx('wrong');
        }
        const sp = document.querySelector('#dx-streak');
        if (sp) { sp.textContent = `🔥 ${n(st.streak)}`; sp.classList.toggle('hot', st.streak >= 3); sp.classList.add('pop'); setTimeout(() => sp.classList.remove('pop'), 460); }
        setTimeout(() => { st.i += 1; if (st.i >= pool.length) finish(); else stage(); }, 1500);
      };
      document.querySelectorAll('.dx-opt').forEach(b => { b.onclick = () => choose(b); });
      document.addEventListener('keydown', function key(e) {
        const k = Number(e.key);
        if (k >= 1 && k <= opts.length) { const b = document.querySelector(`.dx-opt[data-k="${k}"]`); if (b && !b.disabled) choose(b); }
        document.removeEventListener('keydown', key);
      }, { once: true });
    };

    function finish() {
      const pct = st.score / pool.length;
      const stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .5 ? 1 : 0;
      S.dictBest = Math.max(Number(S.dictBest) || 0, st.score);
      S.dictStars = Math.max(Number(S.dictStars) || 0, stars);
      S.dictStreakBest = Math.max(Number(S.dictStreakBest) || 0, st.streakBest);
      save(); syncTop();
      if (stars >= 2) sfx('win');
      screenEl().innerHTML = `<div class="dx"><section class="dx-play dx-end">
        <div class="dx-stars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'lit' : ''}" style="animation-delay:${k * .18}s">★</span>`).join('')}</div>
        <div class="dx-big">${n(st.score)} / ${n(pool.length)}</div>
        <div class="dx-badge">✦ رَبَحْتَ ${n(st.earned)} نُقْطَة · أَطْوَلُ سِلْسِلَة ${n(st.streakBest)}</div>
        <div class="dx-why">${stars === 3 ? 'مُمْتَاز! إِمْلَاؤُكَ قَوِيٌّ.' : stars === 2 ? 'جَيِّدٌ جِدًّا، بَقِيَ الْقَلِيل.' : stars === 1 ? 'بِدَايَةٌ طَيِّبَة، أَعِدِ الْمُحَاوَلَةَ.' : 'لَا بَأْس، اِسْمَعْ جَيِّدًا وَحَاوِلْ مَرَّةً أُخْرَى.'}</div>
        <div class="dx-cta" style="justify-content:center">
          <button class="dx-btn gold" id="dx-again">اِلْعَبْ مَرَّةً أُخْرَى</button>
          <a class="dx-btn" href="#dict">رُجُوعٌ</a>
        </div>
      </section></div>`;
      document.querySelector('#dx-again').onclick = () => { sfx('tap'); dictGame(); };
    }
    stage();
  }

  const ROUTES = { dict: dictHome };
  window.ABJAD_GAMES2 = ROUTES;
  // لو الصفحة اتفتحت على مسار من مساراتنا قبل ما الملف يتحمّل، نرسمه دلوقتي
  const boot = () => { const r = (location.hash || '').slice(1); if (ROUTES[r]) ROUTES[r](); };
  if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(boot, 0);
  else window.addEventListener('DOMContentLoaded', boot);
})();
