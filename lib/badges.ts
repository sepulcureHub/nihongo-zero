export interface BadgeCtx {
  hiraKnown: number; kataKnown: number; baseKanaKnown: number; allKanaKnown: number;
  vocabTotal: number; vocabKnown: number; customVocab: number;
  quizRuns: number; bestQuizPct: number; flashSessions: number;
  streak: number; totalActions: number;
}
export interface Badge {
  id: string; name: string; jp: string; icon: string; desc: string;
  condition: (c: BadgeCtx) => boolean;
}
export const BADGES: Badge[] = [
  { id: "first-kana", name: "Langkah Pertama", jp: "第一歩", icon: "🌱", desc: "Hafalin kana pertama lu.", condition: c => c.baseKanaKnown >= 1 },
  { id: "hiragana-done", name: "Hiragana Tuntas", jp: "ひらがな達成", icon: "📖", desc: "Hafal semua 46 hiragana.", condition: c => c.hiraKnown >= 46 },
  { id: "katakana-done", name: "Katakana Tuntas", jp: "カタカナ達成", icon: "📘", desc: "Hafal semua 46 katakana.", condition: c => c.kataKnown >= 46 },
  { id: "kana-92", name: "Master Kana Dasar", jp: "仮名マスター", icon: "🏯", desc: "Hafal semua 92 kana dasar.", condition: c => c.baseKanaKnown >= 92 },
  { id: "kana-208", name: "Kana Legendaris", jp: "伝説", icon: "👑", desc: "Hafal semua 208 kana.", condition: c => c.allKanaKnown >= 208 },
  { id: "first-word", name: "Kata Pertama", jp: "最初の言葉", icon: "💬", desc: "Hafalin kata pertama lu.", condition: c => c.vocabKnown >= 1 },
  { id: "collector-10", name: "Kolektor Kata", jp: "言葉コレクター", icon: "📚", desc: "Punya 10 kata di kamus.", condition: c => c.vocabTotal >= 10 },
  { id: "maker-5", name: "Pembuat Kata", jp: "創作者", icon: "✍️", desc: "Bikin 5 kata buatan sendiri.", condition: c => c.customVocab >= 5 },
  { id: "first-quiz", name: "Ujian Pertama", jp: "初試験", icon: "🎯", desc: "Selesain sesi latihan pertama.", condition: c => c.quizRuns >= 1 },
  { id: "quiz-perfect", name: "Sempurna", jp: "満点", icon: "💯", desc: "Skor kuis 100%.", condition: c => c.bestQuizPct >= 100 },
  { id: "quiz-10", name: "Rajin Latihan", jp: "努力家", icon: "🏋️", desc: "Selesain 10 sesi latihan.", condition: c => c.quizRuns >= 10 },
  { id: "flash-5", name: "Penghafal", jp: "暗記者", icon: "🃏", desc: "Selesain 5 sesi flashcard.", condition: c => c.flashSessions >= 5 },
  { id: "streak-3", name: "Konsisten", jp: "継続", icon: "🔥", desc: "Streak belajar 3 hari.", condition: c => c.streak >= 3 },
  { id: "streak-7", name: "Seminggu Penuh", jp: "一週間", icon: "⛩️", desc: "Streak belajar 7 hari.", condition: c => c.streak >= 7 },
  { id: "actions-100", name: "Pejuang", jp: "戦士", icon: "⚔️", desc: "100 aksi belajar total.", condition: c => c.totalActions >= 100 }
];