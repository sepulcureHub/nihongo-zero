export interface EndReply { jp: string; romaji: string; arti: string }
export interface EndSentence { id: string; jp: string; romaji: string; arti: string; note: string; reply?: EndReply }
export interface EndParticle {
  id: string; level: string; mark: string; name: string; feel: string;
  when: string; avoid: string; tone?: string; opener?: boolean; sentences: EndSentence[];
}
const s = (id: string, jp: string, romaji: string, arti: string, note: string, reply?: EndReply): EndSentence => ({ id, jp, romaji, arti, note, reply });
const r = (jp: string, romaji: string, arti: string): EndReply => ({ jp, romaji, arti });

export const END_GROUPS: EndParticle[] = [
  {
    id: "tame-na", level: "tame", mark: "な", name: "Penegas akrab",
    feel: "Menandai kesan yang muncul di kepala sendiri, atau melarang orang lain.",
    when: "Setelah kata sifat untuk kagum sendiri. Setelah kata kerja bentuk kamus untuk melarang.",
    avoid: "Jangan dipakai ke atasan atau orang yang belum dekat. Bentuk larangannya terasa keras.",
    sentences: [
      s("tn1", "それ、いいな。", "sore, ii na.", "Itu bagus, ya.", "な setelah kata sifat berarti lu kagum dalam hati, bukan mengajak setuju."),
      s("tn2", "そんなこと、するな。", "sonna koto, suru na.", "Jangan lakukan itu.", "Bentuk kamus + な adalah larangan langsung. Hanya untuk orang yang sangat dekat.", r("わかった、しないよ。", "wakatta, shinai yo.", "Oke, nggak aku lakuin.")),
      s("tn3", "明日、行くからな。", "ashita, iku kara na.", "Besok aku datang, ya.", "な menegaskan janji ke teman. Terdengar hangat, bukan memerintah.")
    ]
  },
  {
    id: "tame-naa", level: "tame", mark: "なあ", name: "Harapan & keluhan",
    feel: "な yang dipanjangkan. Rasanya seperti bergumam pada diri sendiri.",
    when: "Saat lu berharap sesuatu atau mengeluh ringan tanpa menuntut jawaban.",
    avoid: "Kalau lu benar-benar butuh jawaban, pakai pertanyaan biasa. なあ tidak mengundang respons.",
    sentences: [
      s("ta1", "いい天気だなあ。", "ii tenki da naa.", "Cuacanya bagus, ya.", "Gumaman santai. Lawan bicara boleh ikut mengangguk, tidak wajib menjawab."),
      s("ta2", "何か食べたいなあ。", "nanika tabetai naa.", "Pengen makan sesuatu.", "Menyampaikan keinginan secara tidak langsung. Sering dipakai sebagai pancingan.", r("じゃ、何か作るよ。", "ja, nanika tsukuru yo.", "Kalau gitu aku bikinin sesuatu.")),
      s("ta3", "日本語、うまくなりたいなあ。", "nihongo, umaku naritai naa.", "Pengen bahasa Jepangku lebih lancar.", "Harapan pribadi. Cocok diucapkan ke teman belajar.")
    ]
  },
  {
    id: "tame-wa", level: "tame", mark: "わ", name: "Pelembut",
    feel: "Membuat pernyataan terdengar lebih halus dan tidak menohok.",
    when: "Saat lu ingin tetap santai tapi tidak terdengar kasar.",
    avoid: "Perhatikan lawan bicara. Nada ini tidak netral di semua daerah.",
    tone: "Di Tokyo terdengar feminin. Di Kansai dipakai semua gender dengan intonasi turun.",
    sentences: [
      s("tw1", "これ、おいしいわ。", "kore, oishii wa.", "Ini enak.", "Pernyataan biasa yang dilembutkan. Tidak menambah makna, hanya nada."),
      s("tw2", "もう行くわ。", "mou iku wa.", "Aku pergi dulu.", "Pamit dengan nada ringan. Umum di percakapan keluarga."),
      s("tw3", "大丈夫だわ。", "daijoubu da wa.", "Nggak masalah.", "Menenangkan orang lain tanpa terdengar menggurui.")
    ]
  },
  {
    id: "tame-zo", level: "tame", mark: "ぞ", name: "Penegas kuat",
    feel: "Menegaskan ke diri sendiri atau memperingatkan orang lain.",
    when: "Saat lu menyemangati diri, atau memberi peringatan singkat.",
    avoid: "Terdengar sangat maskulin dan tegas. Tidak cocok untuk suasana kerja.",
    tone: "Maskulin. Sering muncul di anime dan percakapan antar lelaki dekat.",
    sentences: [
      s("tz1", "行くぞ。", "iku zo.", "Ayo jalan.", "Menyemangati diri sekaligus mengajak. Lebih tegas dari 行こう."),
      s("tz2", "危ないぞ。", "abunai zo.", "Awas, bahaya.", "Peringatan cepat. nadanya mendesak tapi tetap akrab."),
      s("tz3", "これは高いぞ。", "kore wa takai zo.", "Ini mahal, lho.", "Memperingatkan teman sebelum membeli.")
    ]
  },
  {
    id: "tame-ze", level: "tame", mark: "ぜ", name: "Ajakan ringan",
    feel: "Mengajak atau menggoda dengan nada enteng.",
    when: "Saat lu mengajak teman melakukan sesuatu tanpa tekanan.",
    avoid: "Sama seperti ぞ, terdengar maskulin. Jangan dipakai ke pelanggan.",
    tone: "Maskulin, lebih ringan dan lebih bercanda daripada ぞ.",
    sentences: [
      s("te1", "行こうぜ。", "ikou ze.", "Ayo pergi.", "Ajakan santai antar teman. Bentuk 意向 + ぜ."),
      s("te2", "いい仕事したぜ。", "ii shigoto shita ze.", "Kerja bagus, bro.", "Pujian akrab. Tidak pantas diucapkan ke atasan."),
      s("te3", "任せるぜ。", "makaseru ze.", "Serahin ke aku.", "Menawarkan bantuan dengan nada percaya diri.")
    ]
  },
  {
    id: "tame-jan", level: "tame", mark: "じゃん", name: "Konfirmasi akrab",
    feel: "Meminta setuju atas hal yang sudah jelas bagi kedua pihak.",
    when: "Saat lu menunjuk sesuatu yang sudah jelas dan ingin teman mengangguk.",
    avoid: "Sangat kasual. Di chat kerja, ganti dengan よね atau ですね.",
    sentences: [
      s("tj1", "それ、いいじゃん。", "sore, ii jan.", "Itu bagus, kan.", "Berasal dari じゃない. Nada setuju sambil sedikit kagum."),
      s("tj2", "明日休みじゃん。", "ashita yasumi jan.", "Besok libur, kan.", "Mengingatkan hal yang teman lu mungkin lupa.", r("あ、そうじゃん。忘れてた。", "a, sou jan. wasureteta.", "Eh iya. Aku lupa.")),
      s("tj3", "できるじゃん。", "dekiru jan.", "Bisa, kan.", "Menyemangati teman yang ragu pada dirinya sendiri.")
    ]
  },
  {
    id: "tame-kke", level: "tame", mark: "っけ", name: "Mengingat ulang",
    feel: "Bertanya pada diri sendiri tentang sesuatu yang lu lupa.",
    when: "Saat lu mencoba memanggil kembali ingatan, bukan bertanya ke orang lain.",
    avoid: "Kalau lu benar-benar bertanya ke atasan, pakai でしたか atau でしょうか.",
    sentences: [
      s("tk1", "明日って休みだっけ。", "ashita tte yasumi da kke.", "Besok libur, ya?", "Lu setengah ingat, setengah ragu. Teman boleh mengoreksi."),
      s("tk2", "名前、何だっけ。", "namae, nan da kke.", "Namanya apa, ya?", "Sangat umum saat lu lupa nama orang di tengah obrolan.", r("田中さんだよ。", "tanaka-san da yo.", "Tanaka.")),
      s("tk3", "会議、何時だっけ。", "kaigi, nanji da kke.", "Meetingnya jam berapa, ya?", "Bertanya sambil mengingat. Di kantor ganti dengan 何時でしたか.")
    ]
  },
  {
    id: "tame-sa", level: "tame", mark: "さ", name: "Pengisi ringan",
    feel: "Mengisi jeda dan membuat nada terasa enteng. Tidak menambah makna.",
    when: "Saat lu ingin terdengar tidak ambil pusing.",
    avoid: "Kalau dipakai berlebihan, lu terdengar tidak serius.",
    sentences: [
      s("ts1", "まあ、いいさ。", "maa, ii sa.", "Ya, nggak apa-apa.", "さ menurunkan bobot pernyataan. Terdengar lapang."),
      s("ts2", "そういうもんさ。", "sou iu mon sa.", "Ya begitulah.", "Menerima keadaan tanpa drama."),
      s("ts3", "大丈夫さ。", "daijoubu sa.", "Santai, aman.", "Menenangkan dengan nada sangat ringan.")
    ]
  },
  {
    id: "casual-ne", level: "casual", mark: "ね", name: "Mencari setuju",
    feel: "Mengajak lawan bicara merasa sejalan. Perekat sosial paling penting.",
    when: "Saat lu yakin pendengar akan setuju dengan yang lu katakan.",
    avoid: "Kalau informasinya baru bagi pendengar, pakai よ. ね di situ terasa aneh.",
    sentences: [
      s("cn1", "今日は暑いね。", "kyou wa atsui ne.", "Hari ini panas, ya.", "Pembuka obrolan paling aman dengan rekan seumuran."),
      s("cn2", "これ、便利だね。", "kore, benri da ne.", "Ini praktis, ya.", "Kata sifat な butuh だ sebelum ね di bentuk biasa."),
      s("cn3", "難しいね。", "muzukashii ne.", "Sulit, ya.", "Kata sifat い langsung ditempeli ね tanpa だ.", r("そうだね、でも面白いよ。", "sou da ne, demo omoshiroi yo.", "Iya, tapi seru."))
    ]
  },
  {
    id: "casual-yo", level: "casual", mark: "よ", name: "Memberi tahu",
    feel: "Menandai bahwa lu sedang menyampaikan hal yang pendengar belum tahu.",
    when: "Saat lu mengabari, mengingatkan, atau meluruskan kesalahpahaman.",
    avoid: "Kalau pendengar sudah tahu, よ terdengar menggurui. Ganti dengan ね.",
    sentences: [
      s("cy1", "明日は休みだよ。", "ashita wa yasumi da yo.", "Besok libur, lho.", "Kabar baru untuk teman lu. Nada informatif."),
      s("cy2", "電車が来るよ。", "densha ga kuru yo.", "Keretanya datang.", "Peringatan cepat di peron."),
      s("cy3", "これは辛いよ。", "kore wa karai yo.", "Ini pedas, lho.", "Mengabari sebelum teman lu mencicipi.", r("え、じゃあ水ちょうだい。", "e, jaa mizu choudai.", "Eh, kalau gitu minta air."))
    ]
  },
  {
    id: "casual-yone", level: "casual", mark: "よね", name: "Memberi tahu + setuju",
    feel: "Gabungan よ dan ね. Lu menyampaikan sekaligus berharap konfirmasi.",
    when: "Saat lu cukup yakin tapi masih ingin dipastikan.",
    avoid: "Jangan dipakai untuk hal yang benar-benar lu tidak tahu. Gunakan pertanyaan biasa.",
    sentences: [
      s("cyn1", "明日休みだよね。", "ashita yasumi da yo ne.", "Besok libur, kan ya.", "Lu hampir yakin, tapi minta ditegaskan."),
      s("cyn2", "それ、高いよね。", "sore, takai yo ne.", "Itu mahal, ya kan.", "Mengajak setuju soal penilaian harga."),
      s("cyn3", "田中さんも来るよね。", "tanaka-san mo kuru yo ne.", "Tanaka juga datang, kan.", "Memastikan kehadiran tanpa terdengar menyelidik.", r("うん、来るって言ってた。", "un, kuru tte itteta.", "Iya, dia bilang mau datang."))
    ]
  },
  {
    id: "casual-kana", level: "casual", mark: "かな", name: "Ragu & bertanya sendiri",
    feel: "Pertanyaan yang ditujukan ke diri sendiri, tapi boleh dijawab orang lain.",
    when: "Saat lu menimbang sesuatu atau belum yakin.",
    avoid: "Ke atasan, ganti dengan でしょうか. かな terdengar terlalu santai.",
    sentences: [
      s("ck1", "明日は晴れるかな。", "ashita wa hareru kana.", "Besok cerah nggak ya.", "Gumaman ragu. Tidak menuntut jawaban."),
      s("ck2", "これでいいかな。", "kore de ii kana.", "Ini udah cukup belum ya.", "Meminta pendapat secara halus tanpa memerintah."),
      s("ck3", "間に合うかな。", "ma ni au kana.", "Keburu nggak ya.", "Kekhawatiran ringan soal waktu.", r("大丈夫、まだ二十分あるよ。", "daijoubu, mada nijuupun aru yo.", "Aman, masih ada dua puluh menit."))
    ]
  },
  {
    id: "casual-no", level: "casual", mark: "の", name: "Bertanya lembut",
    feel: "Pertanyaan bentuk biasa yang terasa ingin tahu, bukan menguji.",
    when: "Saat lu bertanya ke teman atau orang yang lebih muda.",
    avoid: "Ke atasan terdengar terlalu akrab. Pakai か atau でしょうか.",
    tone: "Sering dipakai perempuan dan anak-anak, tapi tidak terbatas gender.",
    sentences: [
      s("cno1", "もう食べたの？", "mou tabeta no?", "Udah makan?", "の membuat pertanyaan terasa peduli, bukan interogasi."),
      s("cno2", "どうしたの？", "dou shita no?", "Kenapa?", "Menanyakan keadaan teman yang terlihat murung.", r("ちょっと疲れた。", "chotto tsukareta.", "Agak capek.")),
      s("cno3", "どこに行くの？", "doko ni iku no?", "Mau ke mana?", "Pertanyaan ringan antar teman.")
    ]
  },
  {
    id: "teinei-ne", level: "teinei", mark: "ね", name: "Setuju yang sopan",
    feel: "Sama seperti ね biasa, tapi menempel pada です atau ます.",
    when: "Default untuk rekan kerja baru, tetangga, atau pelayan toko.",
    avoid: "Jangan hilang です lalu menulis あついね ke orang yang belum dekat.",
    sentences: [
      s("in1", "今日は暑いですね。", "kyou wa atsui desu ne.", "Hari ini panas, ya.", "Pembuka obrolan paling aman dengan orang Jepang yang baru dikenal."),
      s("in2", "これは便利ですね。", "kore wa benri desu ne.", "Ini praktis, ya.", "です tetap ada. ね hanya menambah nada sejalan."),
      s("in3", "日本語は難しいですね。", "nihongo wa muzukashii desu ne.", "Bahasa Jepang sulit, ya.", "Sering diucapkan lawan bicara saat lu sedang belajar.", r("でも、がんばっていますね。", "demo, ganbatte imasu ne.", "Tapi Anda terus berusaha, ya."))
    ]
  },
  {
    id: "teinei-yo", level: "teinei", mark: "よ", name: "Memberi tahu yang sopan",
    feel: "Menyampaikan informasi baru dengan tetap menjaga kesopanan.",
    when: "Saat lu mengabari rekan kerja atau mengingatkan pelanggan secara ringan.",
    avoid: "よ yang terlalu sering membuat lu terdengar seperti mengoreksi terus-menerus.",
    sentences: [
      s("iy1", "明日は休みですよ。", "ashita wa yasumi desu yo.", "Besok libur, lho.", "Kabar yang rekan lu belum tahu."),
      s("iy2", "電車が来ますよ。", "densha ga kimasu yo.", "Keretanya datang.", "Peringatan sopan di stasiun."),
      s("iy3", "これは辛いですよ。", "kore wa karai desu yo.", "Ini pedas, lho.", "Mengabari sebelum orang lain mencoba.", r("あ、ありがとうございます。", "a, arigatou gozaimasu.", "Ah, terima kasih."))
    ]
  },
  {
    id: "teinei-ka", level: "teinei", mark: "か", name: "Penanda tanya",
    feel: "Mengubah kalimat sopan menjadi pertanyaan tanpa perlu tanda tanya.",
    when: "Pertanyaan standar ke siapa pun yang belum dekat.",
    avoid: "Jangan menambahkan tanda tanya setelah か di tulisan formal.",
    sentences: [
      s("ik1", "学生ですか。", "gakusei desu ka.", "Apakah Anda pelajar?", "Intonasi naik di ujung. Tanda tanya tidak wajib."),
      s("ik2", "もう食べましたか。", "mou tabemashita ka.", "Apakah sudah makan?", "Pertanyaan sopan netral."),
      s("ik3", "これでよろしいですか。", "kore de yoroshii desu ka.", "Apakah ini sudah sesuai?", "よろしい adalah bentuk sopan dari いい. Standar di tempat kerja.", r("はい、大丈夫です。", "hai, daijoubu desu.", "Ya, sudah sesuai."))
    ]
  },
  {
    id: "teinei-deshouka", level: "teinei", mark: "でしょうか", name: "Tanya yang lembut",
    feel: "か yang dilunakkan. Pertanyaan terasa menawarkan, bukan menuntut.",
    when: "Saat lu bertanya ke orang yang posisinya sedikit di atas lu.",
    avoid: "Untuk pelanggan, tambahkan pola hormat lain. でしょうか saja masih terasa biasa.",
    sentences: [
      s("id1", "これでよろしいでしょうか。", "kore de yoroshii deshou ka.", "Apakah ini sudah sesuai?", "Lebih halus dari よろしいですか. Aman untuk atasan langsung."),
      s("id2", "明日はご都合よろしいでしょうか。", "ashita wa gotsugou yoroshii deshou ka.", "Apakah besok Anda berkenan?", "ご都合 adalah cara sopan menyebut waktu luang orang lain."),
      s("id3", "お名前は何でしょうか。", "onamae wa nan deshou ka.", "Boleh tahu namanya?", "Menanyakan nama tanpa terdengar menyelidik.", r("田中と申します。", "tanaka to moushimasu.", "Nama saya Tanaka."))
    ]
  },
  {
    id: "keigo-deshouka", level: "keigo", mark: "でしょうか", name: "Tanya hormat",
    feel: "でしょうか yang dipasangkan dengan kata kerja 敬語, bukan cuma です.",
    when: "Berbicara dengan kepala divisi, guru, atau tamu internal.",
    avoid: "Jangan pasangkan dengan bentuk biasa. 行くでしょうか salah, yang benar いらっしゃいますでしょうか.",
    sentences: [
      s("kd1", "部長、こちらでよろしいでしょうか。", "buchou, kochira de yoroshii deshou ka.", "Pak Kepala Divisi, apakah yang ini sudah sesuai?", "こちら menggantikan これ. Jarak jabatan dihormati lewat pilihan kata."),
      s("kd2", "ご確認いただけますでしょうか。", "gokakunin itadakemasu deshou ka.", "Mohon kesediaan Anda memeriksa.", "Pola ご + kata benda + いただけますでしょうか. Standar email kerja."),
      s("kd3", "明日のお時間はいかがでしょうか。", "ashita no ojikan wa ikaga deshou ka.", "Bagaimana dengan waktu besok?", "いかが adalah bentuk sopan dari どう.", r("はい、問題ございません。", "hai, mondai gozaimasen.", "Ya, tidak ada masalah."))
    ]
  },
  {
    id: "keigo-gozaimasu", level: "keigo", mark: "ございます", name: "Keadaan hormat",
    feel: "Bentuk tertinggi dari あります. Menyatakan keberadaan atau keadaan dengan hormat.",
    when: "Menjelaskan letak barang, ketersediaan, atau keadaan kepada pihak yang dihormati.",
    avoid: "Jangan pakai untuk makhluk hidup. Untuk orang gunakan いらっしゃいます.",
    sentences: [
      s("kg1", "お手洗いはあちらにございます。", "otearai wa achira ni gozaimasu.", "Toilet ada di sebelah sana.", "あります menjadi ございます. あちら menggantikan あそこ."),
      s("kg2", "資料はこちらにございます。", "shiryou wa kochira ni gozaimasu.", "Dokumennya ada di sini.", "Sangat sering dipakai saat menyerahkan dokumen."),
      s("kg3", "何かご質問はございますか。", "nanika goshitsumon wa gozaimasu ka.", "Apakah ada pertanyaan?", "Penutup presentasi yang sopan.", r("いいえ、大丈夫です。ありがとうございました。", "iie, daijoubu desu. arigatou gozaimashita.", "Tidak ada. Terima kasih."))
    ]
  },
  {
    id: "keigo-kudasai", level: "keigo", mark: "ください", name: "Permintaan hormat",
    feel: "Meminta dengan sopan. Pola お + batang ます + ください menaikkan tingkatnya.",
    when: "Memberi instruksi kepada tamu, pelanggan, atau atasan.",
    avoid: "ください tetap terasa memerintah. Untuk pelanggan, gunakan いただけますか.",
    sentences: [
      s("kk1", "少々お待ちください。", "shoushou omachi kudasai.", "Mohon menunggu sebentar.", "少々 menggantikan ちょっと. お待ち adalah pola お + batang ます."),
      s("kk2", "こちらにご記入ください。", "kochira ni gokinyuu kudasai.", "Mohon diisi di sini.", "ご記入 adalah pola ご + kata benda kerja."),
      s("kk3", "ご確認ください。", "gokakunin kudasai.", "Mohon diperiksa.", "Penutup email kerja yang paling umum.", r("承知しました。すぐ確認いたします。", "shouchi shimashita. sugu kakunin itashimasu.", "Baik. Segera saya periksa."))
    ]
  },
  {
    id: "saikou-deshouka", level: "saikou", mark: "でしょうか", name: "Tanya tertinggi",
    feel: "でしょうか yang dipasangkan dengan pola izin いただけます atau お伺いします.",
    when: "Berbicara dengan pelanggan, klien, atau pewawancara kerja.",
    avoid: "Berlebihan kalau dipakai ke rekan sendiri. Terdengar seperti bercanda.",
    sentences: [
      s("sd1", "お客様、こちらでよろしいでしょうか。", "okyakusama, kochira de yoroshii deshou ka.", "Bapak/Ibu, apakah yang ini sudah sesuai?", "お客様 menyebut pelanggan dengan hormat. Pembuka yang wajib di layanan."),
      s("sd2", "少々お待ちいただけますでしょうか。", "shoushou omachi itadakemasu deshou ka.", "Apakah Anda berkenan menunggu sebentar?", "ください diganti いただけますでしょうか. Memberi ruang menolak."),
      s("sd3", "お電話番号をお伺いしてもよろしいでしょうか。", "odenwa bangou o oukagai shite mo yoroshii deshou ka.", "Bolehkah saya menanyakan nomor telepon Anda?", "お伺いする adalah kenjōgo dari 聞く. Pola てもよろしいでしょうか meminta izin.", r("はい、どうぞ。", "hai, douzo.", "Ya, silakan."))
    ]
  },
  {
    id: "saikou-degozaimasu", level: "saikou", mark: "でございます", name: "Kopula tertinggi",
    feel: "Bentuk paling hormat dari です. Dipakai untuk menyatakan identitas atau fakta resmi.",
    when: "Memperkenalkan diri ke pelanggan, menyebutkan harga, atau menjelaskan produk.",
    avoid: "Tidak dipakai di percakapan internal. Terlalu berat untuk rekan kerja.",
    sentences: [
      s("sg1", "担当の田中でございます。", "tantou no tanaka de gozaimasu.", "Saya Tanaka, penanggung jawabnya.", "Perkenalan diri ke pelanggan. です menjadi でございます."),
      s("sg2", "お会計は千円でございます。", "okaikei wa sen'en de gozaimasu.", "Totalnya seribu yen.", "お会計 adalah cara hormat menyebut tagihan."),
      s("sg3", "こちらは弊社のご案内でございます。", "kochira wa heisha no goannai de gozaimasu.", "Ini panduan dari perusahaan kami.", "弊社 adalah cara merendah menyebut perusahaan sendiri.", r("ありがとうございます。拝見します。", "arigatou gozaimasu. haiken shimasu.", "Terima kasih. Saya lihat."))
    ]
  },
  {
    id: "saikou-osore", level: "saikou", mark: "恐れ入りますが", name: "Pembuka maaf",
    feel: "Meminta maaf di depan kalimat sebelum menyampaikan permintaan atau kabar kurang enak.",
    when: "Setiap kali lu akan merepotkan pelanggan, meski hanya sedikit.",
    avoid: "Ini pembuka, bukan partikel akhir. Letaknya selalu di depan kalimat.",
    opener: true,
    sentences: [
      s("so1", "恐れ入りますが、お名前をお聞かせいただけますか。", "osoreirimasu ga, onamae o okikase itadakemasu ka.", "Mohon maaf, bolehkah saya mengetahui nama Anda?", "Pembuka maaf menurunkan tekanan permintaan. Sangat standar di layanan."),
      s("so2", "恐れ入りますが、少々お待ちください。", "osoreirimasu ga, shoushou omachi kudasai.", "Mohon maaf, mohon menunggu sebentar.", "恐れ入りますが membuat ください terasa jauh lebih lembut."),
      s("so3", "恐れ入りますが、もう一度お願いできますか。", "osoreirimasu ga, mou ichido onegai dekimasu ka.", "Mohon maaf, bisakah diulangi sekali lagi?", "Meminta pengulangan tanpa membuat lawan bicara merasa bersalah.", r("もちろんです。", "mochiron desu.", "Tentu."))
    ]
  },
  {
    id: "saikou-moushiwake", level: "saikou", mark: "申し訳ございませんが", name: "Pembuka maaf berat",
    feel: "Permintaan maaf yang lebih dalam dari 恐れ入りますが. Untuk penolakan atau kabar buruk.",
    when: "Saat lu harus menolak permintaan pelanggan atau menyampaikan ketidaktersediaan.",
    avoid: "Terlalu berat untuk permintaan kecil. Gunakan 恐れ入りますが untuk hal ringan.",
    opener: true,
    sentences: [
      s("sm1", "申し訳ございませんが、ただ今品切れでございます。", "moushiwake gozaimasen ga, tadaima shinagire de gozaimasu.", "Mohon maaf, saat ini stoknya habis.", "ただ今 adalah bentuk formal dari いま. Penolakan disampaikan dengan maaf di depan."),
      s("sm2", "申し訳ございませんが、少しお時間をいただけますか。", "moushiwake gozaimasen ga, sukoshi ojikan o itadakemasu ka.", "Mohon maaf, bolehkah saya meminta sedikit waktu?", "Meminta waktu tambahan tanpa terdengar menuntut."),
      s("sm3", "申し訳ございませんが、本日は予約でいっぱいでございます。", "moushiwake gozaimasen ga, honjitsu wa yoyaku de ippai de gozaimasu.", "Mohon maaf, hari ini sudah penuh dengan reservasi.", "本日 menggantikan きょう. Penolakan halus yang tetap menjaga hubungan.", r("そうですか。また来ます。", "sou desu ka. mata kimasu.", "Begitu ya. Saya datang lagi lain kali."))
    ]
  }
];
export const END_BY_LEVEL = (level: string) => END_GROUPS.filter(g => g.level === level);
export const END_TOTAL = END_GROUPS.reduce((n, g) => n + g.sentences.length, 0);
export const END_DIALOGS = END_GROUPS.reduce((n, g) => n + g.sentences.filter(x => x.reply).length, 0);

