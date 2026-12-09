export interface RegLevel {
  id: string; name: string; jp: string; color: string;
  who: string; when: string; feel: string; marks: string[];
}
export const REG_LEVELS: RegLevel[] = [
  {
    id: "tame", name: "Sangat santai", jp: "タメ口", color: "var(--red)",
    who: "Teman dekat, sahabat lama, keluarga, adik-kakak.",
    when: "Sudah sama-sama tahu batas, dan hubungan tidak punya jarak jabatan.",
    feel: "Hangat, cepat, tanpa jarak. Salah pakai terasa kurang ajar.",
    marks: ["Bentuk biasa tanpa です/ます", "Partikel は・を・が sering luruh", "Kontraksi seperti ちゃう dan とく", "Partikel akhir な・わ・じゃん・っけ", "Pertanyaan cukup intonasi naik"]
  },
  {
    id: "casual", name: "Santai sopan", jp: "普通体", color: "var(--gold)",
    who: "Rekan seumuran yang sudah dekat, teman kampus, grup pertemanan.",
    when: "Hubungan setara dan sudah cair, tapi masih menjaga kerapian kalimat.",
    feel: "Akrab tanpa kasar. Ini bentuk biasa yang masih tertata.",
    marks: ["Bentuk biasa, partikel tetap utuh", "Partikel akhir ね・よ・よね・かな", "Kontraksi ringan seperti てる dan んだ", "Pertanyaan pakai intonasi atau の"]
  },
  {
    id: "teinei", name: "Sopan netral", jp: "丁寧体", color: "var(--teal)",
    who: "Rekan kerja baru, orang yang belum dekat, pelayan toko, tetangga.",
    when: "Default paling aman. Kalau lu ragu, pakai tingkat ini.",
    feel: "Netral, sopan, tidak berjarak tapi tidak akrab.",
    marks: ["です dan ます di semua ujung kalimat", "Partikel lengkap, tidak ada kontraksi", "Pertanyaan pakai か", "Bisa ditambah ね atau よ untuk melunakkan"]
  },
  {
    id: "keigo", name: "Hormat", jp: "敬語", color: "var(--blue)",
    who: "Atasan langsung, kepala divisi, guru, tamu internal.",
    when: "Ada jarak jabatan, atau lu sedang mewakili perusahaan.",
    feel: "Menghormati tanpa berlebihan. Wajib di lingkungan kerja Jepang.",
    marks: ["Sonkeigo untuk tindakan orang lain", "Kenjōgo untuk tindakan sendiri", "お dan ご di depan kata benda", "Permintaan pakai いただけますか"]
  },
  {
    id: "saikou", name: "Pelanggan", jp: "最敬礼", color: "var(--info)",
    who: "Pelanggan, klien, pewawancara kerja, tamu penting.",
    when: "Lu sedang mewakili perusahaan di depan pihak luar, atau dalam wawancara.",
    feel: "Sangat merendah. Berlebihan kalau dipakai ke rekan sendiri.",
    marks: ["Pembuka maaf seperti 恐れ入りますが", "Ekor いただけますでしょうか", "Kata benda formal seperti こちら dan 弊社", "Tidak ada singkatan apa pun"]
  }
];
export const REG_INDEX: Record<string, number> = Object.fromEntries(REG_LEVELS.map((l, i) => [l.id, i]));

