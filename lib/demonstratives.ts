export type DemoDist = "ko" | "so" | "a" | "do";
export interface DemoDistMeta { id: DemoDist; prefix: string; label: string; jp: string; color: string; who: string; rule: string }
export const DEMO_DISTS: DemoDistMeta[] = [
  { id: "ko", prefix: "こ", label: "Dekat saya", jp: "近称", color: "var(--red)", who: "Pembicara", rule: "Benda, tempat, atau orang yang ada di sisi lu, atau yang sedang lu pegang dan tunjuk." },
  { id: "so", prefix: "そ", label: "Dekat kamu", jp: "中称", color: "var(--gold)", who: "Pendengar", rule: "Benda, tempat, atau orang yang ada di sisi lawan bicara — lebih dekat ke dia daripada ke lu." },
  { id: "a", prefix: "あ", label: "Jauh dari kita", jp: "遠称", color: "var(--blue)", who: "Jauh dari keduanya", rule: "Benda, tempat, atau orang yang jauh dari lu dan lawan bicara. Harus terlihat atau diketahui kedua pihak." },
  { id: "do", prefix: "ど", label: "Yang mana", jp: "不定称", color: "var(--teal)", who: "Belum diketahui", rule: "Bentuk tanya. Selalu empat pilihan: こ・そ・あ・ど, dan ど yang dipakai saat belum tahu." }
];
export interface DemoCell { jp: string; romaji: string; arti: string; polite?: boolean }
export interface DemoRow { id: string; label: string; jp: string; use: string; note: string; cells: DemoCell[] }
export const DEMO_ROWS: DemoRow[] = [
  {
    id: "mono", label: "Benda", jp: "物", use: "Berdiri sendiri sebagai kata benda, menggantikan nama benda.",
    note: "これ bisa berdiri sendiri jadi subjek atau objek. Tidak boleh langsung ditempel ke kata benda.",
    cells: [
      { jp: "これ", romaji: "kore", arti: "ini" }, { jp: "それ", romaji: "sore", arti: "itu (dekat kamu)" },
      { jp: "あれ", romaji: "are", arti: "itu (jauh)" }, { jp: "どれ", romaji: "dore", arti: "yang mana" }
    ]
  },
  {
    id: "rentai", label: "Penempel benda", jp: "連体詞", use: "Selalu diikuti kata benda, tidak bisa berdiri sendiri.",
    note: "この本 benar, この saja salah. Ini kesalahan paling sering pemula.",
    cells: [
      { jp: "この", romaji: "kono", arti: "…ini" }, { jp: "その", romaji: "sono", arti: "…itu (dekat kamu)" },
      { jp: "あの", romaji: "ano", arti: "…itu (jauh)" }, { jp: "どの", romaji: "dono", arti: "…yang mana" }
    ]
  },
  {
    id: "basho", label: "Tempat", jp: "場所", use: "Menunjuk lokasi. Bisa dipakai dengan partikel に, で, から, まで.",
    note: "ここよりそちらのほうが近いです. Versi sopan memakai こちら系.",
    cells: [
      { jp: "ここ", romaji: "koko", arti: "di sini" }, { jp: "そこ", romaji: "soko", arti: "di situ" },
      { jp: "あそこ", romaji: "asoko", arti: "di sana" }, { jp: "どこ", romaji: "doko", arti: "di mana" }
    ]
  },
  {
    id: "houi", label: "Arah & orang", jp: "方向・人", use: "Versi sopan dari tempat, juga dipakai untuk menunjuk orang dan pihak.",
    note: "こちら adalah pengganti sopan dari ここ, dan juga bisa berarti 'orang ini' atau 'pihak kami'. Standar di tempat kerja.",
    cells: [
      { jp: "こちら", romaji: "kochira", arti: "sebelah sini / orang ini", polite: true },
      { jp: "そちら", romaji: "sochira", arti: "sebelah situ / orang itu", polite: true },
      { jp: "あちら", romaji: "achira", arti: "sebelah sana / orang itu", polite: true },
      { jp: "どちら", romaji: "dochira", arti: "sebelah mana / siapa", polite: true }
    ]
  },
  {
    id: "youtai", label: "Cara", jp: "様態", use: "Menunjuk cara melakukan sesuatu, bukan benda.",
    note: "こうやって (dengan cara begini) sangat sering di lisan. そう di sini beda dengan そう yang berarti kelihatannya.",
    cells: [
      { jp: "こう", romaji: "kou", arti: "begini" }, { jp: "そう", romaji: "sou", arti: "begitu (cara kamu)" },
      { jp: "ああ", romaji: "aa", arti: "begitu (cara itu)" }, { jp: "どう", romaji: "dou", arti: "bagaimana" }
    ]
  },
  {
    id: "rentaigen", label: "Jenis", jp: "連体形容", use: "Menunjuk jenis atau macam, selalu diikuti kata benda.",
    note: "こんな映画 berarti film seperti ini. Menyiratkan penilaian atau kesan, bukan cuma menunjuk.",
    cells: [
      { jp: "こんな", romaji: "konna", arti: "seperti ini" }, { jp: "そんな", romaji: "sonna", arti: "seperti itu" },
      { jp: "あんな", romaji: "anna", arti: "seperti itu (jauh)" }, { jp: "どんな", romaji: "donna", arti: "seperti apa" }
    ]
  }
];
export const DEMO_BY_ID: Record<string, DemoRow> = Object.fromEntries(DEMO_ROWS.map(r => [r.id, r]));
export interface DemoExample { id: string; row: string; jp: string; romaji: string; arti: string; note: string }
export const DEMO_EXAMPLES: DemoExample[] = [
  { id: "dx1", row: "mono", jp: "これはわたしの本です。", romaji: "kore wa watashi no hon desu.", arti: "Ini buku saya.", note: "これ berdiri sendiri sebagai topik." },
  { id: "dx2", row: "mono", jp: "それをください。", romaji: "sore o kudasai.", arti: "Minta yang itu.", note: "それ karena bendanya dekat lawan bicara." },
  { id: "dx3", row: "mono", jp: "あれは何ですか。", romaji: "are wa nan desu ka.", arti: "Itu apa?", note: "あれ karena jauh dari kedua pihak." },
  { id: "dx4", row: "mono", jp: "どれがいちばんやすいですか。", romaji: "dore ga ichiban yasui desu ka.", arti: "Yang mana yang paling murah?", note: "どれ untuk bertanya di antara beberapa pilihan." },
  { id: "dx5", row: "rentai", jp: "この料理はおいしいです。", romaji: "kono ryouri wa oishii desu.", arti: "Masakan ini enak.", note: "この wajib diikuti kata benda." },
  { id: "dx6", row: "rentai", jp: "そのかばん、すてきですね。", romaji: "sono kaban, suteki desu ne.", arti: "Tas itu bagus, ya.", note: "その karena tasnya dipakai lawan bicara." },
  { id: "dx7", row: "rentai", jp: "あの人は田中さんです。", romaji: "ano hito wa tanaka-san desu.", arti: "Orang itu Tanaka.", note: "あの untuk orang yang jauh dari kedua pihak." },
  { id: "dx8", row: "rentai", jp: "どのへんがいいですか。", romaji: "dono hen ga ii desu ka.", arti: "Bagian mana yang bagus?", note: "どの juga wajib diikuti kata benda." },
  { id: "dx9", row: "basho", jp: "ここに名前を書いてください。", romaji: "koko ni namae o kaite kudasai.", arti: "Tolong tulis nama di sini.", note: "ここ + に menandai titik." },
  { id: "dx10", row: "basho", jp: "そこで少し待ってください。", romaji: "soko de sukoshi matte kudasai.", arti: "Tolong tunggu sebentar di situ.", note: "そこ + で menandai tempat aksi menunggu." },
  { id: "dx11", row: "basho", jp: "あそこにコンビニがあります。", romaji: "asoko ni konbini ga arimasu.", arti: "Di sana ada minimarket.", note: "あそこ bentuknya tidak beraturan, bukan あこ." },
  { id: "dx12", row: "basho", jp: "お手洗いはどこですか。", romaji: "otearai wa doko desu ka.", arti: "Toilet di mana?", note: "Pertanyaan tempat paling sering dipakai." },
  { id: "dx13", row: "houi", jp: "こちらは田中さんです。", romaji: "kochira wa tanaka-san desu.", arti: "Ini Tanaka.", note: "こちら dipakai memperkenalkan orang dengan hormat. ここ tidak bisa untuk orang." },
  { id: "dx14", row: "houi", jp: "お手洗いはあちらです。", romaji: "otearai wa achira desu.", arti: "Toilet di sebelah sana.", note: "Standar layanan pelanggan. あそこ terasa terlalu kasual." },
  { id: "dx15", row: "houi", jp: "どちらからいらっしゃいましたか。", romaji: "dochira kara irasshaimashita ka.", arti: "Anda datang dari mana?", note: "どちら + 敬語. dipakai menanyakan asal dengan hormat." },
  { id: "dx16", row: "houi", jp: "そちらの会社はいかがですか。", romaji: "sochira no kaisha wa ikaga desu ka.", arti: "Bagaimana perusahaan Anda?", note: "そちら berarti pihak lawan bicara, bukan tempat." },
  { id: "dx17", row: "youtai", jp: "こうやって書いてください。", romaji: "kou yatte kaite kudasai.", arti: "Tolong tulis dengan cara begini.", note: "こうやって sambil mencontohkan langsung." },
  { id: "dx18", row: "youtai", jp: "そうしないでください。", romaji: "sou shinaide kudasai.", arti: "Tolong jangan begitu.", note: "そう menunjuk cara yang dilakukan lawan bicara." },
  { id: "dx19", row: "youtai", jp: "どうすればいいですか。", romaji: "dou sureba ii desu ka.", arti: "Bagaimana sebaiknya?", note: "どう + すればいい untuk minta saran." },
  { id: "dx20", row: "rentaigen", jp: "こんな映画は見たことがありません。", romaji: "konna eiga wa mita koto ga arimasen.", arti: "Film seperti ini belum pernah saya tonton.", note: "こんな menyiratkan kesan, bukan cuma menunjuk." },
  { id: "dx21", row: "rentaigen", jp: "そんなことを言わないでください。", romaji: "sonna koto o iwanaide kudasai.", arti: "Tolong jangan bilang hal seperti itu.", note: "そんなこと sangat sering untuk menegur halus." },
  { id: "dx22", row: "rentaigen", jp: "どんな仕事ですか。", romaji: "donna shigoto desu ka.", arti: "Pekerjaan seperti apa?", note: "どんな menanyakan jenis, bukan pilihan dari daftar." }
];
export interface DemoPsych { id: string; title: string; rule: string; jp: string; romaji: string; arti: string }
export const DEMO_PSYCH: DemoPsych[] = [
  { id: "dp1", title: "その untuk info yang dibawa pendengar", rule: "Kalau lawan bicara baru menyebut sesuatu, pakai その walau bendanya tidak ada di ruangan. Yang ditunjuk adalah informasi di sisi dia.", jp: "その話、おもしろいですね。", romaji: "sono hanashi, omoshiroi desu ne.", arti: "Cerita itu menarik, ya." },
  { id: "dp2", title: "あの untuk ingatan bersama", rule: "Kalau lu dan lawan bicara sama-sama pernah mengalaminya, pakai あの walau kejadiannya sudah lama dan tempatnya jauh.", jp: "あのレストラン、おいしかったですね。", romaji: "ano resutoran, oishikatta desu ne.", arti: "Restoran itu enak, ya." },
  { id: "dp3", title: "これ untuk yang akan lu sampaikan", rule: "これ bisa menunjuk hal yang belum diucapkan, yaitu yang mau lu sampaikan sendiri.", jp: "これ、聞いてください。", romaji: "kore, kiite kudasai.", arti: "Ini, tolong dengarkan." },
  { id: "dp4", title: "それ untuk yang belum lu tahu", rule: "Kalau hanya lawan bicara yang tahu dan lu belum pernah mengalaminya, jangan pakai あの. Pakai それ.", jp: "それは大変でしたね。", romaji: "sore wa taihen deshita ne.", arti: "Itu berat, ya." }
];
export interface DemoDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const DEMO_DRILLS: DemoDrill[] = [
  { id: "dd01", prompt: "Benda di tangan saya · berdiri sendiri", answer: "これ", kana: "これ", arti: "ini", hint: "こ untuk sisi pembicara, れ untuk berdiri sendiri." },
  { id: "dd02", prompt: "Benda yang kamu pegang · berdiri sendiri", answer: "それ", kana: "それ", arti: "itu", hint: "そ untuk sisi pendengar." },
  { id: "dd03", prompt: "Benda jauh dari kita berdua", answer: "あれ", kana: "あれ", arti: "itu (jauh)", hint: "あ untuk jauh dari kedua pihak." },
  { id: "dd04", prompt: "Bertanya benda mana", answer: "どれ", kana: "どれ", arti: "yang mana", hint: "ど bentuk tanya." },
  { id: "dd05", prompt: "＿＿ほんはわたしのです。· buku ini", answer: "この", kana: "この", arti: "…ini", hint: "Sebelum kata benda pakai この, bukan これ." },
  { id: "dd06", prompt: "＿＿かばん、すてきですね。· tas kamu", answer: "その", kana: "その", arti: "…itu", hint: "Tasnya dipakai lawan bicara, jadi その." },
  { id: "dd07", prompt: "＿＿ひとはたなかさんです。· orang jauh itu", answer: "あの", kana: "あの", arti: "…itu", hint: "あの wajib diikuti kata benda." },
  { id: "dd08", prompt: "＿＿へんがいいですか。· bagian mana", answer: "どの", kana: "どの", arti: "…yang mana", hint: "どの juga wajib diikuti kata benda." },
  { id: "dd09", prompt: "Tempat saya berdiri", answer: "ここ", kana: "ここ", arti: "di sini", hint: "こ + こ untuk tempat." },
  { id: "dd10", prompt: "Tempat kamu berdiri", answer: "そこ", kana: "そこ", arti: "di situ", hint: "そ + こ." },
  { id: "dd11", prompt: "Tempat jauh dari kita · tidak beraturan", answer: "あそこ", kana: "あそこ", arti: "di sana", hint: "Bukan あこ. Ini satu-satunya yang menyimpang dari pola." },
  { id: "dd12", prompt: "お手洗いは＿＿ですか。· toilet di mana", answer: "どこ", kana: "どこ", arti: "di mana", hint: "ど + こ." },
  { id: "dd13", prompt: "Versi sopan dari ここ", answer: "こちら", kana: "こちら", arti: "sebelah sini", hint: "こちら系 lebih hormat, standar layanan." },
  { id: "dd14", prompt: "Versi sopan dari あそこ", answer: "あちら", kana: "あちら", arti: "sebelah sana", hint: "あちら dipakai ke pelanggan." },
  { id: "dd15", prompt: "Memperkenalkan orang dengan hormat", answer: "こちら", kana: "こちら", arti: "orang ini", hint: "ここ tidak bisa untuk orang. Pakai こちら." },
  { id: "dd16", prompt: "Menanyakan asal dengan hormat", answer: "どちら", kana: "どちら", arti: "sebelah mana", hint: "どちらからいらっしゃいましたか." },
  { id: "dd17", prompt: "Cara saya menunjukkan sesuatu", answer: "こう", kana: "こう", arti: "begini", hint: "こう untuk cara, bukan benda." },
  { id: "dd18", prompt: "Cara yang kamu lakukan", answer: "そう", kana: "そう", arti: "begitu", hint: "そうしないでください." },
  { id: "dd19", prompt: "Bertanya cara", answer: "どう", kana: "どう", arti: "bagaimana", hint: "どうすればいいですか." },
  { id: "dd20", prompt: "＿＿えいがは見たことがありません。· film seperti ini", answer: "こんな", kana: "こんな", arti: "seperti ini", hint: "こんな untuk jenis, selalu diikuti kata benda." },
  { id: "dd21", prompt: "＿＿ことを言わないでください。· hal seperti itu", answer: "そんな", kana: "そんな", arti: "seperti itu", hint: "そんなこと untuk menegur halus." },
  { id: "dd22", prompt: "＿＿しごとですか。· pekerjaan seperti apa", answer: "どんな", kana: "どんな", arti: "seperti apa", hint: "どんな menanyakan jenis, bukan pilihan dari daftar." },
  { id: "dd23", prompt: "Lawan bicara baru bercerita, lu menanggapi", answer: "その", kana: "その", arti: "…itu", hint: "その untuk informasi di sisi pendengar." },
  { id: "dd24", prompt: "Lu dan dia sama-sama pernah ke restoran itu", answer: "あの", kana: "あの", arti: "…itu", hint: "あの untuk ingatan bersama." },
  { id: "dd25", prompt: "これ dan この, mana yang berdiri sendiri", answer: "これ", kana: "これ", arti: "ini", hint: "この wajib diikuti kata benda." },
  { id: "dd26", prompt: "Tempat jauh, bentuk tidak beraturan", answer: "あそこ", kana: "あそこ", arti: "di sana", hint: "Pola あ + ここ jadi あそこ, bukan あこ." },
  { id: "dd27", prompt: "Baris yang tidak bisa berdiri sendiri", answer: "この", kana: "この", arti: "…ini", hint: "Baris 連体詞 selalu butuh kata benda." },
  { id: "dd28", prompt: "Baris yang dipakai untuk orang dengan hormat", answer: "こちら", kana: "こちら", arti: "orang ini", hint: "Baris 方向・人." }
];