export interface EndDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const END_DRILLS: EndDrill[] = [
  { id: "e01", prompt: "それ、いい＿＿。· sangat santai, minta setuju", answer: "じゃん", kana: "じゃん", arti: "Itu bagus, kan.", hint: "Berasal dari じゃない. Sangat kasual." },
  { id: "e02", prompt: "いい天気だ＿＿。· gumaman berharap", answer: "なあ", kana: "なあ", arti: "Cuacanya bagus, ya.", hint: "な dipanjangkan jadi gumaman ke diri sendiri." },
  { id: "e03", prompt: "そんなこと、する＿＿。· larangan keras", answer: "な", kana: "な", arti: "Jangan lakukan itu.", hint: "Bentuk kamus + な adalah larangan langsung." },
  { id: "e04", prompt: "行く＿＿。· menyemangati diri, maskulin", answer: "ぞ", kana: "ぞ", arti: "Ayo jalan.", hint: "ぞ tegas dan maskulin." },
  { id: "e05", prompt: "行こう＿＿。· ajakan ringan, maskulin", answer: "ぜ", kana: "ぜ", arti: "Ayo pergi.", hint: "ぜ lebih ringan dan bercanda daripada ぞ." },
  { id: "e06", prompt: "会議、何時だ＿＿。· mengingat ulang", answer: "っけ", kana: "っけ", arti: "Meetingnya jam berapa, ya?", hint: "っけ untuk memanggil kembali ingatan." },
  { id: "e07", prompt: "まあ、いい＿＿。· pengisi ringan", answer: "さ", kana: "さ", arti: "Ya, nggak apa-apa.", hint: "さ tidak menambah makna, hanya menurunkan bobot." },
  { id: "e08", prompt: "これ、おいしい＿＿。· pelembut, Kansai netral", answer: "わ", kana: "わ", arti: "Ini enak.", hint: "わ melembutkan. Di Tokyo terdengar feminin." },
  { id: "e09", prompt: "今日は暑い＿＿。· santai sopan, cari setuju", answer: "ね", kana: "ね", arti: "Hari ini panas, ya.", hint: "ね untuk hal yang pendengar sudah tahu." },
  { id: "e10", prompt: "明日は休みだ＿＿。· santai sopan, memberi tahu", answer: "よ", kana: "よ", arti: "Besok libur, lho.", hint: "よ untuk hal yang pendengar belum tahu." },
  { id: "e11", prompt: "明日休みだ＿＿＿＿。· memberi tahu + minta konfirmasi", answer: "よね", kana: "よね", arti: "Besok libur, kan ya.", hint: "Gabungan よ dan ね." },
  { id: "e12", prompt: "間に合う＿＿。· ragu, bertanya sendiri", answer: "かな", kana: "かな", arti: "Keburu nggak ya.", hint: "かな tidak menuntut jawaban." },
  { id: "e13", prompt: "どうした＿＿？· bertanya lembut ke teman", answer: "の", kana: "の", arti: "Kenapa?", hint: "の membuat pertanyaan terasa peduli." },
  { id: "e14", prompt: "学生です＿＿。· sopan netral, bertanya", answer: "か", kana: "か", arti: "Apakah Anda pelajar?", hint: "か tidak butuh tanda tanya di tulisan formal." },
  { id: "e15", prompt: "これでよろしい＿＿＿＿＿＿。· sopan, tanya lembut", answer: "でしょうか", kana: "でしょうか", arti: "Apakah ini sudah sesuai?", hint: "か dilunakkan jadi でしょうか." },
  { id: "e16", prompt: "お手洗いはあちらに＿＿＿＿＿。· hormat, keberadaan", answer: "ございます", kana: "ございます", arti: "Toilet ada di sebelah sana.", hint: "Bentuk tertinggi dari あります." },
  { id: "e17", prompt: "少々お待ち＿＿＿＿＿。· hormat, meminta", answer: "ください", kana: "ください", arti: "Mohon menunggu sebentar.", hint: "Pola お + batang ます + ください." },
  { id: "e18", prompt: "ご確認いただけます＿＿＿＿＿＿。· hormat, meminta kesediaan", answer: "でしょうか", kana: "でしょうか", arti: "Mohon kesediaan Anda memeriksa.", hint: "Standar email kerja ke atasan." },
  { id: "e19", prompt: "担当の田中＿＿＿＿＿＿＿。· pelanggan, identitas", answer: "でございます", kana: "でございます", arti: "Saya Tanaka, penanggung jawabnya.", hint: "Bentuk paling hormat dari です." },
  { id: "e20", prompt: "少々お待ちいただけます＿＿＿＿＿＿。· pelanggan, izin", answer: "でしょうか", kana: "でしょうか", arti: "Apakah Anda berkenan menunggu?", hint: "いただけますでしょうか memberi ruang menolak." },
  { id: "e21", prompt: "＿＿＿＿＿＿＿＿、少々お待ちください。· pelanggan, pembuka maaf ringan", answer: "恐れ入りますが", kana: "おそれいりますが", arti: "Mohon maaf, mohon menunggu.", hint: "Pembuka, bukan partikel akhir." },
  { id: "e22", prompt: "＿＿＿＿＿＿＿＿＿＿、ただ今品切れでございます。· pelanggan, maaf berat", answer: "申し訳ございませんが", kana: "もうしわけございませんが", arti: "Mohon maaf, stok habis.", hint: "Untuk penolakan atau kabar kurang enak." },
  { id: "e23", prompt: "Partikel akhir untuk pelanggan yang menyebut identitas diri", answer: "でございます", kana: "でございます", arti: "kopula tertinggi", hint: "Bukan です, bukan であります." },
  { id: "e24", prompt: "Partikel akhir yang berarti larangan setelah bentuk kamus", answer: "な", kana: "な", arti: "jangan", hint: "するな = jangan lakukan." }
];