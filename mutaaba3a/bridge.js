/* جسر نقاط الألعاب → سجل المتابعة
   يقرأ اسم الفائز من عجلة الأسماء/المسابقة ويضيفه لقائمة النقاط،
   وصفحة سجل المتابعة تسحب منه تلقائيًا في خانة «مشاركة». */
(function () {
  'use strict';
  var KEY = 'lughati:points';
  var last = { name: '', at: 0 };

  function push(name, classId) {
    name = String(name || '').replace(/\s+/g, ' ').trim();
    if (!name || name.length < 2) return;
    var now = Date.now();
    if (name === last.name && now - last.at < 4000) return;   // نفس الفوز ما يتسجلش مرتين
    last = { name: name, at: now };
    var list = [];
    try { list = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { list = []; }
    list.push({ name: name, classId: classId || '', kind: 'participation', ts: now });
    if (list.length > 400) list = list.slice(-400);
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }

  window.LGPoints = { award: push };

  function scan() {
    // اسم الفائز في بطاقة الفوز أو نتيجة العجلة
    var nodes = document.querySelectorAll('.sg-win-name, .sg-wheel-res');
    for (var i = 0; i < nodes.length; i++) {
      var t = (nodes[i].textContent || '').trim();
      if (t && t.length < 60 && !/^(…|\.\.\.)$/.test(t)) push(t);
    }
  }

  function start() {
    var mo = new MutationObserver(function () { scan(); });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('.sg-wheel-go,.sg-wheel-btn')) {
        setTimeout(scan, 1200);
      }
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
