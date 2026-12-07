export type Script = "h" | "k";
export type Group = "h" | "k" | "dh" | "dk" | "yh" | "yk";
export interface Kana {
  id: string; jp: string; romaji: string; script: Script; row: string; group: Group;
  mnemonic: string; word?: string; wordRomaji?: string; wordMeaning?: string;
}
// [romaji, hira, kata, row, mnemonikH, mnemonikK, kataH, romajiH, artiH, kataK, romajiK, artiK]
type B = [string, string, string, string, string, string, string, string, string, string, string, string];
const BASE: B[] = [
  ["a","あ","ア","a","Huruf A dikasih pita — 'aa' buka mulut lebar.","Kayak A kapital yang patah — aksara tegas.","あい","ai","cinta","アイス","aisu","es krim"],
  ["i","い","イ","a","Dua garis miring sejajar — dua 'i' berdiri berdampingan.","Dua goresan kayak orang bersandar — ikut senderan.","いえ","ie","rumah","インク","inku","tinta"],
  ["u","う","ウ","a","Orang nunduk bilang 'uu' — ada topi kecil di atas.","Kayak 'u' pakai topi — versi tegas dari う.","うえ","ue","atas","ウール","ūru","wol"],
  ["e","え","エ","a","Ninja lari pakai syal — 'e'nergik banget.","Persis balok huruf I kapital — elevator balok.","えき","eki","stasiun","エレベーター","erebētā","lift"],
  ["o","お","オ","a","Mirip 'a' tapi ada bulu di kanan — orang pakai topi.","Kayak orang lari sambil ayun tangan — olahraga.","おちゃ","ocha","teh (hijau)","オレンジ","orenji","jeruk"],
  ["ka","か","カ","ka","Kayak 力 (chikara) — kekuatan katana melengkung.","Persis 力 chikara — katana tajam bersudut.","かさ","kasa","payung","カメラ","kamera","kamera"],
  ["ki","き","キ","ka","Bentuknya persis kunci — 'ki' = key.","Kunci (key) versi bersudut — kunci mobil.","きた","kita","utara","キロ","kiro","kilo"],
  ["ku","く","ク","ka","Paruh burung mangap 'ku-ku' — sudut < terbuka.","Sudut < pakai topi — kuat bersiku.","くつ","kutsu","sepatu","クラス","kurasu","kelas"],
  ["ke","け","ケ","ka","Tiang dengan bendera — kembang dua sisi.","Kayak huruf K patah — kelas sudut.","さけ","sake","salmon","ケーキ","kēki","kue"],
  ["ko","こ","コ","ka","Dua garis horizontal kayak '=' — kopi dua teguk.","Kotak terbuka di kanan — kotak belum ditutup.","こども","kodomo","anak","コーヒー","kōhī","kopi"],
  ["sa","さ","サ","sa","Mirip 'ki' tapi satu garis — sayu, kunci hilang sebelah.","Pagar dua tiang — sapi di pagar.","さかな","sakana","ikan","サラダ","sarada","salad"],
  ["shi","し","シ","sa","Kail pancing melengkung — ikan ketarik naik.","Tiga titik + senyum miring ke atas (bandingin ツ).","あし","ashi","kaki","シャツ","shatsu","kemeja"],
  ["su","す","ス","sa","Ada loop melingkar kayak sarang — susun melingkar.","Segitiga gantung — sunggi topi.","すし","sushi","sushi","スーツ","sūtsu","jas"],
  ["se","せ","セ","sa","Kayak kursi tanpa sandaran — sedang duduk.","Kursi versi bersudut — kaku dari せ.","せかい","sekai","dunia","セーター","sētā","sweter"],
  ["so","そ","ソ","sa","Zigzag kayak jahitan — sobek kain dijahit.","Dua goresan miring turun — perosot (bandingin ン).","そら","sora","langit","ソファ","sofa","sofa"],
  ["ta","た","タ","ta","Huruf 't' dan 'a' digabung — tulis t-a.","Kayak 'ta' pakai atap miring — tapak atap.","たまご","tamago","telur","タクシー","takushī","taksi"],
  ["chi","ち","チ","ta","Angka 5 kebalik — hilang lima ribu.","Mirip angka 5 tegas — cheese lima potong.","ちず","chizu","peta","チーズ","chīzu","keju"],
  ["tsu","つ","ツ","ta","Ombak melengkung — tsunami datang melengkung.","Tiga titik menukik ke bawah — tsunami jatuh (bandingin シ).","つき","tsuki","bulan","ツアー","tsuā","tur"],
  ["te","て","テ","ta","Tangan terentang — 'te' = tangan.","Antena TV — televisi antena.","てがみ","tegami","surat","テレビ","terebi","TV"],
  ["to","と","ト","ta","Duri di jari — tonjol keluar, ada titik luka.","Tiang dengan satu cabang kanan — toang.","とり","tori","burung","トイレ","toire","toilet"],
  ["na","な","ナ","na","Simpul tali di tiang — naik simpul.","Tanda plus miring — nabrak dua gores.","なつ","natsu","musim panas","ナイフ","naifu","pisau"],
  ["ni","に","ニ","na","Dua garis + lengkung — 'ni' = dua (二).","Persis kanji 二 (dua) — dua garis, gampang.","にわ","niwa","taman","ニュース","nyūsu","berita"],
  ["nu","ぬ","ヌ","na","Kayak 'ne' tapi ada loop — kalung bulat.","Silang dengan ekor — nukang silang.","ぬの","nuno","kain","ヌードル","nūdoru","mi"],
  ["ne","ね","ネ","na","Tiang + loop di ujung — neko ekor melingkar.","Tiang dengan sayap — negara bersayap.","ねこ","neko","kucing","ネクタイ","nekutai","dasi"],
  ["no","の","ノ","na","Spiral kayak obat nyamuk — no-smoking spiral.","Satu goresan miring — not satu coretan.","のみもの","nomimono","minuman","ノート","nōto","buku tulis"],
  ["ha","は","ハ","ha","Kayak 'h' dengan loop — haha ketawa ngakak.","Dua goresan kayak tenda — hanggar dua sisi.","はな","hana","bunga","ハンバーガー","hanbāgā","burger"],
  ["hi","ひ","ヒ","ha","Senyum lebar melengkung — hihi senyum.","Sendok miring — hidup sendok.","ひと","hito","orang","ヒーロー","hīrō","pahlawan"],
  ["fu","ふ","フ","ha","Gunung Fuji meletup — empat titik asap.","Kayak angka 7 melengkung — fuuh satu tarikan.","ふね","fune","kapal","フォーク","fōku","garpu"],
  ["he","へ","ヘ","ha","Bukit segitiga — hebat mendaki bukit.","Bukit segitiga — sama persis dengan へ!","へび","hebi","ular","ヘリコプター","herikoputā","helikopter"],
  ["ho","ほ","ホ","ha","Kayak 'ha' plus garis ekstra — hotel dua lantai.","Pohon dengan dua ranting — hotel pohon.","ほん","hon","buku","ホテル","hoteru","hotel"],
  ["ma","ま","マ","ma","Tali melingkar dua — mama kalung ganda.","Sudut dengan lidah — mulut sudut.","まど","mado","jendela","マスク","masuku","masker"],
  ["mi","み","ミ","ma","Angka 21 meliuk — milik umur 21.","Tiga garis miring — milit tiga lapis.","みみ","mimi","telinga","ミルク","miruku","susu"],
  ["mu","む","ム","ma","Sapi dengan ekor melingkar — muu sapi.","Segitiga terbuka — muu sapi bersudut.","むし","mushi","serangga","ムービー","mūbī","film"],
  ["me","め","メ","ma","Mata melirik tanpa loop — 'me' = mata.","Silang X dengan ekor — me silang tanda.","め","me","mata","メール","mēru","email"],
  ["mo","も","モ","ma","Cacing di kail vertikal — mocing tiga garis.","Kayak 'ma' plus garis — mobil tiga garis.","もも","momo","buah persik","モデル","moderu","model"],
  ["ya","や","ヤ","ya","Yak bertanduk sebelah — yak!","Tanduk rusa bersudut — yak versi kaku.","やま","yama","gunung","ヤクルト","yakuruto","minuman probiotik"],
  ["yu","ゆ","ユ","ya","Ikan melingkar di kail — yu, ikan unik.","Huruf U bersudut — yunit kotak.","ゆき","yuki","salju","ユニット","yunitto","unit"],
  ["yo","よ","ヨ","ya","Yo-yo di tali — dua lilit.","Huruf E kebalik — yoga tiga posisi.","よる","yoru","malam","ヨーグルト","yōguruto","yogurt"],
  ["ra","ら","ラ","ra","Kayak angka 5 pendek — raksasa lima jari.","Topi dengan tiang — radio bertopi.","さくら","sakura","bunga sakura","ラーメン","rāmen","ramen"],
  ["ri","り","リ","ra","Dua pita, kanan lebih panjang — rimai dua pita.","Dua garis kayak 'i' — rita dua pita (mirip り).","りんご","ringo","apel","リスト","risuto","daftar"],
  ["ru","る","ル","ra","Kayak 'ro' tapi ada loop — ruang lingkaran.","Dua kaki menjuntai — ruang dua kaki.","くるま","kuruma","mobil","ルール","rūru","aturan"],
  ["re","れ","レ","ra","Kayak 'ne' tanpa loop — relang tanpa kalung.","Satu goresan naik — rekor naik satu garis.","れきし","rekishi","sejarah","レストラン","resutoran","restoran"],
  ["ro","ろ","ロ","ra","Kayak 'ru' tanpa loop — robot tanpa bulatan.","Kotak penuh — robot kotak (bandingin コ yang terbuka).","いろ","iro","warna","ロボット","robotto","robot"],
  ["wa","わ","ワ","wa","Kayak 'ne' versi gemuk — wah bulat.","Kotak terbuka bawah — wadah tanpa tutup.","わたし","watashi","saya","ワイン","wain","anggur"],
  ["wo","を","ヲ","wa","Orang duduk mendayung — cuma buat partikel を (o).","Kayak ワ pakai topi — wo, partikel versi katakana.","ほんをよむ","hon o yomu","membaca buku","ヲタ","wota","penggemar fanatik"],
  ["n","ん","ン","wa","Huruf n tulisan tangan — satu-satunya konsonan mandiri.","Dua goresan naik — n penutup (bandingin ソ yang turun).","みかん","mikan","jeruk mandarin","パン","pan","roti"]
];
const mk = (b: B, s: Script): Kana => ({
  id: `${s}:${b[0]}`, jp: s === "h" ? b[1] : b[2], romaji: b[0], script: s, row: b[3], group: s,
  mnemonic: s === "h" ? b[4] : b[5],
  word: s === "h" ? b[6] : b[9], wordRomaji: s === "h" ? b[7] : b[10], wordMeaning: s === "h" ? b[8] : b[11]
});
export const HIRA: Kana[] = BASE.map(b => mk(b, "h"));
export const KATA: Kana[] = BASE.map(b => mk(b, "k"));
const byR: Record<string, B> = Object.fromEntries(BASE.map(b => [b[0], b]));

