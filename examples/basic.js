import { containsArabic, stripTashkeel, normalize, toWesternDigits, transliterate, slugify, direction, numberToWords, arabicRatio } from "../src/index.js";

console.log(containsArabic("Hello مرحبا"));
console.log(stripTashkeel("مُحَمَّد"));
console.log(normalize("أحمد إبراهيم ١٢٣"));
console.log(toWesternDigits("٢٠٢٦"));
console.log(transliterate("محمد"));
console.log(slugify("الكتاب الجديد"));
console.log(slugify("مرحبا بالعالم", { mode: "arabic" }));
console.log(direction("مرحبا"), direction("hello"));
console.log(numberToWords(1234));
console.log(arabicRatio("مرحبا abc"));
