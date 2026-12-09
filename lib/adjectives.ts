export type AdjType = "i" | "na";
export type AdjForm = "pos" | "neg" | "past" | "pastneg" | "te" | "adv" | "noun";
export interface AdjMeta { id: AdjForm; label: string; jp: string; use: string }
export const ADJ_FORMS: AdjMeta[] = [
  { id: "pos", label: "Sekarang · positif", jp: "現在肯定", use: "Menyatakan sifat apa adanya, saat ini." },
  { id: "neg", label: "Sekarang · negatif", jp: "現在否定", use: "Menyangkal sifatnya, saat ini." },
  { id: "past", label: "Lampau · positif", jp: "過去肯定", use: "Sifatnya berlaku di masa lalu." },
  { id: "pastneg", label: "Lampau · negatif", jp: "過去否定", use: "Sifatnya tidak berlaku di masa lalu." },
  { id: "te", label: "Bentuk て", jp: "て形", use: "Menyambung dua sifat, atau menyambung ke kalimat lain." },
  { id: "adv", label: "Bentuk keterangan", jp: "副詞形", use: "Menerangkan kata kerja, bukan kata benda." },
  { id: "noun", label: "Menempel kata benda", jp: "連体形", use: "Langsung di depan kata benda yang dijelaskan." }
];
export interface Adjective { id: string; kana: string; romaji: string; arti: string; type: AdjType; trap?: boolean; irregular?: boolean }
export const ADJECTIVES: Adjective[] = [
  { id: "a-oishii", kana: "おいしい", romaji: "oishii", arti: "enak", type: "i" },
  { id: "a-takai", kana: "たかい", romaji: "takai", arti: "mahal / tinggi", type: "i" },
  { id: "a-yasui", kana: "やすい", romaji: "yasui", arti: "murah", type: "i" },
  { id: "a-ookii", kana: "おおきい", romaji: "ookii", arti: "besar", type: "i" },
  { id: "a-chiisai", kana: "ちいさい", romaji: "chiisai", arti: "kecil", type: "i" },
  { id: "a-nagai", kana: "ながい", romaji: "nagai", arti: "panjang", type: "i" },
  { id: "a-mijikai", kana: "みじかい", romaji: "mijikai", arti: "pendek", type: "i" },
  { id: "a-hiroi", kana: "ひろい", romaji: "hiroi", arti: "luas", type: "i" },
  { id: "a-semai", kana: "せまい", romaji: "semai", arti: "sempit", type: "i" },
  { id: "a-omoshiroi", kana: "おもしろい", romaji: "omoshiroi", arti: "menarik", type: "i" },
  { id: "a-tsumaranai", kana: "つまらない", romaji: "tsumaranai", arti: "membosankan", type: "i" },
  { id: "a-muzukashii", kana: "むずかしい", romaji: "muzukashii", arti: "sulit", type: "i" },
  { id: "a-yasashii", kana: "やさしい", romaji: "yasashii", arti: "mudah / lembut", type: "i" },
  { id: "a-atarashii", kana: "あたらしい", romaji: "atarashii", arti: "baru", type: "i" },
  { id: "a-furui", kana: "ふるい", romaji: "furui", arti: "lama / tua", type: "i" },
  { id: "a-ii", kana: "いい", romaji: "ii", arti: "bagus", type: "i", irregular: true },
  { id: "a-warui", kana: "わるい", romaji: "warui", arti: "buruk", type: "i" },
  { id: "a-atsui", kana: "あつい", romaji: "atsui", arti: "panas", type: "i" },
  { id: "a-samui", kana: "さむい", romaji: "samui", arti: "dingin (udara)", type: "i" },
  { id: "a-tsumetai", kana: "つめたい", romaji: "tsumetai", arti: "dingin (benda)", type: "i" },
  { id: "a-suzushii", kana: "すずしい", romaji: "suzushii", arti: "sejuk", type: "i" },
  { id: "a-akarui", kana: "あかるい", romaji: "akarui", arti: "terang", type: "i" },
  { id: "a-kurai", kana: "くらい", romaji: "kurai", arti: "gelap", type: "i" },
  { id: "a-hayai", kana: "はやい", romaji: "hayai", arti: "cepat", type: "i" },
  { id: "a-osoi", kana: "おそい", romaji: "osoi", arti: "lambat", type: "i" },
  { id: "a-chikai", kana: "ちかい", romaji: "chikai", arti: "dekat", type: "i" },
  { id: "a-tooi", kana: "とおい", romaji: "tooi", arti: "jauh", type: "i" },
  { id: "a-isogashii", kana: "いそがしい", romaji: "isogashii", arti: "sibuk", type: "i" },
  { id: "a-tanoshii", kana: "たのしい", romaji: "tanoshii", arti: "menyenangkan", type: "i" },
  { id: "a-ureshii", kana: "うれしい", romaji: "ureshii", arti: "senang", type: "i" },
  { id: "a-kanashii", kana: "かなしい", romaji: "kanashii", arti: "sedih", type: "i" },
  { id: "a-sabishii", kana: "さびしい", romaji: "sabishii", arti: "sepi", type: "i" },
  { id: "a-kowai", kana: "こわい", romaji: "kowai", arti: "menakutkan", type: "i" },
  { id: "a-itai", kana: "いたい", romaji: "itai", arti: "sakit", type: "i" },
  { id: "a-nemui", kana: "ねむい", romaji: "nemui", arti: "mengantuk", type: "i" },
  { id: "a-karai", kana: "からい", romaji: "karai", arti: "pedas", type: "i" },
  { id: "a-amai", kana: "あまい", romaji: "amai", arti: "manis", type: "i" },
  { id: "a-nigai", kana: "にがい", romaji: "nigai", arti: "pahit", type: "i" },
  { id: "a-shizuka", kana: "しずか", romaji: "shizuka", arti: "tenang", type: "na" },
  { id: "a-nigiyaka", kana: "にぎやか", romaji: "nigiyaka", arti: "ramai", type: "na" },
  { id: "a-kirei", kana: "きれい", romaji: "kirei", arti: "bersih / cantik", type: "na", trap: true },
  { id: "a-yuumei", kana: "ゆうめい", romaji: "yuumei", arti: "terkenal", type: "na", trap: true },
  { id: "a-kirai", kana: "きらい", romaji: "kirai", arti: "tidak suka", type: "na", trap: true },
  { id: "a-suki", kana: "すき", romaji: "suki", arti: "suka", type: "na" },
  { id: "a-benri", kana: "べんり", romaji: "benri", arti: "praktis", type: "na" },
  { id: "a-fuben", kana: "ふべん", romaji: "fuben", arti: "tidak praktis", type: "na" },
  { id: "a-kantan", kana: "かんたん", romaji: "kantan", arti: "sederhana", type: "na" },
  { id: "a-fukuzatsu", kana: "ふくざつ", romaji: "fukuzatsu", arti: "rumit", type: "na" },
  { id: "a-shinsetsu", kana: "しんせつ", romaji: "shinsetsu", arti: "ramah", type: "na" },
  { id: "a-taisetsu", kana: "たいせつ", romaji: "taisetsu", arti: "penting", type: "na" },
  { id: "a-genki", kana: "げんき", romaji: "genki", arti: "sehat", type: "na" },
  { id: "a-hima", kana: "ひま", romaji: "hima", arti: "senggang", type: "na" },
  { id: "a-teinei", kana: "ていねい", romaji: "teinei", arti: "sopan / rapi", type: "na", trap: true },
  { id: "a-shitsurei", kana: "しつれい", romaji: "shitsurei", arti: "tidak sopan", type: "na", trap: true },
  { id: "a-aimai", kana: "あいまい", romaji: "aimai", arti: "samar / tidak jelas", type: "na", trap: true },
  { id: "a-majime", kana: "まじめ", romaji: "majime", arti: "serius", type: "na" },
  { id: "a-hen", kana: "へん", romaji: "hen", arti: "aneh", type: "na" },
  { id: "a-raku", kana: "らく", romaji: "raku", arti: "ringan / nyaman", type: "na" }
];
export const ADJ_TRAPS = ADJECTIVES.filter(a => a.trap);
export const ADJ_BY_ID: Record<string, Adjective> = Object.fromEntries(ADJECTIVES.map(a => [a.id, a]));
const NA_TRAP_SET = new Set(ADJ_TRAPS.map(a => a.kana));
export function detectType(kana: string): { type: AdjType; trap: boolean; known: boolean; irregular: boolean } {
  const w = kana.trim();
  const hit = ADJECTIVES.find(a => a.kana === w);
  if (hit) return { type: hit.type, trap: !!hit.trap, known: true, irregular: !!hit.irregular };
  if (NA_TRAP_SET.has(w)) return { type: "na", trap: true, known: true, irregular: false };
  return { type: w.endsWith("い") ? "i" : "na", trap: false, known: false, irregular: w === "いい" || w === "よい" };
}
export function conjAdj(kana: string, type: AdjType, form: AdjForm, polite: boolean): { text: string; formula: string } {
  const irregular = kana === "いい" || kana === "よい";
  if (type === "i") {
    const stem = irregular ? "よ" : kana.slice(0, -1);
    const base = irregular ? "いい" : kana;
    switch (form) {
      case "pos": return { text: base + (polite ? "です" : ""), formula: irregular ? "いい apa adanya + です" : `${kana} apa adanya${polite ? " + です" : ""}` };
      case "neg": return { text: stem + "くない" + (polite ? "です" : ""), formula: `${stem} + くない${polite ? " + です" : ""}` };
      case "past": return { text: stem + "かった" + (polite ? "です" : ""), formula: `${stem} + かった${polite ? " + です" : ""}` };
      case "pastneg": return { text: stem + "くなかった" + (polite ? "です" : ""), formula: `${stem} + くなかった${polite ? " + です" : ""}` };
      case "te": return { text: stem + "くて", formula: `${stem} + くて — tidak berubah walau sopan atau biasa` };
      case "adv": return { text: stem + "く", formula: `${stem} + く — jadi keterangan kata kerja` };
      case "noun": return { text: base, formula: `${base} langsung di depan kata benda, tanpa な` };
    }
  }
  switch (form) {
    case "pos": return { text: kana + (polite ? "です" : "だ"), formula: `${kana} + ${polite ? "です" : "だ"}` };
    case "neg": return { text: kana + (polite ? "じゃありません" : "じゃない"), formula: `${kana} + ${polite ? "じゃありません" : "じゃない"}` };
    case "past": return { text: kana + (polite ? "でした" : "だった"), formula: `${kana} + ${polite ? "でした" : "だった"}` };
    case "pastneg": return { text: kana + (polite ? "じゃありませんでした" : "じゃなかった"), formula: `${kana} + ${polite ? "じゃありませんでした" : "じゃなかった"}` };
    case "te": return { text: kana + "で", formula: `${kana} + で — bukan くて` };
    case "adv": return { text: kana + "に", formula: `${kana} + に — bukan く` };
    case "noun": return { text: kana + "な", formula: `${kana} + な + kata benda` };
  }
}
export interface AdjDerive { id: string; label: string; meaning: string; iRule: string; naRule: string; apply: (kana: string, type: AdjType) => string }
export const ADJ_DERIVE: AdjDerive[] = [
  { id: "sugiru", label: "〜すぎる", meaning: "terlalu", iRule: "buang い, tambah すぎる", naRule: "langsung tambah すぎる", apply: (k, t) => (t === "i" ? (k === "いい" ? "よすぎる" : k.slice(0, -1)) : k) + "すぎる" },
  { id: "kunaru", label: "〜くなる / 〜になる", meaning: "menjadi", iRule: "buang い, tambah くなる", naRule: "tambah になる", apply: (k, t) => (t === "i" ? (k === "いい" ? "よ" : k.slice(0, -1)) + "くなる" : k + "になる") },
  { id: "kusuru", label: "〜くする / 〜にする", meaning: "membuat jadi", iRule: "buang い, tambah くする", naRule: "tambah にする", apply: (k, t) => (t === "i" ? (k === "いい" ? "よ" : k.slice(0, -1)) + "くする" : k + "にする") },
  { id: "sou", label: "〜そう", meaning: "kelihatannya", iRule: "buang い, tambah そう", naRule: "langsung tambah そう", apply: (k, t) => (t === "i" ? (k === "いい" ? "よさ" : k.slice(0, -1)) : k) + "そう" },
  { id: "kereba", label: "〜ければ / 〜なら", meaning: "kalau", iRule: "buang い, tambah ければ", naRule: "tambah なら", apply: (k, t) => (t === "i" ? (k === "いい" ? "よ" : k.slice(0, -1)) + "ければ" : k + "なら") },
  { id: "sa", label: "〜さ", meaning: "tingkatnya (kata benda)", iRule: "buang い, tambah さ", naRule: "tambah さ", apply: (k, t) => (t === "i" ? (k === "いい" ? "よ" : k.slice(0, -1)) : k) + "さ" }
];
export interface AdjExample { id: string; jp: string; romaji: string; arti: string; note: string }
export const ADJ_EXAMPLES: AdjExample[] = [
  { id: "ax1", jp: "この料理はおいしいです。", romaji: "kono ryouri wa oishii desu.", arti: "Masakan ini enak.", note: "い-adj langsung ditempeli です, tanpa な dan tanpa だ." },
  { id: "ax2", jp: "このへやはしずかです。", romaji: "kono heya wa shizuka desu.", arti: "Kamar ini tenang.", note: "な-adj juga langsung です di ujung kalimat. な hanya muncul sebelum kata benda." },
  { id: "ax3", jp: "しずかなへやがいいです。", romaji: "shizuka na heya ga ii desu.", arti: "Kamar yang tenang itu bagus.", note: "Di depan kata benda, な-adj wajib pakai な." },
  { id: "ax4", jp: "このかばんはたかくないです。", romaji: "kono kaban wa takaku nai desu.", arti: "Tas ini tidak mahal.", note: "い-adj negatif: buang い, tambah くない." },
  { id: "ax5", jp: "きのうはさむかったです。", romaji: "kinou wa samukatta desu.", arti: "Kemarin dingin.", note: "い-adj lampau: buang い, tambah かった, baru です." },
  { id: "ax6", jp: "このへやはしずかじゃありません。", romaji: "kono heya wa shizuka ja arimasen.", arti: "Kamar ini tidak tenang.", note: "な-adj negatif memakai じゃありません, bukan くない." },
  { id: "ax7", jp: "このスープはあつくて、おいしいです。", romaji: "kono suupu wa atsukute, oishii desu.", arti: "Sup ini panas dan enak.", note: "Bentuk て menyambung dua sifat. Jangan pakai です di tengah." },
  { id: "ax8", jp: "このまちはしずかで、きれいです。", romaji: "kono machi wa shizuka de, kirei desu.", arti: "Kota ini tenang dan bersih.", note: "な-adj bentuk て memakai で, bukan くて." },
  { id: "ax9", jp: "はやくはしってください。", romaji: "hayaku hashitte kudasai.", arti: "Tolong lari dengan cepat.", note: "Bentuk く menerangkan kata kerja はしる, bukan kata benda." },
  { id: "ax10", jp: "しずかにはなしてください。", romaji: "shizuka ni hanashite kudasai.", arti: "Tolong bicara dengan tenang.", note: "な-adj keterangan memakai に, bukan く." },
  { id: "ax11", jp: "きのうはよかったです。", romaji: "kinou wa yokatta desu.", arti: "Kemarin bagus.", note: "いい berubah jadi よ- untuk semua bentuk selain sekarang positif." },
  { id: "ax12", jp: "このへやはきれいじゃありません。", romaji: "kono heya wa kirei ja arimasen.", arti: "Kamar ini tidak bersih.", note: "きれい berakhiran い tapi sebenarnya な-adj. Ini jebakan paling sering." },
  { id: "ax13", jp: "このコーヒーはあつすぎます。", romaji: "kono koohii wa atsusugimasu.", arti: "Kopi ini terlalu panas.", note: "すぎる sendiri adalah kata kerja, jadi berkonjugasi seperti ます." },
  { id: "ax14", jp: "日本語がすこしわかるようになりました。", romaji: "nihongo ga sukoshi wakaru you ni narimashita.", arti: "Saya jadi bisa sedikit bahasa Jepang.", note: "くなる dan になる menyatakan perubahan keadaan." },
  { id: "ax15", jp: "このケーキはおいしそうですね。", romaji: "kono keeki wa oishisou desu ne.", arti: "Kue ini kelihatannya enak.", note: "そう untuk kesan dari yang terlihat. いい jadi よさそう." }
];
export interface AdjDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const ADJ_DRILLS: AdjDrill[] = [
  { id: "ad01", prompt: "おいしい · sekarang negatif · sopan", answer: "おいしくないです", kana: "おいしくないです", arti: "tidak enak", hint: "い-adj buang い lalu くない + です." },
  { id: "ad02", prompt: "おいしい · lampau positif · sopan", answer: "おいしかったです", kana: "おいしかったです", arti: "tadi enak", hint: "い-adj buang い lalu かった + です." },
  { id: "ad03", prompt: "おいしい · lampau negatif · sopan", answer: "おいしくなかったです", kana: "おいしくなかったです", arti: "tadi tidak enak", hint: "くない berubah くなかった." },
  { id: "ad04", prompt: "おいしい · bentuk て", answer: "おいしくて", kana: "おいしくて", arti: "enak dan…", hint: "い-adj bentuk て pakai くて." },
  { id: "ad05", prompt: "おいしい · bentuk keterangan", answer: "おいしく", kana: "おいしく", arti: "dengan enak", hint: "い-adj keterangan pakai く." },
  { id: "ad06", prompt: "しずか · sekarang positif · biasa", answer: "しずかだ", kana: "しずかだ", arti: "tenang", hint: "な-adj bentuk biasa wajib pakai だ." },
  { id: "ad07", prompt: "しずか · sekarang negatif · sopan", answer: "しずかじゃありません", kana: "しずかじゃありません", arti: "tidak tenang", hint: "な-adj negatif pakai じゃありません, bukan くない." },
  { id: "ad08", prompt: "しずか · lampau positif · sopan", answer: "しずかでした", kana: "しずかでした", arti: "tadi tenang", hint: "な-adj lampau pakai でした." },
  { id: "ad09", prompt: "しずか · bentuk て", answer: "しずかで", kana: "しずかで", arti: "tenang dan…", hint: "な-adj bentuk て pakai で." },
  { id: "ad10", prompt: "しずか · bentuk keterangan", answer: "しずかに", kana: "しずかに", arti: "dengan tenang", hint: "な-adj keterangan pakai に." },
  { id: "ad11", prompt: "しずか + へや", answer: "しずかなへや", kana: "しずかなへや", arti: "kamar yang tenang", hint: "な-adj di depan kata benda wajib pakai な." },
  { id: "ad12", prompt: "いい · lampau positif · sopan", answer: "よかったです", kana: "よかったです", arti: "tadi bagus", hint: "いい berubah jadi よ- untuk semua bentuk selain sekarang positif." },
  { id: "ad13", prompt: "いい · sekarang negatif · sopan", answer: "よくないです", kana: "よくないです", arti: "tidak bagus", hint: "いい jadi よくない, bukan いくない." },
  { id: "ad14", prompt: "いい · bentuk て", answer: "よくて", kana: "よくて", arti: "bagus dan…", hint: "いい jadi よくて." },
  { id: "ad15", prompt: "きれい · sekarang negatif · sopan", answer: "きれいじゃありません", kana: "きれいじゃありません", arti: "tidak bersih", hint: "きれい berakhiran い tapi sebenarnya な-adj." },
  { id: "ad16", prompt: "きれい + へや", answer: "きれいなへや", kana: "きれいなへや", arti: "kamar yang bersih", hint: "Jebakan: きれい memakai な, bukan langsung." },
  { id: "ad17", prompt: "ゆうめい · jenis katanya", answer: "な形容詞", kana: "なけいようし", arti: "kata sifat な", hint: "ゆうめい berakhiran い tapi な-adj." },
  { id: "ad18", prompt: "きらい · jenis katanya", answer: "な形容詞", kana: "なけいようし", arti: "kata sifat な", hint: "きらい juga jebakan, memakai な." },
  { id: "ad19", prompt: "たかい · terlalu", answer: "たかすぎます", kana: "たかすぎます", arti: "terlalu mahal", hint: "buang い lalu すぎる. すぎる sendiri kata kerja." },
  { id: "ad20", prompt: "しずか · terlalu", answer: "しずかすぎます", kana: "しずかすぎます", arti: "terlalu tenang", hint: "な-adj langsung tambah すぎる." },
  { id: "ad21", prompt: "あつい · menjadi", answer: "あつくなります", kana: "あつくなります", arti: "jadi panas", hint: "い-adj buang い lalu くなる." },
  { id: "ad22", prompt: "げんき · menjadi", answer: "げんきになります", kana: "げんきになります", arti: "jadi sehat", hint: "な-adj tambah になる." },
  { id: "ad23", prompt: "おいしい · kelihatannya", answer: "おいしそうです", kana: "おいしそうです", arti: "kelihatannya enak", hint: "buang い lalu そう." },
  { id: "ad24", prompt: "いい · kelihatannya", answer: "よさそうです", kana: "よさそうです", arti: "kelihatannya bagus", hint: "Pengecualian: いい jadi よさそう, bukan よそう." },
  { id: "ad25", prompt: "ながい · tingkatnya jadi kata benda", answer: "ながさ", kana: "ながさ", arti: "panjangnya", hint: "buang い lalu さ." },
  { id: "ad26", prompt: "たかい · kalau", answer: "たかければ", kana: "たかければ", arti: "kalau mahal", hint: "buang い lalu ければ." },
  { id: "ad27", prompt: "しずか · kalau", answer: "しずかなら", kana: "しずかなら", arti: "kalau tenang", hint: "な-adj pakai なら, bukan ければ." },
  { id: "ad28", prompt: "このへやは＿＿＿＿です。· kamar tidak tenang, sopan", answer: "しずかじゃありません", kana: "しずかじゃありません", arti: "tidak tenang", hint: "な-adj negatif." },
  { id: "ad29", prompt: "このスープは＿＿＿＿、おいしいです。· panas dan enak", answer: "あつくて", kana: "あつくて", arti: "panas dan…", hint: "い-adj bentuk て untuk menyambung." },
  { id: "ad30", prompt: "＿＿＿＿はなしてください。· bicara dengan tenang", answer: "しずかに", kana: "しずかに", arti: "dengan tenang", hint: "な-adj keterangan pakai に." }
];