export interface B1Word { jp: string; kanji: string; r: string; id: string; note?: string }
export interface B1Line { who: string; jp: string; r: string; id: string }
export interface B1QA { q: string; qr: string; qid: string; a: string; ar: string; aid: string }
export interface B1Ex { jp: string; r: string; id: string }
export interface B1Point { no: number; title: string; formula: string; body: string; note?: string; ex: B1Ex[] }
export interface B1Nation { country: string; people: string; r: string }
export interface B1Quiz { q: string; opts: string[]; answer: number; explain: string }
const w = (jp: string, kanji: string, r: string, id: string, note?: string): B1Word => ({ jp, kanji, r, id, note });
const e = (jp: string, r: string, id: string): B1Ex => ({ jp, r, id });
export const BAB1_VOCAB: B1Word[] = [
  w("わたし", "", "watashi", "saya"),
  w("あなた", "", "anata", "Anda", "Hanya untuk hubungan sangat dekat; ke orang lain terasa kurang sopan."),
  w("あのひと", "あの人", "ano hito", "orang itu"),
  w("あのかた", "あの方", "ano kata", "beliau", "Bentuk sopan dari あのひと."),
  w("～さん", "", "~san", "Sdr. / Bapak / Ibu ～", "Ditempel di nama orang lain, tidak untuk diri sendiri."),
  w("～ちゃん", "", "~chan", "panggilan akrab untuk anak", "Pengganti ～さん untuk anak kecil."),
  w("～じん", "～人", "~jin", "orang ～ (warga negara)", "Contoh: アメリカじん = orang Amerika."),
  w("せんせい", "先生", "sensei", "guru, dosen", "Tidak dipakai untuk menyebut profesi sendiri."),
  w("きょうし", "教師", "kyōshi", "guru, dosen (profesi)", "Dipakai saat menyebut pekerjaan sendiri."),
  w("がくせい", "学生", "gakusei", "mahasiswa, pelajar"),
  w("かいしゃいん", "会社員", "kaishain", "karyawan perusahaan", "Dipakai berdiri sendiri."),
  w("しゃいん", "社員", "shain", "pegawai", "Dipakai bersama nama perusahaan: IMCの しゃいん."),
  w("ぎんこういん", "銀行員", "ginkōin", "pegawai bank"),
  w("いしゃ", "医者", "isha", "dokter"),
  w("けんきゅうしゃ", "研究者", "kenkyūsha", "peneliti"),
  w("だいがく", "大学", "daigaku", "universitas"),
  w("びょういん", "病院", "byōin", "rumah sakit"),
  w("だれ", "", "dare", "siapa", "どなた (donata) = bentuk sopan."),
  w("～さい", "～歳", "~sai", "～ tahun (usia)"),
  w("なんさい", "何歳", "nansai", "umur berapa", "おいくつ (oikutsu) = bentuk sopan.")
];
export const BAB1_EXTRA: B1Word[] = [
  w("はい", "", "hai", "ya"),
  w("いいえ", "", "iie", "tidak, bukan"),
  w("初めまして。", "", "Hajimemashite.", "Perkenalkan.", "Salam saat pertama kali berkenalan."),
  w("～から 来ました。", "", "~kara kimashita.", "datang / berasal dari ～"),
  w("どうぞ よろしく お願いします。", "", "Dōzo yoroshiku onegaishimasu.", "Salam kenal.", "Penutup perkenalan diri; boleh disingkat どうぞ よろしく."),
  w("失礼ですが", "", "Shitsurei desu ga", "permisi, maaf", "Pembuka sebelum menanyakan hal pribadi."),
  w("お名前は？", "", "Onamae wa?", "Siapa namanya?"),
  w("こちらは ～さんです。", "", "Kochira wa ~san desu.", "Ini Bapak / Ibu / Sdr. ～.", "Dipakai saat memperkenalkan orang lain.")
];
export const BAB1_COUNTRIES: B1Word[] = [
  w("アメリカ", "", "amerika", "Amerika Serikat"), w("イギリス", "", "igirisu", "Inggris"),
  w("インド", "", "indo", "India"), w("インドネシア", "", "indoneshia", "Indonesia"),
  w("韓国", "", "kankoku", "Korea Selatan"), w("タイ", "", "tai", "Thailand"),
  w("中国", "", "chūgoku", "Cina"), w("ドイツ", "", "doitsu", "Jerman"),
  w("日本", "", "nihon", "Jepang"), w("ブラジル", "", "burajiru", "Brasil")
];
export const BAB1_ORGS: B1Word[] = [
  w("IMC", "", "IMC", "perusahaan (fiksi)"), w("パワー電気", "", "pawā denki", "perusahaan (fiksi)"),
  w("ブラジルエアー", "", "burajiru eā", "perusahaan (fiksi)"), w("AKC", "", "AKC", "organisasi (fiksi)"),
  w("神戸病院", "", "kōbe byōin", "rumah sakit (fiksi)"), w("さくら大学", "", "sakura daigaku", "universitas (fiksi)"),
  w("富士大学", "", "fuji daigaku", "universitas (fiksi)")
];
export const BAB1_PATTERNS: B1Ex[] = [
  e("わたしは マイク・ミラーです。", "Watashi wa Maiku Mirā desu.", "Saya Mike Miller."),
  e("サントスさんは 学生じゃ ありません。", "Santosu-san wa gakusei ja arimasen.", "Sdr. Santos bukan mahasiswa."),
  e("ミラーさんは 会社員ですか。", "Mirā-san wa kaishain desu ka.", "Apakah Sdr. Miller karyawan perusahaan?"),
  e("サントスさんも 会社員です。", "Santosu-san mo kaishain desu.", "Sdr. Santos juga karyawan perusahaan.")
];
export const BAB1_QA: B1QA[] = [
  { q: "［あなたは］マイク・ミラーさんですか。", qr: "[Anata wa] Maiku Mirā-san desu ka.", qid: "[Apakah Anda] Sdr. Mike Miller?", a: "はい、マイク・ミラーです。", ar: "Hai, Maiku Mirā desu.", aid: "Ya, saya Mike Miller." },
  { q: "ミラーさんは 学生ですか。", qr: "Mirā-san wa gakusei desu ka.", qid: "Apakah Sdr. Miller mahasiswa?", a: "いいえ、学生じゃ ありません。", ar: "Iie, gakusei ja arimasen.", aid: "Bukan, saya bukan mahasiswa." },
  { q: "ワンさんは 銀行員ですか。", qr: "Wan-san wa ginkōin desu ka.", qid: "Apakah Sdr. Wang pegawai bank?", a: "いいえ、銀行員じゃ ありません。医者です。", ar: "Iie, ginkōin ja arimasen. Isha desu.", aid: "Bukan, bukan pegawai bank. Dokter." },
  { q: "あの方は どなたですか。", qr: "Ano kata wa donata desu ka.", qid: "Beliau siapa?", a: "ワットさんです。さくら大学の 先生です。", ar: "Watto-san desu. Sakura daigaku no sensei desu.", aid: "Sdr. Wat. Dosen Universitas Sakura." },
  { q: "グプタさんは 会社員ですか。", qr: "Guputa-san wa kaishain desu ka.", qid: "Apakah Sdr. Gupta karyawan perusahaan?", a: "はい、会社員です。", ar: "Hai, kaishain desu.", aid: "Ya, karyawan perusahaan." },
  { q: "カリナさんも 会社員ですか。", qr: "Karina-san mo kaishain desu ka.", qid: "Apakah Sdr. Karina juga karyawan perusahaan?", a: "いいえ、学生です。", ar: "Iie, gakusei desu.", aid: "Bukan. Karina mahasiswa." },
  { q: "テレサちゃんは 何歳ですか。", qr: "Teresa-chan wa nansai desu ka.", qid: "Berapa usia Teresa?", a: "9歳です。", ar: "Kyūsai desu.", aid: "Sembilan tahun." }
];
export const BAB1_DIALOG: B1Line[] = [
  { who: "佐藤", jp: "おはよう ございます。", r: "Ohayō gozaimasu.", id: "Selamat pagi." },
  { who: "山田", jp: "おはよう ございます。佐藤さん、こちらは マイク・ミラーさんです。", r: "Ohayō gozaimasu. Satō-san, kochira wa Maiku Mirā-san desu.", id: "Selamat pagi. Sdr. Sato, ini Sdr. Mike Miller." },
  { who: "ミラー", jp: "初めまして。マイク・ミラーです。アメリカから 来ました。どうぞ よろしく。", r: "Hajimemashite. Maiku Mirā desu. Amerika kara kimashita. Dōzo yoroshiku.", id: "Salam kenal! Saya Mike Miller. Saya datang dari Amerika Serikat. Senang berkenalan dengan Anda." },
  { who: "佐藤", jp: "佐藤けい子です。どうぞ よろしく。", r: "Satō Keiko desu. Dōzo yoroshiku.", id: "Saya Keiko Sato. Senang berkenalan dengan Anda." }
];
export const BAB1_NATIONS: B1Nation[] = [
  { country: "アメリカ", people: "アメリカ人", r: "amerika" }, { country: "イギリス", people: "イギリス人", r: "igirisu" },
  { country: "イタリア", people: "イタリア人", r: "itaria" }, { country: "イラン", people: "イラン人", r: "iran" },
  { country: "インド", people: "インド人", r: "indo" }, { country: "インドネシア", people: "インドネシア人", r: "indoneshia" },
  { country: "エジプト", people: "エジプト人", r: "ejiputo" }, { country: "オーストラリア", people: "オーストラリア人", r: "ōsutoraria" },
  { country: "カナダ", people: "カナダ人", r: "kanada" }, { country: "韓国", people: "韓国人", r: "kankoku" },
  { country: "サウジアラビア", people: "サウジアラビア人", r: "saujiarabia" }, { country: "シンガポール", people: "シンガポール人", r: "shingapōru" },
  { country: "スペイン", people: "スペイン人", r: "supein" }, { country: "タイ", people: "タイ人", r: "tai" },
  { country: "中国", people: "中国人", r: "chūgoku" }, { country: "ドイツ", people: "ドイツ人", r: "doitsu" },
  { country: "日本", people: "日本人", r: "nihon" }, { country: "フランス", people: "フランス人", r: "furansu" },
  { country: "フィリピン", people: "フィリピン人", r: "firipin" }, { country: "ブラジル", people: "ブラジル人", r: "burajiru" },
  { country: "ベトナム", people: "ベトナム人", r: "betonamu" }, { country: "マレーシア", people: "マレーシア人", r: "marēshia" },
  { country: "メキシコ", people: "メキシコ人", r: "mekishiko" }, { country: "ロシア", people: "ロシア人", r: "roshia" }
];
export const BAB1_GRAMMAR: B1Point[] = [
  { no: 1, title: "N₁ は N₂ です", formula: "Kata Benda₁ は Kata Benda₂ です",
    body: "は mengangkat kata di depannya jadi topik kalimat — 'kalau soal yang ini…'. Sisanya adalah keterangan tentang topik itu. です menempel pada kata benda dan menjadikannya predikat: menyatakan penilaian sekaligus sikap sopan ke lawan bicara. Bentuknya berubah kalau kalimatnya negatif atau lampau.",
    note: "Partikel は di sini dibaca わ (wa), bukan ha.",
    ex: [e("わたしは マイク・ミラーです。", "Watashi wa Maiku Mirā desu.", "Saya Mike Miller."), e("わたしは 会社員です。", "Watashi wa kaishain desu.", "Saya karyawan perusahaan.")] },
  { no: 2, title: "N₁ は N₂ じゃ（では）ありません", formula: "Kata Benda₁ は Kata Benda₂ じゃ（では）ありません",
    body: "Ini bentuk negatif dari です. Dalam percakapan sehari-hari dipakai じゃ ありません; dalam pidato resmi atau bahasa tertulis dipakai では ありません. Artinya sama, cuma beda tingkat formalitas.",
    note: "は di dalam では juga dibaca わ (wa).",
    ex: [e("サントスさんは 学生じゃ ありません。", "Santosu-san wa gakusei ja arimasen.", "Sdr. Santos bukan mahasiswa.")] },
  { no: 3, title: "N₁ は N₂ ですか — kalimat tanya", formula: "kalimat + か ／ kata tanya + か",
    body: "か di ujung kalimat mengubahnya jadi pertanyaan, biasanya dengan intonasi naik. Untuk pertanyaan ya/tidak, susunan katanya tidak diubah sama sekali — cukup tambahkan か, lalu jawab dengan はい kalau benar atau いいえ kalau salah. Untuk pertanyaan berkata tanya, ganti bagian yang ditanyakan dengan kata tanya (だれ・どなた・何歳) lalu tetap tutup dengan か.",
    ex: [
      e("ミラーさんは アメリカ人ですか。……はい、アメリカ人です。", "Mirā-san wa amerikajin desu ka. …Hai, amerikajin desu.", "Apakah Sdr. Miller orang Amerika? …Ya, orang Amerika."),
      e("ミラーさんは 先生ですか。……いいえ、先生じゃ ありません。", "Mirā-san wa sensei desu ka. …Iie, sensei ja arimasen.", "Apakah Sdr. Miller guru? …Bukan, bukan guru."),
      e("あの 方は どなたですか。……ミラーさんです。", "Ano kata wa donata desu ka. …Mirā-san desu.", "Siapakah beliau? …Sdr. Miller.")
    ] },
  { no: 4, title: "N も — juga", formula: "Kata Benda も + predikat yang sama",
    body: "も dipakai kalau predikatnya sama dengan yang sudah disebut sebelumnya. Dia menggantikan は, bukan ditambahkan di atasnya — jadi tulis ミラーさんも, bukan ミラーさんはも.",
    ex: [e("ミラーさんは 会社員です。グプタさんも 会社員です。", "Mirā-san wa kaishain desu. Guputa-san mo kaishain desu.", "Sdr. Miller karyawan perusahaan. Sdr. Gupta juga karyawan perusahaan.")] },
  { no: 5, title: "N₁ の N₂", formula: "Kata Benda₁ の Kata Benda₂",
    body: "Kalau kata benda di depan menerangkan kata benda di belakang, keduanya disambung dengan の. Di Pelajaran 1, の dipakai untuk menunjukkan kesatuan atau afiliasi — N₁ adalah organisasi tempat N₂ berada. Perhatikan urutannya kebalik dari bahasa Indonesia.",
    ex: [e("ミラーさんは IMCの 社員です。", "Mirā-san wa IMC no shain desu.", "Sdr. Miller pegawai perusahaan IMC.")] },
  { no: 6, title: "～さん / ～ちゃん", formula: "nama orang lain + さん ／ anak + ちゃん",
    body: "さん ditempel di belakang marga atau nama lawan bicara dan orang pihak ketiga sebagai tanda sopan, jadi tidak dipakai untuk nama diri sendiri. Untuk anak kecil dengan rasa akrab dipakai ちゃん. Kalau nama lawan bicara sudah diketahui, jangan pakai あなた lagi — panggil namanya + さん.",
    note: "あなた biasanya hanya untuk hubungan sangat dekat (suami-istri, pasangan). Dipakai ke orang yang belum dekat bisa terasa kurang sopan.",
    ex: [
      e("あの 方は ミラーさんです。", "Ano kata wa Mirā-san desu.", "Beliau Sdr. Miller."),
      e("鈴木：ミラーさんは 学生ですか。ミラー：いいえ、会社員です。", "Suzuki: Mirā-san wa gakusei desu ka. Mirā: Iie, kaishain desu.", "Suzuki: Apakah Sdr. Miller mahasiswa? Miller: Bukan, saya karyawan perusahaan.")
    ] }
];
export const BAB1_QUIZ: B1Quiz[] = [
  { q: "Partikel は sebagai penanda topik dibaca…", opts: ["ha", "wa", "ba", "e"], answer: 1, explain: "は ditulis ha tapi dibaca wa kalau jadi partikel." },
  { q: "Bentuk negatif sopan dari です dalam percakapan sehari-hari…", opts: ["じゃ ありません", "では ない", "くない", "ません"], answer: 0, explain: "じゃ ありません untuk percakapan; では ありません untuk resmi/tulisan." },
  { q: "Untuk membuat pertanyaan ya/tidak, yang dilakukan…", opts: ["ubah urutan kata", "tambah か di ujung", "ganti です jadi か", "tambah の"], answer: 1, explain: "Susunan kata tetap, cukup tambahkan か di ujung kalimat." },
  { q: "ミラーさんは 会社員です。グプタさん＿ 会社員です。", opts: ["は", "も", "の", "か"], answer: 1, explain: "も = juga, menggantikan は karena predikatnya sama." },
  { q: "Sdr. Miller pegawai perusahaan IMC → ミラーさんは IMC＿ 社員です。", opts: ["は", "も", "の", "を"], answer: 2, explain: "の menyambung organisasi dengan orang di dalamnya." },
  { q: "～さん tidak boleh dipakai untuk…", opts: ["nama lawan bicara", "nama orang ketiga", "nama diri sendiri", "marga orang lain"], answer: 2, explain: "さん tanda sopan untuk orang lain, bukan untuk diri sendiri." },
  { q: "Bentuk sopan dari だれ adalah…", opts: ["どなた", "だれか", "どのひと", "あのかた"], answer: 0, explain: "どなた (donata) = bentuk sopan dari だれ." },
  { q: "Menyebut profesi guru untuk diri sendiri memakai…", opts: ["せんせい", "きょうし", "がくせい", "しゃいん"], answer: 1, explain: "せんせい untuk orang lain; きょうし untuk menyebut profesi sendiri." },
  { q: "しゃいん dipakai bersama…", opts: ["nama perusahaan", "nama negara", "angka usia", "kata sifat"], answer: 0, explain: "しゃいん menempel pada nama perusahaan, mis. IMCの しゃいん." },
  { q: "Kalimat tanya biasanya diucapkan dengan intonasi…", opts: ["datar", "naik", "turun", "diam"], answer: 1, explain: "Pertanyaan berintonasi naik di ujung." },
  { q: "Salam saat pertama kali berkenalan adalah…", opts: ["おはよう ございます", "こんにちは", "はじめまして", "さようなら"], answer: 2, explain: "はじめまして (hajimemashite) = salam perkenalan pertama." },
  { q: "Penutup perkenalan diri yang sopan adalah…", opts: ["ありがとう", "すみません", "どうぞ よろしく", "おやすみなさい"], answer: 2, explain: "どうぞ よろしく (atau よろしく お願いします) = salam kenal / mohon kerja samanya." },
  { q: "Orang Indonesia → インドネシア＿", opts: ["じん", "さん", "ちゃん", "さま"], answer: 0, explain: "～人 (jin) = penyebutan warga negara suatu negara." },
  { q: "Panggilan akrab untuk anak kecil adalah…", opts: ["～さん", "～さま", "～ちゃん", "～くん"], answer: 2, explain: "～ちゃん dipakai untuk anak kecil dengan rasa akrab." },
  { q: "Bentuk sopan dari 何歳 (umur berapa) adalah…", opts: ["なんさい", "おいくつ", "どれくらい", "いつ"], answer: 1, explain: "おいくつ (oikutsu) = bentuk sopan dari 何歳 (nansai)." },
  { q: "Pembuka sopan sebelum bertanya hal pribadi…", opts: ["あの", "すみません", "しつれいですが", "こんにちは"], answer: 2, explain: "しつれいですが (shitsurei desu ga) = permisi/maaf, dipakai sebelum pertanyaan pribadi." },
  { q: "ミラーさんは アメリカ＿ 来ました。", opts: ["に", "から", "で", "へ"], answer: 1, explain: "から (kara) = dari (asal kedatangan). アメリカから 来ました = datang dari Amerika." },
  { q: "Memperkenalkan orang lain ke pihak ketiga memakai…", opts: ["わたしは ～です", "こちらは ～さんです", "あのひとは ～です", "～さんが います"], answer: 1, explain: "こちらは ～さんです (kochira wa ~san desu) = cara sopan memperkenalkan orang lain." },
  { q: "あのかた adalah bentuk sopan dari…", opts: ["あのひと", "だれ", "あなた", "このひと"], answer: 0, explain: "あの方 (ano kata) = bentuk sopan dari あの人 (ano hito) = orang itu (jauh)." },
  { q: "Jawaban untuk pertanyaan ya/tidak yang benar adalah…", opts: ["はい、そうです", "はい、～です", "はい、ちがいます", "はい、ありません"], answer: 1, explain: "Jawab pertanyaan ya/tidak dengan はい + predikat (bukan はい、そうです yang kurang natural di konteks ini)." }
];