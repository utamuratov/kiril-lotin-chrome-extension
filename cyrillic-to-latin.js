// ============================================================
//  O'zbek lotin ↔ kirill transliteratsiyasi
// ============================================================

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

function upperFirst(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function latinWordToCyrillic(word) {
  const lower = word.toLowerCase();
  let out = "";
  let i = 0;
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

function cyrillicWordToLatin(word) {
  const lower = word.toLowerCase();
  let out = "";
  for (let i = 0; i < word.length; i++) {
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
