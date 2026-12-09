export interface GlobalRule { id: string; title: string; form: string; body: string }
export interface Slot { n: number; label: string; mark: string; note: string }
export interface RuleGroup {
  id: string; label: string; jp: string; color: string;
  summary: string; principle: string; pids: string[];
  decisions: { q: string; a: string }[];
}
export interface ParticleRule {
  pid: string; slot: string;
  use: string[]; avoid: string[]; attach: string; order: string;
}
export interface Combo { form: string; note: string }
export interface BuildStep { n: number; title: string; form: string; body: string }

export const GLOBAL_RULES: GlobalRule[] = [
  {
    id: "g1", title: "Partikel selalu di belakang, tidak pernah di depan", form: "kata + partikel",
    body: "Bahasa Jepang memakai postposisi, bukan preposisi. Kalau bahasa Indonesia bilang 'ke sekolah', Jepang bilang 'sekolah + ke'. Partikel tidak pernah mendahului kata yang dijelaskannya, dan tidak boleh dipisahkan oleh spasi atau kata lain. Ini aturan paling dasar dan tidak punya pengecualian."
  },
  {
    id: "g2", title: "Satu kata, satu partikel peran", form: "A は ✓ · A はが ✗",
    body: "は, が, dan を adalah tiga peran yang saling menyingkirkan. Sebuah kata hanya boleh memegang satu di antaranya dalam satu klausa. Menumpuk keduanya bukan penekanan — itu kalimat rusak. Kalau lu merasa butuh dua, artinya lu sebenarnya sedang mencampur dua klausa dan harus memisahkannya."
  },
  {
    id: "g3", title: "は boleh menumpang, tapi hanya setelah tiga partikel", form: "には · では · とは · へは",
    body: "は bisa ditambahkan setelah に, で, と, dan へ untuk mengangkat keterangan itu menjadi tema kalimat. Urutannya selalu partikel asli dulu, は belakangan — tidak pernah dibalik. Ini bukan pengecualian aturan nomor dua, karena は di sini berperan sebagai penanda tema, bukan penanda peran kedua."
  },
  {
    id: "g4", title: "も menggantikan tiga, bergabung dengan empat", form: "は・が・を → も · に・で・と・へ + も",
    body: "Terhadap は, が, dan を, も bersifat menggantikan: partikel lama harus dihapus total. Terhadap に, で, と, dan へ, も bersifat bergabung sehingga menghasilkan にも, でも, とも, へも. Menghapus に lalu menulis も saja adalah kesalahan struktural, bukan gaya bahasa."
  },
  {
    id: "g5", title: "Partikel tidak berubah bentuk", form: "tidak ada konjugasi partikel",
    body: "Partikel tidak dipengaruhi jumlah, jenis kelamin, waktu, maupun tingkat kesopanan. Bentuk は tetap は baik kalimatnya sekarang, lampau, positif, negatif, kasual, maupun sangat formal. Yang berubah hanya kata kerja dan kopula di ujung kalimat. Jadi lu cukup menghafal satu bentuk per partikel."
  },
  {
    id: "g6", title: "Urutan blok bebas, makna dikunci partikel", form: "blok bisa digeser · partikel tidak boleh tertukar",
    body: "Selama setiap blok membawa partikelnya sendiri, urutan blok boleh digeser tanpa mengubah makna inti — yang berubah hanya penekanan. Inilah sebabnya menerjemahkan Jepang dengan mengandalkan urutan kata akan gagal. Yang harus lu baca lebih dulu adalah partikelnya, bukan posisinya."
  },
  {
    id: "g7", title: "Kata kerja wajib di ujung", form: "… Vます / … Vました / … Vませんか",
    body: "Apa pun yang lu tambahkan di tengah, kata kerja atau kopula penutup harus tetap berada di akhir kalimat. Bentuk ujung inilah yang menentukan tingkat kesopanan seluruh kalimat, jadi menetapkannya lebih dulu membuat seluruh penyusunan jadi terarah."
  },
  {
    id: "g8", title: "Partikel hanya boleh hilang di ragam sangat kasual", form: "は・を・が boleh luruh · に・で・と・の tidak",
    body: "Dalam percakapan santai antar teman, は, を, dan kadang が sering tidak diucapkan. Tetapi に, で, と, dan の tidak boleh dihilangkan karena tanpa mereka perannya jadi tidak terbaca. Untuk pemula dan untuk semua situasi kerja, tulis semua partikel secara lengkap — menghilangkan partikel adalah kebiasaan tingkat lanjut, bukan jalan pintas."
  }
];

