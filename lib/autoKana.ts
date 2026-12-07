export type KanaScript = "hira" | "kata";
export interface KanaSeg {
  key: string; src: string; hira: string; kata: string; kana: string;
  script: KanaScript | "raw"; reason: string;
  kind: "word" | "sep" | "punct" | "num"; flip: boolean;
}

const HIRA: Record<string, string> = {
  a: "あ", i: "い", u: "う", e: "え", o: "お",
  ka: "か", ki: "き", ku: "く", ke: "け", ko: "こ",
  sa: "さ", shi: "し", si: "し", su: "す", se: "せ", so: "そ",
  ta: "た", chi: "ち", ti: "ち", tsu: "つ", tu: "つ", te: "て", to: "と",
  na: "な", ni: "に", nu: "ぬ", ne: "ね", no: "の",
  ha: "は", hi: "ひ", fu: "ふ", hu: "ふ", he: "へ", ho: "ほ",
  ma: "ま", mi: "み", mu: "む", me: "め", mo: "も",
  ya: "や", yu: "ゆ", yo: "よ",
  ra: "ら", ri: "り", ru: "る", re: "れ", ro: "ろ",
  wa: "わ", wo: "を", n: "ん",
  ga: "が", gi: "ぎ", gu: "ぐ", ge: "げ", go: "ご",
  za: "ざ", ji: "じ", zi: "じ", zu: "ず", ze: "ぜ", zo: "ぞ",
  da: "だ", di: "ぢ", du: "づ", de: "で", do: "ど",
  ba: "ば", bi: "び", bu: "ぶ", be: "べ", bo: "ぼ",
  pa: "ぱ", pi: "ぴ", pu: "ぷ", pe: "ぺ", po: "ぽ",
  kya: "きゃ", kyu: "きゅ", kyo: "きょ",
  sha: "しゃ", shu: "しゅ", sho: "しょ", she: "しぇ",
  cha: "ちゃ", chu: "ちゅ", cho: "ちょ", che: "ちぇ",
  nya: "にゃ", nyu: "にゅ", nyo: "にょ",
  hya: "ひゃ", hyu: "ひゅ", hyo: "ひょ",
  mya: "みゃ", myu: "みゅ", myo: "みょ",
  rya: "りゃ", ryu: "りゅ", ryo: "りょ",
  gya: "ぎゃ", gyu: "ぎゅ", gyo: "ぎょ",
  ja: "じゃ", ju: "じゅ", jo: "じょ", je: "じぇ",
  bya: "びゃ", byu: "びゅ", byo: "びょ",
  pya: "ぴゃ", pyu: "ぴゅ", pyo: "ぴょ",
  fa: "ふぁ", fi: "ふぃ", fe: "ふぇ", fo: "ふぉ",
  la: "ら", li: "り", lu: "る", le: "れ", lo: "ろ",
  xa: "ぁ", xi: "ぃ", xu: "ぅ", xe: "ぇ", xo: "ぉ",
  xya: "ゃ", xyu: "ゅ", xyo: "ょ", xtsu: "っ"
};
const shift = (s: string) => [...s].map(c => {
  const n = c.charCodeAt(0);
  return n >= 0x3041 && n <= 0x3096 ? String.fromCharCode(n + 0x60) : c;
}).join("");
const KATA: Record<string, string> = {
  ...Object.fromEntries(Object.entries(HIRA).map(([k, v]) => [k, shift(v)])),
  fa: "ファ", fi: "フィ", fe: "フェ", fo: "フォ", fyu: "フュ",
  va: "ヴァ", vi: "ヴィ", vu: "ヴ", ve: "ヴェ", vo: "ヴォ", vya: "ヴャ", vyu: "ヴュ", vyo: "ヴョ",
  ti: "ティ", di: "ディ", tu: "トゥ", du: "ドゥ",
  we: "ウェ", wi: "ウィ", wo: "ウォ", ye: "イェ",
  she: "シェ", je: "ジェ", che: "チェ",
  tsa: "ツァ", tsi: "ツィ", tse: "ツェ", tso: "ツォ",
  kwa: "クァ", gwa: "グァ",
  si: "シ", zi: "ジ", hu: "フ",
  ca: "カ", ci: "シ", cu: "ク", ce: "セ", co: "コ", qu: "ク",
  la: "ラ", li: "リ", lu: "ル", le: "レ", lo: "ロ",
  lya: "リャ", lyu: "リュ", lyo: "リョ",
  v: "ヴ", l: "ル"
};
const LONE: Record<string, string> = {
  b: "ブ", c: "ク", d: "ド", f: "フ", g: "グ", h: "フ", j: "ジ", k: "ク",
  l: "ル", m: "ム", p: "プ", q: "ク", r: "ル", s: "ス", t: "ト", v: "ヴ", w: "ウ", x: "クス", z: "ズ"
};
const VOWEL = /[aeiou]/;
const MAXLEN = 5;

