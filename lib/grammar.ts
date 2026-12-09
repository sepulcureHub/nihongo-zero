export type Seg = [string, string, string];
export interface ParticleUse { title: string; form: string; explain: string }
export interface ParticleCompare { other: string; note: string }
export interface Particle {
  id: string; jp: string; romaji: string; name: string; role: string; rule: string;
  trap?: string; color: string; sub: string;
  intro: string; uses: ParticleUse[]; compare: ParticleCompare[]; mistakes: string[]; memory: string;
}
export interface ParticlePattern { id: string; form: string; arti: string; note: string }
export interface GDrill { id: string; pid: string; seg: Seg; romaji: string; arti: string; hint: string }

export const PARTICLES: Particle[] = [
  {
    id: "p-wa", jp: "は", romaji: "wa", name: "Penanda topik", color: "var(--red)", sub: "2.2",
    role: "Menandai apa yang sedang dibicarakan — 'kalau soal A…'.",
    rule: "Ditempel setelah topik kalimat. Topik boleh orang, benda, waktu, atau tempat; sisanya adalah komentar tentang topik itu.",
    trap: "Ditulis は (ha) tapi dibaca wa — hanya ketika jadi partikel.",
    intro: "は adalah partikel paling sering muncul dalam bahasa Jepang, dan sekaligus yang paling sering disalahpahami. Dia bukan penanda subjek, melainkan penanda topik: dia mengangkat satu hal ke depan panggung, lalu seluruh sisa kalimat bertugas menjelaskan hal itu. Pola pikirnya kira-kira 'kalau soal A, nih…'. Karena itu satu kalimat Jepang bisa punya topik は dan subjek が sekaligus, dan keduanya tidak berebut posisi. Begitu lu paham bahwa は mengatur 'apa yang sedang kita bicarangkan' dan bukan 'siapa yang melakukan', separuh kebingungan partikel langsung hilang.",
    uses: [
      { title: "Menandai topik kalimat", form: "A は B", explain: "A diangkat jadi topik, B adalah keterangan tentang A. B bisa kata benda, kata sifat, atau kata kerja. Topik tidak harus pelaku aksi — dia cuma 'judul' kalimat. Inilah sebabnya kalimat Jepang sering terasa punya dua subjek kalau diterjemahkan mentah ke bahasa Indonesia." },
      { title: "Membuat kontras", form: "A は … , B は …", explain: "Kalau dua topik disejajarkan dengan は, otomatis muncul rasa pembanding: 'yang ini begini, yang itu begitu'. Bahkan satu は saja sering menyiratkan kontras tersembunyi — seolah ada hal lain yang tidak begitu. Nada kontras ini kuat sekali di percakapan sehari-hari." },
      { title: "Menumpang di partikel lain", form: "A には / A では / A とは", explain: "は bisa ditambahkan setelah に, で, atau と untuk menjadikan keterangan itu sebagai topik. Urutannya selalu partikel dulu, は belakangan. Ini pola yang sangat produktif dan bikin kalimat terasa rapi serta terarah." },
      { title: "Topik waktu dan situasi", form: "waktu は …", explain: "Waktu atau keadaan juga bisa jadi topik. Ini bukan penanda waktu aksi (itu tugas に), melainkan cara membuka pembicaraan: 'soal hari ini…', 'kalau besok…'. Bedakan baik-baik dari waktu yang ditempeli に." }
    ],
    compare: [
      { other: "が", note: "は mengangkat topik yang sudah sama-sama diketahui; が menyorot pelaku atau hal baru yang baru muncul ke panggung. Kalau ditanya 'siapa', jawabannya pakai が, bukan は." },
      { other: "も", note: "も bukan tambahan di atas は — dia menggantikan は. Menulis はも adalah kesalahan paling klasik pemula." },
      { other: "に", note: "waktu は = menjadikan waktu itu topik pembicaraan; waktu に = menandai kapan aksi terjadi. Fungsinya beda total walau menempel di kata yang sama." }
    ],
    mistakes: [
      "Menulis はも atau をも sekaligus. Pilih satu: も menendang は keluar.",
      "Membaca は sebagai 'ha' di dalam kalimat. Sebagai partikel selalu 'wa'.",
      "Memakai は untuk menjawab pertanyaan だれ (siapa). Yang ditanya justru pelakunya, jadi pakai が."
    ],
    memory: "Bayangkan は sebagai papan judul di atas kalimat: 'kalau soal yang ini…'. Sisanya isi berita."
  },
  {
    id: "p-ga", jp: "が", romaji: "ga", name: "Penanda subjek", color: "var(--blue)", sub: "2.3",
    role: "Menandai siapa atau apa yang melakukan / mengalami sesuatu.",
    rule: "Dipakai untuk info baru, keberadaan, kemampuan, keinginan, dan subjek di dalam klausa bawahan.",
    intro: "が adalah lampu sorot. Dia menunjuk satu hal dan bilang ' inilah yang melakukan, inilah yang ada, inilah yang terasa'. Kalau は mengatur panggung, が menyorot pemain di atas panggung itu. Karena sifatnya menyorot, が muncul terus di situasi ketika sesuatu baru pertama kali disebut, ketika lu melaporkan apa yang lu lihat barusan, dan ketika lu menyatakan kemampuan atau kesukaan. Menguasai pasangan は–が adalah tonggak terbesar dalam tata bahasa Jepang dasar.",
    uses: [
      { title: "Subjek informasi baru", form: "A が V", explain: "Ketika sesuatu baru muncul dalam percakapan atau baru teramati, subjeknya pakai が. Setelah hal itu jadi topik yang sudah dikenal, barulah dia pindah ke は. Pergeseran が → は inilah alur alami sebuah cerita Jepang." },
      { title: "Keberadaan", form: "tempat に A が あります / います", explain: "Pola keberadaan selalu punya dua partikel: に untuk tempatnya, が untuk yang ada. あります untuk benda mati dan tanaman, います untuk orang dan hewan. Jangan tukar が dengan を di pola ini." },
      { title: "Kemampuan, kesukaan, keinginan", form: "A が できます / すき / ほしい / たい", explain: "Kata-kata yang menyatakan bisa, suka, ingin, dan butuh cenderung menandai sasarannya dengan が, bukan を. Ini terasa aneh buat penutur bahasa Indonesia, jadi hafalkan sebagai satu paket pola." },
      { title: "Kata tanya sebagai subjek", form: "だれ が / なに が …", explain: "Kalau yang ditanya adalah pelakunya, kata tanya itu wajib pakai が dan jawabannya juga pakai が. Kata tanya tidak bisa jadi topik は, karena topik adalah hal yang sudah diketahui kedua pihak." },
      { title: "Subjek di klausa bawahan", form: "A が V とき / まえに / あとで", explain: "Di dalam anak kalimat, subjeknya pakai が walaupun topik utama kalimat pakai は. Ini aturan yang sangat konsisten dan langsung menaikkan level kalimat lu dari potongan pendek jadi kalimat bertingkat." }
    ],
    compare: [
      { other: "は", note: "が memperkenalkan atau menyorot; は membicarakan yang sudah dikenal. Kalimat yang sama bisa berubah nuansa total cuma dengan menukar keduanya." },
      { other: "を", note: "が menandai pelaku atau sasaran rasa; を menandai benda yang dikenai tindakan. Dengan kata kerja aksi biasa, benda sasarannya pakai を." },
      { other: "も", note: "も menggantikan が juga, bukan cuma は. Jadi 'juga' selalu menendang が keluar." }
    ],
    mistakes: [
      "Memakai は setelah だれ atau なに ketika menanyakan pelaku.",
      "Memakai を di pola keberadaan. Yang benar selalu が あります / が います.",
      "Memakai は untuk subjek di dalam anak kalimat, padahal seharusnya が."
    ],
    memory: "が = lampu sorot yang menunjuk dan bilang 'yang ini!'. Cocok untuk hal baru dan untuk jawaban 'siapa'."
  },
  {
    id: "p-o", jp: "を", romaji: "o", name: "Penanda objek", color: "var(--gold)", sub: "2.4",
    role: "Menandai apa yang dikenai tindakan.",
    rule: "Menempel pada benda sasaran kata kerja. Juga dipakai untuk jalur yang dilalui dan titik yang ditinggalkan.",
    trap: "Ditulis を (wo) tapi dibaca o — hanya ketika jadi partikel.",
    intro: "を adalah panah dari pelaku ke benda. Dia menjawab pertanyaan 'apa yang di-verb?'. Fungsi utamanya sederhana dan sangat konsisten, tapi ada dua pemakaian tambahan yang jarang diajarkan dan justru bikin kalimat lu terdengar alami: jalur yang dilalui dan tempat yang ditinggalkan. Menguasai tiga pemakaian ini membuat lu bisa memberi arah jalan, menceritakan perjalanan, dan bercerita keluar-masuk ruangan dengan tepat.",
    uses: [
      { title: "Objek langsung", form: "A を Vます", explain: "Benda yang dikenai tindakan ditempeli を. Ini pola paling produktif dalam bahasa Jepang dan jadi kerangka hampir semua kalimat kerja sehari-hari. Kata kerjanya harus transitif — yang memang butuh sasaran." },
      { title: "Jalur yang dilalui", form: "tempat を 通ります / あるきます / わたります / まがります", explain: "Kalau ada gerakan melewati atau menyusuri sesuatu, jalurnya pakai を walaupun dalam bahasa Indonesia terasa seperti 'di'. Ini kunci untuk memberi petunjuk jalan dan terdengar seperti penutur asli." },
      { title: "Titik yang ditinggalkan", form: "tempat を 出ます / おります / でます", explain: "Tempat yang lu tinggalkan atau lu turun dari situ pakai を. Bedakan dari に yang menandai titik tiba. Jadi satu perjalanan bisa punya を di awal dan に di akhir." },
      { title: "Sasaran keinginan melakukan", form: "A を Vたい / Vませんか", explain: "Kalau lu menyatakan ingin melakukan sesuatu terhadap sebuah benda, bendanya tetap pakai を. Pola ajakan dan tawaran juga memakai kerangka ini, jadi sangat sering muncul di percakapan." }
    ],
    compare: [
      { other: "が", note: "Untuk kata kerja aksi biasa, sasarannya を. Tapi untuk できます・すき・ほしい dan bentuk たい dari kata sifat rasa, sasarannya cenderung が." },
      { other: "で", note: "で menandai tempat terjadinya aksi; を menandai jalur yang dilewati aksi gerak. Tempat yang sama bisa pakai salah satu tergantung kata kerjanya." },
      { other: "に", note: "を untuk tempat yang ditinggalkan, に untuk tempat yang dituju. Sering berpasangan dalam satu kalimat perjalanan." }
    ],
    mistakes: [
      "Memakai を di pola あります / います. Keberadaan selalu が.",
      "Membaca を sebagai 'wo'. Sebagai partikel dibaca 'o'.",
      "Memakai で untuk jalur yang dilalui, padahal kata kerjanya gerak melewati — seharusnya を."
    ],
    memory: "を = panah lurus dari pelaku ke benda, atau garis lintasan yang lu lewati dan lu tinggalkan."
  },
  {
    id: "p-ni", jp: "に", romaji: "ni", name: "Titik tujuan & waktu", color: "var(--teal)", sub: "2.5",
    role: "Titik: ke mana, jam berapa, di mana berada, kepada siapa.",
    rule: "Menandai titik dalam ruang, waktu, dan hubungan. Bukan panggung aksi — itu tugas で.",
    intro: "に adalah pin yang lu tancapkan: di peta, di jam, di orang. Fungsinya paling banyak di antara semua partikel, tapi semuanya punya satu benang merah yang sama — menunjuk titik, bukan proses. Kalau lu memegang prinsip 'に = titik', lu bisa menurunkan sendiri hampir semua pemakaiannya tanpa menghafal daftar. Lawan sejatinya adalah で, yang menandai panggung tempat sesuatu berlangsung.",
    uses: [
      { title: "Tujuan kedatangan", form: "tempat に いきます / きます / かえります", explain: "Titik akhir perjalanan pakai に. Kata kerjanya harus mengandung makna tiba atau berpindah ke suatu titik. Kalau lu cuma mau menekankan arah tanpa titik tiba, itu wilayah へ." },
      { title: "Waktu spesifik", form: "jam / hari / tanggal に V", explain: "Waktu yang bisa ditunjuk angka atau nama harinya pakai に. Waktu relatif seperti 'kemarin', 'besok', 'sekarang', 'minggu depan' tidak pakai に. Aturan ini konsisten dan gampang diuji: bisa ditunjuk di kalender atau jam, boleh に." },
      { title: "Tempat keberadaan", form: "tempat に います / あります", explain: "Kalau tidak ada aksi dan hanya menyatakan berada, tempatnya pakai に. Begitu ada aktivitas di tempat itu, partikelnya berganti jadi で. Pasangan ini adalah ujian klasik yang wajib lu kuasai." },
      { title: "Penerima dan lawan bicara", form: "orang に あげます / ききます / あいます / ならいます", explain: "Orang yang menerima sesuatu, yang lu tanya, yang lu temui, atau yang jadi sumber belajar pakai に. Arahnya satu pihak menuju pihak lain, bukan melakukan bersama." },
      { title: "Hasil perubahan", form: "A に なります / します", explain: "Keadaan akhir dari sebuah perubahan pakai に. Pola ini bikin lu bisa bicara soal rencana, cita-cita, dan perubahan kondisi — sangat berguna di wawancara kerja." }
    ],
    compare: [
      { other: "で", note: "に = titik (tiba, berada, jam). で = panggung aksi. Tempat yang sama bisa pakai keduanya, tergantung kata kerjanya menyatakan keberadaan atau aktivitas." },
      { other: "へ", note: "に menekankan sampai di titik; へ menekankan arah menuju. へ tidak bisa dipakai untuk waktu maupun keberadaan." },
      { other: "と", note: "orang に = arah satu pihak ke pihak lain. orang と = melakukan bersama-sama. Bedanya terasa sekali di kata kerja seperti bertemu dan bicara." }
    ],
    mistakes: [
      "Memakai に untuk tempat berlangsungnya aktivitas. Kalau ada aksi, pakai で.",
      "Menempelkan に pada waktu relatif seperti 'besok' atau 'kemarin'.",
      "Memakai で untuk menyatakan keberadaan. Keberadaan selalu に."
    ],
    memory: "に = pin. Tancap di peta (tujuan, keberadaan), tancap di jam (waktu), tancap di orang (penerima)."
  },
  {
    id: "p-de", jp: "で", romaji: "de", name: "Tempat aksi & alat", color: "var(--green)", sub: "2.6",
    role: "Di mana sesuatu terjadi, pakai apa, dengan cara apa.",
    rule: "Kuncinya ada aksi atau sarana. Tanpa aksi, tempat kembali ke に.",
    intro: "で adalah panggung dan perkakas. Dia menjawab 'di mana kejadiannya' dan 'pakai apa'. Begitu lu sadar bahwa で selalu butuh sesuatu yang berlangsung atau sesuatu yang dipakai, semua pemakaiannya jadi masuk akal — termasuk pemakaian yang lebih jauh seperti sebab dan batas jumlah. Pasangan で dan に adalah pasangan yang paling sering diuji di semua tes bahasa Jepang tingkat dasar.",
    uses: [
      { title: "Tempat berlangsungnya aksi", form: "tempat で V", explain: "Kalau di tempat itu terjadi kegiatan, tempatnya pakai で. Uji cepatnya: ada kata kerja aksi? Pakai で. Cuma menyatakan berada? Pakai に. Uji ini berhasil hampir tanpa kecuali." },
      { title: "Alat dan sarana", form: "alat で V", explain: "Benda yang lu pakai untuk melakukan sesuatu ditempeli で, termasuk kendaraan. Ini menjawab 'dengan apa' dan sangat sering muncul di percakapan praktis soal transportasi dan perkakas." },
      { title: "Bahasa dan cara", form: "bahasa / cara で V", explain: "Bahasa yang dipakai bicara, atau cara melakukan sesuatu, masuk kategori sarana sehingga pakai で. Pola ini bikin lu bisa menawarkan diri memakai bahasa tertentu — berguna sekali di lingkungan kerja." },
      { title: "Sebab dan alasan", form: "sebab で …", explain: "Penyebab sebuah keadaan pakai で, biasanya untuk hal yang tidak disengaja seperti sakit, kecelakaan, atau gangguan. Ini pemakaian tingkat menengah yang bikin penjelasan lu terasa matang." },
      { title: "Batas jumlah dan waktu", form: "jumlah / durasi で …", explain: "Untuk menyatakan sesuatu selesai atau cukup dalam batas tertentu, batasnya pakai で. Berguna untuk bicara soal harga, waktu tempuh, dan target penyelesaian." }
    ],
    compare: [
      { other: "に", note: "で panggung aksi, に titik keberadaan atau tujuan. Ini pasangan yang wajib lu latih berpasangan, bukan terpisah." },
      { other: "を", note: "で menandai tempat kejadian; を menandai jalur yang dilewati gerakan. Kata kerja gerak melewati cenderung pakai を." },
      { other: "と", note: "alat で = memakai benda. orang と = bersama orang. Orang bukan alat, jadi jangan pakai で untuk teman pergi." }
    ],
    mistakes: [
      "Memakai で untuk menyatakan keberadaan tanpa aksi.",
      "Memakai に untuk tempat berlangsungnya kegiatan.",
      "Memakai で untuk orang yang menemani. Teman pergi pakai と."
    ],
    memory: "で = panggung plus perkakas. Ada yang berlangsung, atau ada yang dipakai."
  },
  {
    id: "p-e", jp: "へ", romaji: "e", name: "Arah perjalanan", color: "var(--info)", sub: "2.7",
    role: "Arah gerak — menekankan 'menuju', bukan titik tiba.",
    rule: "Hanya untuk arah. Tidak bisa untuk waktu, keberadaan, atau penerima.",
    trap: "Ditulis へ (he) tapi dibaca e — hanya ketika jadi partikel.",
    intro: "へ adalah tanda panah. Dia tidak peduli lu sampai atau tidak; yang dia peduli adalah arah hadap gerakan. Karena itu へ sering bisa ditukar dengan に untuk tujuan perjalanan, tapi rasanya sedikit berbeda: に terasa 'sampai di', へ terasa 'menghadap ke'. Di luar itu, へ punya wilayah sendiri yang tidak bisa dimasuki に, yaitu arah abstrak dan tujuan surat.",
    uses: [
      { title: "Arah perjalanan", form: "tempat へ いきます / きます / かえります", explain: "Untuk kata kerja perpindahan, へ dan に dua-duanya benar. Pilih へ kalau lu mau menekankan arah atau suasana berangkat, pilih に kalau mau menekankan titik tiba. Di percakapan formal dan pengumuman, へ terasa lebih halus." },
      { title: "Arah abstrak", form: "まえ / うしろ / きた / みぎ へ", explain: "Arah yang bukan nama tempat tetap pakai へ. Ini wilayah yang に tidak bisa masuki, dan sangat berguna untuk memberi petunjuk jalan atau mengatur posisi." },
      { title: "Tujuan surat dan pesan", form: "orang へ の てがみ / メッセージ", explain: "Alamat tujuan sebuah tulisan pakai へ. Ini pemakaian khas yang bikin lu bisa menulis alamat surat atau judul pesan dengan benar." }
    ],
    compare: [
      { other: "に", note: "へ arah, に titik. Untuk tujuan perjalanan keduanya bisa; untuk waktu, keberadaan, dan penerima hanya に yang boleh." },
      { other: "を", note: "を menandai jalur yang dilewati atau tempat yang ditinggalkan; へ menandai arah yang dituju. Keduanya bisa muncul dalam satu kalimat perjalanan." }
    ],
    mistakes: [
      "Memakai へ untuk waktu atau keberadaan. Itu wilayah に.",
      "Membaca へ sebagai 'he'. Sebagai partikel dibaca 'e'.",
      "Menganggap へ dan に selalu bisa ditukar. Hanya untuk arah perpindahan."
    ],
    memory: "へ = anak panah di papan petunjuk. Dia menunjuk arah, bukan mencatat kedatangan."
  },
  {
    id: "p-to", jp: "と", romaji: "to", name: "Bersama & daftar", color: "var(--warn)", sub: "2.8",
    role: "'Dengan' seseorang, atau 'dan' antar kata benda.",
    rule: "Daftar dengan と dianggap lengkap. Untuk daftar yang belum habis, pakai や.",
    intro: "と adalah tali pengikat. Dia mengikat dua kata benda jadi satu daftar, atau mengikat lu dengan orang yang menemani. Selain dua fungsi utama itu, と juga jadi penanda kutipan — fungsi yang sangat penting begitu lu mulai melaporkan ucapan orang, menyampaikan pesan, atau menyatakan pendapat. Di lingkungan kerja, と kutipan ini muncul terus menerus.",
    uses: [
      { title: "Bersama seseorang", form: "orang と V", explain: "Teman melakukan sesuatu pakai と. Ini berbeda dari に yang menandai lawan satu arah. Kalau kegiatannya dilakukan berdua atau bersama-sama, pilih と." },
      { title: "Daftar lengkap", form: "A と B (と C)", explain: "と menyambung kata benda dan menyiratkan daftarnya sudah habis. Kalau lu cuma menyebut contoh dan masih ada yang lain, pakai や. Perbedaan halus ini sering muncul di soal pilihan ganda." },
      { title: "Kutipan dan isi pikiran", form: "「…」と いいます / おもいます / かいてあります", explain: "Isi ucapan, pikiran, atau tulisan dibungkus lalu ditempeli と. Ini fondasi untuk melaporkan pesan atasan, menyampaikan ulang instruksi, dan menyatakan pendapat — keterampilan inti di tempat kerja Jepang." },
      { title: "Perbandingan dua pilihan", form: "A と B と どちらが …", explain: "Untuk menawarkan atau membandingkan dua hal, keduanya diikat と lalu ditutup kata tanya pilihan. Pola ini sangat sering dipakai saat menawarkan sesuatu kepada orang lain." }
    ],
    compare: [
      { other: "や", note: "と daftar lengkap, や daftar contoh yang belum habis. Memilih yang tepat bikin kalimat lu terdengar presisi." },
      { other: "に", note: "orang と berarti melakukan bersama, orang に satu arah. Bertemu dan bicara bisa pakai keduanya dengan nuansa berbeda." },
      { other: "で", note: "と untuk orang yang menemani, で untuk alat yang dipakai. Jangan pakai で untuk teman." }
    ],
    mistakes: [
      "Memakai と untuk alat atau kendaraan. Sarana pakai で.",
      "Memakai と untuk daftar yang jelas belum lengkap. Pakai や.",
      "Lupa menaruh と setelah kutipan sebelum kata kerja seperti 'bilang' atau 'pikir'."
    ],
    memory: "と = tali simpul. Mengikat 'dan', mengikat 'dengan', dan mengikat isi kutipan."
  },
  {
    id: "p-mo", jp: "も", romaji: "mo", name: "Juga / sama", color: "var(--danger)", sub: "2.9",
    role: "'Juga' — menggantikan は・が・を, bukan ditambahkan.",
    rule: "も menendang は・が・を keluar, tapi bergabung dengan に・で・と menjadi にも・でも・とも.",
    intro: "も kelihatan sederhana karena artinya cuma 'juga', tapi justru di sini pemula paling sering salah susun. Aturan intinya: も tidak ditumpuk di atas は, が, atau を — dia menggantikannya. Sementara terhadap に, で, dan と, dia justru bergabung jadi satu kesatuan. Selain 'juga', も punya tiga pemakaian lanjutan yang sangat ekspresif: menyatakan dua-duanya, menyatakan jumlah yang mengejutkan, dan mengubah kata tanya menjadi 'semua' atau 'tidak ada'.",
    uses: [
      { title: "Juga", form: "A も …", explain: "Untuk menambahkan hal yang sama dengan yang sudah disebut, ganti partikel lama dengan も. Ini pemakaian paling sering dan wajib jadi refleks, bukan hasil mikir." },
      { title: "Dua-duanya atau tidak keduanya", form: "A も B も …", explain: "Mengulang も pada dua hal menyatakan keduanya kena. Kalau kalimatnya negatif, artinya jadi 'tidak satu pun'. Pola ini bikin lu bisa menjawab pertanyaan pilihan dengan tegas." },
      { title: "Jumlah yang mengejutkan", form: "jumlah も …", explain: "Menempelkan も pada jumlah memberi rasa 'sebanyak itu!'. Ini cara alami untuk menunjukkan keterkejutan soal harga, durasi, atau banyaknya sesuatu." },
      { title: "Kata tanya jadi semua atau nol", form: "だれも / なにも / いつも + negatif", explain: "Kata tanya ditambah も lalu diikuti bentuk negatif menghasilkan makna 'tidak ada siapa-siapa' atau 'tidak ada apa pun'. Dengan bentuk positif, maknanya jadi 'semua'. Ini pola yang sangat sering muncul di percakapan sehari-hari." }
    ],
    compare: [
      { other: "は", note: "は mengangkat topik, も menambahkan topik yang setara dengan yang sebelumnya. Tidak boleh ditulis berurutan." },
      { other: "が", note: "も menggantikan が juga. Jadi kalau sebelumnya subjek pakai が, saat jadi 'juga' partikelnya hilang dan diganti も." },
      { other: "に・で・と", note: "Terhadap tiga partikel ini, も tidak menggantikan tapi bergabung, menghasilkan にも・でも・とも." }
    ],
    mistakes: [
      "Menulis はも, がも, atau をも. Salah semua — pilih も saja.",
      "Menghapus に saat ingin bilang 'juga ke…'. Yang benar にも, bukan も saja.",
      "Lupa bentuk negatif setelah なにも atau だれも ketika maksudnya 'tidak ada'."
    ],
    memory: "も = kata 'juga' yang berdiri sendiri. Dia menendang は・が・を, tapi bersalaman dengan に・で・と."
  },
  {
    id: "p-no", jp: "の", romaji: "no", name: "Kepemilikan & penghubung", color: "var(--ok)", sub: "2.10",
    role: "'Milik', atau menyambung dua kata benda jadi satu frasa.",
    rule: "A の B = B-nya A. Urutannya kebalik dari bahasa Indonesia.",
    intro: "の adalah lem antar kata benda. Arah bacanya kebalik dari bahasa Indonesia: yang di depan menjelaskan yang di belakang. Selain kepemilikan, の juga menandai asal, jenis, dan isi — dan yang paling penting untuk naik level, の bisa mengubah seluruh kalimat menjadi kata benda. Kemampuan nominalisasi inilah yang membuka pintu ke kalimat panjang yang terasa dewasa.",
    uses: [
      { title: "Kepemilikan", form: "A の B", explain: "B adalah milik A. Ingat arahnya dibalik dari bahasa Indonesia, dan ini harus jadi refleks karena kesalahan urutan di sini bikin makna terbalik total." },
      { title: "Asal, jenis, dan isi", form: "negara / bahan / topik の B", explain: "の tidak cuma soal milik, tapi juga asal dan jenis. Pola ini bikin lu bisa menyebut produk, makanan, atau bidang pekerjaan dengan presisi tanpa butuh kata sifat baru." },
      { title: "Nominalisasi kalimat", form: "V-biasa の が すき / の は むずかしい", explain: "の membungkus seluruh kalimat jadi satu kata benda sehingga bisa ditempeli partikel. Ini kunci untuk bilang 'melakukan X itu menyenangkan' atau 'bahwa X itu sulit'. Tanpa の, kalimat lu akan terus pendek-pendek." },
      { title: "Pertanyaan penjelas", form: "… のですか / んですか", explain: "の di akhir kalimat sebelum か membuat pertanyaan terasa meminta penjelasan, bukan sekadar konfirmasi. Nadanya lebih hangat dan terlibat, sangat berguna saat mengobrol dengan rekan kerja." },
      { title: "Rantai bertumpuk", form: "A の B の C", explain: "の bisa ditumpuk untuk frasa panjang. Tapi lebih dari dua tumpukan mulai terasa berat, jadi penutur asli biasanya memecahnya. Tahu batas ini bikin tulisan lu lebih enak dibaca." }
    ],
    compare: [
      { other: "な", note: "の menyambung kata benda dengan kata benda. な menyambung kata sifat jenis な ke kata benda. Jangan tertukar." },
      { other: "と", note: "と menyambung setara ('dan'); の menyambung menerangkan ('milik / jenis'). A と B berbeda makna dari A の B." }
    ],
    mistakes: [
      "Membalik urutan pemilik dan yang dimiliki karena mengikuti pola bahasa Indonesia.",
      "Memakai の untuk menempelkan kata sifat jenis い ke kata benda.",
      "Menempelkan の langsung setelah kata kerja bentuk ます. Nominalisasi butuh bentuk biasa."
    ],
    memory: "の = 'nya / milik', dan sekaligus pembungkus yang mengubah kalimat jadi benda."
  }
];
export const PARTICLE_MAP: Record<string, Particle> = Object.fromEntries(PARTICLES.map(p => [p.id, p]));

