export interface ConnExample { id: string; jp: string; romaji: string; arti: string; note?: string }
export interface ConnPattern { id: string; mark: string; name: string; meaning: string; build: string; when: string; avoid: string; examples: ConnExample[] }
const e = (id: string, jp: string, romaji: string, arti: string, note?: string): ConnExample => ({ id, jp, romaji, arti, note });
export const CONN_PATTERNS: ConnPattern[] = [
  {
    id: "conn-node", mark: "ので", name: "Karena (sopan)", meaning: "Menyatakan sebab yang objektif dan halus.",
    build: "klausa bentuk biasa + ので、hasil", when: "Saat memberi alasan ke atasan atau orang yang belum dekat.",
    avoid: "Setelah kata benda dan な-adj, pakai なので, bukan ので langsung.",
    examples: [
      e("nd1", "あめが ふっているので、いきません。", "ame ga futte iru node, ikimasen.", "Karena hujan turun, saya tidak pergi.", "Sebab objektif, terasa sopan."),
      e("nd2", "びょうきなので、やすみます。", "byouki na node, yasumimasu.", "Karena sakit, saya izin libur.", "びょうき kata benda → なので.")
    ]
  },
  {
    id: "conn-kedo", mark: "けど / けれども", name: "Tapi", meaning: "Menyambung dua hal yang berlawanan, atau melunakkan pembuka.",
    build: "klausa + けど、klausa", when: "Saat menyatakan kontras, atau membuka permintaan dengan halus.",
    avoid: "けれども lebih formal dari けど. Di tulisan resmi pakai が atau けれども.",
    examples: [
      e("kd1", "たかいですけど、かいます。", "takai desu kedo, kaimasu.", "Mahal sih, tapi saya beli.", "Kontras langsung."),
      e("kd2", "すみませんけど、これを おねがいします。", "sumimasen kedo, kore o onegaishimasu.", "Maaf, tapi tolong yang ini.", "けど melunakkan pembuka.")
    ]
  },
  {
    id: "conn-demo", mark: "でも", name: "Tapi (awal kalimat)", meaning: "Kontras yang berdiri di awal kalimat baru.",
    build: "kalimat。でも、kalimat", when: "Saat menanggapi atau menyanggah kalimat sebelumnya.",
    avoid: "でも menyambung antar kalimat, bukan di tengah klausa. Itu tugas けど.",
    examples: [
      e("dm1", "むずかしいです。でも、おもしろいです。", "muzukashii desu. demo, omoshiroi desu.", "Sulit. Tapi menarik.", "でも di awal kalimat kedua."),
      e("dm2", "いきたいです。でも、じかんが ありません。", "ikitai desu. demo, jikan ga arimasen.", "Mau pergi. Tapi tidak ada waktu.", "Kontras antar kalimat.")
    ]
  },
  {
    id: "conn-shi", mark: "し", name: "Lagipula", meaning: "Menumpuk beberapa alasan atau sifat sekaligus.",
    build: "klausa + し、klausa + し、kesimpulan", when: "Saat menyebut lebih dari satu alasan untuk memperkuat kesimpulan.",
    avoid: "し untuk menumpuk alasan, bukan urutan waktu. Untuk urutan pakai てから.",
    examples: [
      e("sh1", "やすいし、おいしいし、このみせが すきです。", "yasui shi, oishii shi, kono mise ga suki desu.", "Murah, enak, lagipula saya suka toko ini.", "Dua alasan ditumpuk."),
      e("sh2", "あたまも いいし、しんせつだし、すきなひとです。", "atama mo ii shi, shinsetsu da shi, suki na hito desu.", "Pintar, ramah, lagipula orang yang saya suka.", "し berulang memperkuat.")
    ]
  },
  {
    id: "conn-temo", mark: "ても", name: "Walaupun", meaning: "Hasil tetap berlaku walau syaratnya berubah.",
    build: "bentuk て + も、hasil", when: "Saat menyatakan hasil yang tidak terpengaruh syarat.",
    avoid: "ても untuk 'walaupun', bukan 'kalau'. Untuk 'kalau' pakai たら.",
    examples: [
      e("tm1", "あめが ふっても、いきます。", "ame ga futte mo, ikimasu.", "Walaupun hujan turun, saya tetap pergi.", "Hasil tidak berubah."),
      e("tm2", "たかくても、かいます。", "takakute mo, kaimasu.", "Walaupun mahal, saya beli.", "い-adj jadi たかくて + も.")
    ]
  },
  {
    id: "conn-soreni", mark: "それに", name: "Lagipula (awal)", meaning: "Menambah alasan atau info yang memperkuat.",
    build: "kalimat。それに、kalimat", when: "Saat menambah poin yang searah dengan kalimat sebelumnya.",
    avoid: "それに menambah yang searah. Untuk yang berlawanan pakai でも.",
    examples: [
      e("sn1", "このみせは やすいです。それに、おいしいです。", "kono mise wa yasui desu. sore ni, oishii desu.", "Toko ini murah. Lagipula enak.", "Dua poin searah."),
      e("sn2", "あしたは ひまです。それに、てんきも いいです。", "ashita wa hima desu. sore ni, tenki mo ii desu.", "Besok saya senggang. Lagipula cuacanya bagus.", "Menambah alasan.")
    ]
  },
  {
    id: "conn-soshite", mark: "そして", name: "Dan kemudian", meaning: "Menyambung kejadian atau poin yang berurutan.",
    build: "kalimat。そして、kalimat", when: "Saat menyebut langkah atau kejadian berikutnya.",
    avoid: "そして untuk urutan, bukan sebab. Untuk sebab pakai だから.",
    examples: [
      e("so1", "ごはんを たべました。そして、ねました。", "gohan o tabemashita. soshite, nemashita.", "Saya makan. Kemudian tidur.", "Urutan kejadian."),
      e("so2", "よく きいてください。そして、かいてください。", "yoku kiite kudasai. soshite, kaite kudasai.", "Dengarkan baik-baik. Lalu tulis.", "Urutan instruksi.")
    ]
  },
  {
    id: "conn-dakara", mark: "だから", name: "Jadi", meaning: "Menarik kesimpulan dari sebab yang sudah disebut.",
    build: "sebab。だから、hasil", when: "Saat menyimpulkan sesuatu dari kalimat sebelumnya.",
    avoid: "だから terasa subjektif dan tegas. Ke atasan, ganti それで atau ので.",
    examples: [
      e("dk1", "あめが ふっています。だから、いきません。", "ame ga futte imasu. dakara, ikimasen.", "Hujan turun. Jadi saya tidak pergi.", "Kesimpulan dari sebab."),
      e("dk2", "あしたは しけんです。だから、べんきょうします。", "ashita wa shiken desu. dakara, benkyou shimasu.", "Besok ujian. Jadi saya belajar.", "Sebab lalu kesimpulan.")
    ]
  }
];
export interface ConnDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const CONN_DRILLS: ConnDrill[] = [
  { id: "cn01", prompt: "あめが ふっている＿＿、いきません。· karena (sopan)", answer: "ので", kana: "ので", arti: "karena", hint: "Sebab objektif, halus." },
  { id: "cn02", prompt: "びょうき＿＿＿、やすみます。· karena (kata benda)", answer: "なので", kana: "なので", arti: "karena", hint: "Kata benda + なので." },
  { id: "cn03", prompt: "たかいです＿＿、かいます。· tapi", answer: "けど", kana: "けど", arti: "tapi", hint: "Kontras di tengah kalimat." },
  { id: "cn04", prompt: "むずかしいです。＿＿、おもしろいです。· tapi (awal)", answer: "でも", kana: "でも", arti: "tapi", hint: "Kontras antar kalimat." },
  { id: "cn05", prompt: "やすい＿＿、おいしい＿＿、すきです。· lagipula", answer: "し", kana: "し", arti: "lagipula", hint: "Menumpuk alasan." },
  { id: "cn06", prompt: "あめが ふって＿＿、いきます。· walaupun", answer: "も", kana: "も", arti: "walaupun", hint: "ても = walaupun." },
  { id: "cn07", prompt: "やすいです。＿＿＿、おいしいです。· lagipula (awal)", answer: "それに", kana: "それに", arti: "lagipula", hint: "Menambah yang searah." },
  { id: "cn08", prompt: "たべました。＿＿＿、ねました。· kemudian", answer: "そして", kana: "そして", arti: "kemudian", hint: "Urutan kejadian." },
  { id: "cn09", prompt: "あめです。＿＿＿、いきません。· jadi", answer: "だから", kana: "だから", arti: "jadi", hint: "Kesimpulan dari sebab." },
  { id: "cn10", prompt: "たかい＿＿＿、かいます。· walaupun mahal", answer: "ても", kana: "ても", arti: "walaupun", hint: "い-adj jadi たかくても." },
  { id: "cn11", prompt: "Sebab yang sopan dan objektif memakai…", answer: "ので", kana: "ので", arti: "karena", hint: "Lebih halus dari から." },
  { id: "cn12", prompt: "Kontras di awal kalimat baru memakai…", answer: "でも", kana: "でも", arti: "tapi", hint: "Bukan けど (tengah klausa)." },
  { id: "cn13", prompt: "Menumpuk beberapa alasan memakai…", answer: "し", kana: "し", arti: "lagipula", hint: "し berulang." },
  { id: "cn14", prompt: "'Walaupun' memakai bentuk て ditambah…", answer: "も", kana: "も", arti: "walaupun", hint: "ても." },
  { id: "cn15", prompt: "Menambah poin yang searah memakai…", answer: "それに", kana: "それに", arti: "lagipula", hint: "Yang berlawanan pakai でも." },
  { id: "cn16", prompt: "Urutan kejadian memakai…", answer: "そして", kana: "そして", arti: "kemudian", hint: "Bukan sebab." },
  { id: "cn17", prompt: "Kesimpulan subjektif yang tegas memakai…", answer: "だから", kana: "だから", arti: "jadi", hint: "Ke atasan ganti それで." },
  { id: "cn18", prompt: "すみません＿＿、これを おねがいします。· pembuka halus", answer: "けど", kana: "けど", arti: "tapi", hint: "けど melunakkan pembuka." },
  { id: "cn19", prompt: "Kata benda dan な-adj sebelum の jadi…", answer: "なので", kana: "なので", arti: "karena", hint: "びょうきなので." },
  { id: "cn20", prompt: "あめが ふっても、いきます。Artinya…", answer: "walaupun hujan tetap pergi", kana: "ふっても いきます", arti: "walaupun hujan tetap pergi", hint: "ても hasil tidak berubah." }
];