// Dakuten + handakuten: [sumber, romajiBaru, hira, kata]
const DAK: [string, string, string, string][] = [
  ["ka","ga","が","ガ"],["ki","gi","ぎ","ギ"],["ku","gu","ぐ","グ"],["ke","ge","げ","ゲ"],["ko","go","ご","ゴ"],
  ["sa","za","ざ","ザ"],["shi","ji","じ","ジ"],["su","zu","ず","ズ"],["se","ze","ぜ","ゼ"],["so","zo","ぞ","ゾ"],
  ["ta","da","だ","ダ"],["chi","ji","ぢ","ヂ"],["tsu","zu","づ","ヅ"],["te","de","で","デ"],["to","do","ど","ド"],
  ["ha","ba","ば","バ"],["hi","bi","び","ビ"],["fu","bu","ぶ","ブ"],["he","be","べ","ベ"],["ho","bo","ぼ","ボ"],
  ["ha","pa","ぱ","パ"],["hi","pi","ぴ","ピ"],["fu","pu","ぷ","プ"],["he","pe","ぺ","ペ"],["ho","po","ぽ","ポ"]
];
// kataH, romajiH, artiH, kataK, romajiK, artiK — keyed by hira (unik)
const DW: Record<string, [string, string, string, string, string, string]> = {
  "が":["かがみ","kagami","cermin","ガラス","garasu","kaca"], "ぎ":["かぎ","kagi","kunci","ギター","gitā","gitar"],
  "ぐ":["ぐあい","guai","kondisi","グラス","gurasu","gelas"], "げ":["げんき","genki","sehat","ゲーム","gēmu","game"],
  "ご":["ごはん","gohan","nasi","ゴール","gōru","gol"], "ざ":["ざっし","zasshi","majalah","デザイン","dezain","desain"],
  "じ":["じかん","jikan","waktu","ジュース","jūsu","jus"], "ず":["ちず","chizu","peta","チーズ","chīzu","keju"],
  "ぜ":["ぜんぶ","zenbu","semua","ゼロ","zero","nol"], "ぞ":["ぞう","zō","gajah","ゾーン","zōn","zona"],
  "だ":["だいがく","daigaku","universitas","ダンス","dansu","dans"], "ぢ":["はなぢ","hanaji","mimisan","","",""],
  "づ":["つづく","tsuzuku","bersambung","","",""], "で":["でんわ","denwa","telepon","デスク","desuku","meja"],
  "ど":["まど","mado","jendela","ドア","doa","pintu"], "ば":["ばら","bara","mawar","バス","basu","bus"],
  "び":["びん","bin","botol","ビール","bīru","bir"], "ぶ":["ぶた","buta","babi","ブーツ","būtsu","sepatu bot"],
  "べ":["べんとう","bentō","bekal","ベッド","beddo","kasur"], "ぼ":["ぼうし","bōshi","topi","ボール","bōru","bola"],
  "ぱ":["ぱん","pan","roti","パン","pan","roti"], "ぴ":["ぴかぴか","pikapika","kilap","ピアノ","piano","piano"],
  "ぷ":["てんぷら","tenpura","tempura","プール","pūru","kolam renang"], "ぺ":["ぺん","pen","pena","ペン","pen","pena"],
  "ぽ":["ぽけっと","poketto","saku","ポスト","posuto","kotak pos"]
};
function dakKana(d: [string, string, string, string], s: Script): Kana {
  const src = byR[d[0]], jp = s === "h" ? d[2] : d[3], w = DW[d[2]], hand = d[1].startsWith("p");
  return {
    id: `${s}d:${d[0]}${hand ? "p" : ""}`, jp, romaji: d[1], script: s, row: src[3], group: s === "h" ? "dh" : "dk",
    mnemonic: hand
      ? `${src[s === "h" ? 1 : 2]} + bulatan ゜(handakuten) → bunyi P meletup: ${d[1]}.`
      : `${src[s === "h" ? 1 : 2]} + dua titik ゛(dakuten) → bunyi melunak jadi ${d[1]}.`,
    word: (s === "h" ? w[0] : w[3]) || undefined,
    wordRomaji: (s === "h" ? w[1] : w[4]) || undefined,
    wordMeaning: (s === "h" ? w[2] : w[5]) || undefined
  };
}
export const DAK_H: Kana[] = DAK.map(d => dakKana(d, "h"));
export const DAK_K: Kana[] = DAK.map(d => dakKana(d, "k"));