export const SLOTS: Slot[] = [
  { n: 1, label: "Waktu", mark: "に / tanpa partikel", note: "Waktu yang bisa ditunjuk angka atau nama harinya pakai に. Waktu relatif seperti 今日・明日・毎日 berdiri tanpa partikel." },
  { n: 2, label: "Tema", mark: "は", note: "Maksimal satu tema per kalimat. Blok ini yang mengatur 'sedang membicarakan apa', bukan 'siapa melakukan apa'." },
  { n: 3, label: "Panggung / arah", mark: "で · に · へ", note: "Tempat berlangsungnya aksi で, titik kedatangan に, arah yang dituju へ. Satu keterangan tempat memakai satu partikel." },
  { n: 4, label: "Lawan / bersama", mark: "と · に", note: "Melakukan bersama orang memakai と. Aksi yang mengarah satu pihak ke orang memakai に." },
  { n: 5, label: "Objek", mark: "を · が", note: "Sasaran kata kerja aksi memakai を. Kalau polanya keberadaan, kemampuan, atau rasa, slot ini berganti ke が." },
  { n: 6, label: "Kata kerja", mark: "tanpa partikel", note: "Selalu di ujung dan tidak ditempeli partikel peran. Bentuknya menentukan kesopanan seluruh kalimat." }
];

export const RULE_GROUPS: RuleGroup[] = [
  {
    id: "ga", label: "Grup A — Peran inti", jp: "役割", color: "var(--red)",
    summary: "は・が・を・も — menentukan peran sebuah kata terhadap kata kerja.",
    principle: "Empat partikel ini menjawab pertanyaan tentang peran: apa yang sedang dibicarakan, apa yang disorot, apa yang dikenai tindakan, dan apa yang ditambahkan. Aturannya saling menyingkirkan, jadi satu kata hanya boleh memegang satu peran dalam satu klausa. Kalau lu ragu di grup ini, pertanyaannya selalu sama: kata ini sedang jadi apa terhadap kata kerjanya?",
    pids: ["p-wa", "p-ga", "p-o", "p-mo"],
    decisions: [
      { q: "Kata ini sudah sama-sama diketahui, dan sisa kalimat cuma menilai atau menjelaskannya?", a: "は — angkat jadi tema, bukan pelaku." },
      { q: "Kata ini baru muncul, baru teramati, atau sedang menjawab pertanyaan 'siapa'?", a: "が — sorot sebagai pelaku atau hal yang ada." },
      { q: "Kata ini benda yang dikenai kata kerja aksi transitif?", a: "を — objek langsung." },
      { q: "Kata ini menyatakan keberadaan, kemampuan, atau rasa?", a: "が — bukan を, walaupun terasa seperti objek." },
      { q: "Kata ini setara dengan yang sudah disebut sebelumnya?", a: "も — hapus partikel lamanya dulu, baru pasang も." }
    ]
  },
  {
    id: "gb", label: "Grup B — Ruang, arah, waktu", jp: "時空", color: "var(--teal)",
    summary: "に・で・へ — menempatkan kejadian di ruang dan waktu.",
    principle: "Tiga partikel ini tidak mengurus peran, tapi mengurus lokasi kejadian dalam ruang dan waktu. Satu uji tunggal menyelesaikan hampir semua keraguan di grup ini: apakah kata kerjanya menyatakan kegiatan yang berlangsung, atau cuma keberadaan dan arah? Kegiatan berlangsung memakai で. Keberadaan, titik tiba, dan waktu memakai に. Arah yang ditonjolkan memakai へ.",
    pids: ["p-ni", "p-de", "p-e"],
    decisions: [
      { q: "Ada kegiatan yang benar-benar berlangsung di tempat itu?", a: "で — tempat itu jadi panggung aksi." },
      { q: "Kalimatnya cuma menyatakan berada, tanpa kegiatan?", a: "に — tempat itu jadi titik keberadaan." },
      { q: "Kata kerjanya perpindahan dan lu mau menonjolkan titik tibanya?", a: "に — titik kedatangan." },
      { q: "Kata kerjanya perpindahan tapi lu mau menonjolkan arahnya?", a: "へ — arah, bukan kedatangan." },
      { q: "Kata itu jam, hari, atau tanggal yang bisa ditunjuk?", a: "に — waktu spesifik. Kalau waktunya relatif, tanpa partikel." },
      { q: "Kata itu alat, kendaraan, bahan, atau bahasa yang dipakai?", a: "で — sarana, selalu で tanpa kecuali." }
    ]
  },
  {
    id: "gc", label: "Grup C — Penyusun frasa", jp: "接続", color: "var(--gold)",
    summary: "と・の — menyusun isi di dalam satu blok.",
    principle: "Dua partikel ini bekerja di tingkat yang berbeda dari grup A dan B. Mereka tidak menentukan peran terhadap kata kerja, melainkan menyusun frasa di dalam satu blok. Karena itu sebuah frasa yang sudah dirapikan dengan と atau の tetap harus ditempeli partikel peran dari grup A atau B supaya bisa masuk ke kalimat. Kesalahan umum di grup ini adalah menganggap frasa sudah selesai padahal partikel perannya belum dipasang.",
    pids: ["p-to", "p-no"],
    decisions: [
      { q: "Menyambung dua kata benda setara, atau menandai teman melakukan sesuatu?", a: "と — pengikat setara dan 'bersama'." },
      { q: "Kata benda pertama menerangkan yang kedua: milik, asal, jenis, atau isi?", a: "の — penyambung kata benda." },
      { q: "Mau mengubah seluruh kalimat menjadi kata benda supaya bisa ditempeli partikel?", a: "の — tempel setelah kata kerja bentuk biasa." },
      { q: "Daftarnya cuma contoh dan masih ada yang lain?", a: "や, bukan と. と menyiratkan daftarnya sudah lengkap." },
      { q: "Frasa の atau と sudah jadi, tapi belum ada partikel perannya?", a: "Tambahkan は・が・を sesuai perannya. Frasa belum boleh berdiri sendiri." }
    ]
  }
];

