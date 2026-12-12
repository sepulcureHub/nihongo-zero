export interface B3Word { jp: string; kanji: string; r: string; id: string; note?: string }
export interface B3Line { who: string; jp: string; r: string; id: string }
export interface B3QA { q: string; qr: string; qid: string; a: string; ar: string; aid: string }
export interface B3Ex { jp: string; r: string; id: string; n?: string }
export interface B3Sub { label: string; body: string }
export interface B3Point { no: number; title: string; formula: string; body: string; note?: string; sub?: B3Sub[]; ex: B3Ex[] }
export interface B3Floor { no: string; kanji: string; r: string; id: string }
export interface B3Quiz { q: string; opts: string[]; answer: number; explain: string }
const w = (jp: string, kanji: string, r: string, id: string, note?: string): B3Word => ({ jp, kanji, r, id, note });
const e = (jp: string, r: string, id: string, n?: string): B3Ex => ({ jp, r, id, n });
export const BAB3_DEMONSTRATIVES: B3Word[] = [
  w("ここ", "", "koko", "sini", "Tempat si pembicara berada."),
  w("そこ", "", "soko", "situ", "Tempat lawan bicara berada."),
  w("あそこ", "", "asoko", "sana", "Tempat yang jauh dari kedua-duanya."),
  w("どこ", "", "doko", "(di) mana", "Kata tanya untuk tempat."),
  w("こちら", "", "kochira", "sini (sopan)", "Bentuk sopan dari ここ. Bisa juga dipakai untuk arah."),
  w("そちら", "", "sochira", "situ (sopan)", "Bentuk sopan dari そこ."),
  w("あちら", "", "achira", "sana (sopan)", "Bentuk sopan dari あそこ."),
  w("どちら", "", "dochira", "mana (sopan)", "Bentuk sopan dari どこ. Lebih sopan dipakai di toko/kantor.")
];
export const BAB3_VOCAB: B3Word[] = [
  w("きょうしつ", "教室", "kyōshitsu", "ruang kelas"),
  w("しょくどう", "食堂", "shokudō", "ruang makan, kantin"),
  w("じむしょ", "事務所", "jimusho", "kantor"),
  w("かいぎしつ", "会議室", "kaigishitsu", "ruang rapat"),
  w("うけつけ", "受付", "uketsuke", "meja informasi, resepsionis"),
  w("ロビー", "", "robī", "lobi, ruang tunggu"),
  w("へや", "部屋", "heya", "kamar, ruangan"),
  w("トイレ", "お手洗い", "toire", "toilet, WC", "Bentuk sopannya おてあらい（お手洗い）."),
  w("かいだん", "階段", "kaidan", "tangga"),
  w("エレベーター", "", "erebētā", "lift"),
  w("エスカレーター", "", "esukarētā", "eskalator, tangga berjalan"),
  w("じどうはんばいき", "自動販売機", "jidōhanbaiki", "mesin jual otomatis"),
  w("でんわ", "電話", "denwa", "telepon"),
  w("[お]くに", "[お]国", "[o]kuni", "negara, negeri", "お boleh dihilangkan."),
  w("かいしゃ", "会社", "kaisha", "perusahaan"),
  w("うち", "", "uchi", "rumah (milik sendiri)"),
  w("くつ", "靴", "kutsu", "sepatu"),
  w("ネクタイ", "", "nekutai", "dasi"),
  w("ワイン", "", "wain", "anggur, wine"),
  w("うりば", "売り場", "uriba", "tempat penjualan, counter"),
  w("ちか", "地下", "chika", "bawah tanah, basement"),
  w("〜かい", "〜階", "~kai", "lantai ~", "Dibaca ～がい setelah 3: さんがい. Pengecualian: いっかい (1F), ろっかい (6F), はっかい/はちがい (8F), じゅっかい (10F)."),
  w("なんかい", "何階", "nankai", "lantai berapa"),
  w("〜えん", "〜円", "~en", "~ yen"),
  w("いくら", "", "ikura", "berapa (harga)"),
  w("ひゃく", "百", "hyaku", "ratus", "Pengecualian: さんびゃく (300), ろっぴゃく (600), はっぴゃく (800)."),
  w("せん", "千", "sen", "ribu", "Pengecualian: さんぜん (3000)."),
  w("まん", "万", "man", "puluh ribu")
];
export const BAB3_EXTRA: B3Word[] = [
  w("すみません。", "", "Sumimasen.", "Maaf / permisi.", "Dipakai saat memanggil pelayan, meminta maaf, atau memulai pertanyaan sopan."),
  w("どうも。", "", "Dōmo.", "Terima kasih (ringkas).", "Bentuk pendek dari どうも ありがとう."),
  w("いらっしゃいませ。", "", "Irasshaimase.", "Selamat datang / Bisa saya bantu?", "Ucapan khas staf ke tamu yang masuk ke toko. Tidak perlu dijawab."),
  w("[〜を] 見せて ください。", "", "[~o] misete kudasai.", "Tolong lihatkan/tunjukkan ~.", "Dipakai saat mau melihat barang di etalase."),
  w("じゃ", "", "Ja", "Baiklah, kalau begitu.", "Penanda keputusan. Bentuk sopannya じゃあ／では."),
  w("[〜を] ください。", "", "[~o] kudasai.", "Minta ~/tolong berikan ~.", "Dipakai saat sudah memutuskan mau beli apa.")
];
export const BAB3_CONVERSATION: B3Word[] = [
  w("イタリア", "", "Itaria", "Italia"),
  w("スイス", "", "Suisu", "Swiss"),
  w("フランス", "", "Furansu", "Perancis"),
  w("ジャカルタ", "", "Jakaruta", "Jakarta"),
  w("バンコク", "", "Bankoku", "Bangkok"),
  w("ベルリン", "", "Berurin", "Berlin"),
  w("新大阪", "しんおおさか", "Shin-Ōsaka", "Shin-Osaka (nama stasiun)", "Stasiun shinkansen utama di Osaka.")
];
export const BAB3_PATTERNS: B3Ex[] = [
  e("ここは 食堂です。", "Koko wa shokudō desu.", "Di sini kantin."),
  e("エレベーターは あそこです。", "Erebētā wa asoko desu.", "Lift di sana.")
];
export const BAB3_QA: B3QA[] = [
  { q: "ここは 新大阪ですか。", qr: "Koko wa Shin-Ōsaka desu ka.", qid: "Di sini Shin-Osaka?", a: "はい、そうです。", ar: "Hai, sō desu.", aid: "Ya, betul." },
  { q: "トイレは どこですか。", qr: "Toire wa doko desu ka.", qid: "Di mana toilet?", a: "あそこです。", ar: "Asoko desu.", aid: "Di sana." },
  { q: "山田さんは どこですか。", qr: "Yamada-san wa doko desu ka.", qid: "Di mana Sdr. Yamada?", a: "会議室です。", ar: "Kaigishitsu desu.", aid: "Di ruang rapat." },
  { q: "事務所は どこですか。", qr: "Jimusho wa doko desu ka.", qid: "Di mana kantor?", a: "あそこです。", ar: "Asoko desu.", aid: "Di sana." },
  { q: "どちらから 来ましたか。", qr: "Dochira kara kimashita ka.", qid: "Berasal dari mana?", a: "アメリカです。", ar: "Amerika desu.", aid: "Amerika Serikat." },
  { q: "その くつは どちらの くつですか。", qr: "Sono kutsu wa dochira no kutsu desu ka.", qid: "Itu sepatu buatan mana?", a: "イタリアの くつです。", ar: "Itaria no kutsu desu.", aid: "Sepatu (buatan) Italia." },
  { q: "この とけいは いくらですか。", qr: "Kono tokei wa ikura desu ka.", qid: "Berapa jam tangan ini?", a: "1万 8600円です。", ar: "Ichi-man hassen roppyaku-en desu.", aid: "¥18.600." }
];
export const BAB3_DIALOG_TITLE = "Minta ini! · これを ください";
export const BAB3_DIALOG_SCENE = "Dua adegan — Maria mencari anggur di lantai basement, lalu memilih di counter";
export const BAB3_DIALOG: B3Line[] = [
  { who: "店員 A", jp: "いらっしゃいませ。", r: "Irasshaimase.", id: "Selamat datang." },
  { who: "マリア", jp: "すみません。ワインは どこですか。", r: "Sumimasen. Wain wa doko desu ka.", id: "Permisi. Di mana tempat jual anggur?" },
  { who: "店員 A", jp: "地下 1階です。", r: "Chika ikkai desu.", id: "Di lantai basement 1." },
  { who: "マリア", jp: "どうも。", r: "Dōmo.", id: "Terima kasih." },
  { who: "マリア", jp: "すみません。あの ワインを 見せて ください。", r: "Sumimasen. Ano wain o misete kudasai.", id: "Permisi. Tolong perlihatkan anggur itu!" },
  { who: "店員 B", jp: "はい、どうぞ。", r: "Hai, dōzo.", id: "Ya, silakan." },
  { who: "マリア", jp: "これは どちらの ワインですか。", r: "Kore wa dochira no wain desu ka.", id: "Ini anggur dari mana?" },
  { who: "店員 B", jp: "日本の ワインです。", r: "Nihon no wain desu.", id: "Jepang." },
  { who: "マリア", jp: "いくらですか。", r: "Ikura desu ka.", id: "Berapa?" },
  { who: "店員 B", jp: "2500円です。", r: "Nisen gohyaku-en desu.", id: "¥2.500." },
  { who: "マリア", jp: "じゃ、これを ください。", r: "Ja, kore o kudasai.", id: "Kalau begitu, minta ini." }
];
export const BAB3_FLOORS: B3Floor[] = [
  { no: "屋上", kanji: "屋上", r: "okujō", id: "atap — tempat hiburan (遊園地)" },
  { no: "8階", kanji: "8階", r: "hachigai", id: "restoran, tempat pertunjukan" },
  { no: "7階", kanji: "7階", r: "nanakai", id: "jam, kaca mata" },
  { no: "6階", kanji: "6階", r: "rokkai", id: "peralatan olahraga, peralatan bepergian" },
  { no: "5階", kanji: "5階", r: "gokai", id: "pakaian anak, mainan, buku, alat tulis" },
  { no: "4階", kanji: "4階", r: "yonkai", id: "peralatan rumah, alat makan, barang elektronik" },
  { no: "3階", kanji: "3階", r: "sangai", id: "pakaian pria" },
  { no: "2階", kanji: "2階", r: "nikai", id: "pakaian wanita" },
  { no: "1階", kanji: "1階", r: "ikkai", id: "sepatu, tas, perhiasan, kosmetik" },
  { no: "地下1階", kanji: "地下1階", r: "chika ikkai", id: "makanan" },
  { no: "地下2階", kanji: "地下2階", r: "chika nikai", id: "tempat parkir" }
];
export const BAB3_DEPT_NOTE = "Tata letak toserba Jepang umumnya menempatkan makanan di basement (biar dingin & dekat parkir), pakaian wanita lebih rendah dari pakaian pria (karena traffic wanita lebih tinggi), dan restoran di lantai atas (biar pengunjung melewati semua lantai barang).";
export const BAB3_GRAMMAR: B3Point[] = [
  { no: 1, title: "ここ／そこ／あそこ + こちら／そちら／あちら", formula: "koko / soko / asoko · kochira / sochira / achira",
    body: "Ketiga pasang ini dipakai untuk menunjuk tempat. ここ/そこ/あそこ menunjukkan tempat sebagai kata benda biasa; こちら/そちら/あちら pada mulanya menunjukkan arah, tapi juga bisa dipakai untuk menunjuk tempat dengan kesan lebih sopan.",
    sub: [
      { label: "1", body: "ここ menunjukkan tempat di mana si pembicara berada." },
      { label: "2", body: "そこ menunjukkan tempat di mana lawan bicara berada." },
      { label: "3", body: "あそこ menunjukkan tempat yang jauh dari keduanya." }
    ],
    note: "Perhatian: kalau si pembicara menganggap lawan bicara berada di daerah yang sama (misalnya sama-sama di stasiun), tempat di mana kedua-duanya berada dikatakan ここ, tempat yang sedikit jauh dikatakan そこ, dan tempat yang jauh dikatakan あそこ. Pembagian ini relatif ke posisi bersama, bukan posisi absolut.",
    ex: [
      e("ここは 教室です。", "Koko wa kyōshitsu desu.", "Di sini ruang kelas.", "①"),
      e("トイレは あそこです。", "Toire wa asoko desu.", "Toilet di sana.", "②"),
      e("受付は そちらです。", "Uketsuke wa sochira desu.", "Meja informasi di sebelah sana (sopan).", "③")
    ] },
  { no: 2, title: "Kata Benda は tempat です", formula: "Kata Benda は ここ／そこ／あそこ です",
    body: "Pola ini dipakai untuk menyatakan tempat di mana suatu benda, bangunan, atau orang berada. Subjeknya yang dicari lokasinya, tempatnya yang jadi jawaban.",
    ex: [
      e("お手洗いは あそこです。", "Otearai wa asoko desu.", "Kamar kecil di sana.", "④"),
      e("電話は 2階です。", "Denwa wa nikai desu.", "Telepon di lantai dua.", "⑤"),
      e("山田さんは 事務所です。", "Yamada-san wa jimusho desu.", "Sdr. Yamada di kantor.", "⑥")
    ] },
  { no: 3, title: "どこ／どちら — bertanya tempat", formula: "Kata Benda は どこ／どちら ですか",
    body: "どこ adalah kata tanya untuk tempat, dan どちら adalah kata tanya untuk arah. Untuk bertanya tempat, どちら juga bisa dipakai — dalam hal ini, ungkapan jadi lebih sopan daripada どこ. Pilih どちら kalau bicara ke orang yang belum akrab atau di tempat formal.",
    note: "Jawaban どこ → ここ／そこ／あそこ. Jawaban どちら → こちら／そちら／あちら.",
    ex: [
      e("お手洗いは どこですか。……あそこです。", "Otearai wa doko desu ka. …Asoko desu.", "Di mana kamar kecil? …Di sana.", "⑦"),
      e("エレベーターは どちらですか。……あちらです。", "Erebētā wa dochira desu ka. …Achira desu.", "Lift di sebelah mana? …Di sebelah sana.", "⑧")
    ] },
  { no: 4, title: "Kata Benda₁ の Kata Benda₂ — asal atau jenis", formula: "N₁ の N₂",
    body: "Di pelajaran ini の dipakai untuk menyatakan asal (negara/tempat) atau jenis dari suatu barang. Urutannya tetap N₁ menerangkan N₂ — jadi イタリアの ワイン artinya anggur dari Italia, bukan Italia-nya anggur.",
    note: "Pakai どちらの N₂ kalau bertanya dengan sopan dari mana asalnya; どこの N₂ terasa kurang alami.",
    ex: [
      e("これは イタリアの ワインです。", "Kore wa Itaria no wain desu.", "Ini anggur dari Italia.", "⑨"),
      e("これは どちらの ワインですか。……日本の ワインです。", "Kore wa dochira no wain desu ka. …Nihon no wain desu.", "Ini anggur dari mana? …Anggur dari Jepang.", "⑩")
    ] }
];
export const BAB3_QUIZ: B3Quiz[] = [
  { q: "Kata tunjuk untuk tempat si pembicara adalah…", opts: ["ここ", "そこ", "あそこ", "どこ"], answer: 0, explain: "ここ = sini, tempat pembicara berdiri." },
  { q: "Tempat yang jauh dari kedua pihak disebut…", opts: ["ここ", "そこ", "あそこ", "こちら"], answer: 2, explain: "あそこ = sana, jauh dari pembicara maupun lawan bicara." },
  { q: "Bentuk sopan dari ここ adalah…", opts: ["そこ", "こちら", "そちら", "あちら"], answer: 1, explain: "こちら = bentuk sopan dari ここ." },
  { q: "Kata tanya sopan untuk tempat/arah adalah…", opts: ["どこ", "どちら", "これ", "ここ"], answer: 1, explain: "どちら lebih sopan daripada どこ, cocok di toko atau kantor." },
  { q: "Di mana toilet? → トイレは ＿ ですか。", opts: ["ここ", "そこ", "どこ", "こちら"], answer: 2, explain: "どこ = (di) mana, untuk bertanya lokasi." },
  { q: "Ruang kelas → ＿", opts: ["しょくどう", "かいぎしつ", "きょうしつ", "じむしょ"], answer: 2, explain: "きょうしつ（教室）= ruang kelas." },
  { q: "Meja informasi → ＿", opts: ["ロビー", "うけつけ", "へや", "エレベーター"], answer: 1, explain: "うけつけ（受付）= meja informasi / resepsionis." },
  { q: "Lift → ＿", opts: ["かいだん", "エスカレーター", "エレベーター", "じどうはんばいき"], answer: 2, explain: "エレベーター = lift." },
  { q: "Di toserba, lantai makanan biasanya ada di…", opts: ["1階", "2階", "屋上", "地下"], answer: 3, explain: "Makanan di basement (地下), dekat parkir & ruang pendingin." },
  { q: "Lantai 1 dibaca…", opts: ["いちかい", "いっかい", "ひとつかい", "ひとつ"], answer: 1, explain: "Pengecualian bunyi: いっかい (1F), さんがい (3F), ろっかい (6F), はっかい (8F)." },
  { q: "Berapa harga? → ＿ ですか。", opts: ["なん", "いくら", "どれ", "どこ"], answer: 1, explain: "いくら = berapa (khusus harga)." },
  { q: "¥18.600 dibaca…", opts: ["じゅうはちせん ろっぴゃく", "いちまん はっせん ろっぴゃく", "いちまん はちせん ろくひゃく", "せんはち ろっぴゃく"], answer: 1, explain: "1万8600円 = いちまん はっせん ろっぴゃく (はっ bukan はち, ろっ bukan ろく)." },
  { q: "Ungkapan staf saat tamu masuk toko adalah…", opts: ["すみません", "いらっしゃいませ", "どうぞ", "ありがとう"], answer: 1, explain: "いらっしゃいませ = selamat datang. Tidak perlu dijawab." },
  { q: "Mau lihat barang di etalase, ucapkan…", opts: ["ください", "すみません、見せて ください", "いくらですか", "どうぞ"], answer: 1, explain: "すみません、〜を 見せて ください = permisi, tolong lihatkan." },
  { q: "Sudah memutuskan mau beli, ucapkan…", opts: ["じゃ、これを ください", "いくらですか", "見せて ください", "すみません"], answer: 0, explain: "じゃ、これを ください = kalau begitu, minta ini." },
  { q: "Ini anggur dari mana? → これは ＿ の ワインですか。", opts: ["どこ", "どちら", "だれ", "いつ"], answer: 1, explain: "どちらの N = dari mana (lebih sopan daripada どこ)." },
  { q: "Bentuk sopan dari トイレ adalah…", opts: ["トイレさん", "おてあらい", "お手洗い", "トイレさま"], answer: 2, explain: "お手洗い (おてあらい) = bentuk sopan, hurufnya 手 (tangan) + 洗い (cuci)." },
  { q: "Di mana Sdr. Yamada? … Dia di ruang rapat. Bahasa Jepangnya…", opts: ["山田さんは 会議室です", "山田さんは 事務所で 会議です", "山田さんが 会議室を 行きます", "山田さんに 会議室が あります"], answer: 0, explain: "Pola N は tempat です. Di sini Yamada-san sebagai subjek, kaigishitsu sebagai lokasi." },
  { q: "Sepatu buatan Italia → イタリア＿ くつ です。", opts: ["は", "が", "の", "を"], answer: 2, explain: "の menyambung asal (Italia) dengan barang (sepatu)." },
  { q: "Di toserba, pakaian pria biasanya ada di lantai lebih…", opts: ["rendah dari pakaian wanita", "sama dengan pakaian wanita", "atas dari pakaian wanita", "di basement"], answer: 2, explain: "Pakaian pria umumnya di lantai lebih tinggi daripada pakaian wanita, karena traffic wanita lebih tinggi dan ditempatkan lebih mudah dijangkau." }
];