export interface RegForm { jp: string; romaji: string; arti: string; note: string }
export interface RegScenario { id: string; intent: string; jpIntent: string; forms: RegForm[] }
export const REG_SCENARIOS: RegScenario[] = [
  {
    id: "s-kirim", intent: "Minta tolong kirim dokumen", jpIntent: "送ってもらう",
    forms: [
      { jp: "これ、送っといて。", romaji: "kore, okuttoite.", arti: "Ini, kirim ya.", note: "はとを luruh, ておく jadi とく, permintaan cuma て." },
      { jp: "これ、送ってくれる？", romaji: "kore, okutte kureru?", arti: "Ini bisa kirim?", note: "Partikel を tetap luruh, tapi permintaan naik jadi てくれる dengan intonasi tanya." },
      { jp: "これを送ってください。", romaji: "kore o okutte kudasai.", arti: "Tolong kirim ini.", note: "Partikel を kembali utuh, permintaan jadi てください." },
      { jp: "こちらをご送付いただけますか。", romaji: "kochira o gosoufu itadakemasu ka.", arti: "Mohon kesediaan Anda mengirimkan yang ini.", note: "これ jadi こちら, kata kerja jadi ご送付, permintaan jadi いただけますか." },
      { jp: "恐れ入りますが、こちらをご送付いただけますでしょうか。", romaji: "osoreirimasu ga, kochira o gosoufu itadakemasu deshou ka.", arti: "Mohon maaf sebelumnya, apakah Anda berkenan mengirimkan yang ini?", note: "Ditambah pembuka maaf dan ekor でしょうか. Ini tingkat tertinggi." }
    ]
  },
  {
    id: "s-makan", intent: "Menanyakan sudah makan atau belum", jpIntent: "食べたか聞く",
    forms: [
      { jp: "もう食べた？", romaji: "mou tabeta?", arti: "Udah makan?", note: "Bentuk た saja, partikel は hilang, tanya lewat intonasi." },
      { jp: "もう食べたの？", romaji: "mou tabeta no?", arti: "Sudah makan?", note: "の menambah rasa ingin tahu yang lembut, tetap bentuk biasa." },
      { jp: "もう食べましたか。", romaji: "mou tabemashita ka.", arti: "Apakah sudah makan?", note: "ました + か. Sopan dan aman untuk siapa pun." },
      { jp: "もう召し上がりましたか。", romaji: "mou meshiagarimashita ka.", arti: "Apakah Anda sudah makan?", note: "たべる diganti sonkeigo 召し上がる karena yang makan adalah orang yang dihormati." },
      { jp: "すでにお食事は済まされましたでしょうか。", romaji: "sude ni oshokuji wa sumasaremashita deshou ka.", arti: "Apakah Anda sudah selesai bersantap?", note: "もう jadi すでに, kata kerja jadi bentuk pasif hormat, ekor でしょうか." }
    ]
  },
  {
    id: "s-datang", intent: "Menyatakan akan datang besok", jpIntent: "あした行く",
    forms: [
      { jp: "あした行くわ。", romaji: "ashita iku wa.", arti: "Besok aku datang.", note: "Bentuk kamus, partikel に luruh, partikel akhir わ melembutkan." },
      { jp: "あした行くよ。", romaji: "ashita iku yo.", arti: "Besok aku datang, ya.", note: "よ memberi tahu hal yang pendengar belum tahu. Netral untuk semua gender." },
      { jp: "あした行きます。", romaji: "ashita ikimasu.", arti: "Besok saya datang.", note: "ます saja sudah cukup sopan untuk rekan kerja." },
      { jp: "あした伺います。", romaji: "ashita ukagaimasu.", arti: "Besok saya berkunjung.", note: "いく diganti kenjōgo 伺う karena yang datang adalah diri sendiri ke tempat orang yang dihormati." },
      { jp: "あした伺わせていただきます。", romaji: "ashita ukagawasete itadakimasu.", arti: "Besok saya mohon izin untuk berkunjung.", note: "Ditambah bentuk izin せていただく. Ini pola paling merendah untuk menyatakan rencana sendiri." }
    ]
  },
  {
    id: "s-tunggu", intent: "Meminta menunggu sebentar", jpIntent: "少し待ってもらう",
    forms: [
      { jp: "ちょっと待って。", romaji: "chotto matte.", arti: "Tunggu bentar.", note: "Hanya bentuk て. Paling pendek, hanya untuk orang sangat dekat." },
      { jp: "ちょっと待ってくれる？", romaji: "chotto matte kureru?", arti: "Bisa tunggu sebentar?", note: "てくれる membuat permintaan terasa seperti meminta, bukan menyuruh." },
      { jp: "少し待ってください。", romaji: "sukoshi matte kudasai.", arti: "Tolong tunggu sebentar.", note: "ちょっと jadi 少し yang lebih tertulis, permintaan jadi てください." },
      { jp: "少々お待ちください。", romaji: "shoushou omachi kudasai.", arti: "Mohon menunggu sebentar.", note: "Pola お + batang ます + ください. Ini bentuk standar layanan pelanggan." },
      { jp: "恐れ入りますが、少々お待ちいただけますでしょうか。", romaji: "osoreirimasu ga, shoushou omachi itadakemasu deshou ka.", arti: "Mohon maaf, apakah Anda berkenan menunggu sebentar?", note: "Pembuka maaf ditambah, ください jadi いただけますでしょうか." }
    ]
  },
  {
    id: "s-paham", intent: "Menyatakan sudah mengerti", jpIntent: "理解した",
    forms: [
      { jp: "わかった。", romaji: "wakatta.", arti: "Oke, ngerti.", note: "Bentuk た saja. Jangan pakai ini ke atasan." },
      { jp: "わかったよ。", romaji: "wakatta yo.", arti: "Aku ngerti, kok.", note: "よ menambah nada meyakinkan lawan bicara." },
      { jp: "わかりました。", romaji: "wakarimashita.", arti: "Baik, saya mengerti.", note: "ました. Aman untuk rekan kerja, tapi kurang untuk atasan tinggi." },
      { jp: "承知しました。", romaji: "shouchi shimashita.", arti: "Baik, saya menerima instruksinya.", note: "わかる diganti kenjōgo 承知する. Ini jawaban standar ke atasan." },
      { jp: "かしこまりました。", romaji: "kashikomarimashita.", arti: "Baik, akan saya laksanakan.", note: "Bentuk paling hormat. Dipakai ke pelanggan, bukan ke rekan sendiri." }
    ]
  },
  {
    id: "s-tahu", intent: "Menanyakan apakah对方 mengetahui", jpIntent: "知っているか聞く",
    forms: [
      { jp: "知ってる？", romaji: "shitteru?", arti: "Tau?", note: "ている jadi てる, tanya lewat intonasi. Sangat santai." },
      { jp: "知っているの？", romaji: "shitte iru no?", arti: "Kamu tahu?", note: "Kontraksi dibuka kembali, の menambah rasa penasaran." },
      { jp: "知っていますか。", romaji: "shitte imasu ka.", arti: "Apakah Anda tahu?", note: "ています + か. Sopan netral." },
      { jp: "ご存じですか。", romaji: "gozonji desu ka.", arti: "Apakah Anda mengetahui hal ini?", note: "知っている diganti sonkeigo ご存じ. Bentuk kata benda, jadi pakai です bukan ます." },
      { jp: "ご存じでしょうか。", romaji: "gozonji deshou ka.", arti: "Apakah kiranya Anda mengetahui hal ini?", note: "です jadi でしょうか. Melunakkan pertanyaan supaya tidak terasa menguji." }
    ]
  }
];