// Yōon: [stemH, stemK, romajiStem, row] × [ゃ ゅ ょ]
const YB: [string, string, string, string][] = [
  ["き","キ","ky","ka"],["し","シ","sh","sa"],["ち","チ","ch","ta"],["に","ニ","ny","na"],
  ["ひ","ヒ","hy","ha"],["み","ミ","my","ma"],["り","リ","ry","ra"],["ぎ","ギ","gy","ka"],
  ["じ","ジ","j","sa"],["び","ビ","by","ha"],["ぴ","ピ","py","ha"]
];
const YT: [string, string, string][] = [["ゃ","ャ","a"],["ゅ","ュ","u"],["ょ","ョ","o"]];
const YW: Record<string, [string, string, string, string, string, string]> = {
  "きゃ":["きゃく","kyaku","tamu","キャベツ","kyabetsu","kubis"], "きゅ":["きゅうり","kyūri","timun","レスキュー","resukyū","penyelamatan"],
  "きょ":["きょう","kyō","hari ini","トウキョウ","tōkyō","Tokyo"], "しゃ":["しゃしん","shashin","foto","シャツ","shatsu","kemeja"],
  "しゅ":["しゅみ","shumi","hobi","シューズ","shūzu","sepatu"], "しょ":["しょくじ","shokuji","makan","ショップ","shoppu","toko"],
  "ちゃ":["おちゃ","ocha","teh (hijau)","チャット","chatto","obrolan"], "ちゅ":["ちゅうい","chūi","perhatian","チューリップ","chūrippu","tulip"],
  "ちょ":["ちょっと","chotto","sebentar","チョコレート","chokorēto","cokelat"], "にゃ":["にゃんこ","nyanko","kucing (meong)","","",""],
  "にゅ":["にゅうがく","nyūgaku","masuk sekolah","ニュース","nyūsu","berita"], "にょ":["","","","","",""],
  "ひゃ":["ひゃく","hyaku","seratus","","",""], "ひゅ":["","","","ヒューズ","hyūzu","sekring"],
  "ひょ":["ひょう","hyō","es batu / hail","ヒョウ","hyō","leopard"], "みゃ":["さんみゃく","sanmyaku","pegunungan","","",""],
  "みゅ":["","","","ミュージック","myūjikku","musik"], "みょ":["みょうじ","myōji","nama keluarga","","",""],
  "りゃ":["りゃく","ryaku","singkatan","","",""], "りゅ":["りゅう","ryū","naga","リュック","ryukku","ransel"],
  "りょ":["りょこう","ryokō","perjalanan","","",""], "ぎゃ":["ぎゃく","gyaku","terbalik","ギャップ","gyappu","gap / celah"],
  "ぎゅ":["ぎゅうにく","gyūniku","daging sapi","","",""], "ぎょ":["きんぎょ","kingyo","ikan mas","ギョーザ","gyōza","gyoza"],
  "じゃ":["じゃがいも","jagaimo","kentang","ジャケット","jaketto","jaket"], "じゅ":["じゅぎょう","jugyō","pelajaran","ジュース","jūsu","jus"],
  "じょ":["じょせい","josei","perempuan","ジョギング","jogingu","joging"], "びゃ":["","","","","",""],
  "びゅ":["","","","ビュッフェ","byuffe","prasmanan"], "びょ":["びょうき","byōki","sakit","","",""],
  "ぴゃ":["","","","","",""], "ぴゅ":["","","","ピュア","pyua","murni"], "ぴょ":["ぴょん","pyon","lompat","","",""]
};
function yooKana(sh: string, sk: string, sr: string, row: string, t: [string, string, string], s: Script): Kana {
  const r = sr === "sh" || sr === "ch" || sr === "j" ? sr + t[2] : sr + "y" + t[2];
  const jph = sh + t[0], w = YW[jph] ?? ["","","","","",""];
  return {
    id: `${s}y:${r}`, jp: s === "h" ? jph : sk + t[1], romaji: r, script: s, row, group: s === "h" ? "yh" : "yk",
    mnemonic: `${s === "h" ? sh : sk} + ${s === "h" ? t[0] : t[1]} kecil = satu bunyi "${r}" — bukan dua huruf terpisah.`,
    word: (s === "h" ? w[0] : w[3]) || undefined,
    wordRomaji: (s === "h" ? w[1] : w[4]) || undefined,
    wordMeaning: (s === "h" ? w[2] : w[5]) || undefined
  };
}
export const YOO_H: Kana[] = YB.flatMap(([sh, sk, sr, row]) => YT.map(t => yooKana(sh, sk, sr, row, t, "h")));
export const YOO_K: Kana[] = YB.flatMap(([sh, sk, sr, row]) => YT.map(t => yooKana(sh, sk, sr, row, t, "k")));

