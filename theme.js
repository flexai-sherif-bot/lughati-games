// ===== لا تعدّل هذا الملف =====
// يطبّق ألوان الدرس (البالِتة) على الصفحة.
(function () {
  var src = window.LESSON_SRC || window.LESSON;
  if (!src || !src.theme) return;
  var t = src.theme, root = document.documentElement.style;
  for (var k in t) {
    if (k.charAt(0) === "-") root.setProperty(k, t[k]);
  }
  if (t["--th-bg0"]) {
    root.setProperty("--ds-page", t["--th-bg0"]);
    document.body.style.background = t["--th-bg0"];
    document.documentElement.style.background = t["--th-bg0"];
  }
  if (t["--th-bg0"]) {
    var st = document.createElement("style");
    st.textContent = "html,body,#root{background:" + t["--th-bg0"] + " !important;background-image:none !important;}";
    document.head.appendChild(st);
  }
  window.SITE_CONFIG = window.SITE_CONFIG || {};
  if (t.colors) window.SITE_CONFIG.theme = { colors: t.colors, grads: t.grads || [] };
})();