export interface RuleClass {
  id: string; cls: string; jp: string; color: string; trap: string;
  rows: { tense: string; polite: string; plain: string; formula: string; note: string }[];
}
export const REG_RULES: RuleClass[] = [
  {
    id: "noun", cls: "Kata benda", jp: "名詞", color: "var(--red)",
    trap: "Bentuk biasa kata benda wajib pakai だ. Menghilangkan です tanpa menambah だ membuat kalimat terasa menggantung.",
    rows: [
      { tense: "Sekarang · positif", polite: "がくせいです", plain: "がくせいだ", formula: "です → だ", note: "Bukan sekadar membuang です." },
      { tense: "Sekarang · negatif", polite: "がくせいじゃ ありません", plain: "がくせいじゃ ない", formula: "ありません → ない", note: "じゃ tetap, hanya ekornya berubah." },
      { tense: "Lampau · positif", polite: "がくせいでした", plain: "がくせいだった", formula: "でした → だった", note: "でした jadi だった, bukan だ." },
      { tense: "Lampau · negatif", polite: "がくせいじゃ ありませんでした", plain: "がくせいじゃ なかった", formula: "ありませんでした → なかった", note: "Seluruh ekor panjang memendek." },
      { tense: "Dugaan", polite: "がくせいでしょう", plain: "がくせいだろう", formula: "でしょう → だろう", note: "Intonasi turun untuk dugaan, naik untuk konfirmasi." }
    ]
  },
  {
    id: "i-adj", cls: "Kata sifat い", jp: "い形容詞", color: "var(--gold)",
    trap: "Kata sifat い tidak pernah memakai だ. Menulis おいしいだ adalah kesalahan paling sering terjadi di tingkat ini.",
    rows: [
      { tense: "Sekarang · positif", polite: "おいしいです", plain: "おいしい", formula: "buang です, tanpa だ", note: "です di sini hanya penambah kesopanan." },
      { tense: "Sekarang · negatif", polite: "おいしくないです", plain: "おいしくない", formula: "buang です", note: "い berubah くない sudah terjadi di kedua bentuk." },
      { tense: "Lampau · positif", polite: "おいしかったです", plain: "おいしかった", formula: "かったです → かった", note: "Kata sifat い punya konjugasi sendiri." },
      { tense: "Lampau · negatif", polite: "おいしくなかったです", plain: "おいしくなかった", formula: "buang です", note: "かった sudah menandai lampau." },
      { tense: "Sambungan", polite: "おいしくて", plain: "おいしくて", formula: "tidak berubah", note: "Bentuk て sama di semua tingkat kesopanan." }
    ]
  },
  {
    id: "na-adj", cls: "Kata sifat な", jp: "な形容詞", color: "var(--teal)",
    trap: "Kata sifat な berperilaku persis seperti kata benda. Jadi bentuk biasa positifnya wajib pakai だ.",
    rows: [
      { tense: "Sekarang · positif", polite: "しずかです", plain: "しずかだ", formula: "です → だ", note: "Sama seperti kata benda." },
      { tense: "Sekarang · negatif", polite: "しずかじゃ ありません", plain: "しずかじゃ ない", formula: "ありません → ない", note: "な tidak muncul di ujung kalimat." },
      { tense: "Lampau · positif", polite: "しずかでした", plain: "しずかだった", formula: "でした → だった", note: "な hanya muncul sebelum kata benda." },
      { tense: "Lampau · negatif", polite: "しずかじゃ ありませんでした", plain: "しずかじゃ なかった", formula: "ありませんでした → なかった", note: "Pola identik dengan kata benda." },
      { tense: "Sebelum kata benda", polite: "しずかな へや", plain: "しずかな へや", formula: "tidak berubah", note: "な di posisi ini bukan penanda kesopanan." }
    ]
  },
  {
    id: "verb", cls: "Kata kerja", jp: "動詞", color: "var(--blue)",
    trap: "Kata kerja tidak pernah memakai だ. Bentuk biasa diambil dari bentuk kamus, た, ない, atau なかった.",
    rows: [
      { tense: "Sekarang / akan", polite: "たべます", plain: "たべる", formula: "ます → bentuk kamus", note: "Grup 2 buang る lalu tambah る kembali, praktis kembali ke asal." },
      { tense: "Negatif", polite: "たべません", plain: "たべない", formula: "ません → ない", note: "Grup 1 mengubah akhiran -u jadi -a dulu." },
      { tense: "Lampau", polite: "たべました", plain: "たべた", formula: "ました → た", note: "Bentuk た juga dipakai untuk menyusun klausa." },
      { tense: "Lampau negatif", polite: "たべませんでした", plain: "たべなかった", formula: "ませんでした → なかった", note: "ない berubah なかった seperti kata sifat い." },
      { tense: "Sedang berlangsung", polite: "たべています", plain: "たべている", formula: "います → いる", note: "Di percakapan santai sering jadi たべてる." },
      { tense: "Keinginan", polite: "たべたいです", plain: "たべたい", formula: "buang です", note: "たい berkonjugasi seperti kata sifat い." },
      { tense: "Ajakan", polite: "たべましょう", plain: "たべよう", formula: "ましょう → bentuk意向", note: "Grup 1 mengubah -u jadi -ou." },
      { tense: "Permintaan", polite: "たべてください", plain: "たべて", formula: "ください dibuang", note: "Bentuk て saja sudah jadi perintah lembut." }
    ]
  }
];