export const GROUPS: Record<Group, Kana[]> = { h: HIRA, k: KATA, dh: DAK_H, dk: DAK_K, yh: YOO_H, yk: YOO_K };
export const ALL_KANA: Kana[] = [...HIRA, ...KATA, ...DAK_H, ...DAK_K, ...YOO_H, ...YOO_K]; // 208
export const GROUP_LABEL: Record<Group, string> = { h: "ひらがな", k: "カタカナ", dh: "ダクテン", dk: "ダクテン", yh: "ヨウオン", yk: "ヨウオン" };
export const ROWS = [
  { id: "a", label: "あ行" }, { id: "ka", label: "か行" }, { id: "sa", label: "さ行" },
  { id: "ta", label: "た行" }, { id: "na", label: "な行" }, { id: "ha", label: "は行" },
  { id: "ma", label: "ま行" }, { id: "ya", label: "や行" }, { id: "ra", label: "ら行" }, { id: "wa", label: "わ行 + ん" }
];
export const GRID: (string | null)[][] = [
  ["a","i","u","e","o"], ["ka","ki","ku","ke","ko"], ["sa","shi","su","se","so"],
  ["ta","chi","tsu","te","to"], ["na","ni","nu","ne","no"], ["ha","hi","fu","he","ho"],
  ["ma","mi","mu","me","mo"], ["ya",null,"yu",null,"yo"], ["ra","ri","ru","re","ro"],
  ["wa",null,null,null,"wo"], ["n",null,null,null,null]
];
export const HIRA_BY_R: Record<string, Kana> = Object.fromEntries(HIRA.map(k => [k.romaji, k]));
export const KATA_BY_R: Record<string, Kana> = Object.fromEntries(KATA.map(k => [k.romaji, k]));
export const shuffle = <T,>(a: T[]): T[] => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };