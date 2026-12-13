// تبديل ترتيب الأسئلة عند كل فتح: الأرقام 1..N تفضل زي ما هي،
// وكل رقم بيفتح سؤال مختلف كل مرة، من غير تكرار داخل نفس الفتحة (Fisher-Yates).
(function () {
  var S = window.LESSON_SRC;
  if (!S || !S.questions || !S.questions.length) return;
  var a = S.questions, i, j, t;
  for (i = a.length - 1; i > 0; i--) {
    j = Math.floor(Math.random() * (i + 1));
    t = a[i]; a[i] = a[j]; a[j] = t;
  }
})();