export interface KeigoRow { dict: string; kana: string; arti: string; teinei: string; sonkei: string; kenjou: string }
export const KEIGO_ROWS: KeigoRow[] = [
  { dict: "する", kana: "する", arti: "melakukan", teinei: "します", sonkei: "なさいます", kenjou: "いたします" },
  { dict: "来る", kana: "くる", arti: "datang", teinei: "きます", sonkei: "いらっしゃいます", kenjou: "まいります" },
  { dict: "行く", kana: "いく", arti: "pergi", teinei: "いきます", sonkei: "いらっしゃいます", kenjou: "まいります" },
  { dict: "いる", kana: "いる", arti: "ada / berada", teinei: "います", sonkei: "いらっしゃいます", kenjou: "おります" },
  { dict: "見る", kana: "みる", arti: "melihat", teinei: "みます", sonkei: "ご覧になります", kenjou: "拝見します" },
  { dict: "言う", kana: "いう", arti: "berkata", teinei: "いいます", sonkei: "おっしゃいます", kenjou: "もうします" },
  { dict: "食べる", kana: "たべる", arti: "makan", teinei: "たべます", sonkei: "召し上がります", kenjou: "いただきます" },
  { dict: "飲む", kana: "のむ", arti: "minum", teinei: "のみます", sonkei: "召し上がります", kenjou: "いただきます" },
  { dict: "知る", kana: "しる", arti: "mengetahui", teinei: "しっています", sonkei: "ご存じです", kenjou: "存じております" },
  { dict: "あげる", kana: "あげる", arti: "memberi", teinei: "あげます", sonkei: "くださいます", kenjou: "差し上げます" },
  { dict: "もらう", kana: "もらう", arti: "menerima", teinei: "もらいます", sonkei: "お受け取りになります", kenjou: "いただきます" },
  { dict: "会う", kana: "あう", arti: "bertemu", teinei: "あいます", sonkei: "お会いになります", kenjou: "お目にかかります" },
  { dict: "聞く", kana: "きく", arti: "bertanya / mendengar", teinei: "ききます", sonkei: "お聞きになります", kenjou: "うかがいます" },
  { dict: "読む", kana: "よむ", arti: "membaca", teinei: "よみます", sonkei: "お読みになります", kenjou: "拝読します" },
  { dict: "待つ", kana: "まつ", arti: "menunggu", teinei: "まちます", sonkei: "お待ちください", kenjou: "お待ちしております" },
  { dict: "思う", kana: "おもう", arti: "berpikir", teinei: "おもいます", sonkei: "お思いになります", kenjou: "存じます" }
];
export const KEIGO_TIERS = [
  { id: "teinei", name: "丁寧語 · Teineigo", color: "var(--teal)", rule: "Menambah です dan ます. Tidak mengubah kata kerjanya. Ini tingkat sopan dasar yang sudah lu pakai sejak Fase 1.", who: "Siapa pun yang belum dekat." },
  { id: "sonkei", name: "尊敬語 · Sonkeigo", color: "var(--blue)", rule: "Meninggikan tindakan orang lain. Kata kerjanya diganti total, atau dibungkus pola お + batang ます + になります.", who: "Tindakan atasan, pelanggan, guru — bukan tindakan lu sendiri." },
  { id: "kenjou", name: "謙譲語 · Kenjōgo", color: "var(--gold)", rule: "Merendahkan tindakan sendiri supaya pihak lain terangkat. Kata kerja diganti bentuk khusus.", who: "Tindakan lu sendiri saat berbicara dengan pihak yang dihormati." }
];

