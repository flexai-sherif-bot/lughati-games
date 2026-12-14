# مجلد الحضور

كل حصة ليها صورة + سطر بيانات في `index.json`.

## شكل `attendance/index.json`

مصفوفة JSON، كل عنصر حصة واحدة:

```json
[
  {
    "date": "2026-12-14",
    "session": 1,
    "grade": "الثاني الابتدائي",
    "present": 24,
    "absent": 2,
    "absent_names": ["محمد أحمد", "سعد علي"],
    "file": "attendance/2026-12-14-s1.jpg",
    "note": ""
  }
]
```

- `date` إجباري بصيغة YYYY-MM-DD.
- `session` رقم الحصة (1، 2، …) — لو مش موجود بيتحسب صفر.
- `grade` اسم الصف كما يظهر في الموقع.
- `present` / `absent` أعداد صحيحة (لو مش موجودة بتتحسب من `absent_names`).
- `absent_names` مصفوفة أسماء الغياب.
- `file` مسار الصورة من جذر الموقع (يبدأ بـ `attendance/`).
- `note` اختياري.

ممكن كمان `index.jsonl` — سطر JSON لكل حصة — والصفحة بتقرا الاتنين (بتجرّب `index.json` الأول).
