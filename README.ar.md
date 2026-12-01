# arabic-toolkit (النسخة العربية)

[English](README.md)

مكتبة JavaScript وTypeScript صغيرة وبدون أي اعتماديات لمعالجة النص العربي. تعمل على Node 18 وما بعده وعلى المتصفحات الحديثة.

## التثبيت

```
npm install arabic-toolkit
```

## مثال سريع

```js
import { normalize, slugify, numberToWords, stripTashkeel } from "arabic-toolkit";

stripTashkeel("مُحَمَّد");            // "محمد"
normalize("أحمد إبراهيم ١٢٣");       // "احمد ابراهيم 123"
slugify("الكتاب الجديد");            // "al-ktab-al-jdyd"
slugify("مرحبا بالعالم", { mode: "arabic" }); // "مرحبا-بالعالم"
numberToWords(1234);                // "ألف ومائتان وأربعة وثلاثون"
```

## الدوال

| الدالة | وظيفتها |
| --- | --- |
| `containsArabic(text)` | تعيد true إذا وجد حرف عربي واحد على الأقل |
| `stripTashkeel(text)` | حذف التشكيل (الحركات) |
| `stripTatweel(text)` | حذف التطويل (ـ) |
| `normalize(text, opts?)` | توحيد أشكال الألف والياء وحذف التشكيل وتحويل الأرقام. مفيدة للبحث |
| `toWesternDigits` و `toArabicIndicDigits` | التحويل بين ٠١٢ و 012 (وتدعم الأرقام الفارسية أيضا) |
| `transliterate(text)` | كتابة الحروف العربية بحروف لاتينية بشكل مقروء |
| `slugify(text, { mode, separator })` | رابط URL مختصر بحروف لاتينية أو عربية |
| `direction(text)` | تعيد `"rtl"` أو `"ltr"` أو `"neutral"` حسب أول حرف قوي |
| `numberToWords(n)` | تحويل الأعداد الصحيحة من 0 إلى 999,999,999,999 إلى كلمات بالفصحى |
| `arabicRatio(text)` | نسبة الحروف العربية في النص |

## أمثلة عملية

الأمثلة كاملة في مجلد [examples](examples) ويمكن تشغيلها بالأمر `node examples/basic.js`.

### بحث يتجاهل التشكيل وأشكال الألف

```js
import { normalize } from "arabic-toolkit";

const names = ["أحمد إبراهيم", "مُحَمَّد علي", "إسراء خالد"];
const find = (q) => names.filter((n) => normalize(n).includes(normalize(q)));

find("احمد");     // ["أحمد إبراهيم"]
find("محمد");     // ["مُحَمَّد علي"]
find("ابراهيم");  // ["أحمد إبراهيم"]
```

### روابط للمقالات

```js
import { slugify } from "arabic-toolkit";

slugify("مقالة جديدة عن البرمجة");                  // "mqala-jdyda-an-al-brmja"
slugify("مقالة جديدة عن البرمجة", { mode: "arabic" }); // "مقالة-جديدة-عن-البرمجة"
```

### الأرقام بالكلمات

```js
import { numberToWords } from "arabic-toolkit";

numberToWords(21);    // "واحد وعشرون"
numberToWords(2026);  // "ألفان وستة وعشرون"
```

## ملاحظات

- `transliterate` لا تخمّن الحركات القصيرة.
- `numberToWords` بصيغة المذكر والرفع.

## المساهمة

الملاحظات وطلبات الدمج مرحب بها، خاصة قواعد اللهجات وحالات الأعداد الإضافية (المؤنث والنصب) وحالات حدية من نصوص حقيقية.

الترخيص MIT.
