export type CondKind = "to" | "ba" | "tara" | "nara";
export type CondType = "v1" | "v2" | "v3" | "i" | "na" | "n";
export interface CondWord {
  id: string; dict: string; romaji: string; arti: string; type: CondType;
  to: string; ba: string; tara: string; nara: string;
}
export const COND_WORDS: CondWord[] = [
  { id: "cw-iku", dict: "行く", romaji: "iku", arti: "pergi", type: "v1", to: "いくと", ba: "いけば", tara: "いったら", nara: "いくなら" },
  { id: "cw-yomu", dict: "読む", romaji: "yomu", arti: "membaca", type: "v1", to: "よむと", ba: "よめば", tara: "よんだら", nara: "よむなら" },
  { id: "cw-hanasu", dict: "話す", romaji: "hanasu", arti: "berbicara", type: "v1", to: "はなすと", ba: "はなせば", tara: "はなしたら", nara: "はなすなら" },
  { id: "cw-kau", dict: "買う", romaji: "kau", arti: "membeli", type: "v1", to: "かうと", ba: "かえば", tara: "かったら", nara: "かうなら" },
  { id: "cw-owaru", dict: "終わる", romaji: "owaru", arti: "selesai", type: "v1", to: "おわると", ba: "おわれば", tara: "おわったら", nara: "おわるなら" },
  { id: "cw-taberu", dict: "食べる", romaji: "taberu", arti: "makan", type: "v2", to: "たべると", ba: "たべれば", tara: "たべたら", nara: "たべるなら" },
  { id: "cw-miru", dict: "見る", romaji: "miru", arti: "melihat", type: "v2", to: "みると", ba: "みれば", tara: "みたら", nara: "みるなら" },
  { id: "cw-suru", dict: "する", romaji: "suru", arti: "melakukan", type: "v3", to: "すると", ba: "すれば", tara: "したら", nara: "するなら" },
  { id: "cw-kuru", dict: "来る", romaji: "kuru", arti: "datang", type: "v3", to: "くると", ba: "くれば", tara: "きたら", nara: "くるなら" },
  { id: "cw-takai", dict: "高い", romaji: "takai", arti: "mahal", type: "i", to: "たかいと", ba: "たかければ", tara: "たかったら", nara: "たかいなら" },
  { id: "cw-yasui", dict: "安い", romaji: "yasui", arti: "murah", type: "i", to: "やすいと", ba: "やすければ", tara: "やすかったら", nara: "やすいなら" },
  { id: "cw-ii", dict: "いい", romaji: "ii", arti: "bagus", type: "i", to: "いいと", ba: "よければ", tara: "よかったら", nara: "いいなら" },
  { id: "cw-shizuka", dict: "静か", romaji: "shizuka", arti: "tenang", type: "na", to: "しずかだと", ba: "しずかなら", tara: "しずかだったら", nara: "しずかなら" },
  { id: "cw-hima", dict: "暇", romaji: "hima", arti: "senggang", type: "na", to: "ひまだと", ba: "ひまなら", tara: "ひまだったら", nara: "ひまなら" },
  { id: "cw-gakusei", dict: "学生", romaji: "gakusei", arti: "pelajar", type: "n", to: "がくせいだと", ba: "がくせいなら", tara: "がくせいだったら", nara: "がくせいなら" },
  { id: "cw-ame", dict: "雨", romaji: "ame", arti: "hujan", type: "n", to: "あめだと", ba: "あめなら", tara: "あめだったら", nara: "あめなら" }
];
export const COND_TYPE_LABEL: Record<CondType, string> = {
  v1: "Kata kerja grup 1", v2: "Kata kerja grup 2", v3: "Kata kerja grup 3",
  i: "Kata sifat い", na: "Kata sifat な", n: "Kata benda"
};
export interface CondMeta {
  id: CondKind; mark: string; name: string; color: string; core: string;
  build: Record<CondType, string>; strength: string; limit: string; best: string;
}
export const COND_META: CondMeta[] = [
  {
    id: "to", mark: "と", name: "Hasil otomatis", color: "var(--teal)",
    core: "Kalau A terjadi, B pasti menyusul. Tidak ada pilihan di antaranya.",
    build: { v1: "bentuk kamus + と", v2: "bentuk kamus + と", v3: "bentuk kamus + と", i: "bentuk い + と", na: "bentuk だ + と", n: "bentuk だ + と" },
    strength: "Paling kuat untuk hukum alam, cara kerja mesin, dan kebiasaan yang selalu berulang.",
    limit: "Kalimat utama tidak boleh berisi permintaan, ajakan, atau keinginan. 押すと、開けてください salah.",
    best: "Petunjuk arah, manual alat, rutinitas, dan sebab-akibat yang tidak bisa ditawar."
  },
  {
    id: "ba", mark: "ば", name: "Syarat hipotetis", color: "var(--blue)",
    core: "Kalau syaratnya terpenuhi, hasilnya berlaku. Fokusnya di syarat, bukan urutan.",
    build: { v1: "akhiran -u jadi -e + ば", v2: "buang る + れば", v3: "すれば / くれば", i: "buang い + ければ", na: "buang だ + なら", n: "langsung + なら" },
    strength: "Paling rapi untuk pernyataan umum dan perbandingan. Sering dipakai di tulisan.",
    limit: "Kurang alami kalau kalimat utama berisi perintah tentang kejadian yang sudah pasti terjadi.",
    best: "Nasihat umum, syarat harga, dan kalimat yang menekankan 'asal syaratnya terpenuhi'."
  },
  {
    id: "tara", mark: "たら", name: "Kalau sudah", color: "var(--gold)",
    core: "Kalau A sudah selesai atau terjadi, lalu B. Paling luas pemakaiannya.",
    build: { v1: "bentuk た + ら", v2: "bentuk た + ら", v3: "bentuk た + ら", i: "bentuk かった + ら", na: "bentuk だった + ら", n: "bentuk だった + ら" },
    strength: "Satu-satunya yang bebas dipakai dengan permintaan, ajakan, dan keinginan di kalimat utama.",
    limit: "Karena terlalu luas, kadang terdengar kurang presisi dibanding と untuk hukum alam.",
    best: "Default paling aman kalau lu ragu. Instruksi kerja, janji, dan rencana."
  },
  {
    id: "nara", mark: "なら", name: "Menanggapi topik", color: "var(--red)",
    core: "Kalau memang begitu halnya, maka… Dipakai untuk menanggapi ucapan orang lain.",
    build: { v1: "bentuk kamus + なら", v2: "bentuk kamus + なら", v3: "bentuk kamus + なら", i: "bentuk い + なら", na: "langsung + なら", n: "langsung + なら" },
    strength: "Paling tepat untuk memberi saran berdasarkan informasi yang baru lu terima.",
    limit: "Tidak dipakai untuk sebab-akibat otomatis. ボタンを押すなら、開きます terdengar aneh.",
    best: "Menjawab cerita orang, memberi rekomendasi, dan mengomentari rencana."
  }
];
export interface CondDecision { id: string; q: string; a: CondKind; why: string }
export const COND_DECISION: CondDecision[] = [
  { id: "cd1", q: "Hasilnya pasti dan otomatis, seperti mesin atau hukum alam?", a: "to", why: "と menyatakan hubungan yang tidak bisa ditawar." },
  { id: "cd2", q: "Kalimat utamanya berisi permintaan, ajakan, atau keinginan?", a: "tara", why: "Hanya たら yang bebas dipasangkan dengan permintaan." },
  { id: "cd3", q: "Lu sedang menanggapi cerita atau rencana orang lain?", a: "nara", why: "なら mengangkat ucapan orang itu jadi topik syarat." },
  { id: "cd4", q: "Lu menekankan syaratnya, bukan urutan waktunya?", a: "ba", why: "ば menaruh fokus di syarat, cocok untuk pernyataan umum." },
  { id: "cd5", q: "Masih ragu di antara semuanya?", a: "tara", why: "たら paling luas dan hampir tidak pernah salah tempat." }
];
export interface CondExample { id: string; kind: CondKind; jp: string; romaji: string; arti: string; note: string }
export const COND_EXAMPLES: CondExample[] = [
  { id: "cx1", kind: "to", jp: "このボタンを押すと、ドアが開きます。", romaji: "kono botan o osu to, doa ga akimasu.", arti: "Kalau tombol ini ditekan, pintunya terbuka.", note: "Cara kerja mesin. Hasilnya pasti, bukan pilihan." },
  { id: "cx2", kind: "to", jp: "右に曲がると、駅があります。", romaji: "migi ni magaru to, eki ga arimasu.", arti: "Kalau belok kanan, ada stasiun.", note: "Petunjuk arah selalu pakai と karena hasilnya tetap." },
  { id: "cx3", kind: "to", jp: "春になると、桜が咲きます。", romaji: "haru ni naru to, sakura ga sakimasu.", arti: "Kalau masuk musim semi, sakura berbunga.", note: "Hukum alam. Tidak bisa dipakai untuk keinginan pribadi." },
  { id: "cx4", kind: "ba", jp: "安ければ、買います。", romaji: "yasukereba, kaimasu.", arti: "Kalau murah, saya beli.", note: "Fokusnya di syarat harga, bukan urutan waktu." },
  { id: "cx5", kind: "ba", jp: "時間があれば、手伝います。", romaji: "jikan ga areba, tetsudaimasu.", arti: "Kalau ada waktu, saya bantu.", note: "Syarat umum. Sangat sering di tempat kerja." },
  { id: "cx6", kind: "ba", jp: "よければ、いっしょに行きませんか。", romaji: "yokereba, issho ni ikimasen ka.", arti: "Kalau berkenan, mau pergi bersama?", note: "いい jadi よければ. Pembuka ajakan yang halus." },
  { id: "cx7", kind: "tara", jp: "仕事が終わったら、電話してください。", romaji: "shigoto ga owattara, denwa shite kudasai.", arti: "Kalau kerja sudah selesai, tolong telepon.", note: "Kalimat utama berisi permintaan. Di sini hanya たら yang aman." },
  { id: "cx8", kind: "tara", jp: "日本に来たら、連絡します。", romaji: "nihon ni kitara, renraku shimasu.", arti: "Kalau sudah datang ke Jepang, saya hubungi.", note: "くる jadi きたら. Menekankan urutan selesai dulu." },
  { id: "cx9", kind: "tara", jp: "ひまだったら、遊びに来ませんか。", romaji: "hima dattara, asobi ni kimasen ka.", arti: "Kalau senggang, mau datang main?", note: "Kata sifat な pakai だった + ら." },
  { id: "cx10", kind: "tara", jp: "よかったら、これを使ってください。", romaji: "yokattara, kore o tsukatte kudasai.", arti: "Kalau berkenan, pakai ini.", note: "いい jadi よかったら. Ungkapan menawarkan yang sangat umum." },
  { id: "cx11", kind: "nara", jp: "日本語を勉強するなら、このアプリがいいです。", romaji: "nihongo o benkyou suru nara, kono apuri ga ii desu.", arti: "Kalau mau belajar bahasa Jepang, aplikasi ini bagus.", note: "Menanggapi niat orang lain, lalu memberi rekomendasi." },
  { id: "cx12", kind: "nara", jp: "学生なら、割引があります。", romaji: "gakusei nara, waribiki ga arimasu.", arti: "Kalau pelajar, ada diskon.", note: "Kata benda langsung + なら, tanpa だ." },
  { id: "cx13", kind: "nara", jp: "明日行くなら、早く寝たほうがいいですよ。", romaji: "ashita iku nara, hayaku neta hou ga ii desu yo.", arti: "Kalau besok pergi, sebaiknya tidur lebih awal.", note: "Saran berdasarkan rencana yang baru disebut orang lain." },
  { id: "cx14", kind: "nara", jp: "しずかなら、このへやがいいです。", romaji: "shizuka nara, kono heya ga ii desu.", arti: "Kalau yang tenang, kamar ini bagus.", note: "Kata sifat な langsung + なら. Menanggapi kriteria yang diminta." }
];
export interface CondDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string; form: CondKind }
export const COND_DRILLS: CondDrill[] = [
  { id: "nd01", prompt: "いく · と", answer: "いくと", kana: "いくと", arti: "kalau pergi", hint: "Kata kerja bentuk kamus langsung + と.", form: "to" },
  { id: "nd02", prompt: "いく · ば", answer: "いけば", kana: "いけば", arti: "kalau pergi", hint: "Grup 1: く jadi け + ば.", form: "ba" },
  { id: "nd03", prompt: "いく · たら", answer: "いったら", kana: "いったら", arti: "kalau sudah pergi", hint: "Bentuk た いった + ら.", form: "tara" },
  { id: "nd04", prompt: "いく · なら", answer: "いくなら", kana: "いくなら", arti: "kalau memang pergi", hint: "Bentuk kamus + なら.", form: "nara" },
  { id: "nd05", prompt: "たべる · ば", answer: "たべれば", kana: "たべれば", arti: "kalau makan", hint: "Grup 2: buang る + れば.", form: "ba" },
  { id: "nd06", prompt: "たべる · たら", answer: "たべたら", kana: "たべたら", arti: "kalau sudah makan", hint: "Bentuk た たべた + ら.", form: "tara" },
  { id: "nd07", prompt: "する · ば", answer: "すれば", kana: "すれば", arti: "kalau melakukan", hint: "Grup 3, tidak beraturan.", form: "ba" },
  { id: "nd08", prompt: "くる · たら", answer: "きたら", kana: "きたら", arti: "kalau sudah datang", hint: "Bentuk た きた + ら.", form: "tara" },
  { id: "nd09", prompt: "くる · ば", answer: "くれば", kana: "くれば", arti: "kalau datang", hint: "くる jadi くれば.", form: "ba" },
  { id: "nd10", prompt: "たかい · ば", answer: "たかければ", kana: "たかければ", arti: "kalau mahal", hint: "Kata sifat い: buang い + ければ.", form: "ba" },
  { id: "nd11", prompt: "たかい · たら", answer: "たかったら", kana: "たかったら", arti: "kalau mahal", hint: "Bentuk かった + ら.", form: "tara" },
  { id: "nd12", prompt: "やすい · ば", answer: "やすければ", kana: "やすければ", arti: "kalau murah", hint: "やすければ, bukan やすいれば.", form: "ba" },
  { id: "nd13", prompt: "いい · ば", answer: "よければ", kana: "よければ", arti: "kalau bagus", hint: "いい berubah jadi よ- untuk semua bentuk turunan.", form: "ba" },
  { id: "nd14", prompt: "いい · たら", answer: "よかったら", kana: "よかったら", arti: "kalau berkenan", hint: "Ungkapan menawarkan yang sangat umum.", form: "tara" },
  { id: "nd15", prompt: "しずか · と", answer: "しずかだと", kana: "しずかだと", arti: "kalau tenang", hint: "Kata sifat な butuh だ sebelum と.", form: "to" },
  { id: "nd16", prompt: "しずか · たら", answer: "しずかだったら", kana: "しずかだったら", arti: "kalau tenang", hint: "だった + ら.", form: "tara" },
  { id: "nd17", prompt: "しずか · なら", answer: "しずかなら", kana: "しずかなら", arti: "kalau yang tenang", hint: "なら langsung, tanpa だ.", form: "nara" },
  { id: "nd18", prompt: "がくせい · なら", answer: "がくせいなら", kana: "がくせいなら", arti: "kalau pelajar", hint: "Kata benda langsung + なら.", form: "nara" },
  { id: "nd19", prompt: "がくせい · と", answer: "がくせいだと", kana: "がくせいだと", arti: "kalau pelajar", hint: "Kata benda butuh だ sebelum と.", form: "to" },
  { id: "nd20", prompt: "おわる · たら", answer: "おわったら", kana: "おわったら", arti: "kalau sudah selesai", hint: "Bentuk た おわった + ら.", form: "tara" },
  { id: "nd21", prompt: "Petunjuk arah dan cara kerja mesin", answer: "と", kana: "と", arti: "と", hint: "Hasilnya pasti dan otomatis.", form: "to" },
  { id: "nd22", prompt: "Kalimat utama berisi permintaan", answer: "たら", kana: "たら", arti: "たら", hint: "Hanya たら yang bebas dipasangkan dengan permintaan.", form: "tara" },
  { id: "nd23", prompt: "Menanggapi rencana orang lain", answer: "なら", kana: "なら", arti: "なら", hint: "なら mengangkat ucapan orang jadi topik syarat.", form: "nara" },
  { id: "nd24", prompt: "Menekankan syarat, bukan urutan", answer: "ば", kana: "ば", arti: "ば", hint: "ば fokus di syarat, cocok untuk pernyataan umum.", form: "ba" },
  { id: "nd25", prompt: "Paling aman kalau masih ragu", answer: "たら", kana: "たら", arti: "たら", hint: "たら paling luas pemakaiannya.", form: "tara" },
  { id: "nd26", prompt: "このボタンをおす＿＿、ドアがあきます。", answer: "と", kana: "と", arti: "と", hint: "Cara kerja mesin, hasil pasti.", form: "to" },
  { id: "nd27", prompt: "しごとがおわっ＿＿、でんわしてください。", answer: "たら", kana: "たら", arti: "たら", hint: "Ada permintaan di kalimat utama.", form: "tara" },
  { id: "nd28", prompt: "がくせい＿＿、わりびきがあります。", answer: "なら", kana: "なら", arti: "なら", hint: "Menanggapi status orang, kata benda langsung + なら.", form: "nara" }
];