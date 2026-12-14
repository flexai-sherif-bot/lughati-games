(function () {
  var LOCK = '/lughati-games/';
  var key = null;
  try { key = sessionStorage.getItem('lk'); } catch (e) {}
  var here = location.pathname + location.search + location.hash;
  if (!key) { location.replace(LOCK + 'login.html?next=' + encodeURIComponent(here)); return; }
  window.__LOCK_KEY = key;
  if (!('serviceWorker' in navigator)) return;
  function post() {
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'key', key: key });
    }
  }
  navigator.serviceWorker.register('/lughati-games/sw.js', { scope: '/lughati-games/' }).then(function () {
    return navigator.serviceWorker.ready;
  }).then(post).catch(function () {});
  navigator.serviceWorker.addEventListener('controllerchange', post);
  // لو الـ sw طلب المفتاح (بداية تشغيل أو بعد تحديث)، ابعتهوله فورًا
  navigator.serviceWorker.addEventListener('message', function (ev) {
    var d = (ev && ev.data) || {};
    if (d.type === 'needkey') {
      try { (ev.source || navigator.serviceWorker.controller).postMessage({ type: 'key', key: key }); } catch (e) {}
    }
  });
  // لو المفتاح بقى غلط (بناء جديد)، حوّل للدخول برسالة واضحة بدل صفحة فاضية
  setTimeout(function () {
    fetch('/lughati-games/lessons.json', { cache: 'no-store' }).then(function (r) {
      if (r.status === 403 || r.status === 401) {
        try { sessionStorage.removeItem('lk'); } catch (e) {}
        location.replace(LOCK + 'login.html?expired=1&next=' + encodeURIComponent(here));
      }
    }).catch(function () {});
  }, 1200);
  // محتوى الطلب اللي فشل قبل وصول المفتاح: أعد التحميل مرة واحدة بدل ما الصفحة تفضل فاضية
  setTimeout(function () {
    var s = document.querySelector('script[src*="lesson.js"]');
    if (window.LESSON_SRC || !s) return;
    var tries = 0;
    try { tries = parseInt(sessionStorage.getItem('lkretry') || '0', 10) || 0; } catch (e) {}
    if (tries < 1) {
      try { sessionStorage.setItem('lkretry', String(tries + 1)); } catch (e) {}
      post();
      setTimeout(function () { location.reload(); }, 700);
      return;
    }
    location.replace(LOCK + 'login.html?next=' + encodeURIComponent(here));
  }, 3000);
  setTimeout(function () {
    try { sessionStorage.removeItem('lkretry'); } catch (e) {}
  }, 12000);
})();
