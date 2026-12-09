export type PatForm = "te" | "ta" | "nai";
export interface PatExample { id: string; jp: string; romaji: string; arti: string; note?: string; reply?: { jp: string; romaji: string; arti: string } }
export interface VerbPattern {
  id: string; form: PatForm; suffix: string; name: string; meaning: string;
  build: string; when: string; avoid: string; polite: string; casual: string;
  examples: PatExample[];
}
export interface PatMeta {
  id: PatForm; kanji: string; kana: string; label: string; jp: string; color: string;
  intro: string; base: string; baseNote: string; sub: string;
}
export const PAT_META: PatMeta[] = [
  {
    id: "te", kanji: "接", kana: "て", label: "Pola Bentuk て", jp: "て形の文型", color: "var(--teal)", sub: "2.20",
    intro: "Bentuk て adalah bentuk penyambung. Dia tidak bisa berdiri sendiri sebagai kalimat selesai — tugasnya menyambungkan satu tindakan ke tindakan lain, atau ke ekor yang mengubah makna. Karena itu bentuk て jadi bentuk paling produktif di bahasa Jepang: delapan pola di bawah ini semuanya berangkat dari satu bentuk yang sama.",
    base: "Cara membentuk て ada di sub-bab 2.16",
    baseNote: "う・つ・る jadi って · む・ぶ・ぬ jadi んで · く jadi いて · ぐ jadi いで · す jadi して · grup 2 ganti る dengan て · する jadi して · くる jadi きて. Pengecualian: いく jadi いって."
  },
  {
    id: "ta", kanji: "経", kana: "た", label: "Pola Bentuk た", jp: "た形の文型", color: "var(--gold)", sub: "2.21",
    intro: "Bentuk た sering dikira cuma penanda lampau. Sebenarnya fungsi keduanya lebih penting: bentuk た menandai tindakan yang sudah utuh, dan dari situ lahir pola pengalaman, saran, daftar kegiatan, dan rasa baru selesai. Lima pola di bawah ini tidak bisa dibuat dengan bentuk ました — semuanya butuh bentuk た.",
    base: "Cara membentuk た sama dengan て",
    baseNote: "Ganti て dengan た, dan で dengan だ. って jadi った · んで jadi んだ · いて jadi いた · いで jadi いだ · して jadi した · grup 2 ganti る dengan た · する jadi した · くる jadi きた. Pengecualian: いく jadi いった."
  },
  {
    id: "nai", kanji: "否", kana: "ない", label: "Pola Bentuk ない", jp: "ない形の文型", color: "var(--red)", sub: "2.22",
    intro: "Bentuk ない bukan cuma berarti tidak. Begitu masuk ke pola, maknanya berubah jadi tolong jangan, harus, tidak perlu, sebaiknya jangan, dan tanpa melakukan. Yang bikin bingung: pola harus justru memakai bentuk negatif. Itu bukan pengecualian acak — logikanya kalau tidak melakukan tidak bisa, berarti harus.",
    base: "Cara membentuk ない ada di sub-bab 2.16",
    baseNote: "Grup 1 ubah akhiran -u jadi -a lalu tambah ない. Akhiran う jadi わ, bukan あ. Grup 2 buang る lalu tambah ない. する jadi しない, くる jadi こない. Kata sifat い dan たい ikut pola yang sama."
  }
];
const e = (id: string, jp: string, romaji: string, arti: string, note?: string, reply?: { jp: string; romaji: string; arti: string }): PatExample => ({ id, jp, romaji, arti, note, reply });

