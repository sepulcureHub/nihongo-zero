export interface ConjCell { form: string; polite: string; plain: string; note?: string }
export const DESU_MATRIX: ConjCell[] = [
  { form: "Sekarang · positif", polite: "です", plain: "だ", note: "A は B です / だ" },
  { form: "Sekarang · negatif", polite: "じゃ ありません", plain: "じゃ ない", note: "では ありません versi lebih formal" },
  { form: "Lampau · positif", polite: "でした", plain: "だった" },
  { form: "Lampau · negatif", polite: "じゃ ありませんでした", plain: "じゃ なかった" },
  { form: "Dugaan", polite: "でしょう", plain: "だろう", note: "Menaikkan intonasi jadi dugaan sopan" },
  { form: "Pertanyaan", polite: "ですか", plain: "か", note: "Bentuk biasa sering tanpa か, cukup intonasi" }
];
export interface MasuRow { id: string; label: string; suffix: string; use: string; example: string; romaji: string; arti: string }
export const MASU_FORMS: MasuRow[] = [
  { id: "masu", label: "Sekarang / akan", suffix: "〜ます", use: "Menyatakan kebiasaan atau tindakan yang akan datang.", example: "たべます", romaji: "tabemasu", arti: "Makan / akan makan" },
  { id: "masen", label: "Negatif", suffix: "〜ません", use: "Menyangkal tindakan dengan sopan.", example: "たべません", romaji: "tabemasen", arti: "Tidak makan" },
  { id: "mashita", label: "Lampau", suffix: "〜ました", use: "Tindakan yang sudah selesai.", example: "たべました", romaji: "tabemashita", arti: "Sudah makan" },
  { id: "masendeshita", label: "Lampau negatif", suffix: "〜ませんでした", use: "Tindakan yang tidak terjadi di masa lalu.", example: "たべませんでした", romaji: "tabemasen deshita", arti: "Tidak makan (tadi)" },
  { id: "mashou", label: "Ajakan", suffix: "〜ましょう", use: "Mengajak melakukan bersama.", example: "たべましょう", romaji: "tabemashou", arti: "Ayo makan" },
  { id: "masenka", label: "Tawaran", suffix: "〜ませんか", use: "Menawarkan dengan memberi ruang menolak. Lebih sopan dari ましょう.", example: "たべませんか", romaji: "tabemasen ka", arti: "Mau makan?" },
  { id: "tai", label: "Keinginan", suffix: "〜たい", use: "Menyatakan ingin melakukan. Hanya untuk diri sendiri.", example: "たべたい", romaji: "tabetai", arti: "Ingin makan" },
  { id: "takunai", label: "Tidak ingin", suffix: "〜たくない", use: "Bentuk negatif dari たい, mengikuti pola kata sifat い.", example: "たべたくない", romaji: "tabetakunai", arti: "Tidak ingin makan" },
  { id: "tekudasai", label: "Permintaan", suffix: "〜てください", use: "Meminta orang lain melakukan sesuatu dengan sopan.", example: "たべてください", romaji: "tabete kudasai", arti: "Tolong makan" },
  { id: "teimasu", label: "Sedang / keadaan", suffix: "〜ています", use: "Menyatakan sedang berlangsung atau keadaan yang menetap.", example: "たべています", romaji: "tabete imasu", arti: "Sedang makan" }
];
export type VGroup = 1 | 2 | 3;
export interface Verb {
  id: string; dict: string; kana: string; romaji: string; group: VGroup; arti: string;
  masu: string; masen: string; mashita: string; te: string; ta: string; nai: string; note?: string;
}
export const VERBS: Verb[] = [
  { id: "v-iku", dict: "行く", kana: "いく", romaji: "iku", group: 1, arti: "pergi", masu: "いきます", masen: "いきません", mashita: "いきました", te: "いって", ta: "いった", nai: "いかない", note: "Pengecualian て-form: いって, bukan いいて" },
  { id: "v-kaku", dict: "書く", kana: "かく", romaji: "kaku", group: 1, arti: "menulis", masu: "かきます", masen: "かきません", mashita: "かきました", te: "かいて", ta: "かいた", nai: "かかない" },
  { id: "v-kiku", dict: "聞く", kana: "きく", romaji: "kiku", group: 1, arti: "mendengar / bertanya", masu: "ききます", masen: "ききません", mashita: "ききました", te: "きいて", ta: "きいた", nai: "きかない" },
  { id: "v-hanasu", dict: "話す", kana: "はなす", romaji: "hanasu", group: 1, arti: "berbicara", masu: "はなします", masen: "はなしません", mashita: "はなしました", te: "はなして", ta: "はなした", nai: "はなさない" },
  { id: "v-matsu", dict: "待つ", kana: "まつ", romaji: "matsu", group: 1, arti: "menunggu", masu: "まちます", masen: "まちません", mashita: "まちました", te: "まって", ta: "まった", nai: "またない" },
  { id: "v-nomu", dict: "飲む", kana: "のむ", romaji: "nomu", group: 1, arti: "minum", masu: "のみます", masen: "のみません", mashita: "のみました", te: "のんで", ta: "のんだ", nai: "のまない" },
  { id: "v-yomu", dict: "読む", kana: "よむ", romaji: "yomu", group: 1, arti: "membaca", masu: "よみます", masen: "よみません", mashita: "よみました", te: "よんで", ta: "よんだ", nai: "よまない" },
  { id: "v-kaeru", dict: "帰る", kana: "かえる", romaji: "kaeru", group: 1, arti: "pulang", masu: "かえります", masen: "かえりません", mashita: "かえりました", te: "かえって", ta: "かえった", nai: "かえらない", note: "Terlihat seperti grup 2, tapi sebenarnya grup 1" },
  { id: "v-kau", dict: "買う", kana: "かう", romaji: "kau", group: 1, arti: "membeli", masu: "かいます", masen: "かいません", mashita: "かいました", te: "かって", ta: "かった", nai: "かわない" },
  { id: "v-oyogu", dict: "泳ぐ", kana: "およぐ", romaji: "oyogu", group: 1, arti: "berenang", masu: "およぎます", masen: "およぎません", mashita: "およぎました", te: "およいで", ta: "およいだ", nai: "およがない" },
  { id: "v-hataraku", dict: "働く", kana: "はたらく", romaji: "hataraku", group: 1, arti: "bekerja", masu: "はたらきます", masen: "はたらきません", mashita: "はたらきました", te: "はたらいて", ta: "はたらいた", nai: "はたらかない" },
  { id: "v-shinu", dict: "死ぬ", kana: "しぬ", romaji: "shinu", group: 1, arti: "mati", masu: "しにます", masen: "しにません", mashita: "しにました", te: "しんで", ta: "しんだ", nai: "しなない" },
  { id: "v-miru", dict: "見る", kana: "みる", romaji: "miru", group: 2, arti: "melihat", masu: "みます", masen: "みません", mashita: "みました", te: "みて", ta: "みた", nai: "みない" },
  { id: "v-taberu", dict: "食べる", kana: "たべる", romaji: "taberu", group: 2, arti: "makan", masu: "たべます", masen: "たべません", mashita: "たべました", te: "たべて", ta: "たべた", nai: "たべない" },
  { id: "v-okiru", dict: "起きる", kana: "おきる", romaji: "okiru", group: 2, arti: "bangun", masu: "おきます", masen: "おきません", mashita: "おきました", te: "おきて", ta: "おきた", nai: "おきない" },
  { id: "v-neru", dict: "寝る", kana: "ねる", romaji: "neru", group: 2, arti: "tidur", masu: "ねます", masen: "ねません", mashita: "ねました", te: "ねて", ta: "ねた", nai: "ねない" },
  { id: "v-oshieru", dict: "教える", kana: "おしえる", romaji: "oshieru", group: 2, arti: "mengajar", masu: "おしえます", masen: "おしえません", mashita: "おしえました", te: "おしえて", ta: "おしえた", nai: "おしえない" },
  { id: "v-akeru", dict: "開ける", kana: "あける", romaji: "akeru", group: 2, arti: "membuka", masu: "あけます", masen: "あけません", mashita: "あけました", te: "あけて", ta: "あけた", nai: "あけない" },
  { id: "v-iru", dict: "いる", kana: "いる", romaji: "iru", group: 2, arti: "ada (makhluk hidup)", masu: "います", masen: "いません", mashita: "いました", te: "いて", ta: "いた", nai: "いない" },
  { id: "v-suru", dict: "する", kana: "する", romaji: "suru", group: 3, arti: "melakukan", masu: "します", masen: "しません", mashita: "しました", te: "して", ta: "した", nai: "しない", note: "Tidak beraturan, hafalkan apa adanya" },
  { id: "v-kuru", dict: "来る", kana: "くる", romaji: "kuru", group: 3, arti: "datang", masu: "きます", masen: "きません", mashita: "きました", te: "きて", ta: "きた", nai: "こない", note: "Vokal berubah: く → き → こ" }
];
export const TE_RULES = [
  { end: "う・つ・る", change: "って", example: "かう → かって", note: "促音, paling sering" },
  { end: "む・ぶ・ぬ", change: "んで", example: "のむ → のんで", note: "Ada dakuten karena bunyi nasal" },
  { end: "く", change: "いて", example: "かく → かいて", note: "Pengecualian いく → いって" },
  { end: "ぐ", change: "いで", example: "およぐ → およいで", note: "Tetap dakuten" },
  { end: "す", change: "して", example: "はなす → はなして", note: "Tidak ada 促音" },
  { end: "Grup 2", change: "る → て", example: "たべる → たべて", note: "Cukup ganti る dengan て" },
  { end: "Grup 3", change: "して / きて", example: "する → して · くる → きて", note: "Hafalkan" }
];
export const GROUP_INFO = [
  { g: 1 as VGroup, name: "Grup 1 · 五段", rule: "Akhiran う, く, ぐ, す, つ, ぬ, ぶ, む, る. Untuk ます, akhiran -u berubah jadi -i.", color: "var(--red)", trap: "Beberapa kata kerja berakhiran -iru/-eru sebenarnya grup 1, seperti かえる dan はいる." },
  { g: 2 as VGroup, name: "Grup 2 · 一段", rule: "Akhiran -iru atau -eru. Untuk ます, cukup buang る lalu tambah ます.", color: "var(--blue)", trap: "Tidak semua -iru/-eru adalah grup 2. Periksa daftar, jangan hanya lihat akhiran." },
  { g: 3 as VGroup, name: "Grup 3 · 不規則", rule: "Hanya する dan くる, plus kata benda + する seperti べんきょうする.", color: "var(--gold)", trap: "Bentuknya berubah total, tidak mengikuti pola mana pun." }
];
export interface ConjDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const CONJ_DRILLS: ConjDrill[] = [
  { id: "c01", prompt: "です · sekarang negatif · sopan", answer: "じゃ ありません", kana: "じゃ ありません", arti: "bukan (sekarang)", hint: "Negatif sopan dari です." },
  { id: "c02", prompt: "です · lampau positif · sopan", answer: "でした", kana: "でした", arti: "adalah (tadi)", hint: "Lampau dari です." },
  { id: "c03", prompt: "です · lampau negatif · sopan", answer: "じゃ ありませんでした", kana: "じゃ ありませんでした", arti: "bukan (tadi)", hint: "Gabungan negatif dan lampau." },
  { id: "c04", prompt: "です · sekarang positif · biasa", answer: "だ", kana: "だ", arti: "adalah (kasual)", hint: "Bentuk biasa dari です." },
  { id: "c05", prompt: "です · lampau positif · biasa", answer: "だった", kana: "だった", arti: "adalah (tadi, kasual)", hint: "Bentuk biasa lampau." },
  { id: "c06", prompt: "たべる · negatif sopan", answer: "たべません", kana: "たべません", arti: "tidak makan", hint: "ます jadi ません." },
  { id: "c07", prompt: "たべる · lampau sopan", answer: "たべました", kana: "たべました", arti: "sudah makan", hint: "ます jadi ました." },
  { id: "c08", prompt: "たべる · lampau negatif sopan", answer: "たべませんでした", kana: "たべませんでした", arti: "tidak makan (tadi)", hint: "ません + でした." },
  { id: "c09", prompt: "たべる · ajakan", answer: "たべましょう", kana: "たべましょう", arti: "ayo makan", hint: "ます jadi ましょう." },
  { id: "c10", prompt: "たべる · tawaran sopan", answer: "たべませんか", kana: "たべませんか", arti: "mau makan?", hint: "ません + か, memberi ruang menolak." },
  { id: "c11", prompt: "たべる · keinginan", answer: "たべたい", kana: "たべたい", arti: "ingin makan", hint: "Buang ます, tambah たい." },
  { id: "c12", prompt: "たべる · tidak ingin", answer: "たべたくない", kana: "たべたくない", arti: "tidak ingin makan", hint: "たい mengikuti pola kata sifat い." },
  { id: "c13", prompt: "のむ · て-form", answer: "のんで", kana: "のんで", arti: "minum (sambung)", hint: "む, ぶ, ぬ jadi んで." },
  { id: "c14", prompt: "かく · て-form", answer: "かいて", kana: "かいて", arti: "menulis (sambung)", hint: "く jadi いて." },
  { id: "c15", prompt: "いく · て-form", answer: "いって", kana: "いって", arti: "pergi (sambung)", hint: "Pengecualian, bukan いいて." },
  { id: "c16", prompt: "まつ · て-form", answer: "まって", kana: "まって", arti: "menunggu (sambung)", hint: "う, つ, る jadi って." },
  { id: "c17", prompt: "はなす · て-form", answer: "はなして", kana: "はなして", arti: "berbicara (sambung)", hint: "す jadi して, tanpa 促音." },
  { id: "c18", prompt: "およぐ · て-form", answer: "およいで", kana: "およいで", arti: "berenang (sambung)", hint: "ぐ jadi いで, dakuten tetap." },
  { id: "c19", prompt: "みる · て-form", answer: "みて", kana: "みて", arti: "melihat (sambung)", hint: "Grup 2, cukup ganti る dengan て." },
  { id: "c20", prompt: "する · て-form", answer: "して", kana: "して", arti: "melakukan (sambung)", hint: "Grup 3, hafalkan." },
  { id: "c21", prompt: "くる · て-form", answer: "きて", kana: "きて", arti: "datang (sambung)", hint: "Grup 3, vokal berubah." },
  { id: "c22", prompt: "かえる · ます-form", answer: "かえります", kana: "かえります", arti: "pulang (sopan)", hint: "かえる grup 1 walau berakhiran -eru." },
  { id: "c23", prompt: "くる · ます-form", answer: "きます", kana: "きます", arti: "datang (sopan)", hint: "く berubah jadi き." },
  { id: "c24", prompt: "くる · negatif biasa", answer: "こない", kana: "こない", arti: "tidak datang", hint: "Vokal berubah jadi こ." },
  { id: "c25", prompt: "たべる · permintaan sopan", answer: "たべてください", kana: "たべてください", arti: "tolong makan", hint: "て-form + ください." },
  { id: "c26", prompt: "たべる · sedang berlangsung", answer: "たべています", kana: "たべています", arti: "sedang makan", hint: "て-form + います." },
  { id: "c27", prompt: "よむ · て-form", answer: "よんで", kana: "よんで", arti: "membaca (sambung)", hint: "む jadi んで." },
  { id: "c28", prompt: "かう · て-form", answer: "かって", kana: "かって", arti: "membeli (sambung)", hint: "う jadi って dengan 促音." },
  { id: "c29", prompt: "およぐ · negatif biasa", answer: "およがない", kana: "およがない", arti: "tidak berenang", hint: "ぐ jadi が + ない." },
  { id: "c30", prompt: "はたらく · lampau sopan", answer: "はたらきました", kana: "はたらきました", arti: "sudah bekerja", hint: "く jadi き + ました." }
];