export const PARTICLE_RULES: ParticleRule[] = [
  {
    pid: "p-wa", slot: "Slot tema · blok 2",
    use: [
      "Kata itu sudah sama-sama diketahui pembicara dan pendengar, dan lu mau menjadikannya tema pembicaraan.",
      "Sisa kalimat berfungsi sebagai komentar, penjelasan, atau penilaian tentang kata itu — bukan laporan aksi yang baru terjadi.",
      "Lu mau membuat kontras eksplisit antara dua hal yang disejajarkan dalam satu kalimat atau dua kalimat berurutan.",
      "Lu mau menaikkan keterangan tempat, waktu, arah, atau ikatan menjadi tema — tempel は setelah に・で・へ・と."
    ],
    avoid: [
      "Kata tanya yang menanyakan pelaku seperti だれ・なに・どれ. Topik harus sudah diketahui, sedangkan kata tanya justru belum diketahui.",
      "Subjek di dalam anak kalimat. Posisi itu milik が, walaupun topik utama kalimat memakai は.",
      "Kata yang sudah memakai が atau を. Ketiganya tidak boleh ditumpuk pada kata yang sama."
    ],
    attach: "Menempel langsung di belakang kata atau frasa yang jadi tema, tanpa spasi. Boleh menumpang setelah に・で・へ・と, tidak boleh setelah が・を. Kalau ada 'juga', は harus dihapus dan diganti も.",
    order: "Umumnya menempati blok paling depan. Kalau ada keterangan waktu di depan, は tetap menempel pada tema, bukan pada waktunya — kecuali waktu itu sendiri yang sengaja dijadikan tema."
  },
  {
    pid: "p-ga", slot: "Slot pelaku / sasaran rasa · blok 5",
    use: [
      "Kata itu baru pertama kali muncul dalam percakapan, atau baru saja teramati dan lu laporkan.",
      "Lu sedang menjawab pertanyaan yang menanyakan pelaku. Jawaban memakai partikel yang sama dengan yang dipakai pertanyaannya.",
      "Kalimat memakai pola keberadaan (あります・います), kemampuan (できます・わかる), atau rasa dan penilaian (すき・きらい・ほしい・じょうず・へた).",
      "Kata itu jadi subjek di dalam anak kalimat, walaupun topik utama kalimat memakai は.",
      "Kata kerja berbentuk keinginan 〜たい dan lu mau menonjolkan sasarannya, bukan tindakannya."
    ],
    avoid: [
      "Tema yang sudah mapan dan sedang dinilai atau dijelaskan. Itu wilayah は, dan memakai が di situ terasa seperti memperkenalkan ulang hal yang sudah dikenal.",
      "Objek kata kerja aksi transitif biasa. Sasaran tindakan memakai を.",
      "Kata yang sudah memakai は atau を pada klausa yang sama."
    ],
    attach: "Menempel di belakang kata yang disorot. Bisa digantikan も untuk makna 'juga', tetapi tidak boleh ditempeli は. Dalam pola keberadaan, が selalu datang setelah keterangan tempat に.",
    order: "Bisa di blok depan untuk kalimat tunggal, atau di tengah untuk anak kalimat. Dalam pola keberadaan urutannya tetap: tempat に, lalu yang ada が, lalu あります atau います."
  },
  {
    pid: "p-o", slot: "Slot objek / lintasan · blok 5",
    use: [
      "Kata itu benda yang dikenai kata kerja transitif — dibaca, dimakan, ditulis, dilihat, dikerjakan.",
      "Kata itu jalur yang dilewati atau disusuri gerakan, dengan kata kerja seperti 通る・歩く・渡る・曲がる・飛ぶ.",
      "Kata itu tempat atau kendaraan yang ditinggalkan, dengan kata kerja seperti 出る・降りる・卒業する.",
      "Lu menyatakan ingin melakukan sesuatu terhadap benda itu, atau menawarkan dan mengajak memakai bentuk 〜たい・〜ませんか・〜ましょうか."
    ],
    avoid: [
      "Pola keberadaan あります・います. Sasaran keberadaan memakai が, bukan を, tanpa kecuali.",
      "Kata kerja intransitif yang tidak membutuhkan sasaran. Memasang を di situ membuat kalimat tidak punya tempat untuk objek.",
      "Dua objek untuk satu kata kerja, kecuali memang ada dua lintasan yang berbeda dan keduanya benar-benar dilewati."
    ],
    attach: "Menempel di belakang benda sasaran. Bisa digantikan も, tidak boleh ditempeli は atau が. Untuk menjadikan objek sebagai tema, pakai pola objek dipindah ke depan lalu ditempeli は — bukan をは.",
    order: "Umumnya paling dekat dengan kata kerja di ujung. Kalau ada keterangan panggung で, urutan kanonisnya: tema は, panggung で, objek を, kata kerja."
  },
  {
    pid: "p-mo", slot: "Slot pengganti · mengikuti peran asli",
    use: [
      "Lu menambahkan hal yang setara dengan yang sudah disebut sebelumnya, baik orang, benda, maupun keterangan.",
      "Lu menyatakan dua hal sama-sama kena dengan pola A も B も, atau sama-sama tidak kena kalau kalimatnya negatif.",
      "Jumlah, harga, atau durasi terasa mengejutkan dan lu mau menekankan rasa 'sebanyak itu'.",
      "Lu mengubah kata tanya menjadi makna 'semua' atau 'tidak satu pun' — pasangkan dengan bentuk positif untuk 'semua' dan negatif untuk 'tidak satu pun'."
    ],
    avoid: [
      "Menumpuk も di atas は・が・を. Ketiganya harus dihapus lebih dulu, bukan dibiarkan lalu ditempeli も.",
      "Menghapus に・で・と・へ saat memasang も. Terhadap empat partikel ini, も bergabung menjadi にも・でも・とも・へも.",
      "Memakai も setelah kata tanya tanpa bentuk negatif padahal maksudnya 'tidak ada apa pun'."
    ],
    attach: "Menggantikan は・が・を sepenuhnya. Bergabung dengan に・で・と・へ menjadi satu kesatuan yang tidak boleh dipisah atau dibalik urutannya.",
    order: "Menempati posisi partikel yang digantikan, jadi posisinya mengikuti peran asli kata itu di kalimat — bisa di blok tema, objek, maupun keterangan."
  },
  {
    pid: "p-ni", slot: "Slot titik · blok 1, 3, 4",
    use: [
      "Kata itu titik akhir perpindahan, dengan kata kerja seperti 行く・来る・帰る・着く・乗る.",
      "Kata itu waktu yang bisa ditunjuk angka atau nama harinya: jam, hari, tanggal, bulan, tahun tertentu.",
      "Kalimat hanya menyatakan keberadaan tanpa kegiatan, dengan いる untuk makhluk hidup atau ある untuk benda mati.",
      "Kata itu penerima, lawan bicara, atau sumber belajar, dengan kata kerja seperti あげる・貸す・聞く・会う・習う・頼む.",
      "Lu menyatakan hasil akhir sebuah perubahan atau pilihan, dengan pola 〜になる atau 〜にする."
    ],
    avoid: [
      "Waktu relatif seperti 今日・明日・昨日・今・毎日・来週. Kata-kata ini berdiri tanpa partikel.",
      "Tempat berlangsungnya kegiatan. Kalau ada aksi di tempat itu, partikelnya で.",
      "Alat, kendaraan, bahan, atau bahasa yang dipakai. Semua sarana memakai で."
    ],
    attach: "Menempel di belakang titik. Boleh ditempeli は menjadi には untuk dijadikan tema, dan bergabung dengan も menjadi にも. Tidak boleh ditumpuk dengan で atau へ.",
    order: "Titik waktu biasanya di blok paling awal. Titik tujuan tepat sebelum kata kerja perpindahan. Tempat keberadaan datang sebelum subjek が dalam pola あります・います."
  },
  {
    pid: "p-de", slot: "Slot panggung & sarana · blok 3",
    use: [
      "Di tempat itu terjadi kegiatan nyata, bukan sekadar menyatakan berada.",
      "Kata itu alat, kendaraan, atau bahan yang dipakai untuk melakukan sesuatu.",
      "Kata itu bahasa atau cara yang dipakai untuk berkomunikasi atau menyelesaikan sesuatu.",
      "Kata itu sebab dari keadaan yang tidak disengaja, seperti sakit, kecelakaan, atau gangguan.",
      "Lu menyatakan batas jumlah, harga, atau durasi yang cukup untuk menyelesaikan sesuatu."
    ],
    avoid: [
      "Menyatakan keberadaan tanpa aksi. Keberadaan selalu memakai に.",
      "Titik tujuan kedatangan. Kalau kata kerjanya menyatakan tiba, pakai に atau へ.",
      "Orang yang menemani melakukan sesuatu. Teman melakukan kegiatan memakai と, karena orang bukan alat."
    ],
    attach: "Menempel di belakang panggung atau sarana. Boleh ditempeli は menjadi では, dan bergabung dengan も menjadi でも. Perlu diingat では juga merupakan pembuka bentuk negatif formal, jadi baca konteksnya.",
    order: "Umumnya setelah tema は dan sebelum objek を. Urutan kanonis kalimat kerja: tema は, panggung で, objek を, kata kerja di ujung."
  },
  {
    pid: "p-e", slot: "Slot arah · blok 3",
    use: [
      "Lu mau menonjolkan arah menuju, bukan fakta bahwa lu sampai di titik itu.",
      "Arahnya bukan nama tempat, seperti 前・後ろ・右・左・北・こちら・あちら.",
      "Lu menandai alamat tujuan surat, pesan, atau dokumen."
    ],
    avoid: [
      "Waktu, keberadaan, dan penerima. Tiga fungsi ini hanya boleh memakai に, tidak bisa digantikan へ.",
      "Kata kerja yang bukan perpindahan atau pengarahan. へ butuh kata kerja yang mengandung gerak atau arah.",
      "Menumpuk へ dengan に pada arah yang sama. Pilih satu: へ untuk arah, に untuk titik tiba."
    ],
    attach: "Menempel di belakang arah. Boleh ditempeli は menjadi へは untuk kontras, dan bergabung dengan も menjadi へも. Ditulis へ tetapi dibaca e sepanjang berfungsi sebagai partikel.",
    order: "Tepat sebelum kata kerja perpindahan, menggantikan posisi に kalau lu memilih menonjolkan arah. Dalam pengumuman dan bahasa tertulis formal, へ terasa lebih halus daripada に."
  },
  {
    pid: "p-to", slot: "Slot pengikat · di dalam blok",
    use: [
      "Ada orang yang melakukan kegiatan bersama lu, dan kegiatannya benar-benar dilakukan bersama.",
      "Lu menyambung beberapa kata benda menjadi daftar yang dianggap sudah lengkap.",
      "Lu mengutip ucapan, pikiran, atau isi tulisan sebelum kata kerja seperti 言う・思う・書く・読む・聞く.",
      "Lu membandingkan atau menawarkan dua pilihan, lalu menutupnya dengan kata tanya pilihan."
    ],
    avoid: [
      "Alat, kendaraan, atau sarana. Semua itu memakai で, bukan と.",
      "Daftar yang jelas belum lengkap dan cuma menyebut contoh. Untuk itu pakai や.",
      "Menyambung kata sifat atau kata kerja secara langsung. と hanya mengikat kata benda dan kutipan."
    ],
    attach: "Menempel di belakang kata terakhir dalam ikatan, atau tepat setelah penutup kutipan. Boleh ditempeli は menjadi とは yang sering dipakai untuk memberi definisi, dan bergabung dengan も menjadi とも.",
    order: "Blok 'bersama' biasanya sebelum objek を. Daftar と berdiri sebagai satu frasa utuh, lalu frasa itu secara utuh ditempeli partikel perannya sendiri supaya bisa masuk kalimat."
  },
  {
    pid: "p-no", slot: "Slot penyambung · di dalam blok",
    use: [
      "Kata benda pertama menerangkan kata benda kedua: kepemilikan, asal, jenis, bahan, isi, atau waktu.",
      "Lu mau mengubah seluruh kalimat menjadi kata benda supaya bisa ditempeli partikel peran.",
      "Lu membuat pertanyaan yang meminta penjelasan, bukan sekadar konfirmasi, dengan pola 〜のですか atau 〜んですか.",
      "Lu mengganti kata benda yang sudah jelas dari konteks supaya tidak diulang."
    ],
    avoid: [
      "Menempelkan kata sifat jenis い ke kata benda. Kata sifat い langsung menempel tanpa の.",
      "Menempel の langsung setelah kata kerja bentuk ます. Nominalisasi menuntut bentuk biasa lebih dulu.",
      "Menumpuk の lebih dari dua kali dalam satu frasa kalau masih bisa dipecah. Rantai panjang membuat kalimat berat dan sulit diproses pendengar."
    ],
    attach: "Menempel di antara dua kata benda, atau setelah kata kerja bentuk biasa untuk nominalisasi. Frasa の yang sudah jadi boleh ditempeli は・が・を・も persis seperti kata benda biasa.",
    order: "Di dalam frasa kata benda, selalu di antara penjelas dan yang dijelaskan — urutannya kebalik dari bahasa Indonesia. Untuk nominalisasi, の datang tepat sebelum partikel peran."
  }
];