function longVowel(s: string): string {
  return s
    .replace(/([アカサタナハマヤラワガザダバパァャ])ア/g, "$1ー")
    .replace(/([イキシチニヒミリギジヂビピィ])イ/g, "$1ー")
    .replace(/([ウクスツヌフムユルグズブプゥュヴ])ウ/g, "$1ー")
    .replace(/([エケセテネヘメレゲゼデベペェ])エ/g, "$1ー")
    .replace(/([オコソトノホモヨロヲゴゾドボポォョ])ウ/g, "$1ー")
    .replace(/([オコソトノホモヨロヲゴゾドボポォョ])オ/g, "$1ー");
}
export function convert(norm: string, script: KanaScript): string {
  const map = script === "kata" ? KATA : HIRA;
  const small = script === "kata" ? "ッ" : "っ";
  const n = script === "kata" ? "ン" : "ん";
  let out = "", i = 0;
  while (i < norm.length) {
    const rest = norm.slice(i);
    if (rest.startsWith("nn")) { out += n; i += VOWEL.test(rest[2] ?? "") || rest[2] === "y" ? 1 : 2; continue; }
    if (rest[0] === "n" && (rest.length === 1 || !/[aeiouy]/.test(rest[1]))) { out += n; i++; continue; }
    if (rest[0] === "'") { i++; continue; }
    if (rest[0] === "-") { out += script === "kata" ? "ー" : "う"; i++; continue; }
    if (rest.startsWith("tch")) { out += small; i++; continue; }
    if (rest[0] === rest[1] && !VOWEL.test(rest[0]) && rest[0] !== "n") { out += small; i++; continue; }
    let hit = false;
    for (let len = Math.min(MAXLEN, rest.length); len >= 1; len--) {
      const k = rest.slice(0, len);
      if (map[k]) { out += map[k]; i += len; hit = true; break; }
    }
    if (hit) continue;
    if (!VOWEL.test(rest[0]) && script === "kata" && LONE[rest[0]]) { out += LONE[rest[0]]; i++; continue; }
    i++;
  }
  return script === "kata" ? longVowel(out) : out;
}