export const PATTERNS: ParticlePattern[] = [
  { id: "pt1", form: "A は B です", arti: "A adalah B", note: "Kalimat nominal paling dasar. です menandai kesopanan, bukan kata kerja 'adalah'. Topiknya diangkat dengan は." },
  { id: "pt2", form: "A は B じゃ ありません", arti: "A bukan B", note: "Bentuk negatif dari です. Versi lebih formal memakai では ありません — di situ terlihat は menumpang setelah で." },
  { id: "pt3", form: "A は B ですか", arti: "Apakah A itu B?", note: "Cukup tambahkan か di ujung. Bahasa Jepang tidak butuh tanda tanya untuk membentuk pertanyaan." },
  { id: "pt4", form: "tempat に A が あります / います", arti: "Di tempat ada A", note: "Dua partikel wajib: に untuk tempat keberadaan, が untuk yang ada. あります benda mati, います makhluk hidup." },
  { id: "pt5", form: "tempat で objek を Vます", arti: "Melakukan sesuatu di tempat", note: "Kerangka kalimat kerja sehari-hari: panggung で, objek を, lalu aksi. Tiga partikel, tiga peran berbeda." },
  { id: "pt6", form: "waktu に tujuan へ / に Vます", arti: "Berpindah ke tujuan pada waktu", note: "に untuk waktu spesifik, へ atau に untuk arah. Urutan blok bisa digeser selama partikelnya tetap benar." }
];