export const PATTERNS: VerbPattern[] = [
  {
    id: "te-imasu", form: "te", suffix: "ています", name: "Sedang & keadaan", meaning: "Menyatakan aksi yang sedang berlangsung, atau keadaan yang menetap.",
    build: "bentuk て + います", when: "Untuk aksi yang sedang terjadi sekarang, atau hasil tindakan yang masih berlaku seperti tinggal, menikah, bekerja.",
    avoid: "Jangan pakai untuk aksi sesaat yang sudah selesai. 今、食べました berarti sudah makan, bukan sedang makan.",
    polite: "たべています", casual: "たべている → たべてる",
    examples: [
      e("ti1", "今、ご飯を食べています。", "ima, gohan o tabete imasu.", "Sekarang saya sedang makan.", "Aksi berlangsung saat ini."),
      e("ti2", "大阪に住んでいます。", "oosaka ni sunde imasu.", "Saya tinggal di Osaka.", "Keadaan menetap, bukan sedang tinggal. Ini pemakaian yang paling sering terlewat."),
      e("ti3", "田中さんはもう結婚しています。", "tanaka-san wa mou kekkon shite imasu.", "Tanaka sudah menikah.", "Hasil tindakan yang masih berlaku.", { jp: "そうですか。いつですか。", romaji: "sou desu ka. itsu desu ka.", arti: "Oh begitu. Kapan?" })
    ]
  },
  {
    id: "te-kudasai", form: "te", suffix: "てください", name: "Meminta sopan", meaning: "Meminta orang lain melakukan sesuatu dengan sopan.",
    build: "bentuk て + ください", when: "Instruksi kerja sehari-hari dan permintaan standar ke orang yang belum dekat.",
    avoid: "ください masih terasa memerintah. Ke pelanggan ganti dengan いただけますか.",
    polite: "たべてください", casual: "たべて",
    examples: [
      e("tk1", "ここに名前を書いてください。", "koko ni namae o kaite kudasai.", "Tolong tulis nama di sini.", "Instruksi standar di formulir."),
      e("tk2", "少し待ってください。", "sukoshi matte kudasai.", "Tolong tunggu sebentar.", "Versi lebih hormat: 少々お待ちください."),
      e("tk3", "もう一度言ってください。", "mou ichido itte kudasai.", "Tolong katakan sekali lagi.", "Meminta pengulangan tanpa terdengar menyalahkan.", { jp: "はい、ゆっくり言いますね。", romaji: "hai, yukkuri iimasu ne.", arti: "Ya, saya ucapkan pelan-pelan." })
    ]
  },
  {
    id: "te-kara", form: "te", suffix: "てから", name: "Setelah melakukan", meaning: "Menegaskan urutan: A selesai dulu, baru B.",
    build: "bentuk て + から", when: "Saat urutan itu penting dan dilakukan dengan sadar. Cocok untuk instruksi kerja.",
    avoid: "Kalau urutan tidak ditekankan, たあとで terasa lebih netral. Jangan pakai てから untuk dua aksi bersamaan.",
    polite: "たべてから", casual: "たべてから",
    examples: [
      e("tka1", "手を洗ってから、食べます。", "te o aratte kara, tabemasu.", "Setelah cuci tangan, saya makan.", "Urutan sadar dan wajib."),
      e("tka2", "日本に来てから、一年になります。", "nihon ni kite kara, ichinen ni narimasu.", "Sudah setahun sejak datang ke Jepang.", "てから juga menandai titik awal rentang waktu."),
      e("tka3", "仕事が終わってから、電話します。", "shigoto ga owatte kara, denwa shimasu.", "Setelah kerja selesai, saya telepon.", "Sangat sering dipakai di janji kerja.")
    ]
  },
  {
    id: "te-moii", form: "te", suffix: "てもいいです", name: "Boleh", meaning: "Memberi izin, atau meminta izin dengan bentuk pertanyaan.",
    build: "bentuk て + もいいです", when: "Meminta izin (てもいいですか) atau mengizinkan orang lain (てもいいですよ).",
    avoid: "Jangan pakai bentuk pernyataan saat lu yang meminta. てもいい tanpa か terdengar seperti lu yang memberi izin.",
    polite: "たべてもいいです", casual: "たべてもいい",
    examples: [
      e("tm1", "ここに座ってもいいですか。", "koko ni suwatte mo ii desu ka.", "Boleh saya duduk di sini?", "か di ujung mengubahnya jadi permintaan izin.", { jp: "はい、どうぞ。", romaji: "hai, douzo.", arti: "Ya, silakan." }),
      e("tm2", "ここで写真を撮ってもいいです。", "koko de shashin o totte mo ii desu.", "Di sini boleh mengambil foto.", "Bentuk pernyataan = memberi izin."),
      e("tm3", "明日、休んでもいいですか。", "ashita, yasunde mo ii desu ka.", "Besok boleh saya libur?", "Meminta izin ke atasan. Versi lebih hormat: お休みをいただいてもよろしいでしょうか.")
    ]
  },
  {
    id: "te-waikenai", form: "te", suffix: "てはいけません", name: "Tidak boleh", meaning: "Menyatakan larangan atau aturan yang berlaku.",
    build: "bentuk て + はいけません", when: "Menjelaskan aturan tempat, regulasi kerja, atau larangan umum.",
    avoid: "Ini menyatakan aturan, bukan permintaan personal. Untuk meminta orang tidak melakukan, pakai ないでください.",
    polite: "たべてはいけません", casual: "たべちゃだめ",
    examples: [
      e("tw1", "ここで写真を撮ってはいけません。", "koko de shashin o totte wa ikemasen.", "Tidak boleh mengambil foto di sini.", "Aturan tempat. Sering tertulis di rambu."),
      e("tw2", "仕事中に寝てはいけません。", "shigotochuu ni nete wa ikemasen.", "Tidak boleh tidur saat kerja.", "Regulasi kerja."),
      e("tw3", "ここに入ってはいけません。", "koko ni haitte wa ikemasen.", "Tidak boleh masuk ke sini.", "はいけません bisa disingkat jadi ちゃいけません di lisan santai.")
    ]
  },
  {
    id: "te-miru", form: "te", suffix: "てみます", name: "Mencoba", meaning: "Mencoba melakukan, biasanya untuk pertama kali atau sebagai percobaan.",
    build: "bentuk て + みます", when: "Saat lu ingin menyatakan niat mencoba, bukan janji berhasil.",
    avoid: "Jangan pakai untuk tindakan yang sudah pasti lu kuasai. てみます menyiratkan belum tahu hasilnya.",
    polite: "たべてみます", casual: "たべてみる",
    examples: [
      e("tmi1", "納豆を食べてみます。", "nattou o tabete mimasu.", "Saya coba makan nattō.", "Percobaan pertama."),
      e("tmi2", "自分でやってみます。", "jibun de yatte mimasu.", "Saya coba kerjakan sendiri.", "Menyatakan niat tanpa menjanjikan hasil. Bagus di tempat kerja."),
      e("tmi3", "先生に聞いてみます。", "sensei ni kiite mimasu.", "Saya coba tanya ke guru.", "Sangat sering dipakai saat belum tahu jawabannya.", { jp: "いいですね。やってみましょう。", romaji: "ii desu ne. yatte mimashou.", arti: "Bagus. Ayo dicoba." })
    ]
  },
  {
    id: "te-shimau", form: "te", suffix: "てしまいます", name: "Tuntas & menyesal", meaning: "Menyelesaikan sampai habis, atau menyesali sesuatu yang sudah terjadi.",
    build: "bentuk て + しまいます", when: "Dua situasi: pekerjaan yang selesai tuntas, atau kesalahan yang tidak disengaja.",
    avoid: "Jangan pakai untuk kesalahan orang lain di depan orangnya. Terdengar menyalahkan.",
    polite: "たべてしまいます", casual: "たべちゃう",
    examples: [
      e("ts1", "宿題を全部やってしまいました。", "shukudai o zenbu yatte shimaimashita.", "PR-nya sudah saya selesaikan semua.", "Makna tuntas. Nada positif."),
      e("ts2", "財布を忘れてしまいました。", "saifu o wasurete shimaimashita.", "Dompetnya kelewatan saya bawa.", "Makna menyesal. Ini pemakaian yang paling sering."),
      e("ts3", "ケーキを全部食べてしまいました。", "keeki o zenbu tabete shimaimashita.", "Kuenya habis saya makan semua.", "Bisa tuntas atau menyesal, tergantung konteks dan intonasi.")
    ]
  },
  {
    id: "te-oku", form: "te", suffix: "ておきます", name: "Persiapan", meaning: "Melakukan sesuatu sekarang sebagai persiapan untuk nanti.",
    build: "bentuk て + おきます", when: "Saat tindakan dilakukan lebih awal supaya nanti tidak repot.",
    avoid: "Kalau tidak ada unsur persiapan, cukup pakai bentuk ます biasa.",
    polite: "たべておきます", casual: "たべとく",
    examples: [
      e("to1", "明日の資料を印刷しておきます。", "ashita no shiryou o insatsu shite okimasu.", "Saya cetak dulu dokumen untuk besok.", "Persiapan jelas. Sangat berguna di kerja."),
      e("to2", "ホテルを予約しておきます。", "hoteru o yoyaku shite okimasu.", "Saya pesan hotel dulu.", "Menawarkan bantuan persiapan."),
      e("to3", "名前を覚えておいてください。", "namae o oboete oite kudasai.", "Tolong ingat namanya.", "ておく + てください = minta orang bersiap.")
    ]
  },
  {
    id: "ta-koto", form: "ta", suffix: "たことがあります", name: "Pernah", meaning: "Menyatakan pengalaman yang pernah terjadi dalam hidup.",
    build: "bentuk た + ことがあります", when: "Pengalaman umum tanpa waktu spesifik. Sering dipakai di wawancara.",
    avoid: "Jangan gabungkan dengan waktu spesifik. きのう登ったことがあります salah — pakai きのう登りました.",
    polite: "たべたことがあります", casual: "たべたことがある",
    examples: [
      e("ta1", "富士山に登ったことがあります。", "fujisan ni nobotta koto ga arimasu.", "Saya pernah mendaki Fuji.", "Pengalaman hidup, tanpa waktu spesifik."),
      e("ta2", "日本料理を作ったことがありますか。", "nihon ryouri o tsukutta koto ga arimasu ka.", "Pernah membuat masakan Jepang?", "Pertanyaan pengalaman yang sangat umum.", { jp: "はい、一度あります。", romaji: "hai, ichido arimasu.", arti: "Ya, pernah sekali." }),
      e("ta3", "まだ一度も行ったことがありません。", "mada ichido mo itta koto ga arimasen.", "Belum pernah pergi sekali pun.", "Negatifnya memakai ありません, bukan ないです.")
    ]
  },
  {
    id: "ta-houga", form: "ta", suffix: "たほうがいいです", name: "Sebaiknya", meaning: "Memberi saran tentang apa yang sebaiknya dilakukan.",
    build: "bentuk た + ほうがいいです", when: "Menyarankan tindakan ke teman, rekan seumuran, atau orang yang lebih muda.",
    avoid: "Ke atasan terdengar menggurui. Ganti dengan いかがでしょうか atau お勧めします.",
    polite: "たべたほうがいいです", casual: "たべたほうがいい",
    examples: [
      e("th1", "早く寝たほうがいいですよ。", "hayaku neta hou ga ii desu yo.", "Sebaiknya tidur lebih awal.", "Saran ringan ke teman."),
      e("th2", "病院に行ったほうがいいです。", "byouin ni itta hou ga ii desu.", "Sebaiknya pergi ke rumah sakit.", "Saran yang lebih serius."),
      e("th3", "先生に聞いたほうがいいと思います。", "sensei ni kiita hou ga ii to omoimasu.", "Menurut saya sebaiknya tanya ke guru.", "と思います melunakkan saran supaya tidak terasa memerintah.")
    ]
  },
  {
    id: "ta-tari", form: "ta", suffix: "たり〜たりします", name: "Ini dan itu", meaning: "Menyebut beberapa kegiatan sebagai contoh, bukan sebagai urutan.",
    build: "bentuk た + り, diulang minimal dua kali, ditutup します", when: "Menjawab pertanyaan seperti hari libur ngapain, atau menyebut kegiatan secara acak.",
    avoid: "Kalau urutan penting, pakai てから. たり menyiratkan daftarnya belum habis dan urutannya tidak penting.",
    polite: "たべたりします", casual: "たべたりする",
    examples: [
      e("tt1", "休みの日は本を読んだり、音楽を聞いたりします。", "yasumi no hi wa hon o yondari, ongaku o kiitari shimasu.", "Hari libur saya baca buku, dengar musik, dan sebagainya.", "Contoh kegiatan, bukan urutan."),
      e("tt2", "昨日は掃除をしたり、買い物をしたりしました。", "kinou wa souji o shitari, kaimono o shitari shimashita.", "Kemarin saya bersih-bersih dan belanja.", "Di lampau, penutupnya jadi しました."),
      e("tt3", "日本語を話したり書いたりできます。", "nihongo o hanashitari kaitari dekimasu.", "Bisa bicara dan tulis bahasa Jepang.", "たり juga bisa ditutup できます, bukan hanya します.")
    ]
  },
  {
    id: "ta-atode", form: "ta", suffix: "たあとで", name: "Setelah", meaning: "Menyatakan B terjadi setelah A selesai.",
    build: "bentuk た + あとで", when: "Menyebut urutan waktu secara netral, tanpa menekankan bahwa urutannya wajib.",
    avoid: "Kalau urutannya wajib dan sadar, てから lebih tepat. Instruksi kerja lebih cocok pakai てから.",
    polite: "たべたあとで", casual: "たべたあとで",
    examples: [
      e("taa1", "ご飯を食べたあとで、薬を飲みます。", "gohan o tabeta ato de, kusuri o nomimasu.", "Setelah makan, saya minum obat.", "Urutan netral."),
      e("taa2", "仕事が終わったあとで、飲みに行きましょう。", "shigoto ga owatta ato de, nomi ni ikimashou.", "Setelah kerja selesai, ayo minum.", "Ajakan santai."),
      e("taa3", "日本に来たあとで、日本語を勉強しました。", "nihon ni kita ato de, nihongo o benkyou shimashita.", "Setelah datang ke Jepang, saya belajar bahasa Jepang.", "あとで juga bisa ditulis 後で dengan kanji.")
    ]
  },
  {
    id: "ta-bakari", form: "ta", suffix: "たばかりです", name: "Baru saja", meaning: "Kejadian yang baru selesai dan secara rasa masih terasa baru.",
    build: "bentuk た + ばかりです", when: "Menyatakan sesuatu masih baru bagi lu, meski waktunya bisa sudah beberapa bulan.",
    avoid: "ばかり soal rasa baru, bukan urutan. Untuk urutan pakai たあとで.",
    polite: "たべたばかりです", casual: "たべたばかり",
    examples: [
      e("tb1", "今、起きたばかりです。", "ima, okita bakari desu.", "Saya baru bangun.", "Baru beberapa menit lalu."),
      e("tb2", "日本に来たばかりです。", "nihon ni kita bakari desu.", "Saya baru datang ke Jepang.", "Bisa berarti beberapa minggu atau bulan — yang penting masih terasa baru.", { jp: "そうですか。大変ですね。", romaji: "sou desu ka. taihen desu ne.", arti: "Oh begitu. Berat ya." }),
      e("tb3", "さっき食べたばかりです。", "sakki tabeta bakari desu.", "Baru saja makan tadi.", "Sering dipakai untuk menolak tawaran makan dengan halus.")
    ]
  },
  {
    id: "na-naide", form: "nai", suffix: "ないでください", name: "Tolong jangan", meaning: "Meminta orang lain untuk tidak melakukan sesuatu.",
    build: "bentuk ない + でください", when: "Permintaan personal supaya orang tidak melakukan sesuatu.",
    avoid: "Untuk menyatakan aturan tempat, pakai てはいけません. ないでください adalah permintaan, bukan regulasi.",
    polite: "たべないでください", casual: "たべないで",
    examples: [
      e("nn1", "ここで写真を撮らないでください。", "koko de shashin o toranaide kudasai.", "Tolong jangan ambil foto di sini.", "Permintaan langsung ke orangnya."),
      e("nn2", "心配しないでください。", "shinpai shinaide kudasai.", "Tolong jangan khawatir.", "Menenangkan orang lain. Sangat sering dipakai.", { jp: "はい、大丈夫です。", romaji: "hai, daijoubu desu.", arti: "Ya, tidak masalah." }),
      e("nn3", "忘れないでください。", "wasurenaide kudasai.", "Tolong jangan lupa.", "Mengingatkan tanpa terdengar memerintah.")
    ]
  },
  {
    id: "na-nakereba", form: "nai", suffix: "なければなりません", name: "Harus", meaning: "Menyatakan kewajiban yang tidak bisa dihindari.",
    build: "bentuk ない, buang い, jadi なければ + なりません", when: "Menyebut kewajiban kerja, aturan, atau kebutuhan yang mendesak.",
    avoid: "Bentuknya panjang dan berat. Di lisan santai pakai なきゃ atau なくちゃ. Jangan pakai ke pelanggan untuk meminta — pakai お願いいたします.",
    polite: "たべなければなりません", casual: "たべなきゃ / たべなくちゃ",
    examples: [
      e("nk1", "明日、早く起きなければなりません。", "ashita, hayaku okinakereba narimasen.", "Besok saya harus bangun pagi.", "Logikanya: kalau tidak bangun pagi, tidak bisa. Jadi harus."),
      e("nk2", "毎日、日本語を勉強しなければなりません。", "mainichi, nihongo o benkyou shinakereba narimasen.", "Setiap hari saya harus belajar bahasa Jepang.", "する jadi しない jadi しなければ."),
      e("nk3", "書類を出さなければなりません。", "shorui o dasanakereba narimasen.", "Saya harus menyerahkan dokumen.", "出す jadi 出さない jadi 出さなければ. Kewajiban kerja.")
    ]
  },
  {
    id: "na-nakutemo", form: "nai", suffix: "なくてもいいです", name: "Tidak perlu", meaning: "Menyatakan sesuatu tidak wajib dilakukan.",
    build: "bentuk ない, buang い, jadi なくても + いいです", when: "Memberi kelonggaran, atau memastikan bahwa sesuatu tidak diharuskan.",
    avoid: "Jangan tertukar dengan てはいけません. なくてもいい berarti tidak wajib, てはいけない berarti dilarang.",
    polite: "たべなくてもいいです", casual: "たべなくてもいい",
    examples: [
      e("nt1", "明日は来なくてもいいですよ。", "ashita wa konakute mo ii desu yo.", "Besok tidak perlu datang.", "くる jadi こない jadi こなくても."),
      e("nt2", "全部食べなくてもいいです。", "zenbu tabenakute mo ii desu.", "Tidak perlu makan semuanya.", "Memberi kelonggaran ke tamu."),
      e("nt3", "急がなくてもいいです。", "isoganakute mo ii desu.", "Tidak perlu buru-buru.", "Menenangkan orang yang sedang panik.", { jp: "そうですか。安心しました。", romaji: "sou desu ka. anshin shimashita.", arti: "Oh begitu. Saya lega." })
    ]
  },
  {
    id: "na-naihouga", form: "nai", suffix: "ないほうがいいです", name: "Sebaiknya jangan", meaning: "Menyarankan supaya tidak melakukan sesuatu.",
    build: "bentuk ない + ほうがいいです", when: "Saran negatif ke teman atau rekan seumuran.",
    avoid: "Sama seperti たほうがいい, ke atasan terdengar menggurui.",
    polite: "たべないほうがいいです", casual: "たべないほうがいい",
    examples: [
      e("nh1", "今日は無理しないほうがいいです。", "kyou wa muri shinai hou ga ii desu.", "Hari ini sebaiknya jangan memaksakan diri.", "Saran peduli."),
      e("nh2", "夜、遅く食べないほうがいいですよ。", "yoru, osoku tabenai hou ga ii desu yo.", "Sebaiknya jangan makan terlambat malam.", "Saran kesehatan."),
      e("nh3", "あまり心配しないほうがいいです。", "amari shinpai shinai hou ga ii desu.", "Sebaiknya tidak terlalu khawatir.", "Pasangan dari ないでください tapi berupa saran, bukan permintaan.")
    ]
  },
  {
    id: "na-naide2", form: "nai", suffix: "ないで", name: "Tanpa melakukan", meaning: "Menyatakan B dilakukan tanpa A terjadi lebih dulu.",
    build: "bentuk ない + で", when: "Menjelaskan cara atau keadaan yang menyertai tindakan utama.",
    avoid: "Jangan tertukar dengan なくて. ないで untuk tanpa melakukan, なくて untuk sebab karena tidak.",
    polite: "たべないで", casual: "たべないで",
    examples: [
      e("nd1", "朝ご飯を食べないで、学校に行きました。", "asagohan o tabenaide, gakkou ni ikimashita.", "Saya pergi ke sekolah tanpa makan pagi.", "Bentuk ないで menerangkan keadaan tindakan utama."),
      e("nd2", "辞書を見ないで、書いてください。", "jisho o minaide, kaite kudasai.", "Tolong tulis tanpa melihat kamus.", "Instruksi ujian yang sangat umum."),
      e("nd3", "何も言わないで、出て行きました。", "nani mo iwanaide, dete ikimashita.", "Dia pergi tanpa bilang apa pun.", "ないで juga bisa berdiri di akhir sebagai permintaan santai: 言わないで.")
    ]
  }
];
export const PAT_BY_FORM = (f: PatForm) => PATTERNS.filter(p => p.form === f);
export const PAT_TOTAL = PATTERNS.length;
export const PAT_EXAMPLES = PATTERNS.reduce((n, p) => n + p.examples.length, 0);

