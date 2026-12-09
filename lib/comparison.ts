export interface CompExample { id: string; jp: string; romaji: string; arti: string; note?: string }
export interface CompPattern { id: string; mark: string; name: string; meaning: string; build: string; when: string; avoid: string; examples: CompExample[] }
const e = (id: string, jp: string, romaji: string, arti: string, note?: string): CompExample => ({ id, jp, romaji, arti, note });
export const COMP_PATTERNS: CompPattern[] = [
  {
    id: "cmp-yori", mark: "より", name: "Tolok banding", meaning: "Menandai pihak yang jadi pembanding — 'daripada'.",
    build: "A は B より + sifat", when: "Saat lu membandingkan dua hal dan menyebut yang dikalahkan.",
    avoid: "Yang ditempeli より adalah pembanding, bukan yang dinilai. Jangan dibalik.",
    examples: [
      e("cy1", "にほんごは えいごより むずかしいです。", "nihongo wa eigo yori muzukashii desu.", "Bahasa Jepang lebih sulit daripada bahasa Inggris.", "えいご jadi tolok banding."),
      e("cy2", "きょうは きのうより あついです。", "kyou wa kinou yori atsui desu.", "Hari ini lebih panas daripada kemarin.", "きのう jadi pembanding.")
    ]
  },
  {
    id: "cmp-nohou", mark: "のほうが", name: "Yang lebih", meaning: "Menandai pihak yang unggul — 'lebih'.",
    build: "A より B のほうが + sifat", when: "Saat lu mau menonjolkan yang menang perbandingan.",
    avoid: "のほうが menempel pada yang unggul, bukan yang kalah.",
    examples: [
      e("cn1", "バスより ちかてつのほうが はやいです。", "basu yori chikatetsu no hou ga hayai desu.", "Kereta bawah tanah lebih cepat daripada bus.", "ちかてつ yang unggul."),
      e("cn2", "コーヒーより おちゃのほうが すきです。", "koohii yori ocha no hou ga suki desu.", "Saya lebih suka teh daripada kopi.", "Pola yang sama untuk kesukaan.")
    ]
  },
  {
    id: "cmp-ichiban", mark: "いちばん", name: "Paling", meaning: "Menandai yang paling di antara semuanya.",
    build: "範囲 で B が いちばん + sifat", when: "Saat membandingkan tiga hal atau lebih dan menyebut juara.",
    avoid: "いちばん untuk satu juara. Untuk dua hal, pakai のほうが.",
    examples: [
      e("ci1", "このクラスで たなかさんが いちばん せが たかいです。", "kono kurasu de tanaka-san ga ichiban se ga takai desu.", "Di kelas ini Tanaka paling tinggi.", "で menandai ruang lingkup."),
      e("ci2", "いちばん 好きな食べものは なんですか。", "ichiban suki na tabemono wa nan desu ka.", "Makanan yang paling kamu suka apa?", "いちばん sebelum sifat.")
    ]
  },
  {
    id: "cmp-hodo", mark: "ほど", name: "Sampai tingkat", meaning: "Menyatakan kadar yang ekstrem — 'sampai/se-'.",
    build: "A は B ほど + sifat/verb", when: "Saat lu menggambarkan kadar dengan perbandingan yang ekstrem.",
    avoid: "ほど afirmatif menyatakan kadar, bukan 'tidak se-'. Itu versi negatif.",
    examples: [
      e("ch1", "きのうは しぬほど つかれました。", "kinou wa shinu hodo tsukaremashita.", "Kemarin capeknya sampai mau mati.", "しぬ jadi kadar ekstrem."),
      e("ch2", "なみだが でるほど うれしかったです。", "namida ga deru hodo ureshikatta desu.", "Senangnya sampai keluar air mata.", "ほど setelah verb bentuk kamus.")
    ]
  },
  {
    id: "cmp-hodonai", mark: "ほど…ない", name: "Tidak se-", meaning: "Menyangkal kadar yang disangka — 'tidak se-'.",
    build: "A は B ほど + negatif", when: "Saat kenyataan di bawah dugaan atau pembanding.",
    avoid: "Wajib ditutup negatif. ほど afirmatif maknanya beda total.",
    examples: [
      e("cd1", "にほんごは おもうほど むずかしくないです。", "nihongo wa omou hodo muzukashikunai desu.", "Bahasa Jepang tidak sesulit yang saya kira.", "おもう jadi dugaan."),
      e("cd2", "きょうは きのうほど あつくないです。", "kyou wa kinou hodo atsukunai desu.", "Hari ini tidak sepanas kemarin.", "きのう jadi pembanding.")
    ]
  },
  {
    id: "cmp-kurai", mark: "くらい / ぐらい", name: "Sekitar", meaning: "Menyatakan perkiraan jumlah atau kadar ringan — 'kira-kira'.",
    build: "jumlah / kadar + くらい", when: "Saat angka atau kadar tidak persis, atau terasa ringan.",
    avoid: "くらい untuk perkiraan. Untuk kadar ekstrem, pakai ほど.",
    examples: [
      e("ck1", "えきまで あるいて じゅっぷんくらいです。", "eki made aruite juppun kurai desu.", "Sampai stasiun jalan kaki sekitar sepuluh menit.", "Perkiraan durasi."),
      e("ck2", "それくらい だれでも できます。", "sore kurai dare demo dekimasu.", "Sekadar itu semua orang juga bisa.", "Kadar ringan, terasa remeh.")
    ]
  },
  {
    id: "cmp-dono", mark: "どのくらい", name: "Seberapa", meaning: "Menanyakan kadar, durasi, atau jumlah.",
    build: "どのくらい + sifat/verb", when: "Saat lu bertanya 'seberapa' atau 'berapa lama'.",
    avoid: "どのくらい menanyakan kadar, bukan pilihan. Untuk pilihan pakai どちら.",
    examples: [
      e("co1", "にほんに どのくらい いますか。", "nihon ni dono kurai imasu ka.", "Sudah berapa lama di Jepang?", "Menanyakan durasi."),
      e("co2", "このかばんは どのくらい しますか。", "kono kaban wa dono kurai shimasu ka.", "Tas ini harganya berapa?", "どのくらい する untuk harga.")
    ]
  }
];
export interface CompDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const COMP_DRILLS: CompDrill[] = [
  { id: "cm01", prompt: "にほんごは えいご＿＿ むずかしいです。· daripada", answer: "より", kana: "より", arti: "daripada", hint: "えいご jadi tolok banding." },
  { id: "cm02", prompt: "バスより ちかてつ＿＿＿＿ はやいです。· yang lebih", answer: "のほうが", kana: "のほうが", arti: "lebih", hint: "ちかてつ yang unggul." },
  { id: "cm03", prompt: "このクラスで たなかさんが ＿＿＿＿ せが たかいです。· paling", answer: "いちばん", kana: "いちばん", arti: "paling", hint: "Juara di antara banyak." },
  { id: "cm04", prompt: "きのうは しぬ＿＿ つかれました。· sampai tingkat", answer: "ほど", kana: "ほど", arti: "sampai", hint: "Kadar ekstrem, afirmatif." },
  { id: "cm05", prompt: "にほんごは おもうほど ＿＿＿＿＿。· tidak sesulit", answer: "むずかしくない", kana: "むずかしくない", arti: "tidak sulit", hint: "ほど…ない wajib negatif." },
  { id: "cm06", prompt: "えきまで あるいて じゅっぷん＿＿です。· sekitar", answer: "くらい", kana: "くらい", arti: "sekitar", hint: "Perkiraan durasi." },
  { id: "cm07", prompt: "にほんに ＿＿＿＿ いますか。· berapa lama", answer: "どのくらい", kana: "どのくらい", arti: "berapa lama", hint: "Menanyakan durasi." },
  { id: "cm08", prompt: "きょうは きのう＿＿ あつくないです。· tidak sepanas", answer: "ほど", kana: "ほど", arti: "se-", hint: "ほど + negatif = tidak se-." },
  { id: "cm09", prompt: "コーヒーより おちゃのほうが ＿＿です。· lebih suka", answer: "すき", kana: "すき", arti: "suka", hint: "のほうが untuk kesukaan." },
  { id: "cm10", prompt: "それ＿＿ だれでも できます。· sekadar", answer: "くらい", kana: "くらい", arti: "sekadar", hint: "Kadar ringan." },
  { id: "cm11", prompt: "Tolok banding 'daripada' ditandai…", answer: "より", kana: "より", arti: "daripada", hint: "Yang ditempeli adalah pembanding." },
  { id: "cm12", prompt: "Pihak yang unggul ditandai…", answer: "のほうが", kana: "のほうが", arti: "lebih", hint: "Aより Bのほうが." },
  { id: "cm13", prompt: "Juara di antara tiga hal atau lebih…", answer: "いちばん", kana: "いちばん", arti: "paling", hint: "Untuk dua hal pakai のほうが." },
  { id: "cm14", prompt: "Kadar ekstrem afirmatif memakai…", answer: "ほど", kana: "ほど", arti: "sampai", hint: "しぬほど = sampai mau mati." },
  { id: "cm15", prompt: "ほど yang berarti 'tidak se-' wajib ditutup…", answer: "negatif", kana: "ひてい", arti: "negatif", hint: "ほど…ない." },
  { id: "cm16", prompt: "Perkiraan jumlah ringan memakai…", answer: "くらい", kana: "くらい", arti: "sekitar", hint: "Bisa juga ぐらい." },
  { id: "cm17", prompt: "Menanyakan 'seberapa' memakai…", answer: "どのくらい", kana: "どのくらい", arti: "seberapa", hint: "Bukan どちら (pilihan)." },
  { id: "cm18", prompt: "このかばんは どのくらい ＿＿か。· harga", answer: "します", kana: "します", arti: "berharga", hint: "どのくらい する untuk harga." },
  { id: "cm19", prompt: "なみだが でる＿＿ うれしかった。· sampai", answer: "ほど", kana: "ほど", arti: "sampai", hint: "ほど setelah verb kamus." },
  { id: "cm20", prompt: "きょうは きのうより あつい。Artinya hari ini…", answer: "lebih panas", kana: "より あつい", arti: "lebih panas", hint: "きのう pembanding, きょう dinilai." }
];