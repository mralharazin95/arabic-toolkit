import test from "node:test";
import assert from "node:assert/strict";
import * as a from "../src/index.js";

test("tashkeel and tatweel", () => {
  assert.equal(a.stripTashkeel("مُحَمَّد"), "محمد");
  assert.equal(a.stripTatweel("جمـــيل"), "جميل");
});
test("normalize", () => {
  assert.equal(a.normalize("أحمد إبراهيم آمنة"), "احمد ابراهيم امنة");
  assert.equal(a.normalize("مصطفى"), "مصطفي");
  assert.equal(a.normalize("١٢٣"), "123");
  assert.equal(a.normalize("مدرسة", { tehMarbuta: true }), "مدرسه");
});
test("digits", () => {
  assert.equal(a.toWesternDigits("٢٠٢٦ و ۱۲"), "2026 و 12");
  assert.equal(a.toArabicIndicDigits("2026"), "٢٠٢٦");
});
test("slugify", () => {
  assert.equal(a.slugify("مرحبا بالعالم"), "mrhba-balaalm");
  assert.equal(a.slugify("  الكتاب  الجديد!! "), "al-ktab-al-jdyd");
  assert.equal(a.slugify("مرحبا  بالعالم!", { mode: "arabic" }), "مرحبا-بالعالم");
});
test("direction", () => {
  assert.equal(a.direction("مرحبا"), "rtl");
  assert.equal(a.direction("123 hello"), "ltr");
  assert.equal(a.direction("123"), "neutral");
});
test("numberToWords", () => {
  assert.equal(a.numberToWords(0), "صفر");
  assert.equal(a.numberToWords(21), "واحد وعشرون");
  assert.equal(a.numberToWords(2000), "ألفان");
  assert.equal(a.numberToWords(1234), "ألف ومائتان وأربعة وثلاثون");
  assert.equal(a.numberToWords(5000), "خمسة آلاف");
  assert.throws(() => a.numberToWords(-1));
});
test("ratio", () => {
  assert.equal(a.arabicRatio("abc"), 0);
  assert.equal(a.arabicRatio("اب"), 1);
});
