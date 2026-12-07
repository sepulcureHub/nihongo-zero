import { GROUPS, HIRA, KATA, ROWS, type Group, type Kana } from "./kana";
import { PARTICLES } from "./grammar";
import type { QuizRun, Data } from "./store";
import type { Vocab } from "./vocab";
import type { Conversation } from "./conversation";

export const knownIn = (m: Record<string, 1>, list: { id: string }[]) => list.reduce((n, k) => n + (m[k.id] ? 1 : 0), 0);
export const baseKnown = (m: Record<string, 1>) => knownIn(m, HIRA) + knownIn(m, KATA);
const GS: Group[] = ["h", "k", "dh", "dk", "yh", "yk"];
export const allKanaKnown = (m: Record<string, 1>) => GS.reduce((n, g) => n + knownIn(m, GROUPS[g]), 0);
export const grammarKnown = (m: Record<string, 1>) => knownIn(m, PARTICLES);
export const bestPct = (runs: QuizRun[]) => runs.length ? Math.max(...runs.map(r => r.pct)) : 0;
export const bestStreak = (runs: QuizRun[]) => runs.length ? Math.max(...runs.map(r => r.streak)) : 0;

export const BAB1_IDS = ["1.1", "1.2", "1.3", "1.4", "1.5"];
export const BAB2_IDS = ["2.1", ...PARTICLES.map(p => p.sub), "2.11", "2.12"];
export const ALL_SUB_IDS = [...BAB1_IDS, ...BAB2_IDS];
export const readCount = (m: Record<string, 1>, ids: string[]) => ids.filter(id => m[id]).length;

export interface MasteryInput {
  memorized: Record<string, 1>;
  vocab: Vocab[]; vocabKnown: Record<string, 1>;
  conversations: Conversation[]; convKnown: Record<string, 1>;
  grammarKnown: Record<string, 1>; subRead: Record<string, 1>;
  runs: QuizRun[];
}
export function mastery(i: MasteryInput): number {
  const kana = allKanaKnown(i.memorized) / 208;
  const voc = i.vocab.length ? knownIn(i.vocabKnown, i.vocab) / i.vocab.length : 0;
  const conv = i.conversations.length ? i.conversations.filter(c => i.convKnown[c.id]).length / i.conversations.length : 0;
  const gram = grammarKnown(i.grammarKnown) / PARTICLES.length;
  const read = readCount(i.subRead, ALL_SUB_IDS) / ALL_SUB_IDS.length;
  const quiz = bestPct(i.runs) / 100;
  return Math.round((kana * 0.4 + voc * 0.12 + conv * 0.12 + gram * 0.12 + read * 0.08 + quiz * 0.16) * 100);
}
export function fase2Pct(g: Record<string, 1>, convs: Conversation[], ck: Record<string, 1>, sr: Record<string, 1>): number {
  const gram = grammarKnown(g) / PARTICLES.length;
  const conv = convs.length ? convs.filter(c => ck[c.id]).length / convs.length : 0;
  const read = readCount(sr, BAB2_IDS) / BAB2_IDS.length;
  return Math.round((gram * 0.4 + conv * 0.3 + read * 0.3) * 100);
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
  srs: d.srs, grammarKnown: d.grammarKnown, conversations: d.conversations, convKnown: d.convKnown, subRead: d.subRead
});
export type { Kana };