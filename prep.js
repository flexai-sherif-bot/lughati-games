// ===== لا تعدّل هذا الملف =====
// يحوّل أسئلة الدرس من الشكل السهل (lesson.js) إلى الشكل الذي يقرأه الموقع.
(function () {
  var src = window.LESSON_SRC;
  if (!src) return;
  // رقم الصفحة مش شرح — منعرضهوش للطالب
  var PAGEREF = /^\s*ص\s*[٠-٩0-9]+\s*\.?\s*$/;
  function cleanWhy(w) {
    w = (w || "").trim();
    if (!w) return "";
    if (PAGEREF.test(w)) return "";
    return w.replace(/^\s*ص\s*[٠-٩0-9]+\s*\.?\s*/, "").trim();
  }
  function rot(correct, wrongs, idx) {
    var o = (wrongs || []).slice();
    var p = idx % (o.length + 1);
    o.splice(p, 0, correct);
    return { options: o, answer: p };
  }
  var counters = {};
  var all = (src.questions || []).map(function (q) {
    var cat = q.cat || "";
    var i = counters[cat] || 0;
    counters[cat] = i + 1;
    var r = rot(q.correct, q.wrong, i + cat.length);
    return { q: q.q, why: cleanWhy(q.why), cat: cat, options: r.options, answer: r.answer };
  });
  window.LESSON = {
    title: src.title || document.title,
    intro: src.intro || "",
    all: all,
    pairs: src.pairs || []
  };
})();
