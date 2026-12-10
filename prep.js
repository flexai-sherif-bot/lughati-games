// ===== لا تعدّل هذا الملف =====
// يحوّل أسئلة الدرس من الشكل السهل (lesson.js) إلى الشكل الذي يقرأه الموقع.
(function () {
  var src = window.LESSON_SRC;
  if (!src) return;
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
    return { q: q.q, why: q.why || "", cat: cat, options: r.options, answer: r.answer };
  });
  window.LESSON = {
    title: src.title || document.title,
    intro: src.intro || "",
    all: all,
    pairs: src.pairs || []
  };
})();
