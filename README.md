# arabic-toolkit

[العربية](README.ar.md)

Zero-dependency helpers for Arabic text in JavaScript and TypeScript. Works in Node 18+ and modern browsers.

```js
import { normalize, slugify, numberToWords, stripTashkeel } from "arabic-toolkit";

stripTashkeel("مُحَمَّد");            // "محمد"
normalize("أحمد إبراهيم ١٢٣");       // "احمد ابراهيم 123"
slugify("الكتاب الجديد");            // "al-ktab-al-jdyd"
slugify("مرحبا بالعالم", { mode: "arabic" }); // "مرحبا-بالعالم"
numberToWords(1234);                // "ألف ومائتان وأربعة وثلاثون"
```

## API

| Function | What it does |
| --- | --- |
| `containsArabic(text)` | true if any Arabic-script character is present |
| `stripTashkeel(text)` | remove diacritics (harakat) |
| `stripTatweel(text)` | remove kashida (ـ) |
| `normalize(text, opts?)` | unify alef/yeh forms, strip marks, convert digits. Good for search |
| `toWesternDigits` / `toArabicIndicDigits` | convert between ٠١٢ and 012 (Persian digits too) |
| `transliterate(text)` | simple readable romanization |
| `slugify(text, { mode, separator })` | URL slug, Latin or Arabic |
| `direction(text)` | `"rtl"`, `"ltr"` or `"neutral"` from the first strong character |
| `numberToWords(n)` | integers 0 to 999,999,999,999 as Modern Standard Arabic words |
| `arabicRatio(text)` | share of letters that are Arabic |

`transliterate` does not guess short vowels. `numberToWords` is masculine and nominative.

## Examples

Runnable examples are in [examples](examples): `node examples/basic.js`, `node examples/search.js`, `node examples/slugs-and-numbers.js`.

Arabic-friendly search that ignores diacritics and alef forms:

```js
import { normalize } from "arabic-toolkit";

const names = ["أحمد إبراهيم", "مُحَمَّد علي"];
const find = (q) => names.filter((n) => normalize(n).includes(normalize(q)));

find("احمد");   // ["أحمد إبراهيم"]
find("محمد");   // ["مُحَمَّد علي"]
```

## Install

```
npm install arabic-toolkit
```

## Test

```
npm test
```

## Contributing

Issues and pull requests are welcome, especially dialect rules, more number cases (feminine, accusative) and edge cases from real text.

MIT licensed.