export const COMBOS_OK: Combo[] = [
  { form: "には", note: "Keterangan tempat atau waktu diangkat jadi tema. Sangat sering dipakai untuk membuka pembicaraan soal tempat." },
  { form: "では", note: "Panggung aksi diangkat jadi tema. Bentuk yang sama juga membuka kalimat negatif formal — baca konteksnya." },
  { form: "とは", note: "Ikatan atau kutipan diangkat jadi tema. Pola khas untuk memberi definisi dan menjelaskan istilah." },
  { form: "へは", note: "Arah diangkat jadi tema atau dipakai untuk kontras arah." },
  { form: "にも", note: "'Juga ke / juga pada'. に tetap dipertahankan, も bergabung di belakangnya." },
  { form: "でも", note: "'Juga di / juga pakai'. Dalam konteks lain juga bermakna 'atau sesuatu seperti'." },
  { form: "とも", note: "'Juga bersama'. と tidak boleh dihapus saat memasang も." },
  { form: "へも", note: "'Juga ke arah'. Sama polanya dengan にも dan でも." },
  { form: "のは · のが · のを", note: "Frasa の atau kalimat yang dinominalisasi memegang peran seperti kata benda biasa." },
  { form: "A の B の C", note: "Rantai の dua tingkat masih wajar. Lebih dari itu sebaiknya dipecah jadi dua frasa." }
];
export const COMBOS_BAD: Combo[] = [
  { form: "はも", note: "も menggantikan は. Tulis も saja, bukan はも." },
  { form: "がも", note: "も menggantikan が. Hapus が, sisakan も." },
  { form: "をも", note: "も menggantikan を. Hapus を, sisakan も." },
  { form: "はが", note: "Dua peran sekaligus pada satu kata. Pisahkan jadi dua klausa kalau memang butuh keduanya." },
  { form: "をは / をが", note: "Objek dan tema atau penyorot berebut slot. Untuk menjadikan objek tema, pindahkan objek ke depan lalu pakai は saja." },
  { form: "にで / でに", note: "Titik dan panggung tidak bisa ditumpuk. Jalankan uji aksi versus keberadaan, lalu pilih satu." },
  { form: "へに / にへ", note: "Arah dan titik tidak ditumpuk. Pilih へ untuk arah atau に untuk kedatangan." },
  { form: "にも (dengan に dihapus)", note: "Menulis も saja padahal maksudnya 'juga ke'. Yang benar にも, dengan に tetap ada." },
  { form: "Vます + の", note: "Nominalisasi menuntut bentuk biasa. Bentuk ます tidak boleh langsung ditempeli の." },
  { form: "kata sifat い + の + kata benda", note: "Kata sifat い menempel langsung ke kata benda tanpa の." }
];

