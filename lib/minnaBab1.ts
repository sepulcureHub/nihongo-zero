export interface B1Word { jp: string; kanji: string; r: string; id: string; note?: string }
export interface B1Line { who: string; jp: string; r: string; id: string }
export interface B1QA { q: string; qr: string; qid: string; a: string; ar: string; aid: string }
export interface B1Ex { jp: string; r: string; id: string; n?: string }
export interface B1Sub { label: string; body: string }
export interface B1Point { no: number; title: string; formula: string; body: string; note?: string; sub?: B1Sub[]; ex: B1Ex[] }
export interface B1Nation { country: string; people: string; lang: string[]; r: string; id: string }
export interface B1Lang { jp: string; r: string; id: string }
export interface B1Legend { mark: string; meaning: string; sample: string }
export interface B1Quiz { q: string; opts: string[]; answer: number; explain: string }
const w = (jp: string, kanji: string, r: string, id: string, note?: string): B1Word => ({ jp, kanji, r, id, note });
const e = (jp: string, r: string, id: string, n?: string): B1Ex => ({ jp, r, id, n });
export const BAB1_VOCAB: B1Word[] = [
  w("わたし", "", "watashi", "saya"),
  w("あなた", "", "anata", "Anda", "Hanya untuk hubungan sangat dekat; ke orang yang belum dekat terasa kurang sopan."),
  w("あのひと", "あの人", "ano hito", "orang itu"),
  w("あのかた", "あの方", "ano kata", "beliau", "Bentuk sopan dari あのひと."),
  w("～さん", "", "~san", "Sdr. / Bapak / Ibu ～", "Ditempel di nama orang lain, tidak untuk diri sendiri."),
  w("～ちゃん", "", "~chan", "panggilan akrab untuk anak", "Pengganti ～さん untuk anak kecil."),
  w("～じん", "～人", "~jin", "orang ～ (warga negara)", "Contoh: アメリカじん = orang Amerika."),
  w("せんせい", "先生", "sensei", "guru, dosen", "Tidak dipakai untuk menyebut profesi sendiri."),
  w("きょうし", "教師", "kyōshi", "guru, dosen (profesi)", "Dipakai saat menyebut pekerjaan sendiri."),
  w("がくせい", "学生", "gakusei", "mahasiswa, pelajar"),
  w("かいしゃいん", "会社員", "kaishain", "karyawan perusahaan", "Dipakai berdiri sendiri."),
  w("しゃいん", "社員", "shain", "pegawai", "Harus bersama nama perusahaan: IMCの しゃいん."),
  w("ぎんこういん", "銀行員", "ginkōin", "pegawai bank"),
  w("いしゃ", "医者", "isha", "dokter"),
  w("けんきゅうしゃ", "研究者", "kenkyūsha", "peneliti"),
  w("だいがく", "大学", "daigaku", "universitas"),
  w("びょういん", "病院", "byōin", "rumah sakit"),
  w("だれ", "", "dare", "siapa", "どなた (donata) = bentuk sopan."),
  w("－さい", "－歳", "~sai", "～ tahun (usia)", "Tanda — diisi bilangan: 9さい = sembilan tahun."),
  w("なんさい", "何歳", "nansai", "umur berapa", "おいくつ (oikutsu) = bentuk sopan.")
];
export const BAB1_EXTRA: B1Word[] = [
  w("はい", "", "hai", "ya"),
  w("いいえ", "", "iie", "tidak, bukan"),
  w("初めまして。", "", "Hajimemashite.", "Perkenalkan.", "Salam saat pertama kali berkenalan."),
  w("～から 来ました。", "", "~kara kimashita.", "datang / berasal dari ～", "～ diisi nama negara atau tempat."),
  w("[どうぞ] よろしく [お願いします]。", "", "[Dōzo] yoroshiku [onegaishimasu].", "Salam kenal.", "Penutup perkenalan diri. Bagian dalam kurung siku boleh dihilangkan."),
  w("失礼ですが", "", "Shitsurei desu ga", "permisi, maaf", "Pembuka sebelum menanyakan hal pribadi seperti nama atau alamat."),
  w("お名前は？", "", "Onamae wa?", "Siapa namanya?"),
  w("こちらは ～さんです。", "", "Kochira wa ~san desu.", "Ini Bapak / Ibu / Sdr. ～.", "Dipakai saat memperkenalkan orang lain ke pihak ketiga.")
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
export const BAB1_DIALOG_TITLE = "初めまして — Salam Kenal!";
export const BAB1_DIALOG_SCENE = "Satu adegan — Yamada memperkenalkan Miller kepada Sato di pagi hari";
export const BAB1_DIALOG: B1Line[] = [
  { who: "佐藤", jp: "おはよう ございます。", r: "Ohayō gozaimasu.", id: "Selamat pagi." },
  { who: "山田", jp: "おはよう ございます。佐藤さん、こちらは マイク・ミラーさんです。", r: "Ohayō gozaimasu. Satō-san, kochira wa Maiku Mirā-san desu.", id: "Selamat pagi. Sdr. Sato, ini Sdr. Mike Miller." },
  { who: "ミラー", jp: "初めまして。マイク・ミラーです。アメリカから 来ました。どうぞ よろしく。", r: "Hajimemashite. Maiku Mirā desu. Amerika kara kimashita. Dōzo yoroshiku.", id: "Salam kenal! Saya Mike Miller. Saya datang dari Amerika Serikat. Senang berkenalan dengan Anda." },
  { who: "佐藤", jp: "佐藤けい子です。どうぞ よろしく。", r: "Satō Keiko desu. Dōzo yoroshiku.", id: "Saya Keiko Sato. Senang berkenalan dengan Anda." }
];
export const BAB1_LANGS: B1Lang[] = [
  { jp: "英語", r: "eigo", id: "bahasa Inggris" },
  { jp: "イタリア語", r: "itaria-go", id: "bahasa Italia" },
  { jp: "ペルシア語", r: "perushia-go", id: "bahasa Persia" },
  { jp: "ヒンディー語", r: "hindī-go", id: "bahasa Hindi" },
  { jp: "インドネシア語", r: "indoneshia-go", id: "bahasa Indonesia" },
  { jp: "アラビア語", r: "arabia-go", id: "bahasa Arab" },
  { jp: "フランス語", r: "furansu-go", id: "bahasa Perancis" },
  { jp: "韓国語", r: "kankoku-go", id: "bahasa Korea" },
  { jp: "スペイン語", r: "supein-go", id: "bahasa Spanyol" },
  { jp: "タイ語", r: "tai-go", id: "bahasa Thailand" },
  { jp: "中国語", r: "chūgoku-go", id: "bahasa Cina" },
  { jp: "ドイツ語", r: "doitsu-go", id: "bahasa Jerman" },
  { jp: "日本語", r: "nihongo", id: "bahasa Jepang" },
  { jp: "フィリピノ語", r: "firipino-go", id: "bahasa Filipina" },
  { jp: "ポルトガル語", r: "porutogaru-go", id: "bahasa Portugis" },
  { jp: "ベトナム語", r: "betonamu-go", id: "bahasa Vietnam" },
  { jp: "マレーシア語", r: "marēshia-go", id: "bahasa Malaysia" },
  { jp: "ロシア語", r: "roshia-go", id: "bahasa Rusia" }
];
export const BAB1_NATIONS: B1Nation[] = [
  { country: "アメリカ", people: "アメリカ人", lang: ["英語"], r: "amerika", id: "Amerika Serikat" },
  { country: "イギリス", people: "イギリス人", lang: ["英語"], r: "igirisu", id: "Inggris" },
  { country: "イタリア", people: "イタリア人", lang: ["イタリア語"], r: "itaria", id: "Italia" },
  { country: "イラン", people: "イラン人", lang: ["ペルシア語"], r: "iran", id: "Iran" },
  { country: "インド", people: "インド人", lang: ["ヒンディー語"], r: "indo", id: "India" },
  { country: "インドネシア", people: "インドネシア人", lang: ["インドネシア語"], r: "indoneshia", id: "Indonesia" },
  { country: "エジプト", people: "エジプト人", lang: ["アラビア語"], r: "ejiputo", id: "Mesir" },
  { country: "オーストラリア", people: "オーストラリア人", lang: ["英語"], r: "ōsutoraria", id: "Australia" },
  { country: "カナダ", people: "カナダ人", lang: ["英語", "フランス語"], r: "kanada", id: "Kanada" },
  { country: "韓国", people: "韓国人", lang: ["韓国語"], r: "kankoku", id: "Korea Selatan" },
  { country: "サウジアラビア", people: "サウジアラビア人", lang: ["アラビア語"], r: "saujiarabia", id: "Arab Saudi" },
  { country: "シンガポール", people: "シンガポール人", lang: ["英語"], r: "shingapōru", id: "Singapura" },
  { country: "スペイン", people: "スペイン人", lang: ["スペイン語"], r: "supein", id: "Spanyol" },
  { country: "タイ", people: "タイ人", lang: ["タイ語"], r: "tai", id: "Thailand" },
  { country: "中国", people: "中国人", lang: ["中国語"], r: "chūgoku", id: "Cina" },
  { country: "ドイツ", people: "ドイツ人", lang: ["ドイツ語"], r: "doitsu", id: "Jerman" },
  { country: "日本", people: "日本人", lang: ["日本語"], r: "nihon", id: "Jepang" },
  { country: "フランス", people: "フランス人", lang: ["フランス語"], r: "furansu", id: "Perancis" },
  { country: "フィリピン", people: "フィリピン人", lang: ["フィリピノ語"], r: "firipin", id: "Filipina" },
  { country: "ブラジル", people: "ブラジル人", lang: ["ポルトガル語"], r: "burajiru", id: "Brasil" },
  { country: "ベトナム", people: "ベトナム人", lang: ["ベトナム語"], r: "betonamu", id: "Vietnam" },
  { country: "マレーシア", people: "マレーシア人", lang: ["マレーシア語"], r: "marēshia", id: "Malaysia" },
  { country: "メキシコ", people: "メキシコ人", lang: ["スペイン語"], r: "mekishiko", id: "Meksiko" },
  { country: "ロシア", people: "ロシア人", lang: ["ロシア語"], r: "roshia", id: "Rusia" }
];
export const BAB1_REF_NOTE = "Pola umumnya nama negara + 人 untuk warga negaranya (アメリカ → アメリカ人). Nama bahasanya nggak selalu ikut nama negara: Iran pakai ペルシア語, India pakai ヒンディー語, Brasil pakai ポルトガル語, Meksiko pakai スペイン語, dan Kanada punya dua bahasa. 韓国・中国・日本 ditulis kanji, dibaca kankoku・chūgoku・nihon.";
export const BAB1_REF_SOURCE = "Sumber: tabel 国・人・ことば pada Pelajaran 1, Minna no Nihongo I edisi Indonesia (hak cipta 3A Corporation), via arsip renren-archive hal. 13. Penjelasan ditulis ulang dengan bahasa NIHONGO ZERO untuk belajar pribadi.";
export const BAB1_USAGE: string[] = [
  "せんせい untuk menyebut guru atau dosen orang lain; kalau profesi sendiri pakai きょうし.",
  "かいしゃいん berdiri sendiri; しゃいん harus bersama nama perusahaan (IMCの しゃいん).",
  "あのかた lebih sopan dari あのひと; どなた lebih sopan dari だれ; おいくつ lebih sopan dari なんさい.",
  "～さん tidak untuk nama sendiri. Untuk anak kecil dengan rasa akrab pakai ～ちゃん.",
  "あなた hanya untuk hubungan sangat dekat — kalau namanya sudah tahu, panggil nama + さん."
];
export const BAB1_LEGEND: B1Legend[] = [
  { mark: "～", meaning: "Bagian yang diisi kata atau frasa.", sample: "～から 来ました = datang dari ～" },
  { mark: "—", meaning: "Bagian yang diisi bilangan.", sample: "－歳 = ～ tahun" },
  { mark: "[ ]", meaning: "Kata yang boleh dihilangkan.", sample: "[どうぞ] よろしく [お願いします]" },
  { mark: "( )", meaning: "Bentuk atau ekspresi lain yang setara.", sample: "だれ（どなた） ／ なんさい（おいくつ）" }
];
export const BAB1_GRAMMAR: B1Point[] = [
  { no: 1, title: "Kata Benda₁ は Kata Benda₂ です", formula: "Kata Benda₁ は Kata Benda₂ です",
    body: "Satu poin ini dibangun dari dua bagian yang perlu dipahami terpisah: partikel は yang mengangkat topik, dan です yang menjadikan kata benda sebagai predikat.",
    sub: [
      { label: "1", body: "Partikel は menunjukkan bahwa kata di depannya adalah topik kalimat. Pembicara memakai は untuk hal yang mau dibicarakannya, lalu menambahkan berbagai keterangan tentang topik itu. Rujukan lengkapnya ada di Kolom 1: Topik dan Subjek (Pelajaran 25)." },
      { label: "2", body: "Kata benda yang diikuti です menjadi predikat. です menyatakan maksud penilaian dan kepastian, sekaligus sikap sopan terhadap lawan bicara. Kalau kalimatnya negatif atau waktunya lampau, bentuk です berubah." }
    ],
    note: "Partikel は di sini dibaca わ (wa), bukan ha.",
    ex: [e("わたしは マイク・ミラーです。", "Watashi wa Maiku Mirā desu.", "Saya Mike Miller.", "①"), e("わたしは 会社員です。", "Watashi wa kaishain desu.", "Saya pegawai perusahaan.", "②")] },
  { no: 2, title: "Kata Benda₁ は Kata Benda₂ じゃ（では）ありません", formula: "Kata Benda₁ は Kata Benda₂ じゃ（では）ありません",
    body: "じゃ（では）ありません adalah bentuk negatif dari です. Dalam percakapan sehari-hari yang sering dipakai じゃ ありません; dalam pidato resmi atau bahasa tertulis yang dipakai では ありません. Artinya sama, cuma beda tingkat formalitas.",
    note: "は di dalam では juga diucapkan わ (wa).",
    ex: [e("サントスさんは 学生じゃ（では）ありません。", "Santosu-san wa gakusei ja (dewa) arimasen.", "Sdr. Santos bukan mahasiswa.", "③")] },
  { no: 3, title: "Kata Benda₁ は Kata Benda₂ ですか — kalimat tanya", formula: "kalimat + か ／ kata tanya + か",
    body: "か punya tiga hal yang perlu dipisahkan: fungsinya sebagai penanda rasa tidak pasti, cara membuat pertanyaan ya/tidak, dan cara membuat pertanyaan dengan kata tanya.",
    sub: [
      { label: "1", body: "Partikel か menyatakan perasaan ketidakpastian atau heran si pembicara. Ditaruh di akhir kalimat, か mengubahnya jadi kalimat tanya, biasanya dengan intonasi naik di ujung." },
      { label: "2", body: "Untuk menanyakan ya atau tidak, susunan katanya tidak diubah sama sekali — cukup bubuhkan か di akhir. Kalau isinya benar dijawab はい, kalau salah dijawab いいえ." },
      { label: "3", body: "Untuk pertanyaan dengan kata tanya, bagian yang ingin ditanyakan diganti dengan kata tanya (だれ・どなた・何歳), lalu tetap ditutup dengan か." }
    ],
    ex: [
      e("ミラーさんは アメリカ人ですか。……はい、アメリカ人です。", "Mirā-san wa amerikajin desu ka. …Hai, amerikajin desu.", "Apakah Sdr. Miller orang Amerika? …Ya, orang Amerika.", "④"),
      e("ミラーさんは 先生ですか。……いいえ、先生じゃ ありません。", "Mirā-san wa sensei desu ka. …Iie, sensei ja arimasen.", "Apakah Sdr. Miller guru? …Bukan, dia bukan guru.", "⑤"),
      e("あの 方は どなたですか。……［あの 方は］ミラーさんです。", "Ano kata wa donata desu ka. …[Ano kata wa] Mirā-san desu.", "Siapakah orang itu? …Beliau Sdr. Miller.", "⑥")
    ] },
  { no: 4, title: "Kata Benda も — juga", formula: "Kata Benda も + predikat yang sama",
    body: "も dipakai kalau predikatnya dianggap sama dengan predikat yang sudah disebut sebelumnya. Dia menggantikan は, bukan ditambahkan di atasnya — jadi tulis ミラーさんも, bukan ミラーさんはも.",
    ex: [e("ミラーさんは 会社員です。グプタさんも 会社員です。", "Mirā-san wa kaishain desu. Guputa-san mo kaishain desu.", "Sdr. Miller pegawai perusahaan. Sdr. Gupta juga pegawai perusahaan.", "⑦")] },
  { no: 5, title: "Kata Benda₁ の Kata Benda₂", formula: "Kata Benda₁ の Kata Benda₂",
    body: "Kalau kata benda di depan menerangkan kata benda di belakangnya, keduanya disambung dengan の. Pada Pelajaran 1, Kata Benda₁ menunjukkan satu kesatuan dengan Kata Benda₂ — organisasi tempat orang itu berada. Perhatikan urutannya kebalik dari bahasa Indonesia.",
    ex: [e("ミラーさんは IMCの 社員です。", "Mirā-san wa IMC no shain desu.", "Sdr. Miller pegawai perusahaan IMC.", "⑧")] },
  { no: 6, title: "～さん ／ ～ちゃん", formula: "marga atau nama orang lain + さん ／ anak + ちゃん",
    body: "さん ditempel di belakang marga atau nama lawan bicara dan orang pihak ketiga. Karena さん menunjukkan kesopanan, dia tidak dipakai untuk marga atau nama pembicara sendiri. Untuk anak kecil dengan rasa akrab, yang dipakai ちゃん. Kalau nama lawan bicara sudah dikenal, あなた tidak dipakai lagi — panggil marga atau namanya加上 さん.",
    note: "あなた digunakan terhadap orang yang berhubungan sangat dekat (suami istri, pacar, dan sejenisnya). Dipakai ke lawan bicara yang hubungannya tidak dekat akan memberi kesan kurang sopan.",
    ex: [e("あの 方は ミラーさんです。", "Ano kata wa Mirā-san desu.", "Beliau Sdr. Miller.", "⑨"), e("鈴木：ミラーさんは 学生ですか。ミラー：いいえ、会社員です。", "Suzuki: Mirā-san wa gakusei desu ka. Mirā: Iie, kaishain desu.", "Suzuki: Apakah Sdr. Miller mahasiswa? Miller: Bukan, saya pegawai perusahaan.", "⑩")] }
];
export const BAB1_QUIZ: B1Quiz[] = [
  { q: "Partikel は sebagai penanda topik dibaca…", opts: ["ha", "wa", "ba", "e"], answer: 1, explain: "は ditulis ha tapi dibaca wa kalau jadi partikel." },
  { q: "Fungsi partikel は pada poin 1 adalah menandai…", opts: ["objek kalimat", "topik kalimat", "tempat", "kepemilikan"], answer: 1, explain: "は mengangkat kata di depannya jadi topik — hal yang mau dibicarakan." },
  { q: "Bentuk negatif です dalam percakapan sehari-hari…", opts: ["じゃ ありません", "では ない", "くない", "ません"], answer: 0, explain: "じゃ ありません untuk percakapan sehari-hari." },
  { q: "Bentuk negatif です untuk pidato resmi atau bahasa tertulis…", opts: ["じゃ ありません", "では ありません", "くないです", "ありません"], answer: 1, explain: "では ありません untuk resmi dan tulisan; artinya sama, beda formalitas." },
  { q: "Untuk membuat pertanyaan ya/tidak, yang dilakukan…", opts: ["ubah urutan kata", "tambah か di ujung", "ganti です jadi か", "tambah の"], answer: 1, explain: "Susunan kata tetap, cukup bubuhkan か di akhir kalimat." },
  { q: "Di Pelajaran 1, jawaban positif pertanyaan ya/tidak ditulis…", opts: ["はい、そうです", "はい、アメリカ人です", "はい、ちがいます", "はい、ありません"], answer: 1, explain: "Di Pelajaran 1 predikatnya diulang. Bentuk singkat はい、そうです baru diajarkan di Pelajaran 2." },
  { q: "ミラーさんは 会社員です。グプタさん＿ 会社員です。", opts: ["は", "も", "の", "か"], answer: 1, explain: "も = juga, menggantikan は karena predikatnya sama." },
  { q: "Sdr. Miller pegawai perusahaan IMC → ミラーさんは IMC＿ 社員です。", opts: ["は", "も", "の", "を"], answer: 2, explain: "の menyambung organisasi dengan orang di dalamnya." },
  { q: "～さん tidak boleh dipakai untuk…", opts: ["nama lawan bicara", "nama orang ketiga", "nama diri sendiri", "marga orang lain"], answer: 2, explain: "さん tanda sopan untuk orang lain, bukan untuk diri sendiri." },
  { q: "Panggilan akrab untuk anak kecil adalah…", opts: ["～さん", "～さま", "～ちゃん", "～くん"], answer: 2, explain: "～ちゃん dipakai untuk anak kecil dengan rasa akrab." },
  { q: "Bentuk sopan dari だれ adalah…", opts: ["どなた", "だれか", "どのひと", "あのかた"], answer: 0, explain: "どなた (donata) = bentuk sopan dari だれ." },
  { q: "Menyebut profesi guru untuk diri sendiri memakai…", opts: ["せんせい", "きょうし", "がくせい", "しゃいん"], answer: 1, explain: "せんせい untuk orang lain; きょうし untuk menyebut profesi sendiri." },
  { q: "Menyebut pekerjaan sendiri sebagai karyawan perusahaan memakai…", opts: ["しゃいん", "かいしゃいん", "ぎんこういん", "きょうし"], answer: 1, explain: "かいしゃいん bisa berdiri sendiri. しゃいん harus bersama nama perusahaan." },
  { q: "Orang Indonesia → インドネシア＿", opts: ["じん", "さん", "ちゃん", "さま"], answer: 0, explain: "～人 (jin) = penyebutan warga negara suatu negara." },
  { q: "Salam saat pertama kali berkenalan adalah…", opts: ["おはよう ございます", "こんにちは", "はじめまして", "さようなら"], answer: 2, explain: "はじめまして (hajimemashite) = salam perkenalan pertama." },
  { q: "Penutup perkenalan diri yang sopan adalah…", opts: ["ありがとう", "すみません", "どうぞ よろしく", "おやすみなさい"], answer: 2, explain: "どうぞ よろしく, boleh dilengkapi jadi よろしく お願いします." },
  { q: "ミラーさんは アメリカ＿ 来ました。", opts: ["に", "から", "で", "へ"], answer: 1, explain: "から = dari. アメリカから 来ました = datang dari Amerika." },
  { q: "Bahasa yang dipakai orang Brasil adalah…", opts: ["スペイン語", "ブラジル語", "ポルトガル語", "英語"], answer: 2, explain: "Brasil berbahasa Portugis — ポルトガル語, bukan ブラジル語." },
  { q: "Bahasa yang dipakai orang Iran adalah…", opts: ["ペルシア語", "イラン語", "アラビア語", "ヒンディー語"], answer: 0, explain: "Iran berbahasa Persia — ペルシア語. Nama bahasanya tidak ikut nama negaranya." },
  { q: "Negara yang di tabel punya DUA bahasa adalah…", opts: ["シンガポール", "カナダ", "インド", "フィリピン"], answer: 1, explain: "Kanada: 英語 dan フランス語 (Inggris dan Perancis)." }
];