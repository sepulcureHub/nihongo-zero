export interface B2Word { jp: string; kanji: string; r: string; id: string; note?: string }
export interface B2Line { who: string; jp: string; r: string; id: string }
export interface B2QA { q: string; qr: string; qid: string; a: string; ar: string; aid: string }
export interface B2Ex { jp: string; r: string; id: string }
export interface B2Point { no: number; title: string; formula: string; body: string; note?: string; ex: B2Ex[] }
export interface B2Family { no: number; name: string; r: string }
export interface B2Quiz { q: string; opts: string[]; answer: number; explain: string }
const w = (jp: string, kanji: string, r: string, id: string, note?: string): B2Word => ({ jp, kanji, r, id, note });
const e = (jp: string, r: string, id: string): B2Ex => ({ jp, r, id });
export const BAB2_DEMONSTRATIVES: B2Word[] = [
  w("これ", "", "kore", "ini", "Benda di dekat pembicara."),
  w("それ", "", "sore", "itu", "Benda di dekat lawan bicara."),
  w("あれ", "", "are", "itu (jauh)", "Benda jauh dari pembicara dan lawan bicara."),
  w("この ～", "", "kono ~", "~ ini", "Menerangkan benda di dekat pembicara."),
  w("その ～", "", "sono ~", "~ itu", "Menerangkan benda di dekat lawan bicara."),
  w("あの ～", "", "ano ~", "~ itu (jauh)", "Menerangkan benda jauh dari keduanya.")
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
  w("[お]みやげ", "[お]土産", "[o]miyage", "oleh-oleh"),
  w("えいご", "英語", "eigo", "bahasa Inggris"),
  w("にほんご", "日本語", "nihongo", "bahasa Jepang"),
  w("〜ご", "〜語", "~go", "bahasa ~", "Akhiran untuk nama bahasa. Contoh: えいご = bahasa Inggris."),
  w("なん", "何", "nan", "apa"),
  w("そう", "", "sō", "begitu")
];
export const BAB2_EXTRA: B2Word[] = [
  w("あのう", "", "anō", "Eee…", "Ungkapan ragu-ragu saat memulai pembicaraan."),
  w("えっ", "", "e", "Eh", "Dipakai saat mendengar sesuatu di luar dugaan."),
  w("どうぞ。", "", "Dōzo.", "Silakan.", "Digunakan saat menawarkan sesuatu."),
  w("[どうも] ありがとう [ございます]。", "", "[Dōmo] arigatō [gozaimasu].", "Terima kasih (banyak)."),
  w("そうですか。", "", "Sō desu ka.", "O, begitu./O, ya."),
  w("違います。", "", "Chigaimasu.", "Bukan./Tidak./Salah."),
  w("あ", "", "a", "O, Eh", "Dipakai saat sadar atau teringat sesuatu.")
];
export const BAB2_CONVERSATION: B2Word[] = [
  w("これから お世話に なります。", "", "Korekara osewa ni narimasu.", "Mulai sekarang, saya akan meminta bantuannya.", "Ungkapan sopan saat pertama kali bertemu atau pindah ke lingkungan baru."),
  w("こちらこそ [どうぞ] よろしく [お願いします]。", "", "Kochirakoso [dōzo] yoroshiku [onegaishimasu].", "Ya, sama-sama.", "Jawaban terhadap [どうぞ] よろしく [お願いします].")
];
export const BAB2_PATTERNS: B2Ex[] = [
  e("これは じしょです。", "Kore wa jisho desu.", "Ini kamus."),
  e("それは わたしの かさです。", "Sore wa watashi no kasa desu.", "Itu payung saya."),
  e("この ほんは わたしのです。", "Kono hon wa watashi no desu.", "Buku ini punya saya.")
];
export const BAB2_QA: B2QA[] = [
  { q: "これは ボールペンですか。", qr: "Kore wa bōrupen desu ka.", qid: "Ini bolpoin?", a: "はい、そうです。", ar: "Hai, sō desu.", aid: "Ya, betul." },
  { q: "それは ノートですか。", qr: "Sore wa nōto desu ka.", qid: "Itu buku tulis?", a: "いいえ、てちょうです。", ar: "Iie, techō desu.", aid: "Bukan, [ini] buku agenda." },
  { q: "あれは なんですか。", qr: "Are wa nan desu ka.", qid: "Apa itu?", a: "めいしです。", ar: "Meishi desu.", aid: "Kartu nama." },
  { q: "これは「9」ですか、「7」ですか。", qr: "Kore wa 'kyū' desu ka, 'nana' desu ka.", qid: "Ini '9' atau '7'?", a: "「9」です。", ar: "'Kyū' desu.", aid: "'9'." },
  { q: "それは なんの ざっしですか。", qr: "Sore wa nan no zasshi desu ka.", qid: "Itu majalah apa?", a: "コンピューターの ざっしです。", ar: "Konpyūtā no zasshi desu.", aid: "Majalah komputer." },
  { q: "それは だれの かばんですか。", qr: "Sore wa dare no kaban desu ka.", qid: "Itu tas siapa?", a: "佐藤さんの かばんです。", ar: "Satō-san no kaban desu.", aid: "Tas Sdr. Sato." },
  { q: "これは ミラーさんのですか。", qr: "Kore wa Mirā-san no desu ka.", qid: "Ini punya Sdr. Miller?", a: "いいえ、わたしのじゃ ありません。", ar: "Iie, watashi no ja arimasen.", aid: "Bukan, bukan punya saya." },
  { q: "この かぎは だれのですか。", qr: "Kono kagi wa dare no desu ka.", qid: "Kunci ini punya siapa?", a: "わたしのです。", ar: "Watashi no desu.", aid: "Punya saya." }
];
export const BAB2_DIALOG: B2Line[] = [
  { who: "山田", jp: "はい、どなたですか。", r: "Hai, donata desu ka.", id: "Ya! Siapa?" },
  { who: "サントス", jp: "408号室の サントスです。", r: "Yon-maru-hachi gōshitsu no Santosu desu.", id: "Saya Santos di kamar 408." },
  { who: "サントス", jp: "こんにちは。サントスです。", r: "Konnichiwa. Santosu desu.", id: "Selamat siang. Saya Santos." },
  { who: "サントス", jp: "これから お世話に なります。どうぞ よろしく お願いします。", r: "Korekara osewa ni narimasu. Dōzo yoroshiku onegaishimasu.", id: "Mulai sekarang, saya akan meminta bantuannya. Mohon bantuan Anda." },
  { who: "山田", jp: "こちらこそ よろしく。", r: "Kochirakoso yoroshiku.", id: "Sama-sama." },
  { who: "サントス", jp: "あのう、これ、コーヒーです。どうぞ。", r: "Anō, kore, kōhī desu. Dōzo.", id: "Eee, ini kopi. Silakan." },
  { who: "山田", jp: "どうも ありがとう ございます。", r: "Dōmo arigatō gozaimasu.", id: "Terima kasih banyak." }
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
export const BAB2_GRAMMAR: B2Point[] = [
  { no: 1, title: "これ／それ／あれ — kata ganti benda", formula: "これ / それ / あれ",
    body: "これ、それ、あれ menunjukkan benda dan berfungsi sebagai Kata Benda. これ menunjukkan benda yang ada di dekat pembicara. それ menunjukkan benda yang ada di dekat lawan bicara. あれ menunjukkan benda yang ada jauh dari pembicara dan lawan bicara.",
    ex: [e("それは じしょですか。", "Sore wa jisho desu ka.", "Apakah itu kamus?"), e("これは だれの 傘ですか。", "Kore wa dare no kasa desu ka.", "Ini payung siapa?")] },
  { no: 2, title: "この Kata Benda／その Kata Benda／あの Kata Benda — kata penunjuk", formula: "この / その / あの + Kata Benda",
    body: "Jika menerangkan Kata Benda, dipakai この, その dan あの. この untuk benda di dekat pembicara, その untuk benda di dekat lawan bicara, あの untuk benda jauh dari keduanya.",
    ex: [e("この 本は わたしのです。", "Kono hon wa watashi no desu.", "Buku ini kepunyaan saya."), e("あの 方は どなたですか。", "Ano kata wa donata desu ka.", "Siapakah beliau?")] },
  { no: 3, title: "そうです / 違います — jawaban afirmatif dan negatif", formula: "はい、そうです / いいえ、違います",
    body: "Dalam kalimat nominal yang menanyakan positif atau negatif, sering digunakan そう terhadap jawaban positif, dan dapat menjawab dengan kalimat はい、そうです. Untuk bentuk negatif, tidak lazim menjawab dengan そう, tetapi sebagai gantinya digunakan ちがいます (bukan), atau menyatakan jawaban yang sebenarnya.",
    ex: [e("それは じしょですか。……はい、そうです。", "Sore wa jisho desu ka. …Hai, sō desu.", "Apakah itu kamus? …Ya, betul."), e("それは シャープペンシルですか。……いいえ、ボールペンです。", "Sore wa shāpupenshiru desu ka. …Iie, bōrupen desu.", "Apakah itu pensil isi ulang? …Bukan, bolpoin.")] }
];
export const BAB2_QUIZ: B2Quiz[] = [
  { q: "Kata tunjuk untuk benda di dekat pembicara adalah…", opts: ["これ", "それ", "あれ", "この"], answer: 0, explain: "これ = ini (benda dekat pembicara)." },
  { q: "Kata penunjuk untuk benda di dekat lawan bicara adalah…", opts: ["これ", "その", "あの", "あれ"], answer: 1, explain: "その + Kata Benda = benda itu (dekat lawan bicara)." },
  { q: "Buku ini punya saya → この 本は ＿ です。", opts: ["わたし", "わたしの", "わたしが", "わたしは"], answer: 1, explain: "わたしの (kepunyaan saya) dipakai untuk menyatakan kepemilikan." },
  { q: "Jawaban afirmatif untuk pertanyaan ya/tidak adalah…", opts: ["はい、そうです", "はい、あります", "はい、です", "はい、ちがいます"], answer: 0, explain: "はい、そうです = Ya, betul." },
  { q: "Jawaban negatif yang sopan adalah…", opts: ["いいえ、ないです", "いいえ、違います", "いいえ、じゃありません", "いいえ、そうじゃありません"], answer: 1, explain: "いいえ、違います = Bukan/Tidak." },
  { q: "Kamus → ＿", opts: ["ざっし", "じしょ", "しんぶん", "ほん"], answer: 1, explain: "じしょ (辞書) = kamus." },
  { q: "Payung → ＿", opts: ["かばん", "かさ", "とけい", "かぎ"], answer: 1, explain: "かさ (傘) = payung." },
  { q: "Kartu nama → ＿", opts: ["カード", "めいし", "てちょう", "ノート"], answer: 1, explain: "めいし (名刺) = kartu nama." },
  { q: "Ungkapan saat pertama kali bertemu tetangga baru…", opts: ["こんにちは", "はじめまして", "これから お世話に なります", "さようなら"], answer: 2, explain: "これから お世話に なります = Mulai sekarang, saya akan meminta bantuannya." },
  { q: "Jawaban untuk 'どうぞ よろしく' adalah…", opts: ["ありがとう", "こちらこそ よろしく", "すみません", "はい"], answer: 1, explain: "こちらこそ よろしく = Sama-sama (jawaban sopan)." },
  { q: "Nama keluarga Jepang yang paling umum (peringkat 1) adalah…", opts: ["田中", "佐藤", "鈴木", "山田"], answer: 1, explain: "佐藤 (Satō) = peringkat 1 nama keluarga Jepang." },
  { q: "Buku agenda → ＿", opts: ["ノート", "てちょう", "じしょ", "ざっし"], answer: 1, explain: "てちょう (手帳) = buku agenda." },
  { q: "Kunci → ＿", opts: ["かさ", "かばん", "かぎ", "とけい"], answer: 2, explain: "かぎ = kunci." },
  { q: "Ekspresi saat ragu-ragu memulai pembicaraan…", opts: ["あのう", "えっ", "あ", "どうぞ"], answer: 0, explain: "あのう = Eee… (ungkapan ragu-ragu)." },
  { q: "Bahasa Inggris → ＿", opts: ["にほんご", "えいご", "〜ご", "かんこくご"], answer: 1, explain: "えいご (英語) = bahasa Inggris." },
  { q: "Mobil → ＿", opts: ["いす", "つくえ", "くるま", "テレビ"], answer: 2, explain: "くるま (車) = mobil." },
  { q: "Oleh-oleh → ＿", opts: ["チョコレート", "コーヒー", "[お]みやげ", "カメラ"], answer: 2, explain: "[お]みやげ ([お]土産) = oleh-oleh." },
  { q: "Saat mendengar sesuatu di luar dugaan, ucapkan…", opts: ["あのう", "えっ", "あ", "どうぞ"], answer: 1, explain: "えっ = Eh (terkejut/kaget)." },
  { q: "Kursi → ＿", opts: ["つくえ", "いす", "くるま", "コンピューター"], answer: 1, explain: "いす = kursi." },
  { q: "Ungkapan sopan saat menawarkan sesuatu…", opts: ["ありがとう", "どうぞ", "すみません", "おねがいします"], answer: 1, explain: "どうぞ = Silakan (saat menawarkan sesuatu)." }
];