export interface Contraction { full: string; short: string; romaji: string; arti: string; note: string }
export const CONTRACTIONS: Contraction[] = [
  { full: "てしまう", short: "ちゃう", romaji: "te shimau → chau", arti: "habis / tidak sengaja", note: "Paling sering di percakapan. Menandai selesai atau penyesalan." },
  { full: "でしまう", short: "じゃう", romaji: "de shimau → jau", arti: "habis / tidak sengaja", note: "Versi dakuten setelah んで dan いで." },
  { full: "ておく", short: "とく", romaji: "te oku → toku", arti: "lakukan dulu sebagai persiapan", note: "Sangat sering di instruksi kerja santai." },
  { full: "でおく", short: "どく", romaji: "de oku → doku", arti: "lakukan dulu", note: "Versi dakuten." },
  { full: "ている", short: "てる", romaji: "te iru → teru", arti: "sedang / keadaan", note: "Kontraksi paling umum setelah ちゃう." },
  { full: "ていく", short: "てく", romaji: "te iku → teku", arti: "mulai / berlanjut", note: "Menandai arah perubahan." },
  { full: "では", short: "じゃ", romaji: "dewa → ja", arti: "kalau begitu / bukan", note: "Sudah jadi standar bahkan di tulisan semi-formal." },
  { full: "のだ", short: "んだ", romaji: "no da → n da", arti: "penjelas / penegas", note: "Memberi nada menjelaskan, bukan sekadar menyatakan." },
  { full: "なければ", short: "なきゃ", romaji: "nakereba → nakya", arti: "harus", note: "Biasanya dilanjutkanならない yang juga sering luruh." },
  { full: "なくては", short: "なくちゃ", romaji: "nakute wa → nakucha", arti: "harus", note: "Sama maknanya dengan なきゃ." },
  { full: "という", short: "って", romaji: "to iu → tte", arti: "yang disebut / katanya", note: "Dipakai untuk mengutip dan mendefinisikan." },
  { full: "ては", short: "ちゃ", romaji: "te wa → cha", arti: "kalau melakukan", note: "Sering muncul di larangan seperti てはいけない → ちゃいけない." }
];

