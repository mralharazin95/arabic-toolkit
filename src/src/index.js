// arabic-toolkit: zero-dependency helpers for Arabic text.

const TASHKEEL = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g;
const TATWEEL = /\u0640/g;
const ARABIC_RANGE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const RTL_CHAR = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const LTR_CHAR = /[A-Za-z\u00C0-\u024F]/;

export function containsArabic(text) {
  return ARABIC_RANGE.test(String(text));
}

export function stripTashkeel(text) {
  return String(text).replace(TASHKEEL, "");
}

export function stripTatweel(text) {
  return String(text).replace(TATWEEL, "");
}

/**
 * Normalize Arabic text for search and comparison.
 * Options (all default true except teh/heh): tashkeel, tatweel, alef, yeh, digits.
 * `tehMarbuta` maps ة to ه, off by default.
 */
export function normalize(text, opts = {}) {
  const o = { tashkeel: true, tatweel: true, alef: true, yeh: true, digits: true, tehMarbuta: false, ...opts };
  let s = String(text);
  if (o.tashkeel) s = stripTashkeel(s);
  if (o.tatweel) s = stripTatweel(s);
  if (o.alef) s = s.replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627");
  if (o.yeh) s = s.replace(/\u0649/g, "\u064A").replace(/\u06CC/g, "\u064A");
  if (o.tehMarbuta) s = s.replace(/\u0629/g, "\u0647");
  s = s.replace(/\u06A9/g, "\u0643"); // Persian kaf
  if (o.digits) s = toWesternDigits(s);
  return s.normalize("NFC");
}

const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
const PERSIAN = "۰۱۲۳۴۵۶۷۸۹";

export function toWesternDigits(text) {
  return String(text).replace(/[٠-٩۰-۹]/g, (c) => {
    const i = ARABIC_INDIC.indexOf(c);
    return String(i >= 0 ? i : PERSIAN.indexOf(c));
  });
}

export function toArabicIndicDigits(text) {
  return String(text).replace(/[0-9]/g, (d) => ARABIC_INDIC[Number(d)]);
}

const ROMAN = {
  "ا": "a", "أ": "a", "إ": "i", "آ": "aa", "ٱ": "a", "ب": "b", "ت": "t", "ث": "th",
  "ج": "j", "ح": "h", "خ": "kh", "د": "d", "ذ": "dh", "ر": "r", "ز": "z", "س": "s",
  "ش": "sh", "ص": "s", "ض": "d", "ط": "t", "ظ": "z", "ع": "a", "غ": "gh", "ف": "f",
  "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n", "ه": "h", "ة": "a", "و": "w",
  "ي": "y", "ى": "a", "ء": "", "ؤ": "u", "ئ": "e", "پ": "p", "چ": "ch", "گ": "g", "ڤ": "v",
};

/** Simple readable romanization (no vowels are invented). Good for slugs and URLs. */
export function transliterate(text) {
  let s = toWesternDigits(stripTatweel(stripTashkeel(text)));
  s = s.replace(/ال(?=\S)/g, (m, off, str) => (off === 0 || /\s/.test(str[off - 1]) ? "al-" : m));
  let out = "";
  for (const ch of s) out += ROMAN[ch] !== undefined ? ROMAN[ch] : ch;
  return out;
}

/** URL slug. mode "latin" (default) transliterates; mode "arabic" keeps Arabic letters. */
export function slugify(text, { mode = "latin", separator = "-" } = {}) {
  const sep = separator;
  let s = mode === "latin" ? transliterate(text).toLowerCase() : normalize(text, { alef: false, yeh: false });
  s = mode === "latin" ? s.replace(/[^a-z0-9]+/g, sep) : s.replace(/[^\u0621-\u064A0-9a-zA-Z]+/g, sep);
  const esc = sep.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return s.replace(new RegExp(`^(?:${esc})+|(?:${esc})+$`, "g"), "").replace(new RegExp(`(?:${esc}){2,}`, "g"), sep);
}

/** "rtl", "ltr" or "neutral", from the first strong character. */
export function direction(text) {
  for (const ch of String(text)) {
    if (RTL_CHAR.test(ch)) return "rtl";
    if (LTR_CHAR.test(ch)) return "ltr";
  }
  return "neutral";
}

const ONES = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة",
  "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
const TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
const HUNDREDS = ["", "مائة", "مائتان", "ثلاثمائة", "أربعمائة", "خمسمائة", "ستمائة", "سبعمائة", "ثمانمائة", "تسعمائة"];
const SCALES = [
  { one: "ألف", two: "ألفان", few: "آلاف", many: "ألف" },
  { one: "مليون", two: "مليونان", few: "ملايين", many: "مليون" },
  { one: "مليار", two: "ملياران", few: "مليارات", many: "مليار" },
];

function below1000(n) {
  const parts = [];
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (h) parts.push(HUNDREDS[h]);
  if (r) {
    if (r < 20) parts.push(ONES[r]);
    else {
      const u = r % 10;
      const t = TENS[Math.floor(r / 10)];
      parts.push(u ? `${ONES[u]} و${t}` : t);
    }
  }
  return parts.join(" و");
}

/** Whole numbers 0 to 999,999,999,999 in Modern Standard Arabic words (masculine, nominative). */
export function numberToWords(n) {
  if (!Number.isInteger(n) || n < 0 || n > 999999999999) throw new RangeError("numberToWords expects an integer from 0 to 999999999999");
  if (n === 0) return ONES[0];
  const chunks = [];
  let rest = n;
  for (let i = 0; rest > 0; i++) {
    chunks.push(rest % 1000);
    rest = Math.floor(rest / 1000);
  }
  const parts = [];
  for (let i = chunks.length - 1; i >= 0; i--) {
    const c = chunks[i];
    if (!c) continue;
    if (i === 0) parts.push(below1000(c));
    else {
      const sc = SCALES[i - 1];
      if (c === 1) parts.push(sc.one);
      else if (c === 2) parts.push(sc.two);
      else if (c >= 3 && c <= 10) parts.push(`${below1000(c)} ${sc.few}`);
      else parts.push(`${below1000(c)} ${sc.many}`);
    }
  }
  return parts.join(" و");
}

/** Fix text for places that do not shape Arabic: reverse word order is NOT done, only presentation forms are left alone. */
export function isArabicLetter(ch) {
  return /[\u0621-\u064A\u0671-\u06D3]/.test(ch);
}

/** Basic stats: how much of the text is Arabic letters. */
export function arabicRatio(text) {
  const letters = [...String(text)].filter((c) => /\p{L}/u.test(c));
  if (!letters.length) return 0;
  return letters.filter(isArabicLetter).length / letters.length;
}
