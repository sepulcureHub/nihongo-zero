export type PotGroup = 1 | 2 | 3;
export interface PotVerb {
  id: string; dict: string; kana: string; romaji: string; arti: string; group: PotGroup;
  pot: string; potRomaji: string; raNuki: string; cmd: string; nasai: string; nai: string;
}
export const POT_VERBS: PotVerb[] = [
  { id: "pv-kaku", dict: "書く", kana: "かく", romaji: "kaku", arti: "menulis", group: 1, pot: "かける", potRomaji: "kakeru", raNuki: "かける", cmd: "かけ", nasai: "かきなさい", nai: "かかない" },
  { id: "pv-hanasu", dict: "話す", kana: "はなす", romaji: "hanasu", arti: "berbicara", group: 1, pot: "はなせる", potRomaji: "hanaseru", raNuki: "はなせる", cmd: "はなせ", nasai: "はなしなさい", nai: "はなさない" },
  { id: "pv-yomu", dict: "読む", kana: "よむ", romaji: "yomu", arti: "membaca", group: 1, pot: "よめる", potRomaji: "yomeru", raNuki: "よめる", cmd: "よめ", nasai: "よみなさい", nai: "よまない" },
  { id: "pv-kau", dict: "買う", kana: "かう", romaji: "kau", arti: "membeli", group: 1, pot: "かえる", potRomaji: "kaeru", raNuki: "かえる", cmd: "かえ", nasai: "かいなさい", nai: "かわない" },
  { id: "pv-matsu", dict: "待つ", kana: "まつ", romaji: "matsu", arti: "menunggu", group: 1, pot: "まてる", potRomaji: "materu", raNuki: "まてる", cmd: "まて", nasai: "まちみなさい", nai: "またない" },
  { id: "pv-toru", dict: "取る", kana: "とる", romaji: "toru", arti: "mengambil", group: 1, pot: "とれる", potRomaji: "toreru", raNuki: "とれる", cmd: "とれ", nasai: "とりなさい", nai: "とらない" },
  { id: "pv-oyogu", dict: "泳ぐ", kana: "およぐ", romaji: "oyogu", arti: "berenang", group: 1, pot: "およげる", potRomaji: "oyogeru", raNuki: "およげる", cmd: "およげ", nasai: "およぎなさい", nai: "およがない" },
  { id: "pv-hataraku", dict: "働く", kana: "はたらく", romaji: "hataraku", arti: "bekerja", group: 1, pot: "はたらける", potRomaji: "hatarakeru", raNuki: "はたらける", cmd: "はたらけ", nasai: "はたらきなさい", nai: "はたらかない" },
  { id: "pv-iku", dict: "行く", kana: "いく", romaji: "iku", arti: "pergi", group: 1, pot: "いける", potRomaji: "ikeru", raNuki: "いける", cmd: "いけ", nasai: "いきなさい", nai: "いかない" },
  { id: "pv-nomu", dict: "飲む", kana: "のむ", romaji: "nomu", arti: "minum", group: 1, pot: "のめる", potRomaji: "nomeru", raNuki: "のめる", cmd: "のめ", nasai: "のみみなさい", nai: "のまない" },
  { id: "pv-naosu", dict: "直す", kana: "なおす", romaji: "naosu", arti: "memperbaiki", group: 1, pot: "なおせる", potRomaji: "naoseru", raNuki: "なおせる", cmd: "なおせ", nasai: "なおしなさい", nai: "なおさない" },
  { id: "pv-taberu", dict: "食べる", kana: "たべる", romaji: "taberu", arti: "makan", group: 2, pot: "たべられる", potRomaji: "taberareru", raNuki: "たべれる", cmd: "たべろ", nasai: "たべなさい", nai: "たべない" },
  { id: "pv-miru", dict: "見る", kana: "みる", romaji: "miru", arti: "melihat", group: 2, pot: "みられる", potRomaji: "mirareru", raNuki: "みれる", cmd: "みろ", nasai: "みなさい", nai: "みない" },
  { id: "pv-okiru", dict: "起きる", kana: "おきる", romaji: "okiru", arti: "bangun", group: 2, pot: "おきられる", potRomaji: "okirareru", raNuki: "おきれる", cmd: "おきろ", nasai: "おきなさい", nai: "おきない" },
  { id: "pv-neru", dict: "寝る", kana: "ねる", romaji: "neru", arti: "tidur", group: 2, pot: "ねられる", potRomaji: "nerareru", raNuki: "ねれる", cmd: "ねろ", nasai: "ねなさい", nai: "ねない" },
  { id: "pv-oshieru", dict: "教える", kana: "おしえる", romaji: "oshieru", arti: "mengajari", group: 2, pot: "おしえられる", potRomaji: "oshierareru", raNuki: "おしえれる", cmd: "おしえろ", nasai: "おしえなさい", nai: "おしえない" },
  { id: "pv-oboeru", dict: "覚える", kana: "おぼえる", romaji: "oboeru", arti: "mengingat", group: 2, pot: "おぼえられる", potRomaji: "oboerareru", raNuki: "おぼえれる", cmd: "おぼえろ", nasai: "おぼえなさい", nai: "おぼえない" },
  { id: "pv-suru", dict: "する", kana: "する", romaji: "suru", arti: "melakukan", group: 3, pot: "できる", potRomaji: "dekiru", raNuki: "できる", cmd: "しろ", nasai: "しなさい", nai: "しない" },
  { id: "pv-kuru", dict: "来る", kana: "くる", romaji: "kuru", arti: "datang", group: 3, pot: "こられる", potRomaji: "korareru", raNuki: "これる", cmd: "こい", nasai: "きなさい", nai: "こない" },
  { id: "pv-benkyou", dict: "勉強する", kana: "べんきょうする", romaji: "benkyou suru", arti: "belajar", group: 3, pot: "べんきょうできる", potRomaji: "benkyou dekiru", raNuki: "べんきょうできる", cmd: "べんきょうしろ", nasai: "べんきょうしなさい", nai: "べんきょうしない" }
];
export const POT_GROUP_INFO = [
  { g: 1 as PotGroup, name: "Grup 1 · 五段", color: "var(--red)", rule: "Akhiran -u berubah jadi -e, lalu tambah る.", chain: "かく → かき → かけ → かける", trap: "Akhiran う berubah jadi わ untuk bentuk ない, tapi jadi え untuk potensial. かう → かえる, bukan かあれる." },
  { g: 2 as PotGroup, name: "Grup 2 · 一段", color: "var(--blue)", rule: "Buang る, lalu tambah られる.", chain: "たべる → たべ → たべられる", trap: "Di lisan sering jadi たべれる. Itu disebut ら抜き言葉 dan tidak dipakai di tulisan resmi atau ujian." },
  { g: 3 as PotGroup, name: "Grup 3 · 不規則", color: "var(--gold)", rule: "する jadi できる. くる jadi こられる.", chain: "する → できる · くる → こられる", trap: "する tidak jadi しれる. Kata benda + する ikut pola yang sama: べんきょうする → べんきょうできる." }
];
export interface PotLadder { id: string; form: string; romaji: string; level: string; who: string; note: string }
export const POT_LADDER: PotLadder[] = [
  { id: "pl1", form: "たべて", romaji: "tabete", level: "Santai", who: "Teman dekat, keluarga", note: "Bentuk て saja. Paling ringan, tapi tetap permintaan." },
  { id: "pl2", form: "たべてください", romaji: "tabete kudasai", level: "Sopan", who: "Siapa pun yang belum dekat", note: "Standar aman. Ini yang paling sering lu pakai." },
  { id: "pl3", form: "たべなさい", romaji: "tabenasai", level: "Tegas sopan", who: "Orang tua ke anak, guru ke murid", note: "Batang ます + なさい. Tegas tapi tidak kasar. Tidak dipakai ke atasan." },
  { id: "pl4", form: "たべろ", romaji: "tabero", level: "Perintah keras", who: "Sangat dekat, atau situasi mendesak", note: "Bentuk perintah murni. Terdengar kasar kalau salah tempat." },
  { id: "pl5", form: "たべるな", romaji: "taberu na", level: "Larangan keras", who: "Situasi bahaya atau sangat dekat", note: "Bentuk kamus + な. Ini larangan, bukan perintah melakukan." }
];
export interface PotExample { id: string; jp: string; romaji: string; arti: string; note: string }
export const POT_EXAMPLES: PotExample[] = [
  { id: "px1", jp: "日本語が話せます。", romaji: "nihongo ga hanasemasu.", arti: "Saya bisa bicara bahasa Jepang.", note: "Pertanyaan pertama di wawancara kerja. Partikel が lebih alami daripada を untuk potensial." },
  { id: "px2", jp: "漢字が読めますか。", romaji: "kanji ga yomemasu ka.", arti: "Bisa membaca kanji?", note: "よむ jadi よめる. Grup 1, akhiran む jadi め plus る." },
  { id: "px3", jp: "この刺身は食べられます。", romaji: "kono sashimi wa taberaremasu.", arti: "Sashimi ini bisa dimakan.", note: "たべる jadi たべられる. Bentuk sopan menambah ます, bukan ます langsung ke る." },
  { id: "px4", jp: "明日は来られません。", romaji: "ashita wa koraremasen.", arti: "Besok tidak bisa datang.", note: "くる jadi こられる. Negatifnya こられない, lalu sopan jadi こられません." },
  { id: "px5", jp: "ここでは泳げません。", romaji: "koko de wa oyogemasen.", arti: "Di sini tidak bisa berenang.", note: "およぐ jadi およげる. Perhatikan partikel で untuk tempat aksi." },
  { id: "px6", jp: "車が運転できます。", romaji: "kuruma ga unten dekimasu.", arti: "Saya bisa menyetir mobil.", note: "する jadi できる. Kata benda + する ikut pola yang sama." },
  { id: "px7", jp: "朝、六時に起きられます。", romaji: "asa, rokuji ni okiraremasu.", arti: "Pagi bisa bangun jam enam.", note: "おきる jadi おきられる. Bentuk ら抜き おきれる hanya untuk lisan santai." },
  { id: "px8", jp: "この薬を飲めば、寝られます。", romaji: "kono kusuri o nomeba, neraremasu.", arti: "Kalau minum obat ini, bisa tidur.", note: "のむ jadi のめる, ねる jadi ねられる. Dua golongan berbeda dalam satu kalimat." },
  { id: "px9", jp: "ここに名前を書いてください。", romaji: "koko ni namae o kaite kudasai.", arti: "Tolong tulis nama di sini.", note: "Bentuk て + ください. Tingkat permintaan yang paling aman." },
  { id: "px10", jp: "早く起きなさい。", romaji: "hayaku okinasai.", arti: "Bangun lebih pagi.", note: "Batang ます おき + なさい. Dipakai orang tua ke anak, bukan ke atasan." },
  { id: "px11", jp: "もっと勉強しろ。", romaji: "motto benkyou shiro.", arti: "Belajar lebih banyak.", note: "する jadi しろ. Bentuk perintah murni, terdengar keras." },
  { id: "px12", jp: "そんなことを言うな。", romaji: "sonna koto o iu na.", arti: "Jangan bilang hal seperti itu.", note: "Bentuk kamus + な adalah larangan keras. Untuk permintaan halus pakai ないでください." },
  { id: "px13", jp: "この漢字が覚えられますか。", romaji: "kono kanji ga oboeraremasu ka.", arti: "Bisa mengingat kanji ini?", note: "おぼえる jadi おぼえられる. Jangan pakai を di sini kalau ingin terdengar alami." },
  { id: "px14", jp: "一人で行けます。", romaji: "hitori de ikemasu.", arti: "Bisa pergi sendiri.", note: "いく jadi いける. で menandai cara, bukan alat." }
];
export interface PotDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string; form: 0 | PotGroup }
export const POT_DRILLS: PotDrill[] = [
  { id: "pd01", prompt: "かく · potensial", answer: "かける", kana: "かける", arti: "bisa menulis", hint: "Grup 1: く jadi け, lalu る.", form: 1 },
  { id: "pd02", prompt: "はなす · potensial", answer: "はなせる", kana: "はなせる", arti: "bisa berbicara", hint: "す jadi せ, lalu る.", form: 1 },
  { id: "pd03", prompt: "よむ · potensial", answer: "よめる", kana: "よめる", arti: "bisa membaca", hint: "む jadi め, lalu る.", form: 1 },
  { id: "pd04", prompt: "かう · potensial", answer: "かえる", kana: "かえる", arti: "bisa membeli", hint: "う jadi え untuk potensial, bukan わ.", form: 1 },
  { id: "pd05", prompt: "まつ · potensial", answer: "まてる", kana: "まてる", arti: "bisa menunggu", hint: "つ jadi て, lalu る.", form: 1 },
  { id: "pd06", prompt: "およぐ · potensial", answer: "およげる", kana: "およげる", arti: "bisa berenang", hint: "ぐ jadi げ, dakuten tetap.", form: 1 },
  { id: "pd07", prompt: "のむ · potensial", answer: "のめる", kana: "のめる", arti: "bisa minum", hint: "む jadi め, lalu る.", form: 1 },
  { id: "pd08", prompt: "たべる · potensial", answer: "たべられる", kana: "たべられる", arti: "bisa makan", hint: "Grup 2: buang る, tambah られる.", form: 2 },
  { id: "pd09", prompt: "みる · potensial", answer: "みられる", kana: "みられる", arti: "bisa melihat", hint: "み + られる. みれる adalah lisan santai.", form: 2 },
  { id: "pd10", prompt: "おきる · potensial", answer: "おきられる", kana: "おきられる", arti: "bisa bangun", hint: "おき + られる.", form: 2 },
  { id: "pd11", prompt: "おぼえる · potensial", answer: "おぼえられる", kana: "おぼえられる", arti: "bisa mengingat", hint: "おぼえ + られる.", form: 2 },
  { id: "pd12", prompt: "する · potensial", answer: "できる", kana: "できる", arti: "bisa melakukan", hint: "Grup 3, bukan しれる.", form: 3 },
  { id: "pd13", prompt: "くる · potensial", answer: "こられる", kana: "こられる", arti: "bisa datang", hint: "くる jadi こられる.", form: 3 },
  { id: "pd14", prompt: "べんきょうする · potensial", answer: "べんきょうできる", kana: "べんきょうできる", arti: "bisa belajar", hint: "Kata benda + する ikut pola できる.", form: 3 },
  { id: "pd15", prompt: "はなせる · negatif sopan", answer: "はなせません", kana: "はなせません", arti: "tidak bisa berbicara", hint: "Potensial berkonjugasi seperti kata kerja grup 2.", form: 1 },
  { id: "pd16", prompt: "たべられる · negatif sopan", answer: "たべられません", kana: "たべられません", arti: "tidak bisa makan", hint: "られる jadi られない, lalu sopan.", form: 2 },
  { id: "pd17", prompt: "Partikel yang paling alami untuk potensial", answer: "が", kana: "が", arti: "が", hint: "日本語が話せる lebih alami daripada 日本語を話せる.", form: 0 },
  { id: "pd18", prompt: "たべる · bentuk perintah", answer: "たべろ", kana: "たべろ", arti: "makan!", hint: "Grup 2: る jadi ろ.", form: 2 },
  { id: "pd19", prompt: "みる · bentuk perintah", answer: "みろ", kana: "みろ", arti: "lihat!", hint: "る jadi ろ.", form: 2 },
  { id: "pd20", prompt: "かく · bentuk perintah", answer: "かけ", kana: "かけ", arti: "tulis!", hint: "Grup 1: akhiran -u jadi -e, tanpa る.", form: 1 },
  { id: "pd21", prompt: "する · bentuk perintah", answer: "しろ", kana: "しろ", arti: "lakukan!", hint: "Grup 3, tidak beraturan.", form: 3 },
  { id: "pd22", prompt: "くる · bentuk perintah", answer: "こい", kana: "こい", arti: "datang!", hint: "くる jadi こい.", form: 3 },
  { id: "pd23", prompt: "おきる · なさい", answer: "おきなさい", kana: "おきなさい", arti: "bangunlah", hint: "Batang ます おき + なさい.", form: 2 },
  { id: "pd24", prompt: "する · なさい", answer: "しなさい", kana: "しなさい", arti: "lakukanlah", hint: "Batang ます し + なさい.", form: 3 },
  { id: "pd25", prompt: "たべる · larangan keras", answer: "たべるな", kana: "たべるな", arti: "jangan makan", hint: "Bentuk kamus + な.", form: 2 },
  { id: "pd26", prompt: "たべれる disebut apa", answer: "ら抜き言葉", kana: "らぬきことば", arti: "kata tanpa ら", hint: "Bentuk lisan santai, tidak dipakai di ujian atau tulisan resmi.", form: 2 },
  { id: "pd27", prompt: "Tingkat permintaan untuk orang tua ke anak", answer: "なさい", kana: "なさい", arti: "なさい", hint: "Tegas tapi tidak kasar. Bukan untuk atasan.", form: 0 },
  { id: "pd28", prompt: "できる · lampau sopan", answer: "できました", kana: "できました", arti: "sudah bisa", hint: "できる berkonjugasi seperti grup 2.", form: 3 }
];