export interface Situation { who: string; jp: string; level: string; why: string; sample: string }
export const SITUATIONS: Situation[] = [
  { who: "Sahabat lama, teman kampus", jp: "親友", level: "tame", why: "Tidak ada jarak jabatan dan sudah saling tahu batas.", sample: "それ、ちょうだい。" },
  { who: "Keluarga di rumah", jp: "家族", level: "tame", why: "Keakraban penuh. Memakai です di rumah terasa aneh dan menjauh.", sample: "ごはん、できた？" },
  { who: "Rekan seumuran yang sudah dekat", jp: "同僚", level: "casual", why: "Setara dan cair, tapi kalimat masih ditata rapi.", sample: "それ、送ってくれる？" },
  { who: "Rekan kerja baru atau beda divisi", jp: "新入社員", level: "teinei", why: "Belum tahu batas kenyamanan orangnya. Default aman.", sample: "それを送ってください。" },
  { who: "Pelayan toko dan kasir", jp: "店員", level: "teinei", why: "Lu pelanggan, tapi tetap memakai bentuk sopan. Ini norma di Jepang.", sample: "これをお願いします。" },
  { who: "Tetangga yang baru dikenal", jp: "隣人", level: "teinei", why: "Hubungan bertetangga dijaga jaraknya supaya nyaman jangka panjang.", sample: "はじめまして、よろしくお願いします。" },
  { who: "Atasan langsung", jp: "上司", level: "keigo", why: "Ada jarak jabatan. 承知しました menggantikan わかりました.", sample: "承知しました。あした伺います。" },
  { who: "Guru atau pembimbing", jp: "先生", level: "keigo", why: "Posisi mengajar dihormati secara khusus di budaya Jepang.", sample: "先生、ご存じでしょうか。" },
  { who: "Kepala divisi atau direktur", jp: "部長", level: "keigo", why: "Jarak jabatan lebih besar, laporan harus pakai kenjōgo.", sample: "ただいま拝見しております。" },
  { who: "Pelanggan atau klien", jp: "お客様", level: "saikou", why: "Lu mewakili perusahaan. Pihak luar selalu di posisi tertinggi.", sample: "かしこまりました。少々お待ちいただけますでしょうか。" },
  { who: "Pewawancara kerja", jp: "面接官", level: "saikou", why: "Seluruh wawancara dinilai dari kesopanan, bukan hanya isi jawaban.", sample: "本日はよろしくお願いいたします。" },
  { who: "Grup chat kerja", jp: "社内チャット", level: "teinei", why: "Tertulis dan dibaca banyak orang. Hindari singkatan walau hubungan dekat.", sample: "資料を送りました。ご確認をお願いします。" }
];

