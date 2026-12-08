// ============================================================
//  Istisno so'zlar lug'ati
// ============================================================
// Lotin yozuvida ь, ъ, ц, я (undosh+a) yo'qoladi, shuning uchun ba'zi o'zlashma
// so'zlarni umumiy qoidalar bilan to'g'ri tiklab bo'lmaydi. Bu yerda ular qo'lda beriladi.
//
// Format: [o'zak, o'girilgan o'zak, STRICT?]
// - O'zak so'z BOSHIDA qidiriladi, qolgan qism (qo'shimchalar) odatdagi qoida bilan
//   o'giriladi: kompyuterlar → компьютерлар, oktabrda → октябрьда.
// - Kichik harflarda yoziladi; katta-kichik harf avtomatik saqlanadi.
// - Uzunroq o'zak birinchi tekshiriladi (medalyon → медальон, medal → медаль).
// - STRICT: o'zakdan keyin unli kelsa, mos kelmaydi (sirkda → циркда, lekin sirka → сирка).
//
// Yangi so'z qo'shganda test/convert.test.js ga ham misol qo'shing.

export const STRICT = true;

// ── Lotin → Kirill ─────────────────────────────────────────
export const LATIN_TO_CYRILLIC = [
  // Oy nomlari (lotin imlosi: sentabr, oktabr; kirillda ь saqlanadi)
  ["yanvar", "январь"],
  ["fevral", "февраль"],
  ["aprel", "апрель"],
  ["iyun", "июнь"],
  ["iyul", "июль"],
  ["sentabr", "сентябрь"],
  ["sentyabr", "сентябрь"],
  ["oktabr", "октябрь"],
  ["oktyabr", "октябрь"],
  ["noyabr", "ноябрь"],
  ["dekabr", "декабрь"],

  // ь (yumshatish belgisi)
  ["kompyuter", "компьютер"],
  ["intervyu", "интервью"],
  ["albom", "альбом"],
  ["film", "фильм"],
  ["palto", "пальто"],
  ["pult", "пульт"],
  ["avtomobil", "автомобиль"],
  ["dvigatel", "двигатель"],
  ["medal", "медаль"],
  ["model", "модель"],
  ["mebel", "мебель"],
  ["kabel", "кабель"],
  ["portfel", "портфель"],
  ["parol", "пароль"],
  ["spektakl", "спектакль"],
  ["shampun", "шампунь"],
  ["relyef", "рельеф"],
  ["pyesa", "пьеса"],
  // ьо: umumiy qoida qilib bo'lmaydi (dunyo → дунё, Ilyos → Илёс)
  ["pavilyon", "павильон"],
  ["medalyon", "медальон"],
  ["batalyon", "батальон"],
  ["pochtalyon", "почтальон"],
  ["bulyon", "бульон"],
  ["kompanyon", "компаньон"],
  ["shampinyon", "шампиньон"],
  ["senyor", "сеньор"],
  ["gil'otin", "гильотин"],
  ["il'ich", "Ильич"],
  ["il'in", "Ильин"],
  ["livov", "Львов"],

  // ъ (ajratish belgisi) — undoshdan keyin "y"
  ["obyekt", "объект"],
  ["subyekt", "субъект"],
  ["podyezd", "подъезд"],
  ["razyezd", "разъезд"],
  ["syezd", "съезд"],
  ["inyeksiya", "инъекция"],

  // ц (lotinda "s" bo'lib yoziladi)
  ["sirk", "цирк", STRICT],
  ["sentr", "центр"],
  ["sement", "цемент"],
  ["sitat", "цитат"],
  ["silindr", "цилиндр"],
  ["konsert", "концерт"],
  ["prosent", "процент"],
  ["litsey", "лицей"],

  // Umumiy qoidaga (n/k + siya → нция/кция) zid so'zlar
  ["pensiya", "пенсия"],
];

// ── Kirill → Lotin ─────────────────────────────────────────
export const CYRILLIC_TO_LATIN = [
  ["сентябр", "sentabr"],
  ["октябр", "oktabr"],
  ["гильотин", "gil'otin"],
  ["ильич", "Il'ich"],
  ["ильин", "Il'in"],
  ["львов", "Livov"],
];
