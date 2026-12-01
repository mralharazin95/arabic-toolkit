// Arabic-friendly search: ignore diacritics, alef forms and digit styles.
import { normalize } from "../src/index.js";

const books = ["أحمد إبراهيم", "مُحَمَّد علي", "إسراء خالد"];
const find = (q) => books.filter((b) => normalize(b).includes(normalize(q)));

console.log(find("احمد"));     // matches "أحمد إبراهيم"
console.log(find("محمد"));     // matches "مُحَمَّد علي"
console.log(find("ابراهيم"));  // matches "أحمد إبراهيم"
