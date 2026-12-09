export interface ExtraUse { title: string; form: string; explain: string }
export interface ExtraParticle {
  id: string; jp: string; romaji: string; name: string; role: string; rule: string;
  trap?: string; color: string; uses: ExtraUse[]; compare: { other: string; note: string }[];
  mistakes: string[]; memory: string;
}
export interface ExtraDrill { id: string; pid: string; seg: [string, string, string]; romaji: string; arti: string; hint: string }

export const EXTRA_PARTICLES: ExtraParticle[] = [
  {
    id: "x-ya", jp: "や", romaji: "ya", name: "Daftar contoh", color: "var(--gold)",
    role: "Menyambung kata benda sebagai contoh, bukan daftar lengkap.",
    rule: "A や B menyiratkan masih ada yang lain yang tidak disebut. Sering ditutup dengan など atau とか.",
    uses: [
      { title: "Menyebut sebagian contoh", form: "A や B (など)", explain: "Dipakai saat lu menyebut dua atau tiga contoh dari kumpulan yang lebih besar. Pendengar paham daftarnya belum habis, jadi tidak menuntut kelengkapan." },
      { title: "Menutup dengan など", form: "A や B など", explain: "など menegaskan makna 'dan sebagainya'. Kombinasi や…など adalah pola paling umum di tulisan formal dan penjelasan." },
      { title: "Contoh kegiatan", form: "V-biasa の や N", explain: "Kegiatan yang dinominalisasi dengan の bisa ikut masuk daftar や, jadi lu bisa mencampur benda dan aktivitas dalam satu contoh." }
    ],
    compare: [
      { other: "と", note: "と menyiratkan daftarnya lengkap dan habis. や menyiratkan masih ada yang lain. Memilih yang tepat membuat kalimat lu presisi." },
      { other: "とか", note: "とか versi lebih kasual dari や. Untuk percakapan santai boleh, untuk tulisan formal pakai や." }
    ],
    mistakes: ["Memakai や padahal semua anggota sudah disebut — seharusnya と.", "Memakai や untuk menyambung kata kerja secara langsung tanpa の."],
    memory: "や = 'misalnya'. Membuka daftar, tidak menutupnya."
  },
  {
    id: "x-kara", jp: "から", romaji: "kara", name: "Titik awal & sebab", color: "var(--red)",
    role: "Dari mana sesuatu mulai, atau karena apa sesuatu terjadi.",
    rule: "Menempel pada titik awal ruang dan waktu, atau pada klausa sebab. Urutannya selalu から dulu, baru partikel lain seperti は atau も.",
    uses: [
      { title: "Titik awal tempat", form: "tempat から …", explain: "Menandai lokasi tempat gerakan atau rentang dimulai. Sering berpasangan dengan まで di ujung lain rentang." },
      { title: "Titik awal waktu", form: "waktu から …", explain: "Menandai jam, hari, atau tanggal saat sesuatu mulai. Berbeda dengan に yang menandai satu titik waktu tunggal tanpa makna rentang." },
      { title: "Sebab atau alasan", form: "klausa から、 hasil", explain: "Setelah kalimat bentuk biasa, から berarti 'karena'. Subjektif dan wajar dipakai untuk alasan pribadi, perintah, atau ajakan." },
      { title: "Bahan atau sumber", form: "bahan から できます", explain: "Menandai bahan asal sebuah proses atau sumber informasi yang lu terima." }
    ],
    compare: [
      { other: "まで", note: "から titik awal, まで titik akhir. Keduanya sering muncul bersama membentuk rentang." },
      { other: "ので", note: "から terasa subjektif dan tegas, ので terasa objektif dan lebih sopan. Untuk atasan, ので lebih aman." }
    ],
    mistakes: ["Memakai に untuk rentang waktu yang jelas punya awal dan akhir.", "Menulis からは sebagai はから — urutan partikel tidak boleh dibalik."],
    memory: "から = garis start. Bisa start tempat, start waktu, atau start alasan."
  },
  {
    id: "x-made", jp: "まで", romaji: "made", name: "Titik akhir & batas", color: "var(--blue)",
    role: "Sampai mana sesuatu berlangsung, atau sejauh apa batasnya.",
    rule: "Menempel pada titik akhir ruang, waktu, atau kadar. Tidak membutuhkan partikel peran tambahan.",
    uses: [
      { title: "Titik akhir tempat", form: "tempat まで …", explain: "Menandai lokasi tujuan akhir sebuah gerakan atau rentang. Pasangan alami dari から." },
      { title: "Titik akhir waktu", form: "waktu まで …", explain: "Menandai batas waktu sebuah kegiatan berakhir. Sangat sering dipakai untuk jam kerja, tenggat, dan jadwal." },
      { title: "Batas kadar", form: "kadar まで …", explain: "Menandai sejauh apa sesuatu dilakukan, misalnya sampai lelah atau sampai selesai. Berguna untuk menyatakan intensitas." },
      { title: "Bahkan sampai", form: "N まで …", explain: "Dalam konteks tertentu まで bermakna 'bahkan', menunjukkan sesuatu yang di luar perkiraan ikut terjadi." }
    ],
    compare: [
      { other: "に", note: "に menandai titik tiba satu arah. まで menekankan seluruh rentang sampai titik itu tercapai." },
      { other: "から", note: "から awal, まで akhir. Kalau hanya satu yang muncul, lu tetap tahu sisi mana yang dimaksud." }
    ],
    mistakes: ["Menambahkan を setelah まで. まで sudah cukup sendiri.", "Memakai まで untuk waktu relatif tanpa batas yang jelas."],
    memory: "まで = garis finis. Dipakai untuk tempat, waktu, dan kadar."
  },
  {
    id: "x-yori", jp: "より", romaji: "yori", name: "Pembanding", color: "var(--teal)",
    role: "Menandai pihak yang jadi tolok banding.",
    rule: "A は B より … berarti A lebih … daripada B. Yang ditempeli より adalah pembandingnya, bukan yang dinilai.",
    uses: [
      { title: "Perbandingan langsung", form: "A は B より adj", explain: "B jadi tolok banding, A yang dinilai. Ini kesalahan urutan paling umum pemula Indonesia karena terasa terbalik." },
      { title: "Pilihan lebih baik", form: "A より B のほうが …", explain: "Pola ini menempatkan yang unggul di belakang dan terasa lebih alami saat menyatakan preferensi." },
      { title: "Perbandingan tindakan", form: "V1 より V2 のほうが …", explain: "Dua kegiatan bisa dibandingkan dengan pola yang sama, asal keduanya dinominalisasi atau berbentuk biasa." }
    ],
    compare: [
      { other: "ほど", note: "より menyatakan lebih dari. ほど dengan negatif menyatakan tidak se-. Keduanya pasangan penting dalam perbandingan." },
      { other: "から", note: "から titik asal, より tolok banding. Bunyinya mirip tapi fungsinya sama sekali berbeda." }
    ],
    mistakes: ["Membalik urutan sehingga yang dinilai malah ditempeli より.", "Memakai より tanpa pihak pembanding yang jelas."],
    memory: "より = 'daripada'. Yang menempel padanya adalah yang dikalahkan."
  },
  {
    id: "x-ka", jp: "か", romaji: "ka", name: "Penanda tanya & pilihan", color: "var(--info)",
    role: "Mengubah kalimat jadi pertanyaan, atau menandai pilihan.",
    rule: "Di ujung kalimat sopan, か membuat pertanyaan tanpa perlu tanda tanya. Di tengah, A か B berarti 'A atau B'.",
    uses: [
      { title: "Pertanyaan sopan", form: "kalimat か", explain: "Cukup tambahkan か di ujung. Bahasa Jepang tidak membutuhkan tanda tanya, dan intonasi naik sudah cukup dalam percakapan." },
      { title: "Pilihan alternatif", form: "A か B", explain: "Menyambung dua kemungkinan. Berbeda dengan と yang berarti 'dan', か berarti 'atau'." },
      { title: "Pertanyaan tidak langsung", form: "いつか / だれか / なにか", explain: "Kata tanya ditambah か menjadi makna 'suatu saat', 'seseorang', 'sesuatu' yang belum tertentu." },
      { title: "Memastikan ulang", form: "kalimat ですか", explain: "Bentuk paling sering dipakai di tempat kerja untuk mengonfirmasi instruksi tanpa terdengar menantang." }
    ],
    compare: [
      { other: "ね", note: "か meminta informasi baru. ね meminta persetujuan atas informasi yang sudah sama-sama diketahui." },
      { other: "と", note: "A か B = A atau B. A と B = A dan B. Satu huruf mengubah makna total." }
    ],
    mistakes: ["Menambahkan tanda tanya setelah か dalam tulisan formal.", "Memakai か untuk kalimat kasual dengan atasan — terdengar terlalu langsung."],
    memory: "か = tanda tanya yang diucapkan, atau kata 'atau'."
  },
  {
    id: "x-ne", jp: "ね", romaji: "ne", name: "Mencari kesepakatan", color: "var(--green)",
    role: "Mengajak lawan bicara setuju atau merasa sejalan.",
    rule: "Di ujung kalimat, ね mengasumsikan pendengar sudah tahu atau akan setuju. Membuat nada terasa hangat.",
    uses: [
      { title: "Meminta persetujuan", form: "kalimat ね", explain: "Dipakai saat lu yakin pendengar sepakat. Ini perekat sosial paling penting dalam percakapan Jepang sehari-hari." },
      { title: "Melunakkan pernyataan", form: "kalimat ね", explain: "Pernyataan yang terdengar tegas jadi lebih ramah dengan ね. Sangat berguna saat memberi koreksi kepada rekan kerja." },
      { title: "Menandai cuaca atau suasana", form: "adj ですね", explain: "Pola pembuka percakapan paling aman dengan orang Jepang yang baru dikenal." }
    ],
    compare: [
      { other: "よ", note: "ね mengajak setuju, よ memberi tahu hal baru. Tertukar membuat nada lu terasa aneh bagi penutur asli." },
      { other: "か", note: "か bertanya, ね memastikan. Keduanya di ujung kalimat tapi tujuannya berlawanan." }
    ],
    mistakes: ["Memakai ね saat menyampaikan informasi yang jelas belum diketahui pendengar — seharusnya よ.", "Memakai ね berlebihan sehingga terdengar tidak yakin."],
    memory: "ね = 'ya, kan?'. Mengundang anggukan."
  },
  {
    id: "x-yo", jp: "よ", romaji: "yo", name: "Memberi tahu", color: "var(--warn)",
    role: "Menyampaikan informasi yang pendengar belum tahu.",
    rule: "Di ujung kalimat, よ menandai bahwa lu sedang memberi kabar, peringatan, atau koreksi.",
    uses: [
      { title: "Menyampaikan info baru", form: "kalimat よ", explain: "Dipakai saat lu tahu sesuatu yang pendengar belum tahu. Membuat pernyataan terasa informatif, bukan mengajak setuju." },
      { title: "Peringatan halus", form: "kalimat よ", explain: "Sangat berguna di tempat kerja untuk mengingatkan tanpa memerintah, misalnya soal jadwal atau bahaya." },
      { title: "Koreksi sopan", form: "kalimat よ", explain: "Saat meluruskan kesalahpahaman, よ membuat koreksi terasa membantu bukan menyalahkan." }
    ],
    compare: [
      { other: "ね", note: "よ untuk hal baru bagi pendengar, ね untuk hal yang sudah sama-sama diketahui." },
      { other: "よね", note: "よね menggabungkan keduanya: lu memberi tahu sekaligus berharap persetujuan. Sangat sering di percakapan santai." }
    ],
    mistakes: ["Memakai よ untuk hal yang pendengar sudah tahu — terdengar menggurui.", "Memakai よ terlalu keras kepada atasan tanpa pelunak lain."],
    memory: "よ = 'lho, ini penting'. Memberi tahu, bukan bertanya."
  }
];
export const EXTRA_MAP: Record<string, ExtraParticle> = Object.fromEntries(EXTRA_PARTICLES.map(p => [p.id, p]));
export const EXTRA_IDS = EXTRA_PARTICLES.map(p => p.id);