export const BUILD_STEPS: BuildStep[] = [
  { n: 1, title: "Kunci kata kerja di ujung", form: "… Vます / Vました / Vませんか", body: "Tentukan dulu aksi apa yang mau disampaikan dan tingkat kesopanan yang dipakai. Seluruh kalimat dibangun mundur dari titik ini. Kata kerja tidak boleh pindah dari ujung, jadi menetapkannya lebih dulu membuat semua keputusan lain jadi lebih mudah." },
  { n: 2, title: "Angkat tema dengan は", form: "topik は …", body: "Pilih satu hal yang sudah diketahui kedua pihak sebagai tema pembicaraan. Kalau tidak ada yang perlu dijadikan tema — misalnya lu cuma melaporkan sesuatu yang baru terlihat — lewati langkah ini dan langsung ke langkah tiga." },
  { n: 3, title: "Sorot pelaku baru dengan が", form: "A が …", body: "Pasang が hanya kalau ada hal yang baru muncul, sedang ditanya, atau jadi subjek anak kalimat. Jangan pernah memasang が dan は pada kata yang sama. Kalau polanya keberadaan atau kemampuan, が juga dipakai untuk sasarannya di langkah empat." },
  { n: 4, title: "Pasang objek dengan を", form: "A を V", body: "Kalau kata kerjanya transitif, tandai sasarannya dengan を. Kalau ternyata polanya あります・います・できます atau kata rasa, ganti slot ini ke が. Ini satu-satunya titik di mana slot objek berganti partikel." },
  { n: 5, title: "Isi keterangan ruang, waktu, dan sarana", form: "waktu に · tempat で · tujuan に/へ · alat で", body: "Untuk setiap keterangan tempat, jalankan uji tunggal: ada kegiatan berlangsung atau cuma keberadaan dan arah. Kegiatan pakai で, titik pakai に, arah pakai へ. Waktu relatif berdiri tanpa partikel, waktu spesifik pakai に." },
  { n: 6, title: "Rapikan isi tiap blok dengan と dan の", form: "A と B · A の B", body: "Selesaikan susunan di dalam blok lebih dulu: daftar dan teman dengan と, kepemilikan dan jenis dengan の. Setelah frasa jadi, blok itu tetap harus ditempeli partikel perannya sendiri supaya bisa masuk ke kalimat." },
  { n: 7, title: "Audit kombinasi dan urutan", form: "には ✓ · はも ✗ · V di ujung ✓", body: "Periksa tiga hal: tidak ada partikel ganda terlarang, kata kerja tetap di ujung, dan setiap blok membawa maksimal satu partikel peran. Kalau ada makna 'juga', pastikan は・が・を sudah dihapus sementara に・で・と・へ masih utuh di depan も." }
];