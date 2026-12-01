import { slugify, numberToWords } from "../src/index.js";

const title = "مقالة جديدة عن البرمجة";
console.log("/blog/" + slugify(title));
console.log("/blog/" + slugify(title, { mode: "arabic" }));

for (const n of [0, 7, 21, 100, 2026]) console.log(n, numberToWords(n));
