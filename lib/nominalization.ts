export interface NomExample { id: string; jp: string; romaji: string; arti: string; note?: string }
export interface NomPattern { id: string; mark: string; name: string; meaning: string; build: string; when: string; avoid: string; examples: NomExample[] }
const e = (id: string, jp: string, romaji: string, arti: string, note?: string): NomExample => ({ id, jp, romaji, arti, note });
export const NOM_PATTERNS: NomPattern[] = [
  {
    id: "nom-no", mark: "の", name: "Pembungkus konkret", meaning: "Mengubah kalimat jadi kata benda untuk hal yang terasa langsung.",
    build: "V bentuk biasa + の", when: "Dengan kata rasa, kemampuan, persepsi, dan menunggu: すき・じょうず・みる・きく・まつ.",
    avoid: "Setelah bentuk ます tidak boleh langsung の. Balik ke bentuk biasa dulu.",
    examples: [
      e("no1", "にほんごを はなすのが すきです。", "nihongo o hanasu no ga suki desu.", "Saya suka berbicara bahasa Jepang.", "はなす dibungkus の."),
      e("no2", "だれかが うたっているのが きこえます。", "dareka ga utatte iru no ga kikoemasu.", "Terdengar seseorang sedang menyanyi.", "の dengan persepsi きこえる.")
    ]
  },
  {
    id: "nom-koto", mark: "こと", name: "Pembungkus abstrak", meaning: "Mengubah kalimat jadi kata benda untuk hal atau fakta yang abstrak.",
    build: "V bentuk biasa + こと", when: "Dengan できる・ことにする・ことになっている・ことがある.",
    avoid: "Untuk すき・じょうず・みる, pakai の, bukan こと.",
    examples: [
      e("kt1", "にほんごを はなすことが できます。", "nihongo o hanasu koto ga dekimasu.", "Saya bisa berbicara bahasa Jepang.", "こと dengan できる."),
      e("kt2", "しゅみを きくことが あります。", "shumi o kiku koto ga arimasu.", "Kadang saya menanyakan hobi.", "こと dengan ある.")
    ]
  },
  {
    id: "nom-gasuki", mark: "のがすき", name: "Suka melakukan", meaning: "Menyatakan suka pada sebuah kegiatan.",
    build: "V bentuk biasa + のが すき", when: "Saat menyebut kegiatan yang lu sukai.",
    avoid: "すき memakai の, bukan こと. が menandai sasaran rasa.",
    examples: [
      e("gs1", "えを かくのが すきです。", "e o kaku no ga suki desu.", "Saya suka menggambar.", "かく dibungkus の."),
      e("gs2", "あるくのが すきです。", "aruku no ga suki desu.", "Saya suka berjalan kaki.", "Kegiatan jadi kata benda.")
    ]
  },
  {
    id: "nom-gajouzu", mark: "のがじょうず", name: "Pintar melakukan", meaning: "Menyatakan mahir pada sebuah kegiatan.",
    build: "V bentuk biasa + のが じょうず / へた", when: "Saat menilai kemampuan melakukan sesuatu.",
    avoid: "じょうず dan へた memakai の. Jangan pakai こと.",
    examples: [
      e("gj1", "たなかさんは りょうりをつくるのが じょうずです。", "tanaka-san wa ryouri o tsukuru no ga jouzu desu.", "Tanaka pintar memasak.", "つくる dibungkus の."),
      e("gj2", "わたしは およぐのが へたです。", "watashi wa oyogu no ga heta desu.", "Saya tidak pandai berenang.", "へた juga pakai の.")
    ]
  },
  {
    id: "nom-owasure", mark: "のをわすれる", name: "Lupa melakukan", meaning: "Menyatakan lupa pada tindakan yang seharusnya dilakukan.",
    build: "V bentuk biasa + のを わすれる", when: "Saat lupa melakukan sesuatu.",
    avoid: "わすれる memakai の を, bukan こと. を menandai objek.",
    examples: [
      e("ow1", "でんわするのを わすれました。", "denwa suru no o wasuremashita.", "Saya lupa menelepon.", "でんわする dibungkus の."),
      e("ow2", "かぎを しめるのを わすれないでください。", "kagi o shimeru no o wasurenaide kudasai.", "Tolong jangan lupa mengunci pintu.", "のをわすれないで.")
    ]
  },
  {
    id: "nom-dekiru", mark: "ことができる", name: "Bisa melakukan", meaning: "Menyatakan kemampuan melakukan sesuatu.",
    build: "V bentuk kamus + ことが できる", when: "Saat menyatakan bisa melakukan suatu tindakan.",
    avoid: "できる memakai こと, bukan の. Ini pasangan tetap.",
    examples: [
      e("dk1", "かんじを よむことが できます。", "kanji o yomu koto ga dekimasu.", "Saya bisa membaca kanji.", "よむ + ことができる."),
      e("dk2", "ここで およぐことが できません。", "koko de oyogu koto ga dekimasen.", "Di sini tidak bisa berenang.", "Negatifnya できません.")
    ]
  },
  {
    id: "nom-kotonisuru", mark: "ことにする", name: "Memutuskan untuk", meaning: "Menyatakan keputusan yang lu ambil sendiri.",
    build: "V bentuk kamus / ない + ことにする", when: "Saat lu memutuskan sesuatu secara sadar.",
    avoid: "ことにする = keputusan sendiri. ことになる = keputusan dari luar.",
    examples: [
      e("ks1", "まいにち うんどうすることに します。", "mainichi undou suru koto ni shimasu.", "Saya memutuskan untuk olahraga tiap hari.", "Keputusan sendiri."),
      e("ks2", "たばこを すわないことに しました。", "tabako o suwanai koto ni shimashita.", "Saya memutuskan untuk tidak merokok.", "ない + ことにする.")
    ]
  },
  {
    id: "nom-kotoninaru", mark: "ことになっている", name: "Sudah ditetapkan", meaning: "Menyatakan aturan atau ketetapan yang berlaku dari luar.",
    build: "V bentuk kamus / ない + ことになっている", when: "Saat menyebut aturan, jadwal, atau ketetapan yang bukan pilihan lu.",
    avoid: "ことになっている = aturan dari luar. ことにする = pilihan lu sendiri.",
    examples: [
      e("kn1", "このかいしゃでは せいふくを きることに なっています。", "kono kaisha de wa seifuku o kiru koto ni natte imasu.", "Di perusahaan ini ditetapkan memakai seragam.", "Aturan dari luar."),
      e("kn2", "ここで たばこを すわないことに なっています。", "koko de tabako o suwanai koto ni natte imasu.", "Di sini ditetapkan tidak merokok.", "Larangan yang berlaku.")
    ]
  }
];
export const NOM_VS = [
  { side: "の", use: "Rasa, kemampuan, persepsi, menunggu", words: "すき · きらい · じょうず · へた · みる · きく · まつ · わすれる · やめる", ex: "うたうのが すきです。" },
  { side: "こと", use: "Fakta, aturan, kemampuan umum, pengalaman", words: "できる · ことにする · ことになっている · ことがある · しっている", ex: "およぐことが できます。" }
];
export interface NomDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const NOM_DRILLS: NomDrill[] = [
  { id: "nm01", prompt: "にほんごを はなす＿＿が すきです。· pembungkus", answer: "の", kana: "の", arti: "pembungkus", hint: "すき memakai の." },
  { id: "nm02", prompt: "にほんごを はなす＿＿が できます。· pembungkus", answer: "こと", kana: "こと", arti: "pembungkus", hint: "できる memakai こと." },
  { id: "nm03", prompt: "えを かくのが ＿＿です。· suka", answer: "すき", kana: "すき", arti: "suka", hint: "のがすき." },
  { id: "nm04", prompt: "りょうりをつくるのが ＿＿＿＿です。· pintar", answer: "じょうず", kana: "じょうず", arti: "pintar", hint: "のがじょうず." },
  { id: "nm05", prompt: "でんわするのを ＿＿＿＿。· lupa", answer: "わすれました", kana: "わすれました", arti: "lupa", hint: "のをわすれる." },
  { id: "nm06", prompt: "かんじを よむ＿＿＿＿が できます。· bisa", answer: "こと", kana: "こと", arti: "bisa", hint: "ことができる." },
  { id: "nm07", prompt: "まいにち うんどうする＿＿＿＿に します。· memutuskan", answer: "こと", kana: "こと", arti: "memutuskan", hint: "ことにする keputusan sendiri." },
  { id: "nm08", prompt: "せいふくを きることに ＿＿＿＿います。· ditetapkan", answer: "なって", kana: "なって", arti: "ditetapkan", hint: "ことになっている aturan luar." },
  { id: "nm09", prompt: "だれかが うたっているのが ＿＿＿＿。· terdengar", answer: "きこえます", kana: "きこえます", arti: "terdengar", hint: "の dengan persepsi." },
  { id: "nm10", prompt: "たばこを すわないことに ＿＿。· memutuskan tidak", answer: "しました", kana: "しました", arti: "memutuskan", hint: "ない + ことにした." },
  { id: "nm11", prompt: "すき・じょうず・みる memakai pembungkus…", answer: "の", kana: "の", arti: "の", hint: "Rasa dan persepsi." },
  { id: "nm12", prompt: "できる・ことにする・ことがある memakai…", answer: "こと", kana: "こと", arti: "こと", hint: "Fakta dan aturan." },
  { id: "nm13", prompt: "Keputusan yang lu ambil sendiri…", answer: "ことにする", kana: "ことにする", arti: "memutuskan", hint: "Bukan ことになる." },
  { id: "nm14", prompt: "Aturan yang berlaku dari luar…", answer: "ことになっている", kana: "ことになっている", arti: "ditetapkan", hint: "Bukan pilihan lu." },
  { id: "nm15", prompt: "Nominalisasi menuntut verb bentuk…", answer: "biasa", kana: "ふつう", arti: "biasa", hint: "Bukan bentuk ます." },
  { id: "nm16", prompt: "およぐのが ＿＿です。· tidak pandai", answer: "へた", kana: "へた", arti: "tidak pandai", hint: "へた juga pakai の." },
  { id: "nm17", prompt: "かぎを しめるのを わすれないでください。Artinya…", answer: "jangan lupa mengunci", kana: "わすれないで", arti: "jangan lupa", hint: "のをわすれないで." },
  { id: "nm18", prompt: "ここで およぐことが できません。Artinya…", answer: "tidak bisa berenang", kana: "できません", arti: "tidak bisa", hint: "ことができる negatif." },
  { id: "nm19", prompt: "しゅみを きくことが あります。Artinya…", answer: "kadang menanyakan hobi", kana: "きくことが あります", arti: "kadang bertanya", hint: "ことがある = kadang/pernah." },
  { id: "nm20", prompt: "わたしは およぐのが へたです。Pembungkusnya…", answer: "の", kana: "の", arti: "の", hint: "へた pakai の, bukan こと." }
];