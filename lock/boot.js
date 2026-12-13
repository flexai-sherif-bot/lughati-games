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
  // لو المفتاح بقى غلط (بناء جديد)، حوّل للدخول برسالة واضحة بدل صفحة فاضية
  setTimeout(function () {
    fetch('/lughati-games/lessons.json', { cache: 'no-store' }).then(function (r) {
      if (r.status === 403 || r.status === 401) {
        try { sessionStorage.removeItem('lk'); } catch (e) {}
        location.replace(LOCK + 'login.html?expired=1&next=' + encodeURIComponent(here));
      }
    }).catch(function () {});
  }, 1200);
  setTimeout(function () {
    var s = document.querySelector('script[src*="lesson.js"]');
    if (!window.LESSON_SRC && s) {
      location.replace(LOCK + 'login.html?next=' + encodeURIComponent(here));
    }
  }, 8000);
})();
