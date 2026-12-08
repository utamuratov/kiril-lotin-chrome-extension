// ============================================================
//  O'zbek lotin ↔ kirill transliteratsiyasi
//  Bir xil kod: kirilchaga bot (src/transliterate.js) — o'zgartirsangiz, ikkalasini ham yangilang
// ============================================================

import { LATIN_TO_CYRILLIC, CYRILLIC_TO_LATIN } from "./exceptions.js";

// ── Istisno so'zlar ────────────────────────────────────────
function compileExceptions(list) {
  return list
    .map(([from, to, strict]) => ({ from, to, strict: !!strict }))
    .sort((a, b) => b.from.length - a.from.length);
}

// So'z boshiga mos keladigan istisnoni qaytaradi (yoki null).
function findException(lower, list, vowels) {
  for (const e of list) {
    if (!lower.startsWith(e.from)) continue;
    const next = lower[e.from.length];
    if (e.strict && next && vowels.has(next)) continue;
    return e;
  }
  return null;
}

// Asl o'zakning katta-kichik harfini o'girilgan o'zakka ko'chiradi.
function applyCase(source, target) {
  const hasLetters = source.toLowerCase() !== source.toUpperCase();
  if (hasLetters && source.length > 1 && source === source.toUpperCase()) {
    return target.toUpperCase(); // OKTABR → ОКТЯБРЬ
  }
  if (source[0] !== source[0].toLowerCase()) return upperFirst(target); // Oktabr → Октябрь
  return target;
}

// ── Lotin → Kirill ─────────────────────────────────────────
const L2C_SINGLE = {
  a: "а", b: "б", d: "д", e: "е", f: "ф", g: "г", h: "ҳ", i: "и",
  j: "ж", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п", q: "қ",
  r: "р", s: "с", t: "т", u: "у", v: "в", x: "х", y: "й", z: "з",
  "'": "ъ",
};
const L2C_DIGRAPH = {
  "g'": "ғ", "o'": "ў", sh: "ш", ch: "ч", yo: "ё", yu: "ю", ya: "я", ye: "е",
};
const LATIN_VOWELS = new Set(["a", "e", "i", "o", "u"]);
// "ts" faqat o'zlashma so'zlarda ц bo'ladi (tsirk, stantsiya, kontsert, protsent).
// Qolgan holatlarda т+с: ketsa → кетса, aytsin → айтсин.
const TS_AS_TSE = /^(iya|ion|ent|ert)/;
const LATIN_CONSONANT = /[bcdfghjklmnpqrstvxz]/;
const L2C_EXCEPTIONS = compileExceptions(LATIN_TO_CYRILLIC);