export const EXTRA_DRILLS: ExtraDrill[] = [
  { id: "x01", pid: "x-ya", seg: ["ほん", "や", " ノート など"], romaji: "hon ya nooto nado", arti: "Buku, catatan, dan sebagainya.", hint: "Daftarnya belum habis, ada など di ujung." },
  { id: "x02", pid: "x-ya", seg: ["りんご", "や", " みかん"], romaji: "ringo ya mikan", arti: "Misalnya apel dan jeruk.", hint: "Cuma menyebut contoh buah." },
  { id: "x03", pid: "x-ya", seg: ["えいご", "や", " にほんご など"], romaji: "eigo ya nihongo nado", arti: "Bahasa Inggris, bahasa Jepang, dan lainnya.", hint: "Pasangan wajib dengan など." },
  { id: "x04", pid: "x-kara", seg: ["くじ", "から", " はたらきます。"], romaji: "kuji kara hatarakimasu.", arti: "Bekerja dari jam sembilan.", hint: "Ini titik awal rentang waktu." },
  { id: "x05", pid: "x-kara", seg: ["インドネシア", "から", " きました。"], romaji: "indoneshia kara kimashita.", arti: "Datang dari Indonesia.", hint: "Titik awal tempat." },
  { id: "x06", pid: "x-kara", seg: ["あつい", "から", " まどを あけます。"], romaji: "atsui kara mado o akemasu.", arti: "Karena panas, saya buka jendela.", hint: "Klausa sebab, bukan tempat." },
  { id: "x07", pid: "x-made", seg: ["ごじ", "まで", " はたらきます。"], romaji: "goji made hatarakimasu.", arti: "Bekerja sampai jam lima.", hint: "Batas waktu berakhir." },
  { id: "x08", pid: "x-made", seg: ["えき", "まで", " あるきます。"], romaji: "eki made arukimasu.", arti: "Berjalan sampai stasiun.", hint: "Titik akhir rentang tempat." },
  { id: "x09", pid: "x-made", seg: ["おわる", "まで", " まちます。"], romaji: "owaru made machimasu.", arti: "Menunggu sampai selesai.", hint: "Batas kadar atau keadaan." },
  { id: "x10", pid: "x-yori", seg: ["にほんごは えいご", "より", " むずかしいです。"], romaji: "nihongo wa eigo yori muzukashii desu.", arti: "Bahasa Jepang lebih sulit daripada bahasa Inggris.", hint: "Yang ditempeli adalah tolok bandingnya." },
  { id: "x11", pid: "x-yori", seg: ["バス", "より", " ちかてつのほうが はやいです。"], romaji: "basu yori chikatetsu no hoo ga hayai desu.", arti: "Kereta bawah tanah lebih cepat daripada bus.", hint: "Pola のほうが untuk yang unggul." },
  { id: "x12", pid: "x-yori", seg: ["きのう", "より", " きょうは あついです。"], romaji: "kinou yori kyou wa atsui desu.", arti: "Hari ini lebih panas daripada kemarin.", hint: "Kemarin jadi pembanding." },
  { id: "x13", pid: "x-ka", seg: ["がくせいです", "か", "。"], romaji: "gakusei desu ka.", arti: "Apakah kamu pelajar?", hint: "Penanda tanya di ujung kalimat sopan." },
  { id: "x14", pid: "x-ka", seg: ["コーヒー", "か", " こうちゃ"], romaji: "koohi ka koucha", arti: "Kopi atau teh hitam.", hint: "Pilihan alternatif, bukan 'dan'." },
  { id: "x15", pid: "x-ka", seg: ["なにか", "か", " のみます。"], romaji: "nanika nomimasu.", arti: "Minum sesuatu.", hint: "Kata tanya jadi makna belum tertentu." },
  { id: "x16", pid: "x-ne", seg: ["きょうは あついです", "ね", "。"], romaji: "kyou wa atsui desu ne.", arti: "Hari ini panas, ya.", hint: "Mengajak setuju soal cuaca." },
  { id: "x17", pid: "x-ne", seg: ["これは べんりです", "ね", "。"], romaji: "kore wa benri desu ne.", arti: "Ini praktis, ya kan.", hint: "Pendengar sudah sama-sama tahu." },
  { id: "x18", pid: "x-ne", seg: ["むずかしいです", "ね", "。"], romaji: "muzukashii desu ne.", arti: "Sulit, ya.", hint: "Mencari kesepakatan rasa." },
  { id: "x19", pid: "x-yo", seg: ["あしたは やすみです", "よ", "。"], romaji: "ashita wa yasumi desu yo.", arti: "Besok libur, lho.", hint: "Info yang pendengar belum tahu." },
  { id: "x20", pid: "x-yo", seg: ["でんしゃが きます", "よ", "。"], romaji: "densha ga kimasu yo.", arti: "Keretanya datang, lho.", hint: "Memberi peringatan." },
  { id: "x21", pid: "x-yo", seg: ["これは からいです", "よ", "。"], romaji: "kore wa karai desu yo.", arti: "Ini pedas, lho.", hint: "Mengabari sebelum orang lain mencoba." }
];
export const extraAnswer = (d: ExtraDrill) => d.seg[1];
export const extraBlank = (d: ExtraDrill) => `${d.seg[0]}＿＿${d.seg[2]}`;
export const extraFull = (d: ExtraDrill) => d.seg.join("");