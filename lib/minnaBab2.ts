export interface B2Word { jp: string; kanji: string; r: string; id: string; note?: string }
export interface B2Line { who: string; jp: string; r: string; id: string; scene: number }
export interface B2QA { q: string; qr: string; qid: string; a: string; ar: string; aid: string }
export interface B2Ex { jp: string; r: string; id: string; n?: string }
export interface B2Sub { label: string; body: string }
export interface B2Bad { jp: string; r: string; why: string }
export interface B2Point { no: number; title: string; formula: string; body: string; note?: string; sub?: B2Sub[]; ex: B2Ex[]; bad?: B2Bad[] }
export interface B2Family { no: number; name: string; r: string }
export interface B2Zone { key: string; label: string; where: string; pron: string; det: string; pin: string; sample: string; sampleR: string; sampleId: string }
export interface B2Culture { id: string; kanji: string; title: string; body: string; points: string[] }
export interface B2Legend { mark: string; meaning: string; sample: string }
export interface B2Scene { no: number; label: string }
export interface B2Quiz { q: string; opts: string[]; answer: number; explain: string }
const w = (jp: string, kanji: string, r: string, id: string, note?: string): B2Word => ({ jp, kanji, r, id, note });
const e = (jp: string, r: string, id: string, n?: string): B2Ex => ({ jp, r, id, n });
export const BAB2_DEMONSTRATIVES: B2Word[] = [
  w("これ", "", "kore", "ini", "Benda yang ada di dekat si pembicara."),
  w("それ", "", "sore", "itu", "Benda yang ada di dekat lawan bicara."),
  w("あれ", "", "are", "itu (jauh)", "Benda yang jauh dari pembicara dan lawan bicara."),
  w("この ～", "", "kono ~", "~ ini", "Menerangkan benda atau orang di dekat pembicara."),
  w("その ～", "", "sono ~", "~ itu", "Menerangkan benda atau orang di dekat lawan bicara. Ditandai ＊ di buku: kata terkait yang belum dipakai aktif di pelajaran ini."),
  w("あの ～", "", "ano ~", "~ itu (jauh)", "Menerangkan benda atau orang yang jauh dari keduanya. Ditandai ＊ di buku: kata terkait yang belum dipakai aktif di pelajaran ini.")
];
export const BAB2_VOCAB: B2Word[] = [
  w("ほん", "本", "hon", "buku"),
  w("じしょ", "辞書", "jisho", "kamus"),
  w("ざっし", "雑誌", "zasshi", "majalah"),
  w("しんぶん", "新聞", "shinbun", "koran, surat kabar"),
  w("ノート", "", "nōto", "buku tulis, buku catatan"),
  w("てちょう", "手帳", "techō", "buku agenda"),
  w("めいし", "名刺", "meishi", "kartu nama"),
  w("カード", "", "kādo", "kartu"),
  w("えんぴつ", "鉛筆", "enpitsu", "pensil"),
  w("ボールペン", "", "bōrupen", "bolpoin"),
  w("シャープペンシル", "", "shāpupenshiru", "pensil mekanik, pensil isi ulang"),
  w("かぎ", "", "kagi", "kunci"),
  w("とけい", "時計", "tokei", "jam, arloji"),
  w("かさ", "傘", "kasa", "payung"),
  w("かばん", "", "kaban", "tas"),
  w("CD", "", "CD", "CD"),
  w("テレビ", "", "terebi", "televisi"),
  w("ラジオ", "", "rajio", "radio"),
  w("カメラ", "", "kamera", "kamera"),
  w("コンピューター", "", "konpyūtā", "komputer, PC"),
  w("くるま", "車", "kuruma", "mobil"),
  w("つくえ", "机", "tsukue", "meja, meja tulis"),
  w("いす", "", "isu", "kursi"),
  w("チョコレート", "", "chokorēto", "coklat"),
  w("コーヒー", "", "kōhī", "kopi"),
  w("[お]みやげ", "[お]土産", "[o]miyage", "oleh-oleh", "Kurung siku artinya お boleh dihilangkan. Awalan お bikin kata terasa lebih sopan."),
  w("えいご", "英語", "eigo", "bahasa Inggris"),
  w("にほんご", "日本語", "nihongo", "bahasa Jepang"),
  w("〜ご", "〜語", "~go", "bahasa ~", "Akhiran nama bahasa. Contoh: えいご = bahasa Inggris, にほんご = bahasa Jepang."),
  w("なん", "何", "nan", "apa", "Dieja なん di depan です dan の: なんですか, なんの ざっし."),
  w("そう", "", "sō", "begitu", "Bahan pembentuk はい、そうです dan そうですか.")
];
export const BAB2_EXTRA: B2Word[] = [
  w("あのう", "", "anō", "Eee…", "Ungkapan ragu-ragu saat membuka pembicaraan ke lawan bicara."),
  w("えっ", "", "e", "Eh", "Dipakai ketika mendengar sesuatu di luar dugaan."),
  w("どうぞ。", "", "Dōzo.", "Silakan.", "Dipakai ketika menawarkan sesuatu, biasanya barang."),
  w("[どうも] ありがとう [ございます]。", "", "[Dōmo] arigatō [gozaimasu].", "Terima kasih (banyak).", "どうも dan ございます boleh dihilangkan; makin lengkap makin sopan."),
  w("そうですか。", "", "Sō desu ka.", "O, begitu. / O, ya.", "Tanda sudah mengerti informasi baru. Diucapkan dengan intonasi menurun."),
  w("違います。", "", "Chigaimasu.", "Bukan. / Tidak. / Salah.", "Jawaban negatif untuk kalimat nominal."),
  w("あ", "", "a", "O, Eh", "Dipakai ketika tiba-tiba sadar atau teringat sesuatu.")
];
export const BAB2_CONVERSATION: B2Word[] = [
  w("これから お世話に なります。", "", "Korekara osewa ni narimasu.", "Mulai sekarang, saya akan meminta bantuannya.", "Ungkapan sopan saat pertama kali bertemu atau pindah ke lingkungan baru."),
  w("こちらこそ [どうぞ] よろしく [お願いします]。", "", "Kochirakoso [dōzo] yoroshiku [onegaishimasu].", "Ya, sama-sama.", "Jawaban untuk [どうぞ] よろしく [お願いします].")
];
export const BAB2_ZONES: B2Zone[] = [
  { key: "ko", label: "KO — dekat pembicara", where: "Bendanya ada di sisi lu yang sedang ngomong.", pron: "これ", det: "この かばん", pin: "16%", sample: "これは わたしの かばんです。", sampleR: "Kore wa watashi no kaban desu.", sampleId: "Ini tas saya." },
  { key: "so", label: "SO — dekat lawan bicara", where: "Bendanya ada di sisi orang yang lu ajak ngomong.", pron: "それ", det: "その かばん", pin: "50%", sample: "それは あなたの かばんですか。", sampleR: "Sore wa anata no kaban desu ka.", sampleId: "Apakah itu tas Anda?" },
  { key: "a", label: "A — jauh dari keduanya", where: "Bendanya jauh dari lu dan juga dari lawan bicara.", pron: "あれ", det: "あの かばん", pin: "86%", sample: "あれは だれの かばんですか。", sampleR: "Are wa dare no kaban desu ka.", sampleId: "Itu tas siapa?" }
];
export const BAB2_PATTERNS: B2Ex[] = [
  e("これは じしょです。", "Kore wa jisho desu.", "Ini kamus."),
  e("それは わたしの かさです。", "Sore wa watashi no kasa desu.", "Itu payung saya."),
  e("この ほんは わたしのです。", "Kono hon wa watashi no desu.", "Buku ini punya saya.")
];
export const BAB2_QA: B2QA[] = [
  { q: "これは ボールペンですか。", qr: "Kore wa bōrupen desu ka.", qid: "Ini bolpoin?", a: "はい、そうです。", ar: "Hai, sō desu.", aid: "Ya, betul." },
  { q: "それは ノートですか。", qr: "Sore wa nōto desu ka.", qid: "Itu buku tulis?", a: "いいえ、てちょうです。", ar: "Iie, techō desu.", aid: "Bukan, ini buku agenda." },
  { q: "あれは なんですか。", qr: "Are wa nan desu ka.", qid: "Apa itu?", a: "めいしです。", ar: "Meishi desu.", aid: "Kartu nama." },
  { q: "これは「9」ですか、「7」ですか。", qr: "Kore wa kyū desu ka, nana desu ka.", qid: "Ini 9 atau 7?", a: "「9」です。", ar: "Kyū desu.", aid: "9." },
  { q: "それは なんの ざっしですか。", qr: "Sore wa nan no zasshi desu ka.", qid: "Itu majalah apa?", a: "コンピューターの ざっしです。", ar: "Konpyūtā no zasshi desu.", aid: "Majalah komputer." },
  { q: "それは だれの かばんですか。", qr: "Sore wa dare no kaban desu ka.", qid: "Itu tas siapa?", a: "佐藤さんの かばんです。", ar: "Satō-san no kaban desu.", aid: "Tas Sdr. Sato." },
  { q: "これは ミラーさんのですか。", qr: "Kore wa Mirā-san no desu ka.", qid: "Ini punya Sdr. Miller?", a: "いいえ、わたしのじゃ ありません。", ar: "Iie, watashi no ja arimasen.", aid: "Bukan, bukan punya saya." },
  { q: "この かぎは だれのですか。", qr: "Kono kagi wa dare no desu ka.", qid: "Kunci ini punya siapa?", a: "わたしのです。", ar: "Watashi no desu.", aid: "Punya saya." }
];
export const BAB2_SCENES: B2Scene[] = [
  { no: 1, label: "Adegan 1 — di depan pintu, lewat interkom" },
  { no: 2, label: "Adegan 2 — tatap muka, menyerahkan oleh-oleh" }
];
export const BAB2_DIALOG: B2Line[] = [
  { who: "山田", jp: "はい、どなたですか。", r: "Hai, donata desu ka.", id: "Ya! Siapa?", scene: 1 },
  { who: "サントス", jp: "408号室の サントスです。", r: "Yon-maru-hachi gōshitsu no Santosu desu.", id: "Saya Santos di kamar 408.", scene: 1 },
  { who: "サントス", jp: "こんにちは。サントスです。", r: "Konnichiwa. Santosu desu.", id: "Selamat siang. Saya Santos.", scene: 2 },
  { who: "サントス", jp: "これから お世話に なります。どうぞ よろしく お願いします。", r: "Korekara osewa ni narimasu. Dōzo yoroshiku onegaishimasu.", id: "Mulai sekarang, saya akan meminta bantuannya. Mohon bantuan Anda.", scene: 2 },
  { who: "山田", jp: "こちらこそ よろしく。", r: "Kochirakoso yoroshiku.", id: "Sama-sama.", scene: 2 },
  { who: "サントス", jp: "あのう、これ、コーヒーです。どうぞ。", r: "Anō, kore, kōhī desu. Dōzo.", id: "Eee, ini kopi. Silakan.", scene: 2 },
  { who: "山田", jp: "どうも ありがとう ございます。", r: "Dōmo arigatō gozaimasu.", id: "Terima kasih banyak.", scene: 2 }
];
export const BAB2_GRAMMAR: B2Point[] = [
  { no: 1, title: "これ／それ／あれ — kata ganti benda", formula: "これ ／ それ ／ あれ",
    body: "これ、それ、あれ menunjukkan benda dan berfungsi sebagai Kata Benda, jadi bisa berdiri sendiri sebagai topik kalimat. これ untuk benda di dekat pembicara, それ untuk benda di dekat lawan bicara, あれ untuk benda yang jauh dari pembicara maupun lawan bicara.",
    note: "Karena berfungsi sebagai Kata Benda, ketiganya langsung bisa diikuti は: これは／それは／あれは.",
    ex: [e("それは 辞書ですか。", "Sore wa jisho desu ka.", "Apakah itu kamus?", "①"), e("これは だれの 傘ですか。", "Kore wa dare no kasa desu ka.", "Ini payung siapa?", "②")] },
  { no: 2, title: "この／その／あの + Kata Benda — kata penunjuk", formula: "この ／ その ／ あの ＋ Kata Benda",
    body: "Kalau mau menerangkan Kata Benda, yang dipakai この, その, dan あの — bukan これ, それ, あれ. Pembagian jaraknya sama: この dekat pembicara, その dekat lawan bicara, あの jauh dari keduanya.",
    note: "この／その／あの tidak bisa berdiri sendiri. Harus selalu menempel pada kata benda di belakangnya, termasuk untuk orang: あの 方.",
    ex: [e("この 本は わたしのです。", "Kono hon wa watashi no desu.", "Buku ini kepunyaan saya.", "③"), e("あの 方は どなたですか。", "Ano kata wa donata desu ka.", "Siapakah beliau?", "④")] },
  { no: 3, title: "そうです — menjawab pertanyaan ya/tidak", formula: "はい、そうです ／ いいえ、違います",
    body: "Untuk kalimat nominal yang menanyakan benar atau tidak, jawaban positifnya cukup はい、そうです — そう mewakili seluruh predikat yang baru disebut, jadi nggak perlu diulang. Untuk jawaban negatif, tidak lazim memakai そう; yang dipakai ちがいます, atau langsung menyebutkan jawaban yang sebenarnya.",
    ex: [e("それは 辞書ですか。……はい、そうです。", "Sore wa jisho desu ka. …Hai, sō desu.", "Apakah itu kamus? …Ya, betul.", "⑤"), e("それは ミラーさんのですか。……いいえ、違います。", "Sore wa Mirā-san no desu ka. …Iie, chigaimasu.", "Apakah itu punya Sdr. Miller? …Bukan.", "⑥"), e("それは シャープペンシルですか。……いいえ、ボールペンです。", "Sore wa shāpupenshiru desu ka. …Iie, bōrupen desu.", "Apakah itu pensil isi ulang? …Bukan, bolpoin.", "⑦")] },
  { no: 4, title: "～か、～か — pertanyaan pilihan", formula: "A ですか、B ですか",
    body: "Bentuk ini menyodorkan lebih dari satu pilihan, lalu lawan bicara memilih yang benar. Bedanya dari pertanyaan ya/tidak di poin 3: jawabannya tidak dibubuhi はい atau いいえ, melainkan langsung stating pilihan yang tepat.",
    note: "Pilihannya boleh dua atau lebih. Yang dijawab cukup bagian yang dipilih, tanpa pengulangan kalimat penuh.",
    ex: [e("これは「9」ですか、「7」ですか。……「9」です。", "Kore wa kyū desu ka, nana desu ka. …Kyū desu.", "Ini 9 atau 7? …9.", "⑧")] },
  { no: 5, title: "Kata Benda₁ の Kata Benda₂ — jenis dan pemilik", formula: "Kata Benda₁ の Kata Benda₂",
    body: "Di Pelajaran 1 sudah dipelajari bahwa kalau Kata Benda₁ menerangkan Kata Benda₂, keduanya disambung dengan の. Di pelajaran ini の dipakai untuk dua hal berikut.",
    sub: [
      { label: "1", body: "Kata Benda₁ menerangkan sesuatu dari Kata Benda₂ — jenis, isi, atau bidangnya. コンピュータの 本 berarti buku tentang komputer." },
      { label: "2", body: "Kata Benda₁ menyatakan pemilik Kata Benda₂. わたしの 本 berarti buku punya saya." }
    ],
    note: "Pemakaian の untuk afiliasi organisasi, seperti IMCの 社員, sudah dipelajari di Pelajaran 1 dan tetap berlaku di sini.",
    ex: [e("これは コンピュータの 本です。", "Kore wa konpyūta no hon desu.", "Ini buku komputer.", "⑨"), e("これは わたしの 本です。", "Kore wa watashi no hon desu.", "Ini buku saya.", "⑩")] },
  { no: 6, title: "の sebagai pengganti Kata Benda", formula: "Kata Benda ＋ の（＋ です）",
    body: "の ini menggantikan kata benda yang sudah disebut sebelumnya — かばん pada contoh ⑪. Kalau の diletakkan di belakang kata benda seperti さとうさん, maknanya sama dengan menghilangkan Kata Benda₂ dari pola Kata Benda₁ の Kata Benda₂, jadi さとうさんの sama artinya dengan さとうさんの かばん. Satu batasan penting: の dipakai untuk menggantikan kata benda, tidak untuk menggantikan orang.",
    note: "Kalau yang dibicarakan orang atau profesi, kata bendanya harus tetap disebut lengkap — lihat contoh salah di bawah.",
    ex: [e("あれは だれの かばんですか。……佐藤さんの です。", "Are wa dare no kaban desu ka. …Satō-san no desu.", "Itu tas siapa? …Kepunyaan Sdr. Sato.", "⑪"), e("この かばんは あなたの ですか。……いいえ、わたしのじゃ ありません。", "Kono kaban wa anata no desu ka. …Iie, watashi no ja arimasen.", "Apakah tas ini tas Anda? …Bukan, bukan kepunyaan saya.", "⑫"), e("ミラーさんは IMCの 社員ですか。……はい、IMCの 社員です。", "Mirā-san wa IMC no shain desu ka. …Hai, IMC no shain desu.", "Apakah Sdr. Miller pegawai perusahaan IMC? …Ya, pegawai perusahaan IMC.", "⑬")],
    bad: [{ jp: "はい、IMCの です。", r: "Hai, IMC no desu.", why: "Salah karena 社員 itu orang. の tidak boleh menggantikan orang, jadi 社員 harus tetap disebut: はい、IMCの 社員です." }] },
  { no: 7, title: "お～ — awalan kesopanan", formula: "お ＋ Kata Benda",
    body: "お dibubuhkan di depan kata benda untuk menyatakan kesopanan. Di daftar kosakata pelajaran ini muncul pada [お]みやげ; contoh lain yang lazim adalah [お]さけ.",
    note: "Tanda kurung siku pada [お]みやげ artinya お boleh dihilangkan — みyage tetap benar, おみやげ terasa lebih sopan.",
    ex: [e("[お]みやげ", "[o]miyage", "oleh-oleh"), e("[お]さけ", "[o]sake", "sake; minuman beralkohol")] },
  { no: 8, title: "そうですか — menanggapi informasi baru", formula: "そうですか。（intonasi menurun）",
    body: "Ketika mendapat informasi baru, ekspresi ini dipakai untuk menyatakan bahwa lu sudah mengerti. Diucapkan dengan intonasi menurun, bukan naik seperti pertanyaan biasa.",
    note: "Beda fungsi dari poin 3: di sana そうです menjawab pertanyaan, di sini そうですか menanggapi keterangan yang baru lu terima. Fungsinya menandakan lu menyimak.",
    ex: [e("この 傘は あなたの ですか。……いいえ、違います。シュミットさんの です。……そうですか。", "Kono kasa wa anata no desu ka. …Iie, chigaimasu. Shumitto-san no desu. …Sō desu ka.", "Apakah payung ini punya Anda? …Bukan, salah. Punya Sdr. Schmitt. …O, begitu.", "⑭")] }
];
export const BAB2_CULTURE: B2Culture[] = [
  { id: "nama", kanji: "名", title: "Nama keluarga Jepang", body: "Orang Jepang menaruh marga di depan nama pribadi, dan dalam percakapan sehari-hari orang dipanggil dengan marga plus さん. Dua puluh marga di bawah adalah yang paling lazim ditemui, jadi lu bakal sering banget dengar nama-nama ini di kantor maupun di kelas.", points: ["Urutan namanya: marga dulu, baru nama pribadi — 佐藤 けい子 = Sato Keiko.", "Panggil dengan marga + さん: 佐藤さん, bukan けい子さん.", "Daftar di bawah diurutkan dari yang paling banyak dipakai di seluruh Jepang."] },
  { id: "salam", kanji: "礼", title: "Salam — kartu nama dan tetangga baru", body: "Dua situasi yang jadi latar percakapan pelajaran ini. Di Jepang, perkenalan pertama punya ritual kecil yang kalau lu tahu, lu nggak akan terasa asing saat pertama kali kerja di sana.", points: ["Pertemuan dinas pertama: kedua pihak bertukar kartu nama sambil mengucapkan 初めまして dan どうぞ よろしく お願いします. Kartu nama diterima dengan dua tangan dan dibaca sebentar, bukan langsung dikantongi.", "Pindah rumah: sudah jadi sopan santun memperkenalkan diri ke tetangga baru sambil membawa hadiah sederhana — handuk, sabun, atau manisan. Ungkapan pembukanya これから お世話に なります.", "Itulah sebabnya Santos datang ke pintu Yamada membawa kopi, dan kenapa めいし masuk ke kosakata pelajaran ini."] }
];
export const BAB2_FAMILIES: B2Family[] = [
  { no: 1, name: "佐藤", r: "Satō" }, { no: 2, name: "鈴木", r: "Suzuki" },
  { no: 3, name: "高橋", r: "Takahashi" }, { no: 4, name: "田中", r: "Tanaka" },
  { no: 5, name: "渡辺", r: "Watanabe" }, { no: 6, name: "伊藤", r: "Itō" },
  { no: 7, name: "山本", r: "Yamamoto" }, { no: 8, name: "中村", r: "Nakamura" },
  { no: 9, name: "小林", r: "Kobayashi" }, { no: 10, name: "加藤", r: "Katō" },
  { no: 11, name: "吉田", r: "Yoshida" }, { no: 12, name: "山田", r: "Yamada" },
  { no: 13, name: "佐々木", r: "Sasaki" }, { no: 14, name: "斎藤", r: "Saitō" },
  { no: 15, name: "山口", r: "Yamaguchi" }, { no: 16, name: "松本", r: "Matsumoto" },
  { no: 17, name: "井上", r: "Inoue" }, { no: 18, name: "木村", r: "Kimura" },
  { no: 19, name: "林", r: "Hayashi" }, { no: 20, name: "清水", r: "Shimizu" }
];
export const BAB2_FAMILY_SOURCE = "Sumber: 城岡啓二・村山忠重「日本の姓の全国順位データベース」(Agustus 2011) — Database Peringkat Marga Jepang Tingkat Nasional, karya Keiji Shiraoka dan Tadashige Murayama.";
export const BAB2_LEGEND: B2Legend[] = [
  { mark: "～", meaning: "Bagian yang diisi kata atau frasa.", sample: "～から 来ました = datang dari ～" },
  { mark: "—", meaning: "Bagian yang diisi bilangan.", sample: "—歳 = ～ tahun" },
  { mark: "[ ]", meaning: "Kata yang boleh dihilangkan.", sample: "[どうも] ありがとう [ございます]" },
  { mark: "( )", meaning: "Bentuk atau ekspresi lain yang setara.", sample: "だれ（どなた）" },
  { mark: "＊", meaning: "Kata terkait yang belum dipakai aktif di pelajaran ini, tapi sengaja disajikan.", sample: "その ～＊ ／ あの ～＊" }
];
export const BAB2_QUIZ: B2Quiz[] = [
  { q: "Kata tunjuk untuk benda di dekat pembicara adalah…", opts: ["これ", "それ", "あれ", "この"], answer: 0, explain: "これ = ini, benda di dekat pembicara." },
  { q: "Kata penunjuk untuk benda di dekat lawan bicara adalah…", opts: ["これ", "その", "あの", "あれ"], answer: 1, explain: "その + Kata Benda = benda itu, dekat lawan bicara." },
  { q: "Jawaban afirmatif untuk pertanyaan ya/tidak adalah…", opts: ["はい、そうです", "はい、あります", "はい、です", "はい、ちがいます"], answer: 0, explain: "はい、そうです = Ya, betul. そう mewakili predikat yang baru disebut." },
  { q: "Jawaban negatif yang lazim untuk kalimat nominal adalah…", opts: ["いいえ、ないです", "いいえ、違います", "いいえ、じゃありません", "いいえ、そうじゃありません"], answer: 1, explain: "いいえ、違います, atau langsung sebut jawaban yang sebenarnya." },
  { q: "これは「9」ですか、「7」ですか。 Jawaban yang benar…", opts: ["はい、「9」です", "いいえ、「9」です", "「9」です", "はい、そうです"], answer: 2, explain: "Poin 4: pertanyaan pilihan dijawab langsung dengan yang dipilih, tanpa はい／いいえ." },
  { q: "Ini buku komputer → これは コンピュータ＿ 本です。", opts: ["の", "は", "も", "を"], answer: 0, explain: "Poin 5 fungsi 1: の menyambung jenis — コンピュータの 本 = buku tentang komputer." },
  { q: "Ini buku saya → これは わたし＿ 本です。", opts: ["が", "は", "に", "の"], answer: 3, explain: "Poin 5 fungsi 2: の menyatakan pemilik." },
  { q: "Itu tas siapa? → あれは だれの かばんですか。……佐藤さん＿ です。", opts: ["を", "の", "が", "も"], answer: 1, explain: "Poin 6: の menggantikan かばん yang sudah disebut di pertanyaan." },
  { q: "Kenapa はい、IMCの です dianggap salah?", opts: ["の hanya untuk benda kecil", "IMC bukan kata benda", "の tidak boleh menggantikan orang", "harusnya memakai が"], answer: 2, explain: "Poin 6: 社員 itu orang, jadi harus tetap disebut — はい、IMCの 社員です." },
  { q: "Awalan yang menyatakan kesopanan pada kata benda adalah…", opts: ["お～", "ご～", "～さん", "～じん"], answer: 0, explain: "Poin 7: お～, misalnya [お]みやげ dan [お]さけ." },
  { q: "そうですか dengan intonasi menurun dipakai untuk…", opts: ["bertanya ya atau tidak", "menolak secara halus", "meminta pengulangan", "menanggapi informasi baru"], answer: 3, explain: "Poin 8: tanda lu sudah mengerti keterangan yang baru diterima." },
  { q: "Beda そうです di poin 3 dan そうですか di poin 8 adalah…", opts: ["keduanya sama saja", "yang pertama menjawab pertanyaan, yang kedua menanggapi info baru", "yang pertama bentuk negatif", "yang kedua lebih kasar"], answer: 1, explain: "Fungsinya beda: menjawab pertanyaan vs menandakan lu menyimak." },
  { q: "Kamus → ＿", opts: ["ざっし", "じしょ", "しんぶん", "ほん"], answer: 1, explain: "じしょ（辞書）= kamus." },
  { q: "Payung → ＿", opts: ["かばん", "とけい", "かさ", "かぎ"], answer: 2, explain: "かさ（傘）= payung." },
  { q: "Kartu nama → ＿", opts: ["カード", "てちょう", "ノート", "めいし"], answer: 3, explain: "めいし（名刺）= kartu nama." },
  { q: "Ekspresi saat ragu-ragu membuka pembicaraan…", opts: ["あのう", "えっ", "あ", "どうぞ"], answer: 0, explain: "あのう = eee…, ungkapan ragu-ragu." },
  { q: "Ungkapan sopan saat menawarkan sesuatu…", opts: ["ありがとう", "どうぞ", "すみません", "おねがいします"], answer: 1, explain: "どうぞ = silakan, dipakai saat menawarkan barang." },
  { q: "Ungkapan saat pertama kali bertemu tetangga baru…", opts: ["こんにちは", "はじめまして", "これから お世話に なります", "さようなら"], answer: 2, explain: "これから お世話に なります = mulai sekarang saya akan meminta bantuannya." },
  { q: "Saat pindah rumah di Jepang, kebiasaan yang lazim adalah…", opts: ["menunggu tetangga datang dulu", "mengirim surat resmi ke pengurus", "memperkenalkan diri sambil membawa hadiah sederhana", "langsung menutup pintu"], answer: 2, explain: "Hadiah sederhananya bisa handuk, sabun, atau manisan." },
  { q: "Tanda [ ] pada daftar kosakata artinya…", opts: ["bagian yang boleh dihilangkan", "wajib dibaca keras", "kata serapan asing", "bentuk lampau"], answer: 0, explain: "[どうも] ありがとう [ございます] — yang di dalam kurung siku opsional." }
];