/* سجل المتابعة — منطق الصفحة
   يشتغل بالكامل على جهاز المستخدم (localStorage)، وكل فصل بياناته منفصلة. */
(function () {
  'use strict';

  var KEY = 'mtb.v1';
  var QUEUE = 'lughati:points';
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  var DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
  var ATT = ['', 'حاضر', 'غائب', 'متأخر', 'مستأذن'];

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dt(d) { return '\u2066' + ar(d.getDate()) + '/' + ar(d.getMonth() + 1) + '\u2069'; }
  function norm(s) {
    return String(s || '').replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064A0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function $(s, r) { return (r || document).querySelector(s); }

  /* ---------- المخزن ---------- */
  var S = null;

  function defaults() {
    var d = {
      v: 1,
      settings: {
        w: { p: 1, hw: 1, pr: 2 },
        auto: true,
        school: MTB_DATA.school,
        year: MTB_DATA.year,
        term: MTB_DATA.term,
        subject: 'لغتي الجميلة',
        deputy: 'أ.عبد الرحمن الحداد',
        principal: 'أ.سعد الشهراني'
      },
      active: MTB_DATA.classes[0].id,
      week: weekStart(new Date()).key,
      rosters: {},
      cells: {},
      consumed: 0
    };
    MTB_DATA.classes.forEach(function (c) {
      d.rosters[c.id] = { name: c.name, grade: c.grade, students: c.students.slice(), source: c.source };
    });
    return d;
  }

  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    if (!raw) { S = defaults(); save(); return; }
    try { S = JSON.parse(raw); } catch (e) { S = defaults(); save(); return; }
    if (!S.rosters) S = defaults();
    // أسماء الفصول الافتراضية لو المخزن قديم
    MTB_DATA.classes.forEach(function (c) {
      if (!S.rosters[c.id]) S.rosters[c.id] = { name: c.name, grade: c.grade, students: c.students.slice(), source: c.source };
      if (!S.rosters[c.id].students || !S.rosters[c.id].students.length) S.rosters[c.id].students = c.students.slice();
    });
    if (!S.settings.w) S.settings.w = { p: 1, hw: 1, pr: 2 };
    if (S.settings.auto == null) S.settings.auto = true;
    if (!S.week) S.week = weekStart(new Date()).key;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }

  /* ---------- الأسابيع والتواريخ ---------- */
  function weekStart(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - x.getDay()); // الأحد بداية الأسبوع
    return { key: x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()), date: x };
  }
  function weekDays(key) {
    var p = key.split('-');
    var s = new Date(+p[0], +p[1] - 1, +p[2]);
    var out = [];
    for (var i = 0; i < 5; i++) {
      var d = new Date(s.getFullYear(), s.getMonth(), s.getDate() + i);
      out.push({ i: i, d: d, label: DAYS[i], short: dt(d) });
    }
    return out;
  }
  function weekNumber(key) {
    var p = key.split('-');
    var s = new Date(+p[0], +p[1] - 1, +p[2]);
    var jan1 = new Date(s.getFullYear(), 0, 1);
    var w = Math.floor(((s - jan1) / 86400000 + jan1.getDay()) / 7) + 1;
    return w;
  }
  function shiftWeek(key, delta) {
    var p = key.split('-');
    var s = new Date(+p[0], +p[1] - 1, +p[2] + delta * 7);
    return weekStart(s).key;
  }

  /* ---------- الخلايا ---------- */
  function ck(name, day) { return S.active + '|' + S.week + '|' + name + '|' + day; }
  function cell(name, day) {
    var k = ck(name, day);
    if (!S.cells[k]) S.cells[k] = { p: 0, hw: 0, a: '', pr: 0 };
    return S.cells[k];
  }
  function total(name) {
    var w = S.settings.w, t = 0;
    for (var d = 0; d < 5; d++) {
      var c = S.cells[ck(name, d)];
      if (!c) continue;
      t += (c.p ? w.p : 0) + (c.hw ? w.hw : 0) + (c.pr ? w.pr : 0);
    }
    return t;
  }

  /* ---------- الرسم ---------- */
  function render() {
    var roster = S.rosters[S.active];
    var days = weekDays(S.week);
    $('#clsName').textContent = roster.name;
    $('#weekRange').textContent = 'الأسبوع ' + ar(weekNumber(S.week)) + ' — من ' + days[0].short + ' إلى ' + days[4].short;
    $('#weekStart').value = S.week;

    var t = $('#grid');
    t.innerHTML = '';
    var thead = el('thead');
    var r1 = el('tr');
    r1.appendChild(el('th', 'nm', 'اسم الطالب')).rowSpan = 2;
    days.forEach(function (d) {
      var th = el('th', 'day', d.label);
      th.colSpan = 4;
      r1.appendChild(th);
    });
    r1.appendChild(el('th', 'tot', 'المجموع')).rowSpan = 2;
    r1.appendChild(el('th', 'rk', 'الترتيب')).rowSpan = 2;
    thead.appendChild(r1);
    var r2 = el('tr');
    days.forEach(function (d) {
      ['مشاركة', 'واجبات', 'حضور وغياب', 'مشاريع'].forEach(function (h, k) {
        r2.appendChild(el('th', 'sub sub' + k, h));
      });
    });
    thead.appendChild(r2);
    t.appendChild(thead);

    var tbody = el('tbody');
    var totals = roster.students.map(function (n) { return total(n); });
    var sorted = totals.slice().sort(function (a, b) { return b - a; });

    roster.students.forEach(function (name, idx) {
      var tr = el('tr');
      var th = el('th', 'nm');
      th.textContent = name;
      th.title = name;
      tr.appendChild(th);
      days.forEach(function (d) {
        var c = cell(name, d.i);
        ['p', 'hw', 'a', 'pr'].forEach(function (f) {
          var td = el('td', 'c');
          var b = el('button', 'tog');
          if (f === 'a') {
            b.textContent = c.a || '—';
            b.className = 'tog att' + (c.a === 'حاضر' ? ' on' : c.a === 'غائب' ? ' off' : c.a === 'متأخر' ? ' late' : '');
            b.onclick = function () { c.a = ATT[(ATT.indexOf(c.a) + 1) % ATT.length]; save(); render(); };
          } else {
            var max = f === 'pr' ? 2 : 1;
            var v = c[f] || 0;
            b.textContent = v ? (f === 'pr' ? '★' + ar(v) : '✓') : '·';
            b.className = 'tog' + (v ? ' on' : '');
            b.onclick = function () {
              c[f] = (v + 1) % (max + 1);
              save(); render();
            };
          }
          td.appendChild(b);
          tr.appendChild(td);
        });
      });
      var tt = el('td', 'tot', ar(totals[idx]));
      tr.appendChild(tt);
      var rank = 1;
      for (var i = 0; i < sorted.length; i++) if (sorted[i] > totals[idx]) rank++;
      tr.appendChild(el('td', 'rk', totals[idx] ? ar(rank) : '—'));
      tbody.appendChild(tr);
    });
    t.appendChild(tbody);

    var sum = totals.reduce(function (a, b) { return a + b; }, 0);
    $('#footInfo').textContent = 'عدد الطلاب: ' + ar(roster.students.length) +
      ' — مجموع نقاط الأسبوع: ' + ar(sum) +
      ' — الأوزان: مشاركة ' + ar(S.settings.w.p) + ' / واجبات ' + ar(S.settings.w.hw) + ' / مشاريع ' + ar(S.settings.w.pr);
    $('#autoState').textContent = S.settings.auto ? 'نقاط الألعاب: تعمل' : 'نقاط الألعاب: موقوفة';
    $('#autoState').className = 'chip ' + (S.settings.auto ? 'ok' : 'off');
    renderTop(totals, roster.students);
  }

  function renderTop(totals, names) {
    var rows = names.map(function (n, i) { return { n: n, t: totals[i] }; })
      .filter(function (r) { return r.t > 0; })
      .sort(function (a, b) { return b.t - a.t; }).slice(0, 5);
    var box = $('#top');
    box.innerHTML = '';
    if (!rows.length) { box.appendChild(el('div', 'muted', 'لسه مفيش نقاط في الأسبوع ده')); return; }
    rows.forEach(function (r, i) {
      var d = el('div', 'toprow');
      d.appendChild(el('span', 'medal', ['🥇', '🥈', '🥉', '٤', '٥'][i]));
      d.appendChild(el('span', 'tn', r.n));
      d.appendChild(el('span', 'tv', ar(r.t)));
      box.appendChild(d);
    });
  }

  /* ---------- الألعاب: استقبال النقاط ---------- */
  function pullPoints() {
    if (!S.settings.auto) return;
    var list = [];
    try { list = JSON.parse(localStorage.getItem(QUEUE) || '[]'); } catch (e) { list = []; }
    if (!list.length || S.consumed >= list.length) return;
    var today = weekStart(new Date()).key === S.week ? new Date().getDay() : -1;
    var added = 0, prev = S.active, ids = Object.keys(S.rosters);
    for (var i = S.consumed; i < list.length; i++) {
      var it = list[i] || {};
      var nn = norm(it.name);
      if (!nn) continue;
      var hitCls = null, target = null;
      var pool = ids.filter(function (id) { return !it.classId || it.classId === id; });
      for (var q = 0; q < pool.length && !target; q++) {
        var st = (S.rosters[pool[q]] && S.rosters[pool[q]].students) || [];
        for (var j = 0; j < st.length; j++) { if (norm(st[j]) === nn) { target = st[j]; hitCls = pool[q]; break; } }
      }
      for (var q2 = 0; q2 < pool.length && !target; q2++) {
        var st2 = (S.rosters[pool[q2]] && S.rosters[pool[q2]].students) || [];
        for (var j2 = 0; j2 < st2.length; j2++) {
          var sn = norm(st2[j2]);
          if (sn.indexOf(nn) === 0 || nn.indexOf(sn) === 0) { target = st2[j2]; hitCls = pool[q2]; break; }
        }
      }
      if (!target) continue;
      var day = (it.day != null && it.day >= 0 && it.day < 5) ? it.day : (today >= 0 && today < 5 ? today : 0);
      S.active = hitCls;
      cell(target, day).p = 1;
      added++;
    }
    S.active = prev;
    S.consumed = list.length;
    save();
    if (added) render();
  }

  window.Mutaba3a = {
    printSheet: printSheet,
    award: function (name, kind, day) {
      var list = [];
      try { list = JSON.parse(localStorage.getItem(QUEUE) || '[]'); } catch (e) {}
      list.push({ name: name, kind: kind || 'participation', day: day, ts: Date.now() });
      try { localStorage.setItem(QUEUE, JSON.stringify(list)); } catch (e) {}
      pullPoints();
    },
    state: function () { return S; },
    render: render
  };

  /* ---------- تصدير ---------- */
  function download(name, text, mime) {
    var blob = new Blob(['\ufeff' + text], { type: mime || 'text/csv;charset=utf-8' });
    var a = el('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function csv() {
    var roster = S.rosters[S.active], days = weekDays(S.week);
    var head = ['اسم الطالب'];
    days.forEach(function (d) { head.push(d.label + ' مشاركة', d.label + ' واجبات', d.label + ' حضور وغياب', d.label + ' مشاريع'); });
    head.push('المجموع', 'الترتيب');
    var totals = roster.students.map(function (n) { return total(n); });
    var sorted = totals.slice().sort(function (a, b) { return b - a; });
    var lines = [head.join(',')];
    roster.students.forEach(function (n, idx) {
      var row = ['"' + n + '"'];
      days.forEach(function (d) {
        var c = S.cells[ck(n, d.i)] || {};
        row.push(c.p ? '1' : '0', c.hw ? '1' : '0', c.a || '', c.pr || 0);
      });
      var rank = 1;
      for (var i = 0; i < sorted.length; i++) if (sorted[i] > totals[idx]) rank++;
      row.push(totals[idx], totals[idx] ? rank : '');
      lines.push(row.join(','));
    });
    download('سجل-المتابعة-' + roster.name.replace(/[\/\\]/g, '-') + '-' + S.week + '.csv', lines.join('\r\n'));
  }

  function backup() {
    download('نسخة-سجل-المتابعة-' + new Date().toISOString().slice(0, 10) + '.json',
      JSON.stringify(S, null, 1), 'application/json');
  }

  function restore(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var d = JSON.parse(fr.result);
        if (!d || !d.rosters) throw new Error('bad');
        S = d; save(); render();
        alert('تم الاسترجاع بنجاح.');
      } catch (e) { alert('الملف غير صالح.'); }
    };
    fr.readAsText(file);
  }

  /* ---------- الطباعة ---------- */
  function printSheet() {
    var roster = S.rosters[S.active], days = weekDays(S.week);
    var totals = roster.students.map(function (n) { return total(n); });
    var sorted = totals.slice().sort(function (a, b) { return b - a; });
    var h = '';
    h += '<div class="ps-head">';
    h += '<div class="ps-right"><div>المملكة العربية السعودية</div><div>وزارة التعليم</div><div>إدارة التعليم بالرياض</div><div>مدرسة ابتدائية ابن رشد بالمهدية الأهلية - بنين</div></div>';
    h += '<div class="ps-mid"><img src="../img/ibn-roshd-logo.png" alt=""><div class="ps-title">سجل المتابعة</div></div>';
    h += '<div class="ps-left"><div>العام الدراسي: ' + S.settings.year + '</div><div>الفصل الدراسي: ' + S.settings.term + '</div><div>الصف: ' + roster.name + '</div><div>الأسبوع: ' + ar(weekNumber(S.week)) + '</div><div>الموافق: ' + days[0].short + ' — ' + days[4].short + '</div></div>';
    h += '</div>';
    h += '<table class="ps-t"><thead>';
    h += '<tr><th rowspan="2" class="nm">م</th><th rowspan="2" class="nm2">اسم الطالب</th>';
    days.forEach(function (d) {
      h += '<th colspan="4">اليوم: ' + d.label + ' <span class="dt">الموافق: ' + d.short + '</span></th>';
    });
    h += '<th rowspan="2">المجموع</th></tr><tr>';
    days.forEach(function () { h += '<th>مشاركة</th><th>واجبات</th><th>حضور وغياب</th><th>مشاريع</th>'; });
    h += '</tr></thead><tbody>';
    roster.students.forEach(function (n, i) {
      h += '<tr><td>' + ar(i + 1) + '</td><td class="nm2">' + n + '</td>';
      days.forEach(function (d) {
        var c = S.cells[ck(n, d.i)] || {};
        h += '<td>' + (c.p ? '✓' : '') + '</td><td>' + (c.hw ? '✓' : '') + '</td><td>' + (c.a || '') + '</td><td>' + (c.pr ? ar(c.pr) : '') + '</td>';
      });
      h += '<td>' + ar(totals[i]) + '</td></tr>';
    });
    h += '</tbody></table>';
    h += '<div class="ps-foot"><div>مادة: ' + S.settings.subject + '</div><div>وكيل المدرسة<br>' + S.settings.deputy + '</div><div>مدير المدرسة<br>' + S.settings.principal + '</div></div>';
    $('#printArea').innerHTML = h;
    window.print();
  }

  /* ---------- الإعدادات ---------- */
  function openSettings() {
    $('#setWp').value = S.settings.w.p;
    $('#setWhw').value = S.settings.w.hw;
    $('#setWpr').value = S.settings.w.pr;
    $('#setAuto').value = S.settings.auto ? 'on' : 'off';
    $('#setYear').value = S.settings.year;
    $('#setTerm').value = S.settings.term;
    $('#setSubject').value = S.settings.subject;
    $('#setDeputy').value = S.settings.deputy;
    $('#setPrincipal').value = S.settings.principal;
    $('#setNames').value = S.rosters[S.active].students.join('\n');
    $('#setTitle').textContent = 'إعدادات فصل: ' + S.rosters[S.active].name;
    var un = (MTB_DATA.classes.filter(function (c) { return c.id === S.active; })[0] || {}).unverified || [];
    $('#setUnv').textContent = un.length ? ('أسماء تحتاج تأكيد من الورقة (' + ar(un.length) + '): ' + un.join(' — ')) : '';
    $('#settings').hidden = false;
  }
  function applySettings() {
    S.settings.w.p = +$('#setWp').value || 0;
    S.settings.w.hw = +$('#setWhw').value || 0;
    S.settings.w.pr = +$('#setWpr').value || 0;
    S.settings.auto = $('#setAuto').value === 'on';
    S.settings.year = $('#setYear').value.trim() || S.settings.year;
    S.settings.term = $('#setTerm').value.trim() || S.settings.term;
    S.settings.subject = $('#setSubject').value.trim() || S.settings.subject;
    S.settings.deputy = $('#setDeputy').value.trim() || S.settings.deputy;
    S.settings.principal = $('#setPrincipal').value.trim() || S.settings.principal;
    var names = $('#setNames').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    if (names.length) S.rosters[S.active].students = names;
    save(); $('#settings').hidden = true; render();
  }

  /* ---------- التشغيل ---------- */
  function boot() {
    load();

    var tabs = $('#tabs');
    MTB_DATA.classes.forEach(function (c) {
      var b = el('button', 'tab', S.rosters[c.id].name);
      b.dataset.id = c.id;
      b.onclick = function () { S.active = c.id; save(); paintTabs(); render(); pullPoints(); };
      tabs.appendChild(b);
    });
    function paintTabs() {
      Array.prototype.forEach.call(tabs.children, function (b) {
        b.classList.toggle('on', b.dataset.id === S.active);
      });
    }
    paintTabs();

    $('#prevW').onclick = function () { S.week = shiftWeek(S.week, -1); save(); render(); pullPoints(); };
    $('#nextW').onclick = function () { S.week = shiftWeek(S.week, 1); save(); render(); pullPoints(); };
    $('#todayW').onclick = function () { S.week = weekStart(new Date()).key; save(); render(); pullPoints(); };
    $('#weekStart').onchange = function () {
      var v = this.value; if (!v) return;
      var p = v.split('-'); S.week = weekStart(new Date(+p[0], +p[1] - 1, +p[2])).key; save(); render();
    };
    $('#btnPrint').onclick = printSheet;
    $('#btnCsv').onclick = csv;
    $('#btnBackup').onclick = backup;
    $('#btnRestore').onclick = function () { $('#fileRestore').click(); };
    $('#fileRestore').onchange = function () { if (this.files[0]) restore(this.files[0]); };
    $('#btnSettings').onclick = openSettings;
    $('#setSave').onclick = applySettings;
    $('#setClose').onclick = function () { $('#settings').hidden = true; };
    $('#btnAward').onclick = function () {
      var n = prompt('اسم الطالب اللي ياخد نقطة مشاركة؟');
      if (n) window.Mutaba3a.award(n, 'participation');
    };

    render();
    pullPoints();
    setInterval(pullPoints, 4000);
    window.addEventListener('storage', function (e) { if (e.key === QUEUE) pullPoints(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
