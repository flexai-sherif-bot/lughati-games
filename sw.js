// ===== عامل الخدمة: تشغيل الألعاب المحفوظة دون إنترنت =====
var CACHE = 'lughati-v1';
var SHELL = ['./', './index.html', './main.css', './config.js', './theme.js', './prep.js', './polish.js',
  './extras.js', './gate.js', './lessons.json', './manifest.webmanifest'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (hit) {
    if (hit) {
      fetch(r).then(function (res) { if (res && res.ok) caches.open(CACHE).then(function (c) { c.put(r, res.clone()); }); }).catch(function () {});
      return hit;
    }
    return fetch(r).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); }
      return res;
    }).catch(function () {
      return caches.match('./index.html');
    });
  }));
});
