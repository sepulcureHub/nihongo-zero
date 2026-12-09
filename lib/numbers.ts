export interface NumRow { n: number; kanji: string; kana: string; romaji: string }
export const NUM_BASE: NumRow[] = [
  { n: 0, kanji: "零", kana: "ゼロ / れい", romaji: "zero / rei" },
  { n: 1, kanji: "一", kana: "いち", romaji: "ichi" }, { n: 2, kanji: "二", kana: "に", romaji: "ni" },
  { n: 3, kanji: "三", kana: "さん", romaji: "san" }, { n: 4, kanji: "四", kana: "よん / し", romaji: "yon / shi" },
  { n: 5, kanji: "五", kana: "ご", romaji: "go" }, { n: 6, kanji: "六", kana: "ろく", romaji: "roku" },
  { n: 7, kanji: "七", kana: "なな / しち", romaji: "nana / shichi" }, { n: 8, kanji: "八", kana: "はち", romaji: "hachi" },
  { n: 9, kanji: "九", kana: "きゅう / く", romaji: "kyuu / ku" }, { n: 10, kanji: "十", kana: "じゅう", romaji: "juu" },
  { n: 100, kanji: "百", kana: "ひゃく", romaji: "hyaku" }, { n: 1000, kanji: "千", kana: "せん", romaji: "sen" },
  { n: 10000, kanji: "万", kana: "まん", romaji: "man" }
];
const D = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
const K = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
const R = ["", "ichi", "ni", "san", "yon", "go", "roku", "nana", "hachi", "kyuu"];
function under10k(n: number): { kanji: string; kana: string; romaji: string } {
  let kanji = "", kana = "", romaji = "";
  const push = (k: string, a: string, r: string) => { kanji += k; kana += a; romaji += (romaji ? " " : "") + r; };
  const sen = Math.floor(n / 1000);
  if (sen) {
    if (sen === 3) push("三千", "さんぜん", "sanzen");
    else if (sen === 8) push("八千", "はっせん", "hassen");
    else push(`${sen === 1 ? "" : K[sen]}千`, `${sen === 1 ? "" : D[sen]}せん`, `${sen === 1 ? "" : R[sen] + " "}sen`);
  }
  const hyaku = Math.floor(n % 1000 / 100);
  if (hyaku) {
    if (hyaku === 3) push("三百", "さんびゃく", "sanbyaku");
    else if (hyaku === 6) push("六百", "ろっぴゃく", "roppyaku");
    else if (hyaku === 8) push("八百", "はっぴゃく", "happyaku");
    else push(`${hyaku === 1 ? "" : K[hyaku]}百`, `${hyaku === 1 ? "" : D[hyaku]}ひゃく`, `${hyaku === 1 ? "" : R[hyaku] + " "}hyaku`);
  }
  const rest = n % 100;
  if (rest) {
    const juu = Math.floor(rest / 10), one = rest % 10;
    if (juu) push(`${juu === 1 ? "" : K[juu]}十`, `${juu === 1 ? "" : D[juu]}じゅう`, `${juu === 1 ? "" : R[juu] + " "}juu`);
    if (one) push(K[one], D[one], R[one]);
  }
  return { kanji, kana, romaji };
}
export function toJapanese(n: number): { kanji: string; kana: string; romaji: string } {
  if (!Number.isFinite(n) || n < 0 || n > 99999999) return { kanji: "—", kana: "範囲外", romaji: "di luar rentang" };
  if (n === 0) return { kanji: "零", kana: "ゼロ", romaji: "zero" };
  const man = Math.floor(n / 10000), rest = n % 10000;
  if (!man) return under10k(n);
  const m = under10k(man), r = rest ? under10k(rest) : null;
  return {
    kanji: `${m.kanji}万${r ? r.kanji : ""}`,
    kana: `${m.kana}まん${r ? " " + r.kana : ""}`,
    romaji: `${m.romaji} man${r ? " " + r.romaji : ""}`
  };
}
export interface Counter { id: string; suffix: string; use: string; note: string; forms: string[] }
export const COUNTERS: Counter[] = [
  { id: "tsu", suffix: "〜つ", use: "Benda umum, sampai sepuluh", note: "Pola asli Jepang. Setelah sepuluh, ganti counter yang lebih spesifik.", forms: ["ひとつ", "ふたつ", "みっつ", "よっつ", "いつつ", "むっつ", "ななつ", "やっつ", "ここのつ", "とお"] },
  { id: "nin", suffix: "〜人", use: "Orang", note: "Satu dan dua tidak beraturan: ひとり, ふたり. Empat pakai よにん, bukan しにん.", forms: ["ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ろくにん", "ななにん", "はちにん", "きゅうにん", "じゅうにん"] },
  { id: "mai", suffix: "〜枚", use: "Benda tipis: kertas, piring, kaos", note: "Tidak ada perubahan bunyi. Counter paling aman untuk pemula.", forms: ["いちまい", "にまい", "さんまい", "よんまい", "ごまい", "ろくまい", "ななまい", "はちまい", "きゅうまい", "じゅうまい"] },
  { id: "hon", suffix: "〜本", use: "Benda panjang: pena, botol, jalan", note: "Berubah di 1, 3, 6, 8, 10: ぽん / ぼん.", forms: ["いっぽん", "にほん", "さんぼん", "よんほん", "ごほん", "ろっぽん", "ななほん", "はっぽん", "きゅうほん", "じゅっぽん"] },
  { id: "satsu", suffix: "〜冊", use: "Buku dan majalah", note: "Berubah di 1, 8, 10 menjadi さつ dengan 促音.", forms: ["いっさつ", "にさつ", "さんさつ", "よんさつ", "ごさつ", "ろくさつ", "ななさつ", "はっさつ", "きゅうさつ", "じゅっさつ"] },
  { id: "hiki", suffix: "〜匹", use: "Hewan kecil", note: "Berubah di 1, 3, 6, 8, 10: ぴき / びき.", forms: ["いっぴき", "にひき", "さんびき", "よんひき", "ごひき", "ろっぴき", "ななひき", "はっぴき", "きゅうひき", "じゅっぴき"] },
  { id: "dai", suffix: "〜台", use: "Mesin dan kendaraan", note: "Tidak ada perubahan bunyi.", forms: ["いちだい", "にだい", "さんだい", "よんだい", "ごだい", "ろくだい", "ななだい", "はちだい", "きゅうだい", "じゅうだい"] },
  { id: "kai", suffix: "〜回", use: "Frekuensi, berapa kali", note: "Berubah di 1, 6, 8, 10 menjadi かい dengan 促音.", forms: ["いっかい", "にかい", "さんかい", "よんかい", "ごかい", "ろっかい", "ななかい", "はっかい", "きゅうかい", "じゅっかい"] },
  { id: "ko", suffix: "〜個", use: "Benda kecil dan satuan umum", note: "Berubah di 1, 6, 8, 10 menjadi こ dengan 促音.", forms: ["いっこ", "にこ", "さんこ", "よんこ", "ごこ", "ろっこ", "ななこ", "はっこ", "きゅうこ", "じゅっこ"] }
];
export interface TimeRow { n: number; label: string; kana: string; romaji: string; note?: string }
export const HOURS: TimeRow[] = [
  { n: 1, label: "一時", kana: "いちじ", romaji: "ichiji" }, { n: 2, label: "二時", kana: "にじ", romaji: "niji" },
  { n: 3, label: "三時", kana: "さんじ", romaji: "sanji" }, { n: 4, label: "四時", kana: "よじ", romaji: "yoji", note: "Bukan よんじ" },
  { n: 5, label: "五時", kana: "ごじ", romaji: "goji" }, { n: 6, label: "六時", kana: "ろくじ", romaji: "rokuji" },
  { n: 7, label: "七時", kana: "しちじ", romaji: "shichiji", note: "Bukan ななじ" }, { n: 8, label: "八時", kana: "はちじ", romaji: "hachiji" },
  { n: 9, label: "九時", kana: "くじ", romaji: "kuji", note: "Bukan きゅうじ" }, { n: 10, label: "十時", kana: "じゅうじ", romaji: "juuji" },
  { n: 11, label: "十一時", kana: "じゅういちじ", romaji: "juuichiji" }, { n: 12, label: "十二時", kana: "じゅうにじ", romaji: "juuniji" }
];
export const MINUTES: TimeRow[] = [
  { n: 1, label: "一分", kana: "いっぷん", romaji: "ippun", note: "促音 + ぷん" }, { n: 2, label: "二分", kana: "にふん", romaji: "nifun" },
  { n: 3, label: "三分", kana: "さんぷん", romaji: "sanpun", note: "Jadi ぷん" }, { n: 4, label: "四分", kana: "よんぷん", romaji: "yonpun" },
  { n: 5, label: "五分", kana: "ごふん", romaji: "gofun" }, { n: 6, label: "六分", kana: "ろっぷん", romaji: "roppun", note: "促音 + ぷん" },
  { n: 7, label: "七分", kana: "ななふん", romaji: "nanafun" }, { n: 8, label: "八分", kana: "はっぷん", romaji: "happun" },
  { n: 9, label: "九分", kana: "きゅうふん", romaji: "kyuufun" }, { n: 10, label: "十分", kana: "じゅっぷん", romaji: "juppun" },
  { n: 15, label: "十五分", kana: "じゅうごふん", romaji: "juugofun" }, { n: 30, label: "三十分 / 半", kana: "さんじゅっぷん / はん", romaji: "sanjuppun / han", note: "半 paling sering dipakai" },
  { n: 45, label: "四十五分", kana: "よんじゅうごふん", romaji: "yonjuugofun" }
];
export const DATE_DAYS: TimeRow[] = [
  { n: 1, label: "一日", kana: "ついたち", romaji: "tsuitachi", note: "Khusus tanggal satu" },
  { n: 2, label: "二日", kana: "ふつか", romaji: "futsuka" }, { n: 3, label: "三日", kana: "みっか", romaji: "mikka" },
  { n: 4, label: "四日", kana: "よっか", romaji: "yokka" }, { n: 5, label: "五日", kana: "いつか", romaji: "itsuka" },
  { n: 6, label: "六日", kana: "むいか", romaji: "muika" }, { n: 7, label: "七日", kana: "なのか", romaji: "nanoka" },
  { n: 8, label: "八日", kana: "ようか", romaji: "youka" }, { n: 9, label: "九日", kana: "ここのか", romaji: "kokonoka" },
  { n: 10, label: "十日", kana: "とおか", romaji: "tooka" }, { n: 14, label: "十四日", kana: "じゅうよっか", romaji: "juuyokka" },
  { n: 20, label: "二十日", kana: "はつか", romaji: "hatsuka", note: "Khusus tanggal dua puluh" },
  { n: 24, label: "二十四日", kana: "にじゅうよっか", romaji: "nijuuyokka" }
];
export const MONTHS: TimeRow[] = [
  { n: 1, label: "一月", kana: "いちがつ", romaji: "ichigatsu" }, { n: 2, label: "二月", kana: "にがつ", romaji: "nigatsu" },
  { n: 3, label: "三月", kana: "さんがつ", romaji: "sangatsu" }, { n: 4, label: "四月", kana: "しがつ", romaji: "shigatsu", note: "し, bukan よん" },
  { n: 5, label: "五月", kana: "ごがつ", romaji: "gogatsu" }, { n: 6, label: "六月", kana: "ろくがつ", romaji: "rokugatsu" },
  { n: 7, label: "七月", kana: "しちがつ", romaji: "shichigatsu", note: "しち, bukan なな" },
  { n: 8, label: "八月", kana: "はちがつ", romaji: "hachigatsu" }, { n: 9, label: "九月", kana: "くがつ", romaji: "kugatsu", note: "く, bukan きゅう" },
  { n: 10, label: "十月", kana: "じゅうがつ", romaji: "juugatsu" }, { n: 11, label: "十一月", kana: "じゅういちがつ", romaji: "juuichigatsu" },
  { n: 12, label: "十二月", kana: "じゅうにがつ", romaji: "juunigatsu" }
];
export const WEEKDAYS: TimeRow[] = [
  { n: 1, label: "月曜日", kana: "げつようび", romaji: "getsuyoubi", note: "Senin · bulan" },
  { n: 2, label: "火曜日", kana: "かようび", romaji: "kayoubi", note: "Selasa · api" },
  { n: 3, label: "水曜日", kana: "すいようび", romaji: "suiyoubi", note: "Rabu · air" },
  { n: 4, label: "木曜日", kana: "もくようび", romaji: "mokuyoubi", note: "Kamis · kayu" },
  { n: 5, label: "金曜日", kana: "きんようび", romaji: "kinyoubi", note: "Jumat · logam" },
  { n: 6, label: "土曜日", kana: "どようび", romaji: "doyoubi", note: "Sabtu · tanah" },
  { n: 7, label: "日曜日", kana: "にちようび", romaji: "nichiyoubi", note: "Minggu · matahari" }
];
export function clockToJapanese(h: number, m: number): { label: string; kana: string; romaji: string } {
  const hr = HOURS.find(x => x.n === ((h % 12) || 12)) ?? HOURS[0];
  if (m === 0) return { label: `${hr.label}`, kana: hr.kana, romaji: hr.romaji };
  if (m === 30) return { label: `${hr.label}半`, kana: `${hr.kana}はん`, romaji: `${hr.romaji} han` };
  const mr = MINUTES.find(x => x.n === m);
  const mk = mr ?? { label: `${toJapanese(m).kanji}分`, kana: `${toJapanese(m).kana}ふん`, romaji: `${toJapanese(m).romaji} fun` };
  return { label: `${hr.label}${mk.label}`, kana: `${hr.kana}${mk.kana}`, romaji: `${hr.romaji} ${mk.romaji}` };
}
export interface NumDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const NUM_DRILLS: NumDrill[] = [
  { id: "n01", prompt: "4時", answer: "よじ", kana: "よじ", arti: "Jam empat", hint: "Jam empat tidak memakai よん." },
  { id: "n02", prompt: "7時", answer: "しちじ", kana: "しちじ", arti: "Jam tujuh", hint: "Jam tujuh memakai しち." },
  { id: "n03", prompt: "9時", answer: "くじ", kana: "くじ", arti: "Jam sembilan", hint: "Jam sembilan memakai く." },
  { id: "n04", prompt: "1分", answer: "いっぷん", kana: "いっぷん", arti: "Satu menit", hint: "Ada 促音 dan berubah jadi ぷん." },
  { id: "n05", prompt: "6分", answer: "ろっぷん", kana: "ろっぷん", arti: "Enam menit", hint: "ろく + 促音 + ぷん." },
  { id: "n06", prompt: "10分", answer: "じゅっぷん", kana: "じゅっぷん", arti: "Sepuluh menit", hint: "じゅう + 促音 + ぷん." },
  { id: "n07", prompt: "30分", answer: "はん", kana: "はん", arti: "Setengah jam", hint: "Paling sering memakai 半." },
  { id: "n08", prompt: "1日（tanggal）", answer: "ついたち", kana: "ついたち", arti: "Tanggal satu", hint: "Tanggal satu punya bacaan khusus." },
  { id: "n09", prompt: "2日（tanggal）", answer: "ふつか", kana: "ふつか", arti: "Tanggal dua", hint: "Bukan ににち." },
  { id: "n10", prompt: "20日（tanggal）", answer: "はつか", kana: "はつか", arti: "Tanggal dua puluh", hint: "Punya bacaan khusus, bukan にじゅうにち." },
  { id: "n11", prompt: "4月", answer: "しがつ", kana: "しがつ", arti: "April", hint: "Bulan empat memakai し." },
  { id: "n12", prompt: "7月", answer: "しちがつ", kana: "しちがつ", arti: "Juli", hint: "Bulan tujuh memakai しち." },
  { id: "n13", prompt: "9月", answer: "くがつ", kana: "くがつ", arti: "September", hint: "Bulan sembilan memakai く." },
  { id: "n14", prompt: "300", answer: "さんびゃく", kana: "さんびゃく", arti: "Tiga ratus", hint: "ひゃく berubah jadi びゃく." },
  { id: "n15", prompt: "600", answer: "ろっぴゃく", kana: "ろっぴゃく", arti: "Enam ratus", hint: "Ada 促音 lalu ぴゃく." },
  { id: "n16", prompt: "800", answer: "はっぴゃく", kana: "はっぴゃく", arti: "Delapan ratus", hint: "はち + 促音 + ぴゃく." },
  { id: "n17", prompt: "3000", answer: "さんぜん", kana: "さんぜん", arti: "Tiga ribu", hint: "せん berubah jadi ぜん." },
  { id: "n18", prompt: "8000", answer: "はっせん", kana: "はっせん", arti: "Delapan ribu", hint: "はち + 促音 + せん." },
  { id: "n19", prompt: "一人", answer: "ひとり", kana: "ひとり", arti: "Satu orang", hint: "Counter orang tidak beraturan di satu dan dua." },
  { id: "n20", prompt: "二人", answer: "ふたり", kana: "ふたり", arti: "Dua orang", hint: "Bukan ににん." },
  { id: "n21", prompt: "四人", answer: "よにん", kana: "よにん", arti: "Empat orang", hint: "Memakai よ, bukan し." },
  { id: "n22", prompt: "一本", answer: "いっぽん", kana: "いっぽん", arti: "Satu benda panjang", hint: "ほん berubah jadi ぽん." },
  { id: "n23", prompt: "三本", answer: "さんぼん", kana: "さんぼん", arti: "Tiga benda panjang", hint: "ほん berubah jadi ぼん." },
  { id: "n24", prompt: "六本", answer: "ろっぽん", kana: "ろっぽん", arti: "Enam benda panjang", hint: "ろく + 促音 + ぽん." },
  { id: "n25", prompt: "三つ", answer: "みっつ", kana: "みっつ", arti: "Tiga benda", hint: "Pola asli Jepang dengan 促音." },
  { id: "n26", prompt: "六つ", answer: "むっつ", kana: "むっつ", arti: "Enam benda", hint: "Bukan ろくつ." },
  { id: "n27", prompt: "一冊", answer: "いっさつ", kana: "いっさつ", arti: "Satu buku", hint: "Ada 促音." },
  { id: "n28", prompt: "一回", answer: "いっかい", kana: "いっかい", arti: "Satu kali", hint: "Ada 促音." },
  { id: "n29", prompt: "水曜日", answer: "すいようび", kana: "すいようび", arti: "Rabu", hint: "Unsur air." },
  { id: "n30", prompt: "金曜日", answer: "きんようび", kana: "きんようび", arti: "Jumat", hint: "Unsur logam." }
];