export const DRILLS: GDrill[] = [
  { id: "d01", pid: "p-wa", seg: ["わたし", "は", " インドネシアじんです。"], romaji: "watashi wa indoneshia-jin desu.", arti: "Saya orang Indonesia.", hint: "Yang dibicarakan = saya. Ini topik, bukan subjek aksi." },
  { id: "d02", pid: "p-wa", seg: ["それ", "は", " わたしの かばんです。"], romaji: "sore wa watashi no kaban desu.", arti: "Itu tas saya.", hint: "Pola A は B です — menjelaskan sesuatu." },
  { id: "d03", pid: "p-wa", seg: ["にほんご", "は", " おもしろいです。"], romaji: "nihongo wa omoshiroi desu.", arti: "Bahasa Jepang menarik.", hint: "Komentar tentang bahasa Jepang." },
  { id: "d04", pid: "p-wa", seg: ["あした", "は", " やすみです。"], romaji: "ashita wa yasumi desu.", arti: "Besok libur.", hint: "Waktu jadi topik kalimat." },
  { id: "d05", pid: "p-wa", seg: ["この りょうり", "は", " おいしいです。"], romaji: "kono ryōri wa oishii desu.", arti: "Masakan ini enak.", hint: "Topik + sifat." },
  { id: "d06", pid: "p-ga", seg: ["だれ", "が", " きますか。"], romaji: "dare ga kimasu ka.", arti: "Siapa yang datang?", hint: "Yang ditanya justru pelakunya." },
  { id: "d07", pid: "p-ga", seg: ["いぬ", "が", " います。"], romaji: "inu ga imasu.", arti: "Ada anjing.", hint: "Keberadaan makhluk hidup → います." },
  { id: "d08", pid: "p-ga", seg: ["えいご", "が", " すこし できます。"], romaji: "eigo ga sukoshi dekimasu.", arti: "Saya bisa sedikit bahasa Inggris.", hint: "Kemampuan (できます) pakai partikel ini." },
  { id: "d09", pid: "p-ga", seg: ["ドア", "が", " あいています。"], romaji: "doa ga aite imasu.", arti: "Pintunya terbuka.", hint: "Keadaan benda yang teramati." },
  { id: "d10", pid: "p-ga", seg: ["ゆき", "が", " ふっています。"], romaji: "yuki ga futte imasu.", arti: "Salju sedang turun.", hint: "Fenomena alam sebagai subjek." },
  { id: "d11", pid: "p-o", seg: ["ごはん", "を", " たべます。"], romaji: "gohan o tabemasu.", arti: "Makan nasi.", hint: "Nasi = yang dimakan." },
  { id: "d12", pid: "p-o", seg: ["テレビ", "を", " みます。"], romaji: "terebi o mimasu.", arti: "Menonton TV.", hint: "TV = objek tontonan." },
  { id: "d13", pid: "p-o", seg: ["しごと", "を", " します。"], romaji: "shigoto o shimasu.", arti: "Bekerja.", hint: "Pola benda + します." },
  { id: "d14", pid: "p-o", seg: ["おんがく", "を", " ききます。"], romaji: "ongaku o kikimasu.", arti: "Mendengar musik.", hint: "Musik = yang didengar." },
  { id: "d15", pid: "p-o", seg: ["てがみ", "を", " かきます。"], romaji: "tegami o kakimasu.", arti: "Menulis surat.", hint: "Surat = hasil tulisan." },
  { id: "d16", pid: "p-ni", seg: ["にほん", "に", " いきます。"], romaji: "nihon ni ikimasu.", arti: "Pergi ke Jepang.", hint: "Titik tujuan kedatangan." },
  { id: "d17", pid: "p-ni", seg: ["へや", "に", " います。"], romaji: "heya ni imasu.", arti: "Ada di kamar.", hint: "Keberadaan, bukan aksi." },
  { id: "d18", pid: "p-ni", seg: ["せんせい", "に", " ききます。"], romaji: "sensei ni kikimasu.", arti: "Bertanya ke guru.", hint: "Guru = penerima pertanyaan." },
  { id: "d19", pid: "p-ni", seg: ["げつようび", "に", " あいます。"], romaji: "getsuyōbi ni aimasu.", arti: "Bertemu hari Senin.", hint: "Waktu spesifik (hari)." },
  { id: "d20", pid: "p-ni", seg: ["しちじはん", "に", " でます。"], romaji: "shichiji-han ni demasu.", arti: "Berangkat jam setengah delapan.", hint: "Jam = titik waktu." },
  { id: "d21", pid: "p-de", seg: ["いえ", "で", " たべます。"], romaji: "ie de tabemasu.", arti: "Makan di rumah.", hint: "Ada aksi makan → panggungnya pakai partikel ini." },
  { id: "d22", pid: "p-de", seg: ["はし", "で", " たべます。"], romaji: "hashi de tabemasu.", arti: "Makan pakai sumpit.", hint: "Alat yang dipakai." },
  { id: "d23", pid: "p-de", seg: ["えき", "で", " あいます。"], romaji: "eki de aimasu.", arti: "Bertemu di stasiun.", hint: "Lokasi terjadinya aksi bertemu." },
  { id: "d24", pid: "p-de", seg: ["ひこうき", "で", " いきます。"], romaji: "hikōki de ikimasu.", arti: "Pergi naik pesawat.", hint: "Sarana transportasi = alat." },
  { id: "d25", pid: "p-de", seg: ["かいしゃ", "で", " はたらきます。"], romaji: "kaisha de hatarakimasu.", arti: "Bekerja di perusahaan.", hint: "Tempat beraksi, bukan titik tiba." },
  { id: "d26", pid: "p-e", seg: ["あした にほん", "へ", " たちます。"], romaji: "ashita nihon e tachimasu.", arti: "Besok berangkat ke Jepang.", hint: "Menekankan arah menuju." },
  { id: "d27", pid: "p-e", seg: ["いえ", "へ", " かえります。"], romaji: "ie e kaerimasu.", arti: "Pulang ke rumah.", hint: "Arah pulang." },
  { id: "d28", pid: "p-e", seg: ["うみ", "へ", " いきます。"], romaji: "umi e ikimasu.", arti: "Pergi ke laut.", hint: "Arah gerak, dibaca e." },
  { id: "d29", pid: "p-e", seg: ["まえ", "へ", " すすみます。"], romaji: "mae e susumimasu.", arti: "Maju ke depan.", hint: "Arah, bukan titik tiba." },
  { id: "d30", pid: "p-e", seg: ["そと", "へ", " でます。"], romaji: "soto e demasu.", arti: "Keluar ke luar.", hint: "Arah keluar." },
  { id: "d31", pid: "p-to", seg: ["せんせい", "と", " はなします。"], romaji: "sensei to hanashimasu.", arti: "Berbicara dengan guru.", hint: "Lawan bicara = 'dengan'." },
  { id: "d32", pid: "p-to", seg: ["いぬ", "と", " ねこ"], romaji: "inu to neko", arti: "Anjing dan kucing.", hint: "Daftar kata benda lengkap." },
  { id: "d33", pid: "p-to", seg: ["あに", "と", " いきます。"], romaji: "ani to ikimasu.", arti: "Pergi dengan kakak.", hint: "Teman pergi." },
  { id: "d34", pid: "p-to", seg: ["これ", "と", " それ"], romaji: "kore to sore", arti: "Ini dan itu.", hint: "Menyambung dua benda." },
  { id: "d35", pid: "p-to", seg: ["かぞく", "と", " たべます。"], romaji: "kazoku to tabemasu.", arti: "Makan bersama keluarga.", hint: "Bersama siapa." },
  { id: "d36", pid: "p-mo", seg: ["わたし", "も", " いきたいです。"], romaji: "watashi mo ikitai desu.", arti: "Saya juga mau pergi.", hint: "'Juga' — menendang は keluar." },
  { id: "d37", pid: "p-mo", seg: ["かれ", "も", " きます。"], romaji: "kare mo kimasu.", arti: "Dia juga datang.", hint: "Menambahkan orang yang sama-sama datang." },
  { id: "d38", pid: "p-mo", seg: ["きょう", "も", " あついです。"], romaji: "kyō mo atsui desu.", arti: "Hari ini juga panas.", hint: "Sama seperti kemarin." },
  { id: "d39", pid: "p-mo", seg: ["それ", "も", " ください。"], romaji: "sore mo kudasai.", arti: "Itu juga, tolong.", hint: "Tambahan permintaan." },
  { id: "d40", pid: "p-mo", seg: ["にほんご", "も", " べんきょうします。"], romaji: "nihongo mo benkyō shimasu.", arti: "Belajar bahasa Jepang juga.", hint: "Selain yang lain, ini juga." },
  { id: "d41", pid: "p-no", seg: ["これは わたし", "の", " かばんです。"], romaji: "kore wa watashi no kaban desu.", arti: "Ini tas saya.", hint: "Kepemilikan: tas milik saya." },
  { id: "d42", pid: "p-no", seg: ["にほん", "の", " たべもの"], romaji: "nihon no tabemono", arti: "Makanan Jepang.", hint: "Benda + asal/sifat." },
  { id: "d43", pid: "p-no", seg: ["かいしゃ", "の", " ひと"], romaji: "kaisha no hito", arti: "Orang perusahaan.", hint: "Menyambung dua kata benda." },
  { id: "d44", pid: "p-no", seg: ["ともだち", "の", " いえ"], romaji: "tomodachi no ie", arti: "Rumah teman.", hint: "Rumah milik teman." },
  { id: "d45", pid: "p-no", seg: ["きょう", "の", " しごと"], romaji: "kyō no shigoto", arti: "Pekerjaan hari ini.", hint: "Waktu + benda." }
];
export const drillAnswer = (d: GDrill) => d.seg[1];
export const drillBlank = (d: GDrill) => `${d.seg[0]}＿＿${d.seg[2]}`;
export const segJoin = (s: Seg) => s.join("");