export interface PatCompare { a: string; b: string; note: string }
export const PAT_COMPARE: PatCompare[] = [
  { a: "てから", b: "たあとで", note: "てから menekankan urutan yang wajib dan sadar, cocok untuk instruksi kerja. たあとで hanya menyebut urutan waktu secara netral." },
  { a: "ないでください", b: "てはいけません", note: "ないでください permintaan personal ke orangnya. てはいけません menyatakan aturan yang berlaku untuk siapa pun." },
  { a: "たほうがいい", b: "ないほうがいい", note: "Yang satu menyarankan melakukan, yang lain menyarankan tidak melakukan. Keduanya pakai bentuk yang berbeda: た versus ない." },
  { a: "てもいいです", b: "なくてもいいです", note: "てもいい berarti boleh melakukan. なくてもいい berarti tidak perlu melakukan. Bukan lawan kata langsung — lawannya adalah てはいけません." },
  { a: "てみます", b: "てしまいます", note: "てみます mencoba dan belum tahu hasilnya. てしまいます sudah selesai, entah tuntas atau disesali." },
  { a: "なければなりません", b: "なくてもいいです", note: "Pasangan wajib dan tidak wajib. Keduanya berangkat dari bentuk ない yang sama, hanya ekornya berbeda." },
  { a: "ないで", b: "なくて", note: "ないで berarti tanpa melakukan. なくて berarti karena tidak, dipakai untuk sebab. Bentuknya mirip tapi fungsinya berbeda total." },
  { a: "たことがあります", b: "たばかりです", note: "たことがある soal pernah atau belum pernah. たばかり soal rasa masih baru. Bisa dua-duanya benar untuk kejadian yang sama." }
];
export interface PatStack { steps: string[]; result: string; romaji: string; arti: string }
export const PAT_STACK: PatStack[] = [
  { steps: ["たべる", "たべて", "たべてみる", "たべてみてください"], result: "たべてみてください", romaji: "tabete mite kudasai", arti: "Tolong coba makan." },
  { steps: ["かく", "かいて", "かいておく", "かいておいてください"], result: "かいておいてください", romaji: "kaite oite kudasai", arti: "Tolong tulis dulu sebagai persiapan." },
  { steps: ["よむ", "よんで", "よんでしまう", "よんでしまいました"], result: "よんでしまいました", romaji: "yonde shimaimashita", arti: "Sudah saya baca sampai habis." },
  { steps: ["する", "して", "してみる", "してみてもいいですか"], result: "してみてもいいですか", romaji: "shite mite mo ii desu ka", arti: "Boleh saya coba kerjakan?" }
];

