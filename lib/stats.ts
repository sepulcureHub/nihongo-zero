import { GROUPS, HIRA, KATA, ROWS, type Group, type Kana } from "./kana";
import { PARTICLES } from "./grammar";
import type { QuizRun, Data } from "./store";
import type { Vocab } from "./vocab";

export const knownIn = (m: Record<string, 1>, list: { id: string }[]) => list.reduce((n, k) => n + (m[k.id] ? 1 : 0), 0);
export const baseKnown = (m: Record<string, 1>) => knownIn(m, HIRA) + knownIn(m, KATA);
const GS: Group[] = ["h", "k", "dh", "dk", "yh", "yk"];
export const allKanaKnown = (m: Record<string, 1>) => GS.reduce((n, g) => n + knownIn(m, GROUPS[g]), 0);
export const grammarKnown = (m: Record<string, 1>) => knownIn(m, PARTICLES);
export const bestPct = (runs: QuizRun[]) => runs.length ? Math.max(...runs.map(r => r.pct)) : 0;
export const bestStreak = (runs: QuizRun[]) => runs.length ? Math.max(...runs.map(r => r.streak)) : 0;
export function mastery(m: Record<string, 1>, vocab: Vocab[], known: Record<string, 1>, runs: QuizRun[], grammar?: Record<string, 1>): number {
  const kana = allKanaKnown(m) / 208;
  const voc = vocab.length ? knownIn(known, vocab) / vocab.length : 0;
  const quiz = bestPct(runs) / 100;
  const gram = grammar ? grammarKnown(grammar) / PARTICLES.length : 0;
  return Math.round((kana * 0.5 + voc * 0.15 + gram * 0.15 + quiz * 0.2) * 100);
}
export const LEVELS = [
  { min: 0, lv: 1, jp: "新入生", id: "Murid Baru" }, { min: 15, lv: 2, jp: "見習い", id: "Pemagang" },
  { min: 35, lv: 3, jp: "修行中", id: "Lagi Berlatih" }, { min: 55, lv: 4, jp: "仮名使い", id: "Pemakai Kana" },
  { min: 75, lv: 5, jp: "仮名マスター", id: "Master Kana" }, { min: 90, lv: 6, jp: "忍者", id: "Ninja" }
];
export const levelOf = (pct: number) => [...LEVELS].reverse().find(l => pct >= l.min) ?? LEVELS[0];
export const rowStats = (m: Record<string, 1>) => ROWS.map(r => ({
  ...r,
  h: HIRA.filter(k => k.row === r.id), k: KATA.filter(k => k.row === r.id),
  hn: knownIn(m, HIRA.filter(k => k.row === r.id)), kn: knownIn(m, KATA.filter(k => k.row === r.id))
}));
export const pickData = (d: Data): Data => ({
  memorized: d.memorized, vocab: d.vocab, vocabKnown: d.vocabKnown,
  runs: d.runs, flashSessions: d.flashSessions, name: d.name, audio: d.audio,
  activityLog: d.activityLog, dailyTarget: d.dailyTarget, unlockedBadges: d.unlockedBadges,
  srs: d.srs, grammarKnown: d.grammarKnown, conversations: d.conversations, convKnown: d.convKnown
});
export type { Kana };