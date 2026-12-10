export interface IntroWord { jp: string; r: string; id: string }
export interface IntroPair { a: IntroWord; b: IntroWord }
export interface IntroPoint { title: string; body: string }
export interface IntroRule { sound: string; before: string; words: IntroWord[] }
export interface IntroAccent { no: string; name: string; desc: string; words: IntroWord[] }
export interface IntroQuiz { q: string; opts: string[]; answer: number; explain: string }
const w = (jp: string, r: string, id: string): IntroWord => ({ jp, r, id });
export const INTRO_FEATURES: IntroPoint[] = [
  { title: "Jenis kata", body: "Bahasa Jepang punya kata kerja, kata sifat, kata benda, kata keterangan, kata penghubung, dan partikel. Tiap jenis punya peran dan cara berubah yang berbeda — dan partikel adalah lem yang merangkai semuanya." },
  { title: "Urutan kata", body: "Kata yang menerangkan selalu datang sebelum kata yang diterangkan, dan kata kerja atau predikat duduk di paling akhir kalimat. Partikel menempel di belakang kata yang dijelaskannya, bukan di depan." },
  { title: "Predikat", body: "Predikat bisa berupa kata kerja, kata sifat, atau kata benda + です（だ）. Predikat berubah bentuk untuk positif/negatif dan lampau/non-lampau, tapi tidak berubah karena orang, jenis kelamin, atau jumlah." },
  { title: "Partikel", body: "Partikel ditempelkan di belakang kata atau frasa untuk menunjukkan hubungan antar kata dan menambahkan berbagai makna. Inilah kenapa urutan blok bisa digeser tanpa mengacaukan arti." },
  { title: "Penghilangan", body: "Subjek atau objek sering dihilangkan kalau konteksnya sudah jelas. Kalimat Jepang yang alami justru sering pendek karena hal yang sudah sama-sama dimengerti tidak diulang." }
];
export const INTRO_SCRIPTS: IntroPoint[] = [
  { title: "ひらがな · Hiragana", body: "Aksara silabis untuk kata asli Jepang, partikel, dan bagian konjugasi kata kerja/kata sifat. Bentuknya melengkung luwes." },
  { title: "カタカナ · Katakana", body: "Aksara silabis untuk nama orang/tempat asing dan kata serapan. Bunyinya sama dengan hiragana, bentuknya bersudut tegas." },
  { title: "漢字 · Kanji", body: "Ideogram yang menunjukkan bunyi sekaligus arti. Kalimat Jepang normalnya mencampur kanji, hiragana, dan katakana; huruf Latin kadang dipakai untuk nama asing, misalnya di papan nama stasiun." }
];
export const INTRO_FOREIGN: IntroWord[] = [
  w("ウィ", "wi", "wi"), w("ウェ", "we", "we"), w("ウォ", "wo", "wo"), w("シェ", "she", "she"),
  w("ツァ", "tsa", "tsa"), w("チェ", "che", "che"), w("ティ", "ti", "ti"), w("トゥ", "tu", "tu"),
  w("ファ", "fa", "fa"), w("フィ", "fi", "fi"), w("フェ", "fe", "fe"), w("フォ", "fo", "fo"),
  w("ディ", "di", "di"), w("ドゥ", "du", "du"), w("ジェ", "je", "je"), w("デュ", "dyu", "dyu")
];
export const INTRO_LONG_PAIRS: IntroPair[] = [
  { a: w("おばさん", "obasan", "tante"), b: w("おばあさん", "obāsan", "nenek") },
  { a: w("おじさん", "ojisan", "om"), b: w("おじいさん", "ojīsan", "kakek") },
  { a: w("ゆき", "yuki", "salju"), b: w("ゆうき", "yūki", "keberanian") },
  { a: w("え", "e", "gambar"), b: w("ええ", "ē", "ya") },
  { a: w("とる", "toru", "mengambil"), b: w("とおる", "tōru", "melewati") },
  { a: w("ここ", "koko", "sini"), b: w("こうこう", "kōkō", "SMA") },
  { a: w("へや", "heya", "kamar"), b: w("へいや", "heiya", "padang") }
];
export const INTRO_LONG_KATA: IntroWord[] = [
  w("カード", "kādo", "kartu"), w("タクシー", "takushī", "taksi"), w("スーパー", "sūpā", "pasar swalayan"),
  w("エスカレーター", "esukarētā", "eskalator"), w("ノート", "nōto", "buku catatan")
];
export const INTRO_N: IntroRule[] = [
  { sound: "/n/", before: "di depan baris た・だ・ら・な", words: [w("はんたい", "hantai", "perlawanan"), w("うんどう", "undō", "gerakan"), w("せんろ", "senro", "rel"), w("みんな", "minna", "semua")] },
  { sound: "/m/", before: "di depan baris ば・ぱ・ま", words: [w("しんぶん", "shinbun", "surat kabar"), w("えんぴつ", "enpitsu", "pensil"), w("うんめい", "unmei", "nasib")] },
  { sound: "/ŋ/", before: "di depan baris か・が", words: [w("てんき", "tenki", "cuaca"), w("けんがく", "kengaku", "peninjauan")] }
];
export const INTRO_SOKUON_PAIRS: IntroPair[] = [
  { a: w("ぶか", "buka", "bawahan"), b: w("ぶっか", "bukka", "harga barang") },
  { a: w("かさい", "kasai", "kebakaran"), b: w("かっさい", "kassai", "tepukan") },
  { a: w("おと", "oto", "bunyi"), b: w("おっと", "otto", "suami") }
];
export const INTRO_SOKUON_WORDS: IntroWord[] = [
  w("にっき", "nikki", "harian"), w("ざっし", "zasshi", "majalah"), w("きって", "kitte", "prangko"),
  w("いっぱい", "ippai", "penuh"), w("コップ", "koppu", "gelas"), w("ベッド", "beddo", "ranjang")
];
export const INTRO_YOON_PAIRS: IntroPair[] = [
  { a: w("ひやく", "hiyaku", "melompat"), b: w("ひゃく", "hyaku", "seratus") },
  { a: w("じゆう", "jiyū", "kebebasan"), b: w("じゅう", "jū", "sepuluh") },
  { a: w("びよういん", "biyōin", "salon kecantikan"), b: w("びょういん", "byōin", "rumah sakit") }
];
export const INTRO_YOON_WORDS: IntroWord[] = [
  w("シャツ", "shatsu", "kemeja"), w("おちゃ", "ocha", "teh"), w("ぎゅうにゅう", "gyūnyū", "susu sapi"),
  w("きょう", "kyō", "hari ini"), w("ぶちょう", "buchō", "kepala bagian"), w("りょこう", "ryokō", "perjalanan")
];
export const INTRO_DEVOICE: IntroWord[] = [
  w("すき", "suki", "suka"), w("したいです", "shitai desu", "ingin melakukan"), w("ききます", "kikimasu", "mendengar")
];
export const INTRO_ACCENT: IntroAccent[] = [
  { no: "①", name: "Datar (heiban)", desc: "Tidak ada penurunan; nada naik setelah mora pertama lalu tetap tinggi.", words: [w("にわ", "niwa", "halaman"), w("なまえ", "namae", "nama"), w("にほんご", "nihongo", "bahasa Jepang"), w("はな", "hana", "hidung")] },
  { no: "②", name: "Awal ditekan (atamadaka)", desc: "Mora pertama tinggi, langsung turun setelahnya dan tidak naik lagi.", words: [w("はし", "hashi", "sumpit"), w("いち", "ichi", "posisi")] },
  { no: "③", name: "Tengah tinggi (nakadaka)", desc: "Naik lalu turun di tengah kata, setelah mora kedua atau lebih.", words: [w("たまご", "tamago", "telur"), w("ひこうき", "hikōki", "pesawat")] },
  { no: "④", name: "Akhir tinggi (odaka)", desc: "Tinggi sampai mora akhir, baru turun saat partikel menempel.", words: [w("はな", "hana", "bunga"), w("やすみ", "yasumi", "libur"), w("おとうと", "otōto", "adik laki-laki")] }
];
export const INTRO_ACCENT_PAIRS: IntroPair[] = [
  { a: w("はな", "hana", "hidung (datar)"), b: w("はな", "hana", "bunga (akhir tinggi)") },
  { a: w("はし", "hashi", "jembatan"), b: w("はし", "hashi", "sumpit") },
  { a: w("いち", "ichi", "satu"), b: w("いち", "ichi", "posisi") }
];
export const INTRO_CLASS: IntroWord[] = [
  w("始めましょう。", "Hajimemashō.", "Mari kita mulai."), w("終わりましょう。", "Owarimashō.", "Mari akhiri."),
  w("休みましょう。", "Yasumimashō.", "Mari istirahat."), w("わかりますか。", "Wakarimasu ka.", "Mengerti?"),
  w("はい、わかります。", "Hai, wakarimasu.", "Ya, mengerti."), w("いいえ、わかりません。", "Iie, wakarimasen.", "Tidak, tidak mengerti."),
  w("もう一度お願いします。", "Mō ichido onegaishimasu.", "Tolong sekali lagi."), w("いいです。", "Ii desu.", "Benar."),
  w("違います。", "Chigaimasu.", "Salah."), w("名前", "namae", "nama"),
  w("試験・宿題", "shiken · shukudai", "ujian · PR"), w("質問・答え・例", "shitsumon · kotae · rei", "pertanyaan · jawaban · contoh")
];
export const INTRO_GREET: IntroWord[] = [
  w("おはようございます。", "Ohayō gozaimasu.", "Selamat pagi."), w("こんにちは。", "Konnichiwa.", "Selamat siang / sore."),
  w("こんばんは。", "Konbanwa.", "Selamat malam."), w("お休みなさい。", "Oyasuminasai.", "Selamat tidur."),
  w("さようなら。", "Sayōnara.", "Sampai jumpa lagi."), w("ありがとうございます。", "Arigatō gozaimasu.", "Terima kasih."),
  w("すみません。", "Sumimasen.", "Maaf / permisi."), w("お願いします。", "Onegaishimasu.", "Tolong / mohon.")
];
export const INTRO_QUIZ: IntroQuiz[] = [
  { q: "Satu huruf kana (dua huruf untuk yōon) dihitung sebagai…", opts: ["1 mora", "2 mora", "1 kata", "2 kata"], answer: 0, explain: "Mora adalah satuan bunyi sepanjang satu kana; yōon tetap 1 mora." },
  { q: "おばあさん artinya…", opts: ["tante", "nenek", "om", "kakek"], answer: 1, explain: "Vokal panjang mengubah arti: おばさん (tante) → おばあさん (nenek)." },
  { q: "ん di depan baris ま dibaca…", opts: ["/n/", "/m/", "/ŋ/", "/g/"], answer: 1, explain: "ん berasimilasi jadi /m/ di depan ば・ぱ・ま, contoh しんぶん." },
  { q: "っ (sokuon) muncul di depan baris…", opts: ["あ・い・う", "か・さ・た・ぱ", "ま・や・ら", "な・は・わ"], answer: 1, explain: "っ muncul di depan か・さ・た・ぱ (dan ざ・だ untuk kata serapan)." },
  { q: "Yōon seperti きゃ terdiri dari dua huruf tapi diucapkan…", opts: ["1 mora", "2 mora", "3 mora", "setengah mora"], answer: 0, explain: "Yōon = dua huruf, satu mora." },
  { q: "Kalimat pertanyaan diucapkan dengan intonasi…", opts: ["datar", "naik", "turun", "diam"], answer: 1, explain: "Pertanyaan berintonasi naik; persetujuan/kekecewaan bisa turun." },
  { q: "わかりますか means…", opts: ["Mengerti?", "Mari mulai", "Benar", "Salah"], answer: 0, explain: "わかりますか = Mengerti? Jawabannya はい、わかります / いいえ、わかりません." },
  { q: "おはようございます diucapkan untuk…", opts: ["selamat pagi", "selamat malam", "terima kasih", "sampai jumpa"], answer: 0, explain: "おはようございます = selamat pagi." }
];