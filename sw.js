/* SW_VERSION 2026-12-26a — إضافة ٤ صور تهيئة خامس (ص١٨–٢١) للمانيفست — إضافة ٣٧ صفحة درس كانت ناقصة من المانيفست (كانت تفتح بـ٠ سؤال) */
var MANIFEST = null, KEY = null;
function b64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
var KEY_WAITERS = [];
self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type === 'key' && d.key) {
    KEY = b64(d.key);
    var w = KEY_WAITERS; KEY_WAITERS = [];
    w.forEach(function (fn) { fn(KEY); });
  }
  if (d.type === 'drop') { KEY = null; }
});
function askClients() {
  try {
    return self.clients.matchAll({ includeUncontrolled: true, type: 'all' }).then(function (cs) {
      cs.forEach(function (c) { try { c.postMessage({ type: 'needkey' }); } catch (e) {} });
    });
  } catch (e) { return Promise.resolve(); }
}
function waitKey(ms) {
  if (KEY) return Promise.resolve(KEY);
  return new Promise(function (resolve) {
    var done = false;
    KEY_WAITERS.push(function (k) { if (!done) { done = true; resolve(k); } });
    askClients();
    setTimeout(function () { if (!done) { done = true; resolve(KEY); } }, ms);
  });
}
async function manifest() {
  if (MANIFEST) return MANIFEST;
  var r = await fetch('/lughati-games/lock/manifest.json', { cache: 'no-store' });
  MANIFEST = await r.json();
  return MANIFEST;
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.indexOf('/lughati-games/') !== 0) return;
  e.respondWith(handle(url, req));
});
async function handle(url, req) {
  var rel = url.pathname.slice('/lughati-games/'.length);
  var m = await manifest();
  var target = m[rel];
  if (!target) return fetch(req);
  var k = await waitKey(10000);
  if (!k) return new Response('locked', { status: 401, headers: { 'content-type': 'text/plain' } });
  var r = await fetch('/lughati-games/' + target, { cache: 'no-store' });
  if (!r.ok) return new Response('missing', { status: 404 });
  var buf = await r.arrayBuffer();
  var nonce = new Uint8Array(buf, 0, 12), ct = new Uint8Array(buf, 12);
  try {
    var pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: nonce }, await crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['decrypt']), ct);
  } catch (err) { return new Response('bad key', { status: 403 }); }
  var t = /\.js$/.test(rel) ? 'application/javascript; charset=utf-8'
    : (/\.(jpg|jpeg|png|webp|gif)$/.test(rel) ? 'image/jpeg'
    : (/\.(mp3|m4a|ogg)$/.test(rel) ? 'audio/mpeg'
    : (/\.json$/.test(rel) ? 'application/json; charset=utf-8' : 'application/octet-stream')));
  var total = pt.byteLength;
  var headers = { 'content-type': t, 'cache-control': 'no-store', 'accept-ranges': 'bytes' };
  var range = req.headers.get('range');
  if (range) {
    var mm = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
    if (mm) {
      var start = mm[1] === '' ? -1 : parseInt(mm[1], 10);
      var end = mm[2] === '' ? -1 : parseInt(mm[2], 10);
      if (start < 0 && end >= 0) { start = Math.max(0, total - end); end = total - 1; }
      if (start < 0) start = 0;
      if (end < 0 || end > total - 1) end = total - 1;
      if (start > end) return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + total } });
      headers['content-range'] = 'bytes ' + start + '-' + end + '/' + total;
      headers['content-length'] = String(end - start + 1);
      return new Response(pt.slice(start, end + 1), { status: 206, headers: headers });
    }
  }
  headers['content-length'] = String(total);
  return new Response(pt, { status: 200, headers: headers });
}