export const REQUEST_LADDER = [
  { form: "たべて", romaji: "tabete", level: "tame", note: "Bentuk て saja. Hanya untuk orang sangat dekat." },
  { form: "たべてくれる？", romaji: "tabete kureru?", level: "casual", note: "Meminta, bukan menyuruh. Nada bertanya." },
  { form: "たべてください", romaji: "tabete kudasai", level: "teinei", note: "Standar sopan. Aman untuk hampir semua situasi." },
  { form: "お食べください", romaji: "otabe kudasai", level: "keigo", note: "Pola お + batang ます + ください. Mulai terasa layanan." },
  { form: "召し上がってください", romaji: "meshiagatte kudasai", level: "keigo", note: "Sonkeigo penuh untuk tindakan orang lain." },
  { form: "召し上がっていただけますか", romaji: "meshiagatte itadakemasu ka", level: "saikou", note: "Memberi ruang menolak. Ini yang dipakai ke pelanggan." },
  { form: "召し上がっていただけますでしょうか", romaji: "meshiagatte itadakemasu deshou ka", level: "saikou", note: "Tingkat tertinggi. Tambahkan 恐れ入りますが di depan bila perlu." }
];
export const END_PARTICLES = [
  { level: "tame", items: ["な", "なあ", "わ", "ぞ", "ぜ", "じゃん", "っけ", "さ"], note: "Menandai keakraban dan emosi. ぞ dan ぜ terdengar maskulin dan tegas, わ terdengar lembut." },
  { level: "casual", items: ["ね", "よ", "よね", "かな", "の"], note: "Tetap akrab tapi tidak kasar. の untuk bertanya dengan rasa ingin tahu." },
  { level: "teinei", items: ["ね", "よ", "か", "でしょうか"], note: "か untuk bertanya, ね untuk mencari setuju, よ untuk memberi tahu." },
  { level: "keigo", items: ["でしょうか", "ございます", "ください"], note: "でしょうか melunakkan pertanyaan supaya tidak terasa menguji." },
  { level: "saikou", items: ["でしょうか", "でございます", "恐れ入りますが", "申し訳ございませんが"], note: "Pembuka maaf di depan kalimat adalah ciri khas tingkat ini." }
];
export const REG_MISTAKES = [
  "Mencampur です dengan bentuk biasa dalam satu kalimat, misalnya おいしいですだ. Pilih satu tingkat saja.",
  "Menambah だ setelah kata sifat い atau kata kerja. Keduanya tidak pernah memakai だ.",
  "Memakai わかった atau 了解 ke atasan. Ganti dengan 承知しました.",
  "Memakai かしこまりました ke rekan sendiri. Terdengar seperti bercanda atau berlebihan.",
  "Memakai sonkeigo untuk tindakan sendiri, misalnya Saya いらっしゃいます. Sonkeigo hanya untuk orang lain.",
  "Memakai kenjōgo untuk tindakan atasan, misalnya 社長が申しました. Kenjōgo hanya untuk diri sendiri.",
  "Menumpuk dua bentuk hormat sekaligus, seperti お読みになられる. Ini disebut 二重敬語 dan dianggap salah.",
  "Memakai kontraksi ちゃう atau とく di email kerja. Singkatan hanya untuk lisan santai.",
  "Menghilangkan partikel di tulisan kerja. Peluruhan partikel hanya wajar di percakapan akrab.",
  "Menganggap semakin panjang semakin sopan. Kalimat pelanggan yang bertumpuk justru terasa kaku dan sulit dipahami."
];

