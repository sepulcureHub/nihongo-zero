export interface BadgeCtx {
  hiraKnown: number; kataKnown: number; baseKanaKnown: number; allKanaKnown: number;
  vocabTotal: number; vocabKnown: number; customVocab: number;
  quizRuns: number; bestQuizPct: number; flashSessions: number;
  streak: number; totalActions: number; srsTotal: number; srsMature: number;
  grammarKnown: number; convTotal: number; convKnown: number; convDialogs: number;
  subRead: number; bab2Read: number; extraKnown: number; kanjiKnown: number;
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
  { id: "extra-3", name: "Rentang & Contoh", jp: "補助助詞", icon: "🧷", desc: "Tiga partikel pelengkap sudah dipahami.", condition: c => c.extraKnown >= 3 },
  { id: "extra-7", name: "Enam Belas Partikel", jp: "助詞完備", icon: "🪢", desc: "Semua tujuh partikel pelengkap dipahami.", condition: c => c.extraKnown >= 7 },
  { id: "kanji-10", name: "Kanji Pertama", jp: "漢字入門", icon: "🈶", desc: "Sepuluh kanji sudah lu hafal.", condition: c => c.kanjiKnown >= 10 },
  { id: "kanji-30", name: "Tiga Puluh Kanji", jp: "基礎漢字", icon: "🏛️", desc: "Seluruh 30 kanji dasar sudah hafal.", condition: c => c.kanjiKnown >= 30 },
  { id: "register-read", name: "Tahu Batas", jp: "敬語入門", icon: "🎩", desc: "Lima tingkat kesopanan sudah lu pelajari.", condition: c => c.bab2Read >= 18 },
  { id: "patterns-read", name: "Bisa Menyusun", jp: "文型習得", icon: "🧱", desc: "Pola bentuk て, た, dan ない sudah dipahami.", condition: c => c.bab2Read >= 22 },
  { id: "classes-read", name: "Kelas Kata Lengkap", jp: "品詞掌握", icon: "🎨", desc: "Kata sifat dan kata tunjuk sudah dipahami.", condition: c => c.bab2Read >= 24 },
  { id: "interaction-read", name: "Bisa Berinteraksi", jp: "授受習得", icon: "🤝", desc: "Potensial, kondisional, dan 授受 sudah dipahami.", condition: c => c.bab2Read >= 27 },
  { id: "read-22", name: "Fondasi Kuat", jp: "基礎堅固", icon: "🧭", desc: "Dua puluh dua sub-bab ditandai sudah paham.", condition: c => c.subRead >= 22 },
  { id: "read-27", name: "N5 di Tangan", jp: "基礎完了", icon: "🏔️", desc: "Dua puluh tujuh sub-bab ditandai sudah paham.", condition: c => c.subRead >= 27 },
  { id: "bab2-done", name: "BAB 2 Selesai", jp: "第二章修了", icon: "🏆", desc: "Seluruh 27 sub-bab tata bahasa sudah dipahami.", condition: c => c.bab2Read >= 27 }
];