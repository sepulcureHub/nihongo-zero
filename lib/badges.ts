export interface BadgeCtx {
  hiraKnown: number; kataKnown: number; baseKanaKnown: number; allKanaKnown: number;
  vocabTotal: number; vocabKnown: number; customVocab: number;
  quizRuns: number; bestQuizPct: number; flashSessions: number;
  streak: number; totalActions: number; srsTotal: number; srsMature: number;
  grammarKnown: number; convTotal: number; convKnown: number; convDialogs: number;
  subRead: number; bab2Read: number;
}
export interface Badge {
  id: string; name: string; jp: string; icon: string; desc: string;
  condition: (c: BadgeCtx) => boolean;
}
export const BADGES: Badge[] = [
  { id: "first-kana", name: "Langkah Pertama", jp: "第一歩", icon: "🌱", desc: "Satu kana sudah lu hafal. Awal yang bagus.", condition: c => c.baseKanaKnown >= 1 },
  { id: "hiragana-done", name: "Hiragana Tuntas", jp: "ひらがな達成", icon: "📖", desc: "46 hiragana sudah hafal semua.", condition: c => c.hiraKnown >= 46 },
  { id: "katakana-done", name: "Katakana Tuntas", jp: "カタカナ達成", icon: "📘", desc: "46 katakana sudah hafal semua.", condition: c => c.kataKnown >= 46 },
  { id: "kana-92", name: "Kana Dasar Selesai", jp: "仮名修了", icon: "🏯", desc: "92 kana dasar hafal. Fondasi lu sudah kuat.", condition: c => c.baseKanaKnown >= 92 },
  { id: "kana-208", name: "Seluruh Kana", jp: "全仮名", icon: "👑", desc: "208 kana hafal, termasuk dakuten dan yōon.", condition: c => c.allKanaKnown >= 208 },
  { id: "first-word", name: "Kata Pertama", jp: "最初の言葉", icon: "💬", desc: "Satu kata sudah lu hafal.", condition: c => c.vocabKnown >= 1 },
  { id: "collector-10", name: "Kolektor Kata", jp: "言葉集め", icon: "📚", desc: "Kamus lu sudah punya 10 kata.", condition: c => c.vocabTotal >= 10 },
  { id: "maker-5", name: "Menulis Sendiri", jp: "自作", icon: "✍️", desc: "Lima kata lu tulis sendiri. Ini yang paling nempel.", condition: c => c.customVocab >= 5 },
  { id: "first-quiz", name: "Latihan Pertama", jp: "初試験", icon: "🎯", desc: "Satu sesi latihan selesai.", condition: c => c.quizRuns >= 1 },
  { id: "quiz-perfect", name: "Nilai Sempurna", jp: "満点", icon: "💯", desc: "Skor kuis 100%. Tidak ada yang terlewat.", condition: c => c.bestQuizPct >= 100 },
  { id: "quiz-10", name: "Rajin Berlatih", jp: "努力家", icon: "🏋️", desc: "Sepuluh sesi latihan selesai.", condition: c => c.quizRuns >= 10 },
  { id: "flash-5", name: "Penghafal", jp: "暗記者", icon: "🃏", desc: "Lima sesi flashcard selesai.", condition: c => c.flashSessions >= 5 },
  { id: "streak-3", name: "Tiga Hari Berturut", jp: "三日連続", icon: "🔥", desc: "Belajar tiga hari tanpa jeda.", condition: c => c.streak >= 3 },
  { id: "streak-7", name: "Seminggu Penuh", jp: "一週間", icon: "⛩️", desc: "Tujuh hari berturut-turut. Kebiasaan sudah terbentuk.", condition: c => c.streak >= 7 },
  { id: "actions-100", name: "Seratus Langkah", jp: "百歩", icon: "⚔️", desc: "Seratus aksi belajar tercatat.", condition: c => c.totalActions >= 100 },
  { id: "srs-20", name: "Terjadwal", jp: "記憶計画", icon: "🗓️", desc: "20 kartu masuk jadwal tinjauan.", condition: c => c.srsTotal >= 20 },
  { id: "srs-mature-25", name: "Ingatan Kuat", jp: "強固", icon: "🧠", desc: "25 kartu naik ke tingkat 4 atau 5.", condition: c => c.srsMature >= 25 },
  { id: "srs-box5-10", name: "Ingatan Jangka Panjang", jp: "長期記憶", icon: "⏳", desc: "10 kartu tembus tingkat 5, jarak 30 hari.", condition: c => c.srsMature >= 10 && c.srsTotal >= 10 },
  { id: "first-particle", name: "Partikel Pertama", jp: "助詞入門", icon: "🧩", desc: "Satu partikel sudah lu pahami.", condition: c => c.grammarKnown >= 1 },
  { id: "phase2-open", name: "Fase 2 Terbuka", jp: "第二章", icon: "🚪", desc: "46 kana hafal dan partikel mulai dipelajari.", condition: c => c.baseKanaKnown >= 46 && c.grammarKnown >= 1 },
  { id: "particles-9", name: "Sembilan Partikel", jp: "助詞皆伝", icon: "🔗", desc: "Semua partikel inti sudah lu pahami.", condition: c => c.grammarKnown >= 9 },
  { id: "first-conv", name: "Kalimat Pertama", jp: "初会話", icon: "🗣️", desc: "Satu kalimat percakapan sudah hafal.", condition: c => c.convKnown >= 1 },
  { id: "conv-20", name: "Mulai Lancar", jp: "会話上手", icon: "🎭", desc: "20 kalimat percakapan sudah hafal.", condition: c => c.convKnown >= 20 },
  { id: "dialog-5", name: "Dialog Hidup", jp: "対話", icon: "🎬", desc: "Lima kalimat punya balasan dialog.", condition: c => c.convDialogs >= 5 },
  { id: "read-10", name: "Pembaca Tekun", jp: "読書家", icon: "🔖", desc: "Sepuluh sub-bab ditandai sudah paham.", condition: c => c.subRead >= 10 },
  { id: "bab2-done", name: "BAB 2 Selesai", jp: "第二章修了", icon: "🏆", desc: "Dua belas sub-bab tata bahasa sudah dipahami.", condition: c => c.bab2Read >= 12 }
];