export interface RegDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const REG_DRILLS: RegDrill[] = [
  { id: "r01", prompt: "がくせいです → bentuk biasa", answer: "がくせいだ", kana: "がくせいだ", arti: "seorang pelajar", hint: "Kata benda wajib pakai だ, bukan cuma buang です." },
  { id: "r02", prompt: "おいしいです → bentuk biasa", answer: "おいしい", kana: "おいしい", arti: "enak", hint: "Kata sifat い tidak pernah memakai だ." },
  { id: "r03", prompt: "しずかです → bentuk biasa", answer: "しずかだ", kana: "しずかだ", arti: "tenang", hint: "Kata sifat な berperilaku seperti kata benda." },
  { id: "r04", prompt: "たべます → bentuk biasa", answer: "たべる", kana: "たべる", arti: "makan", hint: "Kata kerja kembali ke bentuk kamus." },
  { id: "r05", prompt: "がくせいでした → bentuk biasa", answer: "がくせいだった", kana: "がくせいだった", arti: "dulu pelajar", hint: "でした jadi だった." },
  { id: "r06", prompt: "おいしかったです → bentuk biasa", answer: "おいしかった", kana: "おいしかった", arti: "tadi enak", hint: "かったです jadi かった." },
  { id: "r07", prompt: "たべません → bentuk biasa", answer: "たべない", kana: "たべない", arti: "tidak makan", hint: "ません jadi ない." },
  { id: "r08", prompt: "たべました → bentuk biasa", answer: "たべた", kana: "たべた", arti: "sudah makan", hint: "ました jadi た." },
  { id: "r09", prompt: "たべませんでした → bentuk biasa", answer: "たべなかった", kana: "たべなかった", arti: "tadi tidak makan", hint: "ませんでした jadi なかった." },
  { id: "r10", prompt: "たべています → bentuk biasa", answer: "たべている", kana: "たべている", arti: "sedang makan", hint: "います jadi いる." },
  { id: "r11", prompt: "たべたいです → bentuk biasa", answer: "たべたい", kana: "たべたい", arti: "ingin makan", hint: "たい berkonjugasi seperti kata sifat い, cukup buang です." },
  { id: "r12", prompt: "たべましょう → bentuk biasa", answer: "たべよう", kana: "たべよう", arti: "ayo makan", hint: "ましょう jadi bentuk意向." },
  { id: "r13", prompt: "てしまう → singkatan santai", answer: "ちゃう", kana: "ちゃう", arti: "habis / tidak sengaja", hint: "Kontraksi paling sering di percakapan." },
  { id: "r14", prompt: "ておく → singkatan santai", answer: "とく", kana: "とく", arti: "lakukan dulu", hint: "Sering muncul di instruksi kerja santai." },
  { id: "r15", prompt: "ている → singkatan santai", answer: "てる", kana: "てる", arti: "sedang", hint: "い luruh." },
  { id: "r16", prompt: "なければ → singkatan santai", answer: "なきゃ", kana: "なきゃ", arti: "harus", hint: "Biasanya dilanjutkan ならない yang juga luruh." },
  { id: "r17", prompt: "という → singkatan santai", answer: "って", kana: "って", arti: "yang disebut / katanya", hint: "Dipakai untuk mengutip." },
  { id: "r18", prompt: "見る → sonkeigo", answer: "ご覧になります", kana: "ごらんになります", arti: "melihat (orang yang dihormati)", hint: "Sonkeigo hanya untuk tindakan orang lain." },
  { id: "r19", prompt: "見る → kenjōgo", answer: "拝見します", kana: "はいけんします", arti: "melihat (diri sendiri, merendah)", hint: "Kenjōgo hanya untuk tindakan sendiri." },
  { id: "r20", prompt: "言う → sonkeigo", answer: "おっしゃいます", kana: "おっしゃいます", arti: "berkata (orang yang dihormati)", hint: "Bentuk khusus, bukan pola お + ます." },
  { id: "r21", prompt: "言う → kenjōgo", answer: "もうします", kana: "もうします", arti: "berkata (diri sendiri)", hint: "Dipakai saat memperkenalkan diri ke pelanggan." },
  { id: "r22", prompt: "行く → kenjōgo", answer: "まいります", kana: "まいります", arti: "pergi / datang (diri sendiri)", hint: "Juga dipakai untuk 来る." },
  { id: "r23", prompt: "食べる → sonkeigo", answer: "召し上がります", kana: "めしあがります", arti: "makan (orang yang dihormati)", hint: "Dipakai juga untuk 飲む." },
  { id: "r24", prompt: "わかる → ke atasan", answer: "承知しました", kana: "しょうちしました", arti: "baik, saya menerima instruksinya", hint: "わかった dan 了解 tidak pantas ke atasan." },
  { id: "r25", prompt: "わかる → ke pelanggan", answer: "かしこまりました", kana: "かしこまりました", arti: "baik, akan saya laksanakan", hint: "Tingkat tertinggi, jangan dipakai ke rekan sendiri." },
  { id: "r26", prompt: "知っている → sonkeigo", answer: "ご存じです", kana: "ごぞんじです", arti: "mengetahui (orang yang dihormati)", hint: "Bentuk kata benda, jadi pakai です bukan ます." },
  { id: "r27", prompt: "待つ → pola layanan", answer: "お待ちください", kana: "おまちください", arti: "mohon menunggu", hint: "Pola お + batang ます + ください." },
  { id: "r28", prompt: "Tingkat untuk pelanggan dan pewawancara", answer: "最敬礼", kana: "さいけいれい", arti: "tingkat paling hormat", hint: "Ciri: pembuka maaf dan ekor いただけますでしょうか." },
  { id: "r29", prompt: "Tingkat default kalau lu ragu", answer: "丁寧体", kana: "ていねいたい", arti: "sopan netral", hint: "です dan ます. Paling aman untuk siapa pun." },
  { id: "r30", prompt: "Tingkat untuk sahabat dan keluarga", answer: "タメ口", kana: "ためぐち", arti: "sangat santai", hint: "Bentuk biasa, partikel luruh, banyak kontraksi." }
];