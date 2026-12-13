// ===== لعبة التصويب على مهارات نافس — نسخة ٢ (canvas) =====
(function () {
  'use strict';

  var ROUNDS = [
    { p: 'صوّب على الفعل', t: [['كَتَبَ', 1], ['كِتاب', 0], ['مَكْتَبَة', 0], ['في', 0]] },
    { p: 'صوّب على الاسم', t: [['مَدْرَسَة', 1], ['ذَهَبَ', 0], ['إِلى', 0], ['يَلْعَبُ', 0]] },
    { p: 'صوّب على الحرف', t: [['مِنْ', 1], ['بَيْت', 0], ['قَرَأَ', 0], ['طالِب', 0]] },
    { p: 'صوّب على الفعل', t: [['يَقْرَأُ', 1], ['دَرْس', 0], ['سَبُّورَة', 0], ['عَنْ', 0]] },
    { p: 'صوّب على المثنى', t: [['طالِبانِ', 1], ['طُلّاب', 0], ['طالِب', 0], ['مُعَلِّمونَ', 0]] },
    { p: 'صوّب على الجمع', t: [['مُعَلِّمونَ', 1], ['مُعَلِّمانِ', 0], ['مُعَلِّم', 0], ['كِتابانِ', 0]] },
    { p: 'صوّب على المفرد', t: [['قَلَم', 1], ['قَلَمانِ', 0], ['أَقْلام', 0], ['كُتُب', 0]] },
    { p: 'صوّب على المثنى', t: [['كِتابانِ', 1], ['كُتُب', 0], ['كِتاب', 0], ['مُسْلِمونَ', 0]] },
    { p: 'صوّب على مُرادِف: فَرِح', t: [['مَسْرور', 1], ['حَزين', 0], ['غاضِب', 0], ['خائِف', 0]] },
    { p: 'صوّب على ضِدّ: كَبير', t: [['صَغير', 1], ['ضَخْم', 0], ['عَظيم', 0], ['واسِع', 0]] },
    { p: 'صوّب على مُرادِف: سَريع', t: [['عَجول', 1], ['بَطيء', 0], ['ثَقيل', 0], ['هادِئ', 0]] },
    { p: 'صوّب على ضِدّ: نَظيف', t: [['مُلَوَّث', 1], ['نَقِيّ', 0], ['جَميل', 0], ['لامِع', 0]] },
    { p: 'صوّب على الكلمة اللي فيها لام شمسية', t: [['الشَّمْس', 1], ['القَمَر', 0], ['الكِتاب', 0], ['الباب', 0]] },
    { p: 'صوّب على الكلمة اللي فيها لام قمرية', t: [['القَمَر', 1], ['الشَّمْس', 0], ['النُّور', 0], ['الرَّمْل', 0]] },
    { p: 'صوّب على الكلمة اللي فيها لام شمسية', t: [['الرَّمْل', 1], ['العِلْم', 0], ['الوَرْد', 0], ['الماء', 0]] },
    { p: 'صوّب على الكلمة اللي فيها لام قمرية', t: [['العِلْم', 1], ['الدَّرْس', 0], ['الشَّجَر', 0], ['التَّمْر', 0]] },
    { p: 'صوّب على الكلمة المَعْرِفة', t: [['الكِتاب', 1], ['كِتاب', 0], ['قَلَم', 0], ['بَيْت', 0]] },
    { p: 'صوّب على الكلمة النَّكِرة', t: [['بَيْت', 1], ['البَيْت', 0], ['الكِتاب', 0], ['المَدْرَسَة', 0]] },
    { p: 'صوّب على الكلمة المَعْرِفة', t: [['هذا', 1], ['وَلَد', 0], ['شَجَرَة', 0], ['طَريق', 0]] },
    { p: 'صوّب على الكلمة النَّكِرة', t: [['قَلَم', 1], ['القَلَم', 0], ['المُعَلِّم', 0], ['هذه', 0]] },
    { p: 'صوّب على الفعل الماضي', t: [['كَتَبَ', 1], ['يَكْتُبُ', 0], ['اكْتُبْ', 0], ['كِتابَة', 0]] },
    { p: 'صوّب على فعل الأمر', t: [['اقْرَأْ', 1], ['قَرَأَ', 0], ['يَقْرَأُ', 0], ['قِراءَة', 0]] },
    { p: 'صوّب على الفعل المضارع', t: [['يَلْعَبُ', 1], ['لَعِبَ', 0], ['الْعَبْ', 0], ['لُعْبَة', 0]] },
    { p: 'صوّب على الاسم', t: [['شَجَرَة', 1], ['يَجْري', 0], ['في', 0], ['ثُمَّ', 0]] }
  ];

  var FONT = '"Cairo","Tajawal","Segoe UI",Tahoma,sans-serif';
  var root, cv, ctx, W = 0, H = 0, DPR = 1, raf = 0, lastT = 0;
  var G = null, actx = null;
  var stars = [], clouds = [];

  function css() {
    if (document.getElementById('sh-css')) return;
    var s = document.createElement('style');
    s.id = 'sh-css';
    s.textContent =
      '.sh-wrap{position:fixed;inset:0;z-index:99997;display:none;overflow:hidden;background:#0b0f2a;font-family:' + FONT + ';touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}'
      + '.sh-wrap.on{display:block}'
      + '.sh-wrap canvas{display:block;width:100%;height:100%}'
      + '.sh-close{position:absolute;top:12px;left:12px;z-index:6;width:42px;height:42px;border-radius:50%;border:2px solid rgba(255,255,255,.32);background:rgba(10,14,40,.62);color:#fff;font-size:28px;line-height:1;font-weight:900;line-height:1;cursor:pointer}'
      + '.sh-ov{position:absolute;inset:0;z-index:7;display:none;align-items:center;justify-content:center;padding:16px;background:radial-gradient(circle at 50% 38%,rgba(18,14,52,.55),rgba(6,8,24,.93))}'
      + '.sh-ov.on{display:flex}'
      + '.sh-card{width:min(560px,94vw);max-height:92vh;overflow:auto;background:linear-gradient(165deg,rgba(24,20,64,.97),rgba(10,12,34,.98));border:2px solid rgba(255,216,77,.45);border-radius:24px;padding:22px 20px;text-align:center;color:#eef4ff;box-shadow:0 24px 60px rgba(0,0,0,.6)}'
      + '.sh-card h2{margin:0 0 10px;font-size:clamp(22px,6vw,32px);color:#ffd84d;font-weight:900}'
      + '.sh-card p{margin:0 0 16px;font-size:clamp(13px,3.7vw,16px);line-height:1.75;opacity:.92}'
      + '.sh-card .sh-big{font-size:clamp(28px,8vw,42px);font-weight:900;color:#ffd84d;margin:6px 0 2px}'
      + '.sh-btn{border:0;border-radius:999px;padding:14px 34px;font-family:inherit;font-size:clamp(16px,4.4vw,20px);font-weight:900;color:#20180a;background:linear-gradient(180deg,#ffe27a,#f7b733);cursor:pointer;box-shadow:0 10px 26px rgba(247,183,51,.35)}'
      + '.sh-btn:active{transform:scale(.97)}'
      + '.sh-note{margin-top:14px;font-size:11.5px;line-height:1.8;opacity:.62}'
      + '.sh-keys{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 16px}'
      + '.sh-keys span{font-size:11.5px;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,216,77,.4);background:rgba(255,216,77,.1);color:#ffe9a8}';
    document.head.appendChild(s);
  }

  function boot() {
    if (root) return;
    css();
    root = document.createElement('div');
    root.className = 'sh-wrap';
    root.id = 'sh-root';
    root.innerHTML =
      '<canvas id="sh-cv"></canvas>'
      + '<button class="sh-close" id="sh-close" aria-label="إغلاق">×</button>'
      + '<div class="sh-ov on" id="sh-start"><div class="sh-card">'
      + '<h2>🎯 لعبة التصويب</h2>'
      + '<p>الكلمات بتطير قدامك.. صوّب على الصح منها بسرعة.<br>٣ قلوب، و٩٠ ثانية، وكل تصويبة متتالية بتزوّد نقطك.</p>'
      + '<div class="sh-keys"><span>اسم وفعل وحرف</span><span>مفرد ومثنى وجمع</span><span>ترادف وتضاد</span><span>لام شمسية وقمرية</span><span>نكرة ومعرفة</span><span>أزمنة الفعل</span></div>'
      + '<button class="sh-btn" id="sh-go">ابدأ اللعب</button>'
      + '<div class="sh-note">دوس على الكلمة نفسها وهي طايرة — باللمس على الموبايل أو بالماوس على الكمبيوتر.</div>'
      + '</div></div>'
      + '<div class="sh-ov" id="sh-end"><div class="sh-card">'
      + '<h2 id="sh-end-t">خلص الوقت!</h2>'
      + '<div class="sh-big" id="sh-end-score">0</div>'
      + '<p id="sh-end-sub">نقطة</p>'
      + '<button class="sh-btn" id="sh-again">العب تاني</button>'
      + '<div class="sh-note" id="sh-best"></div>'
      + '</div></div>';
    document.body.appendChild(root);
    cv = root.querySelector('#sh-cv');
    ctx = cv.getContext('2d');
    root.querySelector('#sh-close').addEventListener('click', close);
    root.querySelector('#sh-go').addEventListener('click', function () { start(); });
    root.querySelector('#sh-again').addEventListener('click', function () { start(); });
    cv.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('resize', resize);
    resize();
  }

  function resize() {
    if (!root) return;
    W = root.clientWidth || window.innerWidth;
    H = root.clientHeight || window.innerHeight;
    DPR = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildScenery();
  }

  function buildScenery() {
    stars = [];
    var n = Math.round((W * H) / 16000);
    for (var i = 0; i < n; i++) {
      stars.push({ x: Math.random() * W, y: Math.random() * H * 0.62, r: 0.6 + Math.random() * 1.5, ph: Math.random() * 6.28, sp: 0.6 + Math.random() * 1.6 });
    }
    clouds = [];
    for (var j = 0; j < 5; j++) {
      clouds.push({ x: Math.random() * W, y: H * (0.1 + Math.random() * 0.42), s: 40 + Math.random() * 90, v: 6 + Math.random() * 12, a: 0.06 + Math.random() * 0.1 });
    }
  }

  function sound(kind) {
    try {
      if (!actx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        actx = new AC();
      }
      if (actx.state === 'suspended') actx.resume();
      var t = actx.currentTime;
      function beep(freq, dur, type, vol, at) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = type || 'sine';
        o.frequency.setValueAtTime(freq, t + at);
        g.gain.setValueAtTime(0, t + at);
        g.gain.linearRampToValueAtTime(vol, t + at + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0008, t + at + dur);
        o.connect(g); g.connect(actx.destination);
        o.start(t + at); o.stop(t + at + dur + 0.02);
      }
      if (kind === 'good') { beep(660, 0.09, 'triangle', 0.18, 0); beep(990, 0.13, 'triangle', 0.15, 0.07); }
      else if (kind === 'combo') { beep(880, 0.08, 'square', 0.12, 0); beep(1180, 0.1, 'square', 0.1, 0.06); beep(1480, 0.12, 'square', 0.09, 0.12); }
      else if (kind === 'bad') { beep(180, 0.22, 'sawtooth', 0.16, 0); beep(120, 0.24, 'sawtooth', 0.12, 0.05); }
      else if (kind === 'round') { beep(523, 0.1, 'sine', 0.14, 0); beep(659, 0.1, 'sine', 0.13, 0.09); beep(784, 0.16, 'sine', 0.12, 0.18); }
      else if (kind === 'end') { beep(523, 0.18, 'triangle', 0.14, 0); beep(392, 0.2, 'triangle', 0.13, 0.16); beep(262, 0.34, 'triangle', 0.13, 0.34); }
    } catch (e) { /* الصوت اختياري */ }
  }

  function start() {
    boot();
    root.querySelector('#sh-start').classList.remove('on');
    root.querySelector('#sh-end').classList.remove('on');
    var order = [];
    for (var i = 0; i < ROUNDS.length; i++) order.push(i);
    for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var tmp = order[k]; order[k] = order[j]; order[j] = tmp; }
    G = {
      mode: 'play', score: 0, combo: 0, best: 0, lives: 3, round: 0, hits: 0, misses: 0,
      order: order.slice(0, 10), words: [], parts: [], time: 90, prompt: '', shake: 0, scene: 0,
      flash: 0, flashCol: '#22c55e', msg: '', msgT: 0, wait: 0, t: 0
    };
    try { G.best = parseInt(localStorage.getItem('lughati_shoot_best') || '0', 10) || 0; } catch (e) { G.best = 0; }
    nextRound();
    lastT = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function nextRound() {
    if (!G) return;
    if (G.round >= G.order.length) { endGame(true); return; }
    var r = ROUNDS[G.order[G.round]];
    G.round++;
    G.scene = (G.round - 1) % 3;
    G.prompt = r.p;
    G.words = [];
    G.wait = 0;
    var mul = 1 + (G.round - 1) * 0.15;
    for (var i = 0; i < r.t.length; i++) spawnWord(r.t[i][0], r.t[i][1] === 1, mul, i);
  }

  function spawnWord(text, ok, mul, idx) {
    var fs = Math.max(15, Math.min(26, W / 30));
    ctx.font = '900 ' + fs + 'px ' + FONT;
    var tw = ctx.measureText(text).width;
    var w = tw + fs * 2.2;
    var h = fs * 1.9;
    var side = Math.floor(Math.random() * 4);
    var pad = 24;
    var x, y, tx, ty;
    if (side === 0) { x = -w; y = pad + Math.random() * (H * 0.55); }
    else if (side === 1) { x = W + w; y = pad + Math.random() * (H * 0.55); }
    else if (side === 2) { x = pad + Math.random() * (W - pad * 2); y = -h; }
    else { x = pad + Math.random() * (W - pad * 2); y = H + h; }
    tx = W * (0.18 + Math.random() * 0.64);
    ty = H * (0.34 + Math.random() * 0.4);
    var dx = tx - x, dy = ty - y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    var sp = (70 + Math.random() * 60) * mul;
    G.words.push({
      text: text, ok: ok, x: x, y: y, w: w, h: h, fs: fs,
      vx: dx / d * sp, vy: dy / d * sp,
      ph: Math.random() * 6.28, bad: 0, born: 0
    });
  }

  function burst(x, y, n, col) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 260;
      G.parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, life: 0.5 + Math.random() * 0.45, max: 0.95, col: col || '#ffd84d', r: 1.6 + Math.random() * 2.6 });
    }
  }

  function onDown(e) {
    if (!G || G.mode !== 'play') return;
    var rect = cv.getBoundingClientRect();
    var x = (e.clientX || 0) - rect.left, y = (e.clientY || 0) - rect.top;
    for (var i = G.words.length - 1; i >= 0; i--) {
      var w = G.words[i];
      if (x > w.x - w.w / 2 - 8 && x < w.x + w.w / 2 + 8 && y > w.y - w.h / 2 - 8 && y < w.y + w.h / 2 + 8) {
        hit(w, i);
        return;
      }
    }
    burst(x, y, 5, '#8fb7ff');
  }

  function hit(w, i) {
    if (w.ok) {
      G.words.splice(i, 1);
      G.combo++;
      G.hits++;
      var gain = 10 + (G.combo - 1) * 3;
      G.score += gain;
      burst(w.x, w.y, 34, '#ffd84d');
      burst(w.x, w.y, 12, '#fff');
      G.flash = 0.35; G.flashCol = '#22c55e';
      G.msg = '+' + gain + (G.combo > 1 ? '  ×' + G.combo : '');
      G.msgT = 0.9;
      sound(G.combo >= 3 ? 'combo' : 'good');
      if (G.combo >= 3) { G.msg = 'سلسلة ×' + G.combo + '  +' + gain; }
      G.wait = 0.55;
      G.words = [];
    } else {
      w.bad = 0.5;
      G.combo = 0;
      G.misses++;
      G.lives--;
      G.shake = 14;
      G.flash = 0.4; G.flashCol = '#ef4444';
      burst(w.x, w.y, 14, '#ef4444');
      sound('bad');
      var d = Math.sqrt(w.vx * w.vx + w.vy * w.vy) || 1;
      w.vx = w.vx / d * 320; w.vy = w.vy / d * 320;
      if (G.lives <= 0) { setTimeout(function () { if (G && G.mode === 'play') endGame(false); }, 380); }
    }
  }

  function endGame(win) {
    if (!G) return;
    G.mode = 'end';
    sound('end');
    var best = G.best;
    if (G.score > best) { best = G.score; try { localStorage.setItem('lughati_shoot_best', String(best)); } catch (e) { } }
    root.querySelector('#sh-end-t').textContent = win ? 'أتممت كل الجولات! 🏆' : (G.lives <= 0 ? 'خلصت القلوب 💔' : 'خلص الوقت ⏱');
    root.querySelector('#sh-end-score').textContent = String(G.score);
    root.querySelector('#sh-end-sub').textContent = 'نقطة • ' + G.hits + ' تصويبة صح • ' + G.misses + ' غلط • أعلى نتيجة ' + best;
    root.querySelector('#sh-end').classList.add('on');
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    if (!G) return;
    var dt = lastT ? Math.min(0.05, (ts - lastT) / 1000) : 0.016;
    lastT = ts;
    G.t += dt;
    update(dt);
    draw(G.t);
  }

  function update(dt) {
    if (!G) return;
    if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 40);
    if (G.flash > 0) G.flash = Math.max(0, G.flash - dt * 1.6);
    if (G.msgT > 0) G.msgT = Math.max(0, G.msgT - dt);
    var i, p;
    for (i = G.parts.length - 1; i >= 0; i--) {
      p = G.parts[i];
      p.life -= dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vy += 320 * dt; p.vx *= 0.985;
      if (p.life <= 0) G.parts.splice(i, 1);
    }
    if (G.mode !== 'play') return;
    G.time -= dt;
    if (G.time <= 0) { G.time = 0; endGame(false); return; }
    for (i = 0; i < G.words.length; i++) {
      var w = G.words[i];
      w.x += w.vx * dt; w.y += w.vy * dt;
      if (w.bad > 0) w.bad = Math.max(0, w.bad - dt);
      var mx = w.w / 2 + 4, my = w.h / 2 + 4;
      if (w.x < mx) { w.x = mx; w.vx = Math.abs(w.vx); }
      if (w.x > W - mx) { w.x = W - mx; w.vx = -Math.abs(w.vx); }
      if (w.y < my + 8) { w.y = my + 8; w.vy = Math.abs(w.vy); }
      if (w.y > H - my - 8) { w.y = H - my - 8; w.vy = -Math.abs(w.vy); }
    }
    if (G.wait > 0) {
      G.wait -= dt;
      if (G.wait <= 0) nextRound();
    }
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function draw(t) {
    ctx.save();
    if (G && G.shake > 0) {
      ctx.translate((Math.random() - 0.5) * G.shake, (Math.random() - 0.5) * G.shake);
    }
    drawScene(t, G ? G.scene : 0);
    if (!G) { ctx.restore(); return; }
    var i, w, p;

    for (i = 0; i < G.parts.length; i++) {
      p = G.parts[i];
      var a = Math.max(0, p.life / p.max);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.col;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.4 + a), 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (i = 0; i < G.words.length; i++) {
      w = G.words[i];
      var bob = Math.sin(t * 2.2 + w.ph) * 4;
      var y = w.y + bob;
      var bad = w.bad > 0 ? w.bad / 0.5 : 0;
      var jit = bad > 0 ? (Math.random() - 0.5) * 12 * bad : 0;
      ctx.font = '900 ' + w.fs + 'px ' + FONT;
      var need = ctx.measureText(w.text).width + w.fs * 2.2;
      if (need > w.w) w.w = need;
      ctx.save();
      ctx.translate(w.x + jit, y);
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = bad > 0 ? 'rgba(239,68,68,.9)' : 'rgba(255,183,3,.55)';
      ctx.shadowBlur = 18;
      var grad = ctx.createLinearGradient(0, -w.h / 2, 0, w.h / 2);
      if (bad > 0) { grad.addColorStop(0, '#7f1d1d'); grad.addColorStop(1, '#3f0a0a'); }
      else { grad.addColorStop(0, 'rgba(30,26,74,.96)'); grad.addColorStop(1, 'rgba(16,12,44,.96)'); }
      ctx.fillStyle = grad;
      roundRect(ctx, -w.w / 2, -w.h / 2, w.w, w.h, w.h / 2.6);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = bad > 0 ? '#ef4444' : 'rgba(255,216,77,.85)';
      ctx.stroke();
      ctx.fillStyle = bad > 0 ? '#ffe4e6' : '#fff7dd';
      ctx.font = '900 ' + w.fs + 'px ' + FONT;
      ctx.fillText(w.text, 0, 1);
      ctx.restore();
    }

    if (G.flash > 0) {
      ctx.globalAlpha = G.flash * 0.45;
      ctx.fillStyle = G.flashCol;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    drawHud();
    ctx.restore();
  }

  // ===== مشاهد أرض المعركة (مرسومة) =====
  var SCENE_DEFS = [
    { key: 'village', sky: ['#0f1c44', '#274a78', '#8a5f6e', '#e79a5c'], sun: 'rgba(255,196,120,.55)', ground: ['#3c6b3d', '#254a2a'], hill: '#1d3350' },
    { key: 'forest', sky: ['#123a4a', '#2f6b6b', '#7fa86a', '#d8c98a'], sun: 'rgba(255,236,170,.45)', ground: ['#2f5f38', '#1c3f26'], hill: '#1b3a30' },
    { key: 'desert', sky: ['#2a1a44', '#7a3f56', '#c9703f', '#f0b072'], sun: 'rgba(255,214,150,.6)', ground: ['#b98a52', '#8a6136'], hill: '#4a2c46' }
  ];
  var LAYOUT = { key: '', data: null };

  function lcg(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  function layoutScene(idx) {
    var key = idx + '|' + Math.round(W) + 'x' + Math.round(H);
    if (LAYOUT.key === key) return LAYOUT.data;
    var r = lcg(idx * 7919 + 41);
    var hy = H * 0.60;
    var d = { hy: hy, houses: [], trees: [], rocks: [], crates: [], fences: [], clouds: [], hills: [], tufts: [] };
    var i;
    for (i = 0; i < 6; i++) {
      d.clouds.push({ x: r() * W, y: H * (0.06 + r() * 0.3), s: 34 + r() * 80, v: 4 + r() * 9, a: 0.10 + r() * 0.14 });
    }
    if (idx === 0) {
      for (i = 0; i < 7; i++) {
        var hw = W * (0.09 + r() * 0.07);
        d.houses.push({ x: W * (0.04 + r() * 0.86), y: hy + r() * H * 0.06, w: hw, h: hw * (0.55 + r() * 0.35), tone: r() });
      }
      for (i = 0; i < 9; i++) d.trees.push({ x: r() * W, y: hy + r() * H * 0.3, s: 18 + r() * 26, kind: r() > 0.55 ? 'pine' : 'round' });
      for (i = 0; i < 6; i++) d.crates.push({ x: r() * W, y: H * (0.74 + r() * 0.2), s: 12 + r() * 14 });
      for (i = 0; i < 4; i++) d.fences.push({ x: r() * W, y: hy + H * (0.1 + r() * 0.18), n: 4 + Math.floor(r() * 4) });
    } else if (idx === 1) {
      for (i = 0; i < 14; i++) d.trees.push({ x: r() * W, y: hy + r() * H * 0.34, s: 22 + r() * 34, kind: r() > 0.4 ? 'pine' : 'round' });
      for (i = 0; i < 7; i++) d.rocks.push({ x: r() * W, y: H * (0.7 + r() * 0.25), s: 14 + r() * 24 });
      for (i = 0; i < 5; i++) d.crates.push({ x: r() * W, y: H * (0.76 + r() * 0.18), s: 12 + r() * 12 });
      for (i = 0; i < 2; i++) d.houses.push({ x: W * (0.1 + r() * 0.8), y: hy + H * 0.05, w: W * 0.1, h: W * 0.07, tone: 0.6 });
    } else {
      for (i = 0; i < 8; i++) d.trees.push({ x: r() * W, y: hy + r() * H * 0.28, s: 24 + r() * 26, kind: 'palm' });
      for (i = 0; i < 6; i++) d.rocks.push({ x: r() * W, y: H * (0.7 + r() * 0.26), s: 12 + r() * 20 });
      for (i = 0; i < 3; i++) d.houses.push({ x: W * (0.1 + r() * 0.8), y: hy + r() * H * 0.06, w: W * 0.1, h: W * 0.06, tone: 0.3 });
      for (i = 0; i < 3; i++) d.crates.push({ x: r() * W, y: H * (0.78 + r() * 0.16), s: 12 + r() * 12 });
    }
    for (i = 0; i < 3; i++) {
      d.hills.push({ base: hy - H * (0.02 + i * 0.02), amp: 30 - i * 8, sp: 0.2 + i * 0.15 });
    }
    for (i = 0; i < 90; i++) d.tufts.push({ x: r() * W, y: hy + r() * (H - hy), h: 4 + r() * 9, a: 0.2 + r() * 0.35 });
    LAYOUT.key = key; LAYOUT.data = d;
    return d;
  }

  function drawHouse(c, h, sc) {
    var wall = h.tone > 0.66 ? '#c9b48e' : (h.tone > 0.33 ? '#a98f6a' : '#8d7355');
    var roof = h.tone > 0.66 ? '#8a3b32' : (h.tone > 0.33 ? '#5e3a2c' : '#4a2f28');
    c.fillStyle = 'rgba(0,0,0,.18)';
    c.beginPath(); c.ellipse(h.x, h.y + 3, h.w * 0.55, h.h * 0.12, 0, 0, 6.2832); c.fill();
    c.fillStyle = wall;
    c.fillRect(h.x - h.w / 2, h.y - h.h, h.w, h.h);
    c.fillStyle = 'rgba(0,0,0,.14)';
    c.fillRect(h.x - h.w / 2, h.y - h.h * 0.3, h.w, h.h * 0.3);
    c.fillStyle = roof;
    c.beginPath();
    c.moveTo(h.x - h.w * 0.62, h.y - h.h);
    c.lineTo(h.x, h.y - h.h - h.w * 0.42);
    c.lineTo(h.x + h.w * 0.62, h.y - h.h);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,208,120,.9)';
    c.fillRect(h.x - h.w * 0.34, h.y - h.h * 0.78, h.w * 0.2, h.h * 0.2);
    c.fillRect(h.x + h.w * 0.14, h.y - h.h * 0.78, h.w * 0.2, h.h * 0.2);
    c.fillStyle = 'rgba(30,20,14,.82)';
    c.fillRect(h.x - h.w * 0.12, h.y - h.h * 0.4, h.w * 0.24, h.h * 0.4);
    // دخان
    if (h.tone > 0.6) {
      var t = sc.t;
      for (var k = 0; k < 3; k++) {
        var p = ((t * 0.25 + k * 0.33 + h.tone) % 1);
        c.globalAlpha = 0.18 * (1 - p);
        c.fillStyle = '#e8e2d6';
        c.beginPath();
        c.arc(h.x + h.w * 0.3 + p * 26, h.y - h.h - h.w * 0.45 - p * 60, 5 + p * 14, 0, 6.2832);
        c.fill();
      }
      c.globalAlpha = 1;
    }
  }

  function drawTree(c, tr, t) {
    var sway = Math.sin(t * 1.1 + tr.x * 0.01) * 2.2;
    c.fillStyle = '#4a3524';
    c.fillRect(tr.x - tr.s * 0.06, tr.y - tr.s * 0.55, tr.s * 0.12, tr.s * 0.55);
    if (tr.kind === 'pine') {
      c.fillStyle = '#1f4a2e';
      for (var k = 0; k < 3; k++) {
        var w = tr.s * (0.9 - k * 0.22);
        var y = tr.y - tr.s * (0.5 + k * 0.35);
        c.beginPath();
        c.moveTo(tr.x - w / 2 + sway, y);
        c.lineTo(tr.x + sway, y - tr.s * 0.55);
        c.lineTo(tr.x + w / 2 + sway, y);
        c.closePath(); c.fill();
      }
    } else if (tr.kind === 'palm') {
      c.fillStyle = '#2e6b3a';
      for (var j = 0; j < 6; j++) {
        var a = (j / 6) * 6.2832;
        c.beginPath();
        c.ellipse(tr.x + Math.cos(a) * tr.s * 0.3 + sway, tr.y - tr.s * 0.62 + Math.sin(a) * tr.s * 0.14, tr.s * 0.34, tr.s * 0.11, a * 0.5, 0, 6.2832);
        c.fill();
      }
    } else {
      c.fillStyle = '#2c5e35';
      c.beginPath(); c.arc(tr.x + sway, tr.y - tr.s * 0.7, tr.s * 0.42, 0, 6.2832); c.fill();
      c.fillStyle = '#3a7543';
      c.beginPath(); c.arc(tr.x - tr.s * 0.2 + sway, tr.y - tr.s * 0.8, tr.s * 0.3, 0, 6.2832); c.fill();
      c.beginPath(); c.arc(tr.x + tr.s * 0.22 + sway, tr.y - tr.s * 0.78, tr.s * 0.26, 0, 6.2832); c.fill();
    }
  }

  function drawCrate(c, b) {
    c.fillStyle = '#8a6234';
    c.fillRect(b.x - b.s / 2, b.y - b.s, b.s, b.s);
    c.strokeStyle = 'rgba(40,26,14,.8)';
    c.lineWidth = 2;
    c.strokeRect(b.x - b.s / 2, b.y - b.s, b.s, b.s);
    c.beginPath();
    c.moveTo(b.x - b.s / 2, b.y - b.s); c.lineTo(b.x + b.s / 2, b.y);
    c.moveTo(b.x + b.s / 2, b.y - b.s); c.lineTo(b.x - b.s / 2, b.y);
    c.stroke();
  }

  function drawFence(c, f) {
    c.strokeStyle = '#7a5a38';
    c.lineWidth = 3;
    var gap = 14;
    for (var i = 0; i < f.n; i++) {
      c.beginPath();
      c.moveTo(f.x + i * gap, f.y);
      c.lineTo(f.x + i * gap, f.y - 20);
      c.stroke();
    }
    c.beginPath();
    c.moveTo(f.x, f.y - 14); c.lineTo(f.x + (f.n - 1) * gap, f.y - 14);
    c.moveTo(f.x, f.y - 6); c.lineTo(f.x + (f.n - 1) * gap, f.y - 6);
    c.stroke();
  }

  function drawScene(t, idx) {
    var def = SCENE_DEFS[idx % SCENE_DEFS.length];
    var d = layoutScene(idx % SCENE_DEFS.length);
    var hy = d.hy;

    var g = ctx.createLinearGradient(0, 0, 0, hy);
    g.addColorStop(0, def.sky[0]);
    g.addColorStop(0.45, def.sky[1]);
    g.addColorStop(0.78, def.sky[2]);
    g.addColorStop(1, def.sky[3]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, hy + 4);

    // الشمس
    var sx = W * 0.74, sy = hy * 0.62, r = Math.max(W, H) * 0.34;
    var rg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
    rg.addColorStop(0, def.sun);
    rg.addColorStop(0.4, 'rgba(255,180,110,.12)');
    rg.addColorStop(1, 'rgba(255,140,80,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, hy);

    // سحاب
    var i;
    for (i = 0; i < d.clouds.length; i++) {
      var c = d.clouds[i];
      c.x += c.v * 0.016;
      if (c.x - c.s > W) c.x = -c.s;
      ctx.globalAlpha = c.a;
      ctx.fillStyle = '#fff1d6';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, c.s, c.s * 0.32, 0, 0, 6.2832);
      ctx.ellipse(c.x + c.s * 0.45, c.y + 5, c.s * 0.6, c.s * 0.24, 0, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // جبال بعيدة
    for (i = 0; i < d.hills.length; i++) {
      var hl = d.hills[i];
      ctx.fillStyle = i === 0 ? def.hill : (i === 1 ? 'rgba(20,32,46,.85)' : 'rgba(12,20,30,.92)');
      ctx.beginPath();
      ctx.moveTo(0, hy);
      for (var x = 0; x <= W; x += 16) {
        var yy = hl.base - Math.abs(Math.sin((x / W) * 6.5 + i * 2 + t * 0.05)) * hl.amp - Math.sin((x / W) * 15 + i) * 8;
        ctx.lineTo(x, yy);
      }
      ctx.lineTo(W, hy);
      ctx.closePath();
      ctx.fill();
    }

    // الأرض
    var gg = ctx.createLinearGradient(0, hy, 0, H);
    gg.addColorStop(0, def.ground[0]);
    gg.addColorStop(1, def.ground[1]);
    ctx.fillStyle = gg;
    ctx.fillRect(0, hy, W, H - hy);

    // خط الأفق
    ctx.fillStyle = 'rgba(255,255,255,.07)';
    ctx.fillRect(0, hy - 1, W, 2);

    // بيوت بعيدة
    for (i = 0; i < d.houses.length; i++) {
      if (d.houses[i].y < hy + H * 0.02) drawHouse(ctx, d.houses[i], { t: t });
    }
    // شجر
    for (i = 0; i < d.trees.length; i++) drawTree(ctx, d.trees[i], t);
    // بيوت قريبة
    for (i = 0; i < d.houses.length; i++) {
      if (d.houses[i].y >= hy + H * 0.02) drawHouse(ctx, d.houses[i], { t: t });
    }
    // أسوار وصناديق وصخور
    for (i = 0; i < d.fences.length; i++) drawFence(ctx, d.fences[i]);
    for (i = 0; i < d.rocks.length; i++) {
      ctx.fillStyle = i % 2 ? '#6b6b62' : '#57574f';
      ctx.beginPath();
      ctx.ellipse(d.rocks[i].x, d.rocks[i].y, d.rocks[i].s, d.rocks[i].s * 0.62, 0, 0, 6.2832);
      ctx.fill();
    }
    for (i = 0; i < d.crates.length; i++) drawCrate(ctx, d.crates[i]);
    // عشب
    ctx.strokeStyle = 'rgba(180,220,150,.35)';
    ctx.lineWidth = 1.4;
    for (i = 0; i < d.tufts.length; i++) {
      var tf = d.tufts[i];
      var sw = Math.sin(t * 1.4 + tf.x * 0.05) * 1.6;
      ctx.beginPath();
      ctx.moveTo(tf.x, tf.y);
      ctx.lineTo(tf.x + sw, tf.y - tf.h);
      ctx.stroke();
    }
    // ظل سفلي لتحسين قراءة الكلمات
    var vg = ctx.createLinearGradient(0, 0, 0, H);
    vg.addColorStop(0, 'rgba(6,8,24,.30)');
    vg.addColorStop(0.45, 'rgba(6,8,24,.06)');
    vg.addColorStop(1, 'rgba(6,8,24,.42)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  function drawHud() {
    // شريط الوقت
    var pct = Math.max(0, Math.min(1, G.time / 90));
    ctx.fillStyle = 'rgba(6,8,24,.55)';
    ctx.fillRect(0, 0, W, 8);
    var tg = ctx.createLinearGradient(0, 0, W, 0);
    tg.addColorStop(0, '#f7b733');
    tg.addColorStop(1, '#ffe27a');
    ctx.fillStyle = pct < 0.25 ? '#ef4444' : tg;
    ctx.fillRect(0, 0, W * pct, 8);

    ctx.direction = 'rtl';
    ctx.textBaseline = 'middle';

    // السؤال
    var fs = Math.max(13, Math.min(20, W / 34));
    ctx.font = '900 ' + fs + 'px ' + FONT;
    var tw = ctx.measureText(G.prompt).width;
    var pw = tw + 34, phh = fs * 2.1;
    var px = W / 2, py = 46 + phh / 2;
    ctx.fillStyle = 'rgba(8,10,30,.72)';
    roundRect(ctx, px - pw / 2, py - phh / 2, pw, phh, phh / 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,216,77,.6)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#ffd84d';
    ctx.textAlign = 'center';
    ctx.fillText(G.prompt, px, py + 1);

    // النتيجة
    var sfs = Math.max(16, Math.min(24, W / 28));
    ctx.font = '900 ' + sfs + 'px ' + FONT;
    var sTxt = String(G.score);
    var sW = ctx.measureText(sTxt).width + sfs * 2.2;
    ctx.fillStyle = 'rgba(8,10,30,.72)';
    roundRect(ctx, W - sW - 14, 12, sW, 34, 17);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,216,77,.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff7dd';
    ctx.fillText(sTxt, W - 14 - sW / 2, 30);

    // القلوب
    ctx.textAlign = 'left';
    var hx = 70;
    for (var i = 0; i < 3; i++) {
      ctx.globalAlpha = i < G.lives ? 1 : 0.25;
      ctx.font = '900 ' + Math.max(15, Math.min(22, W / 30)) + 'px ' + FONT;
      ctx.fillStyle = '#ff5c7a';
      ctx.fillText('♥', hx + i * 22, 31);
    }
    ctx.globalAlpha = 1;

    // السلسلة
    if (G.combo > 1) {
      ctx.textAlign = 'center';
      ctx.font = '900 ' + Math.max(14, Math.min(20, W / 32)) + 'px ' + FONT;
      ctx.fillStyle = '#ffd84d';
      ctx.globalAlpha = 0.9;
      ctx.fillText('سلسلة ×' + G.combo, W / 2, py + phh / 2 + 18);
      ctx.globalAlpha = 1;
    }

    // رسالة النقطة
    if (G.msgT > 0 && G.msg) {
      ctx.textAlign = 'center';
      ctx.globalAlpha = Math.min(1, G.msgT * 2);
      ctx.font = '900 ' + Math.max(20, Math.min(34, W / 18)) + 'px ' + FONT;
      ctx.fillStyle = '#8ef0a8';
      ctx.direction = 'ltr';
      ctx.fillText(G.msg, W / 2, H * 0.16);
      ctx.direction = 'rtl';
      ctx.globalAlpha = 1;
    }

    // تقدم الجولات
    var done = Math.min(G.round - (G.wait > 0 ? 0 : 1), G.order.length);
    ctx.textAlign = 'center';
    ctx.font = '700 ' + Math.max(10, Math.min(13, W / 44)) + 'px ' + FONT;
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.fillText('جولة ' + Math.max(1, G.round) + ' من ' + G.order.length, W / 2, H - 14);
  }

  function open() {
    boot();
    root.classList.add('on');
    resize();
    if (!G) { root.querySelector('#sh-start').classList.add('on'); }
    cancelAnimationFrame(raf);
    lastT = 0;
    raf = requestAnimationFrame(loop);
  }

  function close() {
    if (!root) return;
    root.classList.remove('on');
    cancelAnimationFrame(raf);
    raf = 0;
    G = null;
  }


  // ===== زرار اللعبة في صفحة الدرس =====
  function addButton() {
    if (document.getElementById('sh-open-btn')) return true;
    var bar = document.querySelector('.lm-bar .lm-row');
    var b = document.createElement('button');
    b.id = 'sh-open-btn';
    b.type = 'button';
    b.className = bar ? 'lm-btn sh-open' : 'sh-fab';
    b.innerHTML = '<span style="font-size:16px;line-height:1">🎯</span>لعبة التصويب';
    b.addEventListener('click', function (e) { e.preventDefault(); open(); });
    if (bar) { bar.appendChild(b); return true; }
    document.body.appendChild(b);
    return true;
  }
  css();
  if (document.getElementById('sh-css')) {
    var st = document.getElementById('sh-css');
    st.textContent += '.sh-fab{position:fixed;left:12px;bottom:14px;z-index:9002;border:0;border-radius:999px;padding:11px 16px;font-family:' + FONT + ';font-weight:900;font-size:13px;color:#20180a;background:linear-gradient(180deg,#ffe27a,#f7b733);box-shadow:0 8px 22px rgba(0,0,0,.45);display:flex;align-items:center;gap:6px;cursor:pointer}'
      + '.lm-btn.sh-open{background:linear-gradient(135deg,#ffd9a8,#ff9f45);color:#3a1c00}';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton);
  else addButton();
  setTimeout(addButton, 400);
  setTimeout(addButton, 1200);

  window.LughatiShoot = { open: open, close: close };
  window.__shootState = function () { return G ? { score: G.score, round: G.round, scene: G.scene, lives: G.lives, time: Math.round(G.time), words: G.words.map(function (w) { return { t: w.text, ok: w.ok, x: Math.round(w.x), y: Math.round(w.y) }; }) } : null; };

  function autoOpen() {
    if (location.hash && location.hash.indexOf('shoot') >= 0) {
      if (document.body) open();
      else document.addEventListener('DOMContentLoaded', open);
    }
  }
  autoOpen();
  window.addEventListener('hashchange', autoOpen);
})();