function upperFirst(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function latinWordToCyrillic(word) {
  const lower = word.toLowerCase();
  let out = "";
  let i = 0;

  const ex = findException(lower, L2C_EXCEPTIONS, LATIN_VOWELS);
  if (ex) {
    out = applyCase(word.slice(0, ex.from.length), ex.to);
    i = ex.from.length;
  }

  while (i < word.length) {
    const c = lower[i];
    const isUpper = word[i] !== c;
    const pair = lower.substr(i, 2);
    let cyr = null;
    let len = 1;

    if (c === "'" && lower[i - 1] === "s" && lower[i + 1] === "h") {
      cyr = ""; // Is'hoq → Исҳоқ (apostrof faqat s va h ni ajratadi)
    } else if (pair === "g'" || pair === "o'") {
      cyr = L2C_DIGRAPH[pair];
      len = 2;
    } else if (pair === "ts" && (i === 0 || TS_AS_TSE.test(lower.slice(i + 2)))) {
      cyr = "ц";
      len = 2;
    } else if (c === "s" && "kn".includes(lower[i - 1] || "-") && lower.startsWith("iya", i + 1)) {
      cyr = "ц"; // stansiya → станция, funksiya → функция (pensiya — istisno)
    } else if (pair === "ye" && lower[i + 2] === "v" && LATIN_CONSONANT.test(lower[i - 1] || "")) {
      cyr = "ье"; // Vasilyev → Васильев, Solovyev → Соловьев
      len = 2;
    } else if (L2C_DIGRAPH[pair] && lower[i + 2] !== "'") {
      // "yo'q" → йўқ (yo emas, y + o')
      cyr = L2C_DIGRAPH[pair];
      len = 2;
    } else if (c === "e" && (i === 0 || LATIN_VOWELS.has(lower[i - 1]))) {
      cyr = "э"; // so'z boshida va unlidan keyin: eshik → эшик, poeziya → поэзия
    } else if (L2C_SINGLE[c]) {
      cyr = L2C_SINGLE[c];
    }

    if (cyr === null) {
      out += word[i];
      i += 1;
      continue;
    }
    out += isUpper ? cyr.toUpperCase() : cyr;
    i += len;
  }
  return out;
}

export function toCyrillic(text) {
  if (!text) return text;
  // Turli apostroflarni bitta ko'rinishga keltirish
  const normalized = text.replace(/[`ʹʻʼʽˊˋ‘’]/g, "'");
  // So'z: harflar + ichidagi apostrof (yoki o'/g' dan keyingi apostrof)
  return normalized.replace(
    /[A-Za-z](?:[A-Za-z]|'(?=[A-Za-z])|(?<=[oOgG])')*/g,
    latinWordToCyrillic
  );
}

// ── Kirill → Lotin ─────────────────────────────────────────
const C2L = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
  с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "ts", ч: "ch", ш: "sh", щ: "sh",
  ъ: "'", ы: "i", ь: "", э: "e", ю: "yu", я: "ya", ғ: "g'", қ: "q", ҳ: "h", ў: "o'",
};
const CYR_VOWELS = new Set(["а", "е", "ё", "и", "о", "у", "ў", "э", "ю", "я", "ы"]);

export const CYRILLIC_WORD = /[А-Яа-яЁёЎўҚқҒғҲҳ]+/g;

function isCyrUpper(ch) {
  return !!ch && ch !== ch.toLowerCase();
}

const C2L_EXCEPTIONS = compileExceptions(CYRILLIC_TO_LATIN);

function cyrillicWordToLatin(word) {
  const lower = word.toLowerCase();
  let out = "";
  let start = 0;

  const ex = findException(lower, C2L_EXCEPTIONS, CYR_VOWELS);
  if (ex) {
    out = applyCase(word.slice(0, ex.from.length), ex.to);
    start = ex.from.length;
  }

  for (let i = start; i < word.length; i++) {
    const c = lower[i];
    const prev = lower[i - 1];
    let lat = C2L[c];
    if (lat === undefined) {
      out += word[i];
      continue;
    }

    if (c === "е" && (i === 0 || CYR_VOWELS.has(prev) || prev === "ъ" || prev === "ь")) {
      lat = "ye"; // ер → yer, поезд → poyezd
    } else if (c === "ъ" && "еёюя".includes(lower[i + 1] || "-")) {
      lat = ""; // объект → obyekt
    } else if (c === "ь" && lower[i + 1] === "о") {
      lat = "y"; // павильон → pavilyon, бульон → bulyon
    } else if (c === "ц" && (i === 0 || !CYR_VOWELS.has(prev))) {
      lat = "s"; // цирк → sirk, станция → stansiya; лекин милиция → militsiya
    }

    if (isCyrUpper(word[i]) && lat) {
      // Qo'shni harf ham katta bo'lsa — butunlay katta: ШАҲАР → SHAHAR, aks holda Shahar
      const neighbourUpper = isCyrUpper(word[i + 1]) || isCyrUpper(word[i - 1]);
      lat = neighbourUpper ? lat.toUpperCase() : upperFirst(lat);
    }
    out += lat;
  }
  return out;
}

export function toLatin(text) {
  if (!text) return text;
  return text.replace(CYRILLIC_WORD, cyrillicWordToLatin);
}

// ── Yo'nalishni avtomatik aniqlash ─────────────────────────
// Matnda kirill harflari ko'p bo'lsa → lotinga, aks holda → kirillga.
export function isMostlyCyrillic(text) {
  const latin = (text.match(/[A-Za-z]/g) || []).length;
  const cyrillic = (text.match(CYRILLIC_WORD) || []).join("").length;
  return cyrillic > latin;
}