export interface PatDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string; form: PatForm }
export const PAT_DRILLS: PatDrill[] = [
  { id: "pt01", prompt: "今、ご飯を食べ＿＿＿＿。· sedang berlangsung", answer: "ています", kana: "ています", arti: "Sekarang sedang makan.", hint: "Bentuk て + います untuk aksi berlangsung.", form: "te" },
  { id: "pt02", prompt: "大阪に住ん＿＿＿＿。· keadaan menetap", answer: "でいます", kana: "でいます", arti: "Tinggal di Osaka.", hint: "む jadi んで, lalu + います.", form: "te" },
  { id: "pt03", prompt: "ここに名前を書い＿＿＿＿＿＿。· permintaan sopan", answer: "てください", kana: "てください", arti: "Tolong tulis nama di sini.", hint: "Bentuk て + ください.", form: "te" },
  { id: "pt04", prompt: "手を洗っ＿＿＿＿、食べます。· urutan wajib", answer: "てから", kana: "てから", arti: "Setelah cuci tangan, makan.", hint: "てから menekankan urutan sadar.", form: "te" },
  { id: "pt05", prompt: "ここに座っ＿＿＿＿＿＿＿か。· meminta izin", answer: "てもいいです", kana: "てもいいですか", arti: "Boleh saya duduk di sini?", hint: "てもいいです + か jadi permintaan izin.", form: "te" },
  { id: "pt06", prompt: "ここで写真を撮っ＿＿＿＿＿＿＿＿。· aturan dilarang", answer: "てはいけません", kana: "てはいけません", arti: "Tidak boleh ambil foto di sini.", hint: "Menyatakan aturan, bukan permintaan personal.", form: "te" },
  { id: "pt07", prompt: "納豆を食べ＿＿＿＿。· mencoba", answer: "てみます", kana: "てみます", arti: "Saya coba makan nattō.", hint: "てみます belum tahu hasilnya.", form: "te" },
  { id: "pt08", prompt: "財布を忘れ＿＿＿＿＿＿＿。· menyesal", answer: "てしまいました", kana: "てしまいました", arti: "Dompetnya kelewatan dibawa.", hint: "てしまう untuk penyesalan. Santai jadi ちゃう.", form: "te" },
  { id: "pt09", prompt: "資料を印刷し＿＿＿＿＿。· persiapan", answer: "ておきます", kana: "ておきます", arti: "Saya cetak dulu dokumennya.", hint: "ておきます untuk persiapan. Santai jadi とく.", form: "te" },
  { id: "pt10", prompt: "日本語を話し＿＿＿＿＿＿。· coba lalu minta izin", answer: "てみてもいいですか", kana: "てみてもいいですか", arti: "Boleh saya coba bicara bahasa Jepang?", hint: "Pola bisa bertumpuk: て + みる + てもいい.", form: "te" },
  { id: "pt11", prompt: "富士山に登っ＿＿＿＿＿＿＿＿。· pengalaman", answer: "たことがあります", kana: "たことがあります", arti: "Pernah mendaki Fuji.", hint: "た + ことがあります untuk pengalaman hidup.", form: "ta" },
  { id: "pt12", prompt: "まだ一度も行っ＿＿＿＿＿＿＿＿＿。· belum pernah", answer: "たことがありません", kana: "たことがありません", arti: "Belum pernah sekali pun.", hint: "Negatifnya ありません, bukan ないです.", form: "ta" },
  { id: "pt13", prompt: "早く寝＿＿＿＿＿＿＿＿。· saran", answer: "たほうがいいです", kana: "たほうがいいです", arti: "Sebaiknya tidur lebih awal.", hint: "た + ほうがいいです.", form: "ta" },
  { id: "pt14", prompt: "本を読ん＿＿、音楽を聞い＿＿＿＿＿。· daftar kegiatan", answer: "だり", kana: "だり", arti: "Baca buku, dengar musik, dan sebagainya.", hint: "たり diulang minimal dua kali, ditutup します.", form: "ta" },
  { id: "pt15", prompt: "ご飯を食べ＿＿＿＿＿、薬を飲みます。· urutan netral", answer: "たあとで", kana: "たあとで", arti: "Setelah makan, minum obat.", hint: "たあとで netral, てから menekankan kewajiban.", form: "ta" },
  { id: "pt16", prompt: "日本に来＿＿＿＿＿＿。· rasa masih baru", answer: "たばかりです", kana: "たばかりです", arti: "Baru datang ke Jepang.", hint: "たばかり soal rasa baru, bukan urutan.", form: "ta" },
  { id: "pt17", prompt: "きのう登っ＿＿＿＿＿＿＿＿。· waktu spesifik, salah", answer: "たことがあります", kana: "たことがあります", arti: "Pola ini tidak boleh dipakai dengan waktu spesifik.", hint: "きのう + たことがある salah. Pakai きのう登りました.", form: "ta" },
  { id: "pt18", prompt: "ここで写真を撮ら＿＿＿＿＿＿＿。· permintaan jangan", answer: "ないでください", kana: "ないでください", arti: "Tolong jangan ambil foto di sini.", hint: "ない + でください untuk permintaan personal.", form: "nai" },
  { id: "pt19", prompt: "心配し＿＿＿＿＿＿＿。· menenangkan", answer: "ないでください", kana: "ないでください", arti: "Tolong jangan khawatir.", hint: "Sangat sering dipakai untuk menenangkan.", form: "nai" },
  { id: "pt20", prompt: "明日早く起き＿＿＿＿＿＿＿＿＿＿。· kewajiban", answer: "なければなりません", kana: "なければなりません", arti: "Besok harus bangun pagi.", hint: "ない buang い jadi なければ + なりません.", form: "nai" },
  { id: "pt21", prompt: "書類を出さ＿＿＿＿＿＿＿＿＿＿。· kewajiban kerja", answer: "なければなりません", kana: "なければなりません", arti: "Harus menyerahkan dokumen.", hint: "出す → 出さない → 出さなければ.", form: "nai" },
  { id: "pt22", prompt: "明日は来＿＿＿＿＿＿＿＿。· tidak wajib", answer: "なくてもいいです", kana: "こなくてもいいです", arti: "Besok tidak perlu datang.", hint: "くる → こない → こなくてもいい.", form: "nai" },
  { id: "pt23", prompt: "全部食べ＿＿＿＿＿＿＿＿。· memberi kelonggaran", answer: "なくてもいいです", kana: "なくてもいいです", arti: "Tidak perlu makan semuanya.", hint: "なくてもいい bukan larangan, tapi tidak wajib.", form: "nai" },
  { id: "pt24", prompt: "今日は無理し＿＿＿＿＿＿＿＿。· saran jangan", answer: "ないほうがいいです", kana: "ないほうがいいです", arti: "Sebaiknya jangan memaksakan diri.", hint: "ない + ほうがいいです.", form: "nai" },
  { id: "pt25", prompt: "朝ご飯を食べ＿＿＿＿、学校に行きました。· tanpa melakukan", answer: "ないで", kana: "ないで", arti: "Pergi ke sekolah tanpa makan pagi.", hint: "ないで menerangkan keadaan tindakan utama.", form: "nai" },
  { id: "pt26", prompt: "辞書を見＿＿＿＿、書いてください。· tanpa melihat", answer: "ないで", kana: "ないで", arti: "Tolong tulis tanpa melihat kamus.", hint: "Instruksi ujian yang umum.", form: "nai" },
  { id: "pt27", prompt: "たべなきゃ adalah bentuk santai dari…", answer: "なければなりません", kana: "なければなりません", arti: "harus", hint: "なきゃ dan なくちゃ dua-duanya singkatan dari なければなりません.", form: "nai" },
  { id: "pt28", prompt: "Pola untuk menyatakan aturan tempat, bukan permintaan", answer: "てはいけません", kana: "てはいけません", arti: "tidak boleh", hint: "Kalau permintaan personal, pakai ないでください.", form: "te" },
  { id: "pt29", prompt: "Pola yang menekankan urutan wajib dan sadar", answer: "てから", kana: "てから", arti: "setelah melakukan", hint: "たあとで lebih netral.", form: "te" },
  { id: "pt30", prompt: "Pola untuk pengalaman tanpa waktu spesifik", answer: "たことがあります", kana: "たことがあります", arti: "pernah", hint: "Tidak boleh digabung dengan きのう atau waktu spesifik lain.", form: "ta" }
];