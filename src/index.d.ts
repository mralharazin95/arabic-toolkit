export function containsArabic(text: string): boolean;
export function stripTashkeel(text: string): string;
export function stripTatweel(text: string): string;
export interface NormalizeOptions { tashkeel?: boolean; tatweel?: boolean; alef?: boolean; yeh?: boolean; digits?: boolean; tehMarbuta?: boolean }
export function normalize(text: string, opts?: NormalizeOptions): string;
export function toWesternDigits(text: string): string;
export function toArabicIndicDigits(text: string): string;
export function transliterate(text: string): string;
export function slugify(text: string, opts?: { mode?: "latin" | "arabic"; separator?: string }): string;
export function direction(text: string): "rtl" | "ltr" | "neutral";
export function numberToWords(n: number): string;
export function isArabicLetter(ch: string): boolean;
export function arabicRatio(text: string): number;
