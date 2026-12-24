// تبديل ترتيب الأسئلة عند كل فتح: الأرقام 1..N تفضل زي ما هي،
// وكل رقم بيفتح سؤال مختلف كل مرة، من غير تكرار داخل نفس الفتحة (Fisher-Yates).
(function () {
  var S = window.LESSON_SRC;
  if (!S || !S.questions || !S.questions.length) return;
  var a = S.questions, i, j, t;
  // نثبّت الفهرس الأصلي لكل سؤال قبل الخلط، عشان مشغّل الصوت يلاقي المقطع الصح
  for (i = 0; i < a.length; i += 1) { if (a[i] && a[i].__i == null) a[i].__i = i + 1; }
  for (i = a.length - 1; i > 0; i--) {
    j = Math.floor(Math.random() * (i + 1));
    t = a[i]; a[i] = a[j]; a[j] = t;
  }
})();
