/* ===== ثيم الدمرداش الفاخر — لصفحة g3-s2-u8-l1 فقط ===== */
(function () {
  if (!/\/g3-s2-u8-l1\/?$/.test(location.pathname)) return;
  var LOGO = '/lughati-games/img/ibn-roshd-logo.png';
  var AVATAR = '/lughati-games/img/hero-teacher-1.webp';

  function build() {
    if (!document.body || document.getElementById('tf-band')) return;
    document.body.classList.add('tf-lux');

    var old = document.getElementById('lg-namebar'); if (old) old.style.display = 'none';

    var band = document.createElement('div'); band.id = 'tf-band';
    var img = document.createElement('img'); img.className = 'tb-logo'; img.src = LOGO; img.alt = 'شعار المدارس';
    var mid = document.createElement('div'); mid.className = 'tb-mid';
    var k = document.createElement('span'); k.className = 'tb-k'; k.textContent = 'الْمَمْلَكَةُ الْعَرَبِيَّةُ السَّعُودِيَّةُ · مَدَارِسُ ابْنِ رُشْدٍ بِالْمَهْدِيَّةِ';
    var s = document.createElement('span'); s.className = 'tb-s'; s.textContent = 'أُسْتَاذُ اللُّغَةِ: شَرِيفُ الدِّمِرْدَاشِ';
    mid.appendChild(k); mid.appendChild(s);
    var badge = document.createElement('div'); badge.className = 'tb-badge';
    badge.innerHTML = '<span>الدِّمِرْدَاش</span><small>لُغَتِي الْجَمِيلَة</small>';
    band.appendChild(img); band.appendChild(mid); band.appendChild(badge);

    var strips = document.createElement('div'); strips.id = 'tf-strips';
    var t = document.createElement('div'); t.className = 'st-title';
    t.textContent = 'أَلْعَابُ دَرْسِ نَصِّ الِاسْتِمَاعِ: الْبِحَارُ وَالْمُحِيطَاتُ وَالنَّشِيدُ';
    strips.appendChild(t);
    ['الصَّفُّ الثَّالِثُ الِابْتِدَائِيُّ','الْفَصْلُ الدِّرَاسِيُّ الثَّانِي','الْوَحْدَةُ الثَّامِنَةُ'].forEach(function (x, i) {
      var p = document.createElement('span'); p.className = 'st-pill' + (i === 1 ? ' alt' : ''); p.textContent = x; strips.appendChild(p);
    });

    var foot = document.createElement('div'); foot.id = 'tf-foot';
    var a = document.createElement('span'); a.className = 'ft-a'; a.textContent = 'إِعْدَادُ أ/ شَرِيفِ الدِّمِرْدَاشِ';
    var b = document.createElement('span'); b.className = 'ft-b';
    b.textContent = 'الْمُشْرِفُ التَّرْبَوِيُّ أ/ كَارِمُ إِمْبَابِي · وَكِيلُ الْمَدْرَسَةِ د/ عَبْدُ الرَّحْمَنِ الْحَدَّادُ · مُدِيرُ الْمَدْرَسَةِ أ/ سَعْدٌ الشَّهْرَانِيُّ';
    foot.appendChild(a); foot.appendChild(b);

    document.body.appendChild(band); document.body.appendChild(strips); document.body.appendChild(foot);
  }
  function decoratePanel() {
    var p = document.querySelector('.sgtf-panel');
    if (!p || p.querySelector('.sgtf-avatar')) return;
    var im = document.createElement('img'); im.className = 'sgtf-avatar'; im.src = AVATAR; im.alt = '';
    p.appendChild(im);
  }
  function shift() {
    var g = document.querySelector('.gamebar');
    if (g) { g.style.setProperty('top', '146px', 'important'); }
  }
  setInterval(function () { build(); decoratePanel(); shift(); }, 700);
  document.addEventListener('DOMContentLoaded', function () { build(); decoratePanel(); });
  build(); decoratePanel(); shift();
})();
