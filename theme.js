// ===== لا تعدّل هذا الملف =====
// يطبّق ألوان الدرس (البالِتة) على الصفحة.
(function () {
  var src = window.LESSON_SRC || window.LESSON;
  if (!src || !src.theme) return;
  var t = src.theme, root = document.documentElement.style;
  for (var k in t) {
    if (k.charAt(0) === "-") root.setProperty(k, t[k]);
  }
  window.SITE_CONFIG = window.SITE_CONFIG || {};
  if (t.colors) window.SITE_CONFIG.theme = { colors: t.colors, grads: t.grads || [] };
})();