const PARTICLES = new Set(["wa", "ga", "o", "wo", "ni", "de", "e", "to", "mo", "no", "ka", "ne", "yo", "ya", "na", "sa", "ze", "zo", "kara", "made", "yori", "node", "kedo", "noni", "shi", "tte", "nara", "dake", "bakari", "hodo", "kurai", "nado", "sae", "demo"]);
const NATIVE = new Set<string>([
  "watashi", "watakushi", "boku", "ore", "anata", "kimi", "kanojo", "kare", "watashitachi", "bokutachi", "minna", "mina", "hito", "hitobito", "kodomo", "otona", "otoko", "onna", "sensei", "gakusei", "kaishain", "shain", "buchou", "kachou", "senpai", "kouhai", "tomodachi", "kazoku", "chichi", "haha", "ani", "ane", "otouto", "imouto", "sofu", "sobo", "musuko", "musume", "tsuma", "otto", "koibito",
  "kore", "sore", "are", "dore", "kochira", "sochira", "achira", "dochira", "koko", "soko", "asoko", "doko", "kono", "sono", "ano", "dono", "kou", "sou", "aa", "dou", "doushite", "naze", "nani", "nan", "dare", "itsu", "ikura", "ikutsu", "nanji", "nanyoubi", "nannen", "nangatsu", "nannichi",
  "desu", "da", "dewa", "ja", "masu", "masen", "mashita", "masendeshita", "deshita", "arimasu", "imasu", "aru", "iru", "nai", "nakatta", "arimasen", "imasen",
  "shimasu", "suru", "shita", "shite", "shinai", "dekimasu", "dekiru", "narimasu", "naru", "itta", "itte", "ikimasu", "iku", "ikou", "ikitai", "ikimasen", "kimasu", "kuru", "kite", "konai", "kimashita", "kaerimasu", "kaeru", "kaerimashou", "kaerou", "arukimasu", "aruku", "aruite", "hashirimasu", "hashiru", "oyogimasu", "oyogu", "tobimasu", "tobu", "norimasu", "noru", "orimasu", "oriru", "toorimasu", "tooru", "watarimasu", "wataru", "magarimasu", "magaru", "susumimasu", "susumu", "demasu", "deru", "dete", "hairimasu", "hairu", "haitte",
  "tabemasu", "taberu", "tabete", "tabeta", "tabemasen", "tabemashou", "taberaremasu", "tabetai", "nomimasu", "nomu", "nonde", "nonda", "nomitai", "mimasu", "miru", "mite", "mita", "misemasu", "miseru", "kikimasu", "kiku", "kiite", "kiita", "kikimasen", "hanashimasu", "hanasu", "hanashite", "hanashimashou", "hanasemasu", "yomimasu", "yomu", "yonde", "yonda", "kakimasu", "kaku", "kaite", "kaita", "kaimasu", "kau", "katte", "katta", "urimasu", "uru", "haraimasu", "harau", "moraimasu", "morau", "agemasu", "ageru", "kashimasu", "kasu", "karimasu", "kariru", "okurimasu", "okuru", "todokemasu", "todokeru",
  "hatarakimasu", "hataraku", "yasumimasu", "yasumu", "yasunde", "benkyou", "benkyoushimasu", "oshieru", "oshiemasu", "naraimasu", "narau", "oboemasu", "oboeru", "wasuremasu", "wasureru", "omoidashimasu", "omoidasu", "kangaemasu", "kangaeru", "omoimasu", "omou", "omotta", "shirimasu", "shiru", "shitte", "wakarimasu", "wakaru", "wakarimashita", "wakarimasen", "oboete",
  "aimasu", "au", "atte", "atta", "aimashou", "machimasu", "matsu", "matte", "matta", "isogimasu", "isogu", "hajimemasu", "hajimeru", "owarimasu", "owaru", "tsuzukemasu", "tsuzukeru", "tsukaimasu", "tsukau", "tsukatte", "tsukurimasu", "tsukuru", "naoshimasu", "naosu", "sutemasu", "suteru", "mochimasu", "motsu", "motte", "okimasu", "oku", "oite", "shimemasu", "shimeru", "akemasu", "akeru", "kakemasu", "kakeru", "denwa", "denwashimasu",
  "nemasu", "neru", "nete", "okiru", "okite", "araimasu", "arau", "abimasu", "abiru", "kiru", "nugimasu", "nugu", "sunde", "sumimasu", "sumu", "suwarimasu", "suwaru", "tachimasu", "tatsu", "tatte",
  "gohan", "asa", "asagohan", "hiru", "hirugohan", "ban", "bangohan", "yuushoku", "ryouri", "tabemono", "nomimono", "mizu", "ocha", "koucha", "gyuunyuu", "tamago", "niku", "sakana", "yasai", "kudamono", "ringo", "mikan", "banana", "ichigo", "budou", "kome", "shio", "satou", "shouyu", "miso", "aji", "oishii", "mazui", "amai", "karai", "suppai", "nigai", "shoppai", "atsui", "tsumetai", "suzushii", "atatakai",
  "ie", "uchi", "heya", "daidokoro", "ima", "shinshitsu", "furo", "otearai", "genkan", "kaidan", "mado", "kagi", "kaban", "saifu", "kutsu", "kutsushita", "fuku", "kasa", "megane", "tokei", "hon", "jisho", "kyoukasho", "kami", "tsukue", "isu", "beddo", "futon", "makura", "moufu", "taoru", "sekken", "hamigaki", "keshouhin",
  "eki", "kaisha", "gakkou", "daigaku", "koukou", "chuugakkou", "shougakkou", "byouin", "ginkou", "yuubinkyoku", "toshokan", "kouen", "mise", "ichiba", "kouban", "yakuba", "kuukou", "minato", "michi", "hashi", "kousaten", "shingou", "kuruma", "jitensha", "baiku", "chikatetsu", "shinkansen", "hikouki", "fune", "basutei", "noriba", "chizu", "machi", "mura", "tokai", "inaka", "chikaku", "tooku", "tonari", "yoko", "mae", "ushiro", "ue", "shita", "naka", "soto", "migi", "hidari", "kitagawa", "minamigawa",
  "nihon", "nihongo", "eigo", "chuugoku", "chuugokugo", "kankoku", "kankokugo", "gaikoku", "gaikokugo", "kokugo", "bunka", "rekishi", "keizai", "seiji", "shakai", "honyaku",
  "kyou", "ashita", "asatte", "kinou", "ototoi", "sakki", "ato", "korekara", "sugu", "mou", "mada", "itsumo", "tokidoki", "tabun", "kitto", "zehi", "yoku", "amari", "zenzen", "sukoshi", "chotto", "takusan", "ippai", "subete", "zenbu", "hanbun", "hotondo", "mainichi", "maiasa", "maiban", "maishuu", "maitsuki", "maitoshi", "konshuu", "raishuu", "senshuu", "kongetsu", "raigetsu", "sengetsu", "kotoshi", "rainen", "kyonen", "sarainen",
  "getsuyoubi", "kayoubi", "suiyoubi", "mokuyoubi", "kinyoubi", "doyoubi", "nichiyoubi", "heijitsu", "shuumatsu", "yasumi", "kyuujitsu", "shukujitsu", "natsu", "fuyu", "haru", "aki", "tsuyu", "kaze", "ame", "yuki", "kumori", "hare", "tenki", "taifuu", "jishin",
  "ichi", "ni", "san", "yon", "go", "roku", "nana", "shichi", "hachi", "kyuu", "ku", "juu", "hyaku", "sen", "man", "oku", "rei", "han", "bai", "wari", "banme", "tsu", "hitori", "futari", "sannin", "yonin", "itsutsu", "muttsu", "nanatsu", "yattsu", "kokonotsu", "too",
  "ichiji", "niji", "sanji", "yoji", "goji", "rokuji", "shichiji", "hachiji", "kuji", "juuji", "juuichiji", "juuniji", "pun", "fun", "byou", "jikan", "funkan", "gatsu", "nichi", "youka", "shuu", "shuukan", "kagetsu", "nen", "nendo", "seiki", "shunkan", "aida", "goro", "sankagetsu", "ippon", "nihonbashi", "sanbon", "issatsu", "nisatsu", "ichimai", "nimai", "ikkai", "nikai", "ippun", "nifun",
  "ii", "yoi", "warui", "takai", "yasui", "hikui", "ookii", "chiisai", "nagai", "mijikai", "hiroi", "semai", "omoi", "karui", "hayai", "osoi", "chikai", "tooi", "atarashii", "furui", "wakai", "kirei", "kitanai", "urusai", "shizuka", "nigiyaka", "kantan", "fukuzatsu", "muzukashii", "yasashii", "omoshiroi", "tsumaranai", "tanoshii", "ureshii", "kanashii", "sabishii", "hazukashii", "kowai", "itai", "nemui", "tsukareta", "genki", "byouki", "joubu", "daijoubu", "taisetsu", "hitsuyou", "fuben", "benri", "shinsetsu", "yuumei", "kawaii", "kakkoii", "subarashii", "sugoi", "hontou", "uso", "muri", "raku", "taihen", "isogashii", "hima",
  "hajimemashite", "hajimemashita", "yoroshiku", "onegaishimasu", "onegai", "arigatou", "arigatougozaimasu", "douitashimashite", "sumimasen", "gomennasai", "gomen", "shitsurei", "shitsureishimasu", "ohayou", "ohayougozaimasu", "konnichiwa", "konbanwa", "oyasumi", "oyasuminasai", "sayounara", "jaa", "mata", "ittekimasu", "itterasshai", "tadaima", "okaeri", "okaerinasai", "itadakimasu", "gochisousama", "gochisousamadeshita", "otsukaresama", "otsukaresamadeshita", "kiotsukete", "ganbatte", "ganbarimasu", "omedetou", "omedetougozaimasu", "douzo", "kudasai", "irasshaimase", "kashikomarimashita", "shoushou", "hai", "iie", "ee", "un", "uun", "soudesu", "soudesuka", "soudesune", "kana", "kashira", "deshou", "darou", "kamoshirenai", "hazu", "tsumori", "mitai", "rashii",
  "issho", "isshoni", "massugu", "yukkuri", "hakkiri", "chanto", "zutto", "motto", "daitai", "choudo", "yappari", "yahari", "tashikani", "moshi", "moshimoshi", "doumo", "doumoarigatou", "hontouni", "naruhodo", "sorenara", "sorede", "soshite", "shikashi", "dakara", "datte", "tokorode", "tatoeba", "tsumari", "sunawachi", "sara", "sude", "sudeni", "hayaku", "osoku", "kanarazu", "douka",
  "koto", "mono", "tokoro", "toki", "hou", "tame", "you", "wake", "sei", "okage", "kawari", "saki", "tsugi", "saigo", "saisho", "hajime", "owari", "chuushin", "mawari", "hen", "atari", "gawa", "koro",
  "namae", "juusho", "bangou", "nenrei", "toshi", "seibetsu", "shusshin", "kokuseki", "shigoto", "shokugyou", "kyuuryou", "kaigi", "shiryou", "houkoku", "renraku", "soudan", "kakunin", "yoyaku", "shinsei", "kyoka", "shimei", "shomei", "keiyaku", "kenshuu", "shiken", "mensetsu", "jikoshoukai", "rirekisho", "zangyou", "shucchou", "nichiji", "basho", "naiyou", "riyuu", "kekka", "mondai", "kadai", "mokuteki", "houhou", "yotei", "keikaku", "junbi", "kata", "katachi", "iro", "oto", "koe", "kotoba", "hanashi", "kaiwa", "shitsumon", "kotae", "setsumei", "iken", "kangae", "kimochi", "kokoro", "karada", "atama", "kao", "me", "mimi", "kuchi", "te", "ashi", "yubi"
]);
const JP_NAMES = new Set([
  "misaki", "rani", "rina", "yuki", "yuuki", "haruka", "aoi", "sakura", "hana", "rin", "mei", "yui", "airi", "hina", "akari", "sora", "ren", "kaito", "haruto", "souta", "sota", "yuuto", "yuto", "daiki", "kenta", "shouta", "shota", "takuya", "naoki", "kazuya", "ryou", "ryo", "ken", "kenji", "takeshi", "satoshi", "hiroshi", "akira", "makoto", "kaoru", "tomoya", "tatsuya", "ayaka", "ayumi", "emi", "kana", "kaori", "kiyomi", "kotone", "mao", "mayu", "megumi", "mika", "miku", "mio", "miyu", "momoka", "nana", "nanami", "nao", "natsuki", "noa", "rei", "rika", "riko", "rio", "risa", "saki", "sayaka", "shiho", "shiori", "tomomi", "yuna", "yuria", "asuka", "chihiro", "hinata", "ibuki", "kokoro", "mahiro", "nagisa", "nozomi", "subaru", "tsubasa", "wataru", "yamato", "yoshi", "yoshiko", "yuko", "yumi", "yuriko",
  "tanaka", "suzuki", "sato", "satou", "takahashi", "watanabe", "ito", "itou", "yamamoto", "nakamura", "kobayashi", "kato", "katou", "yoshida", "yamada", "saito", "saitou", "yamaguchi", "matsumoto", "inoue", "kimura", "hayashi", "shimizu", "yamazaki", "mori", "abe", "ikeda", "hashimoto", "ishikawa", "nakajima", "maeda", "fujita", "ogawa", "goto", "gotou", "okada", "hasegawa", "murakami", "kondo", "kondou", "ishii", "sakamoto", "endo", "endou", "aoki", "fujii", "nishimura", "fukuda", "ota", "oota", "miura", "fujiwara", "okamoto", "matsuda", "nakagawa", "nakano", "harada", "ono", "oono", "tamura", "takeuchi", "kaneko", "wada", "nakayama", "ishida", "ueda", "morita", "hara", "shibata", "sakai", "kudo", "kudou", "yokoyama", "miyazaki", "miyamoto", "uchida", "takagi", "ando", "andou", "taniguchi", "maruyama", "imai", "takada", "fujimoto", "takeda", "murata", "ueno", "sugiyama", "masuda", "sugawara", "hirano", "nishi", "higashi", "kita", "minami"
]);
const LOAN: Record<string, string> = {
  toire: "トイレ", basu: "バス", takushii: "タクシー", takushi: "タクシー", terebi: "テレビ", rajio: "ラジオ", pasokon: "パソコン", konpyuuta: "コンピューター", konpyuta: "コンピューター", sumaho: "スマホ", keitai: "ケータイ", kamera: "カメラ", hoteru: "ホテル", resutoran: "レストラン", kafe: "カフェ",
  koohii: "コーヒー", kohi: "コーヒー", koohi: "コーヒー", juusu: "ジュース", biiru: "ビール", wain: "ワイン", koora: "コーラ", sooda: "ソーダ", pan: "パン", keeki: "ケーキ", chokoreeto: "チョコレート", choko: "チョコレート", aisu: "アイス", aisukuriimu: "アイスクリーム", sarada: "サラダ", suupu: "スープ", supu: "スープ", sando: "サンド", hamu: "ハム", chiizu: "チーズ", bataa: "バター", yoguruto: "ヨーグルト", miruku: "ミルク",
  koppu: "コップ", kappu: "カップ", fooku: "フォーク", supuun: "スプーン", naifu: "ナイフ", pensil: "ペンシル", pen: "ペン", boorupen: "ボールペン", nooto: "ノート", randoseru: "ランドセル",
  erebeetaa: "エレベーター", esukareetaa: "エスカレーター", doa: "ドア", eakon: "エアコン", kuuraa: "クーラー", hiitaa: "ヒーター", fan: "ファン", shawaa: "シャワー",
  saabisu: "サービス", menyuu: "メニュー", oodaa: "オーダー", chekku: "チェック", kopii: "コピー", fakusu: "ファックス", meeru: "メール", messeeji: "メッセージ", intaanetto: "インターネット",
  suupa: "スーパー", suupaa: "スーパー", konbini: "コンビニ", depaato: "デパート", apaato: "アパート", manshon: "マンション", biru: "ビル", shoppu: "ショップ", baggu: "バッグ", keshu: "キャッシュ", kurejitto: "クレジット",
  shatsu: "シャツ", waishatsu: "ワイシャツ", suutsu: "スーツ", jaketto: "ジャケット", kooto: "コート", seetaa: "セーター", jiinzu: "ジーンズ", jinsu: "ジーンズ", zubon: "ズボン", sukaato: "スカート", sukato: "スカート", burauzu: "ブラウス", nekutai: "ネクタイ", buutsu: "ブーツ", sandaru: "サンダル", suniikaa: "スニーカー", masuku: "マスク",
  gasorin: "ガソリン", enjin: "エンジン", taiya: "タイヤ", supootsu: "スポーツ", sakkaa: "サッカー", basuke: "バスケ", tenisu: "テニス", puuru: "プール", jimu: "ジム",
  piano: "ピアノ", gitaa: "ギター", myuujikku: "ミュージック", tesuto: "テスト", tekisuto: "テキスト", kuizu: "クイズ", ankeeto: "アンケート", purezen: "プレゼン", purojekuto: "プロジェクト", miitingu: "ミーティング", sukejuuru: "スケジュール", repooto: "レポート", resshun: "レッスン", kurabu: "クラブ", paatii: "パーティー", purezento: "プレゼント", gifuto: "ギフト",
  kaado: "カード", chiketto: "チケット", pasupooto: "パスポート", biza: "ビザ", arubaito: "アルバイト", paato: "パート", sarariiman: "サラリーマン", nyuusu: "ニュース", zero: "ゼロ",
  hotto: "ホット", naito: "ナイト", moodo: "モード", taimu: "タイム", sutaato: "スタート", sutoppu: "ストップ", reberu: "レベル", ruru: "ルール", geemu: "ゲーム", pointo: "ポイント", pureiya: "プレイヤー", chiimu: "チーム"
};
const PLACES: Record<string, string> = {
  indoneshia: "インドネシア", jakaruta: "ジャカルタ", bandon: "バンドン", surabaya: "スラバヤ", bali: "バリ", medan: "メダン",
  amerika: "アメリカ", igirisu: "イギリス", furansu: "フランス", doitsu: "ドイツ", itaria: "イタリア", supein: "スペイン", porutogaru: "ポルトガル", oranda: "オランダ", burajiru: "ブラジル", kanada: "カナダ", oosutoraria: "オーストラリア", nyuujiirando: "ニュージーランド",
  mareeshia: "マレーシア", shingapooru: "シンガポール", firipin: "フィリピン", betonamu: "ベトナム", tai: "タイ", myanmaa: "ミャンマー", kanbojia: "カンボジア", raosu: "ラオス", indo: "インド", nepaaru: "ネパール", pakistan: "パキスタン",
  toruko: "トルコ", ejiputo: "エジプト", roshia: "ロシア", ukuraina: "ウクライナ", suweeden: "スウェーデン", noruwee: "ノルウェー", denmaaku: "デンマーク", finrando: "フィンランド", girisha: "ギリシャ",
  mekishiko: "メキシコ", aruzenchin: "アルゼンチン", peruu: "ペルー", chiri: "チリ", afurika: "アフリカ", yooroppa: "ヨーロッパ", ajia: "アジア",
  rondon: "ロンドン", nyuuyooku: "ニューヨーク", pari: "パリ", roma: "ローマ", berurin: "ベルリン", seoru: "ソウル", pekin: "ペキン", shanhai: "シャンハイ", bankoku: "バンコク", manira: "マニラ", hanoi: "ハノイ", mumbai: "ムンバイ", dubai: "ドバイ"
};
const FOREIGN: Record<string, string> = {
  evan: "エヴァン", john: "ジョン", jon: "ジョン", maikeru: "マイケル", michael: "マイケル", devid: "デビッド", david: "デビッド", jeimuzu: "ジェームズ", james: "ジェームズ",
  robert: "ロバート", robato: "ロバート", roberto: "ロベルト", wiriamu: "ウィリアム", william: "ウィリアム", richarudo: "リチャード", josefu: "ジョセフ", joseph: "ジョセフ", charuzu: "チャールズ", tomasu: "トーマス",
  danieru: "ダニエル", daniel: "ダニエル", matthew: "マシュー", mashuu: "マシュー", andoryuu: "アンドリュー", andrew: "アンドリュー", antonii: "アントニー", tonii: "トニー", toni: "トニー", andi: "アンディ", andy: "アンディ", robi: "ロビー", robii: "ロビー",
  sarah: "サラ", jesshika: "ジェシカ", jessica: "ジェシカ", jenifaa: "ジェニファー", jane: "ジェーン", jein: "ジェーン", emma: "エマ", emirii: "エミリー", emily: "エミリー", orivia: "オリビア", sobia: "ソフィア", sofia: "ソフィア", izabera: "イザベラ",
  maria: "マリア", anna: "アンナ", ana: "アンナ", rinda: "リンダ", linda: "リンダ", barbara: "バーバラ", susan: "スーザン", karen: "カレン", nanshi: "ナンシー", betii: "ベティ", doroshii: "ドロシー", helen: "ヘレン", helena: "ヘレナ", laura: "ローラ", raura: "ローラ", eba: "エバ",
  adamu: "アダム", adam: "アダム", noah: "ノア", riamu: "リアム", liam: "リアム", eiden: "エイデン", oiriba: "オリバー", oliver: "オリバー", harry: "ハリー", harii: "ハリー", jorji: "ジョージ", george: "ジョージ", henry: "ヘンリー", henrii: "ヘンリー", jackson: "ジャクソン",
  agus: "アグス", budi: "ブディ", bambang: "バンバン", joko: "ジョコ", siti: "シティ", dewi: "デウィ", putri: "プトゥリ", eka: "エカ", wahyu: "ワヒュ", rizuki: "リズキ", rizky: "リズキ", andre: "アンドレ", andure: "アンドレ",
  kebin: "ケビン", kevin: "ケビン", brian: "ブライアン", burayan: "ブライアン", jason: "ジェイソン", jeison: "ジェイソン", erikku: "エリック", eric: "エリック", nikorasu: "ニコラス", nicholas: "ニコラス",
  pita: "ピーター", piitaa: "ピーター", paulo: "パウロ", paul: "ポール", pooru: "ポール", mark: "マーク", maaku: "マーク", ruke: "ルーク", lukku: "ルーク", simon: "サイモン", saimon: "サイモン", chris: "クリス", kurisu: "クリス",
  alex: "アレックス", arekkusu: "アレックス", samu: "サム", sam: "サム", ben: "ベン", benjamin: "ベンジャミン"
};
const KNOWN = new Set<string>([...NATIVE, ...JP_NAMES, ...Object.keys(LOAN), ...Object.keys(PLACES), ...Object.keys(FOREIGN), ...PARTICLES]);
const SUFFIX = ["kara", "made", "node", "kedo", "noni", "dake", "wa", "ga", "wo", "ni", "de", "to", "mo", "no", "ka", "ne", "yo", "ya", "o", "e", "shi"];
function splitAttached(w: string): string[] {
  if (KNOWN.has(w) || w.length < 5) return [w];
  for (const p of SUFFIX) {
    if (w.length > p.length + 2 && w.endsWith(p)) {
      const head = w.slice(0, -p.length);
      if (KNOWN.has(head)) return [head, p];
    }
  }
  return [w];
}
const norm = (s: string) => s.toLowerCase()
  .replace(/[āâ]/g, "aa").replace(/[īî]/g, "ii").replace(/[ūû]/g, "uu")
  .replace(/[ēê]/g, "ee").replace(/[ōô]/g, "ou").replace(/[^a-z0-9'\-]/g, "");
const BAD_DIGRAPH = /(?:ti|di|tu|du|fa|fi|fe|fo|va|vi|ve|vo|vu|wu|yi|ye|we|wi|she|che|je|tsa|tsi|tse|tso|fy|vy|dy|ty|sy|zi|cy|hu|kw|gw|sw|tw|dw|qu)/;
function foreignShape(w: string): string | null {
  if (/[lvqx]/.test(w)) return "Ada bunyi l / v / q / x yang nggak ada di Jepang";
  if (BAD_DIGRAPH.test(w)) return "Gabungan bunyi khas bahasa asing";
  if (/[^aeioun]$/.test(w)) return "Berakhir konsonan selain ん";
  const probe = w.replace(/sh/g, "s").replace(/ch/g, "c").replace(/ts/g, "t").replace(/(.)\1/g, "$1");
  if (/[^aeiou]{3,}/.test(probe)) return "Tumpukan konsonan yang nggak alami di Jepang";
  if (/^ng/.test(w)) return "Awalan ng khas bahasa asing";
  return null;
}
const PUNCT: Record<string, string> = { ",": "、", ".": "。", "?": "？", "!": "！", ":": "：", ";": "；" };
const SPLIT_RE = /(\s+|[、。！？・「」『』()（）,.!?;:])/;

export function analyzeRomaji(input: string): KanaSeg[] {
  if (!input) return [];
  const parts = input.split(SPLIT_RE).filter(s => s !== "");
  const out: KanaSeg[] = [];
  let n = 0;
  for (const raw of parts) {
    if (/^\s+$/.test(raw)) { out.push({ key: `s${n++}`, src: raw, hira: raw, kata: raw, kana: raw, script: "raw", reason: "Spasi", kind: "sep", flip: false }); continue; }
    if (PUNCT[raw] || /[、。！？・「」『』()（）]/.test(raw)) {
      const p = PUNCT[raw] ?? raw;
      out.push({ key: `p${n++}`, src: raw, hira: p, kata: p, kana: p, script: "raw", reason: "Tanda baca", kind: "punct", flip: false });
      continue;
    }
    if (/^[0-9]+$/.test(raw)) { out.push({ key: `n${n++}`, src: raw, hira: raw, kata: raw, kana: raw, script: "raw", reason: "Angka — dibiarkan apa adanya", kind: "num", flip: false }); continue; }
    const w = norm(raw);
    if (!w) { out.push({ key: `x${n++}`, src: raw, hira: raw, kata: raw, kana: raw, script: "raw", reason: "Simbol", kind: "punct", flip: false }); continue; }
    for (const piece of splitAttached(w)) {
      const hira = convert(piece, "hira");
      const kata = LOAN[piece] ?? PLACES[piece] ?? FOREIGN[piece] ?? convert(piece, "kata");
      let script: KanaScript = "hira", reason = "Pola bunyi Jepang";
      if (PARTICLES.has(piece)) { script = "hira"; reason = "Partikel — selalu ひらがな"; }
      else if (LOAN[piece]) { script = "kata"; reason = "Kata serapan asing"; }
      else if (PLACES[piece]) { script = "kata"; reason = "Negara / kota asing"; }
      else if (FOREIGN[piece]) { script = "kata"; reason = "Nama orang asing"; }
      else if (JP_NAMES.has(piece)) { script = "hira"; reason = "Nama orang Jepang"; }
      else if (NATIVE.has(piece)) { script = "hira"; reason = "Kata asli Jepang"; }
      else {
        const bad = foreignShape(piece);
        if (bad) { script = "kata"; reason = bad; }
        else if (/^[A-Z]/.test(raw) && piece.length > 2) { script = "hira"; reason = "Nama — bunyinya Jepang"; }
      }
      out.push({
        key: `w${n++}:${piece}`, src: piece, hira, kata,
        kana: script === "hira" ? hira : kata, script, reason, kind: "word", flip: true
      });
    }
  }
  return out;
}
export function composeKana(segs: KanaSeg[], ov: Record<string, KanaScript>): string {
  return segs.map(s => {
    if (!s.flip) return s.kana;
    const sc = ov[s.key] ?? (s.script as KanaScript);
    return sc === "kata" ? s.kata : s.hira;
  }).join("");
}
export function segScript(s: KanaSeg, ov: Record<string, KanaScript>): KanaScript | "raw" {
  return s.flip ? (ov[s.key] ?? (s.script as KanaScript)) : s.script;
}