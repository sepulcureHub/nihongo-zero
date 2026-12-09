import { GROUPS, HIRA, KATA, ROWS, type Group, type Kana } from "./kana";
import { PARTICLES } from "./grammar";
import { EXTRA_PARTICLES } from "./grammarExtra";
import { KANJI } from "./kanji";
import type { QuizRun, Data } from "./store";
import type { Vocab } from "./vocab";
import type { Conversation } from "./conversation";

export const knownIn = (m: Record<string, 1>, list: { id: string }[]) => list.reduce((n, k) => n + (m[k.id] ? 1 : 0), 0);
export const baseKnown = (m: Record<string, 1>) => knownIn(m, HIRA) + knownIn(m, KATA);
const GS: Group[] = ["h", "k", "dh", "dk", "yh", "yk"];
export const allKanaKnown = (m: Record<string, 1>) => GS.reduce((n, g) => n + knownIn(m, GROUPS[g]), 0);
export const grammarKnown = (m: Record<string, 1>) => knownIn(m, PARTICLES);
export const extraKnownCount = (m: Record<string, 1>) => knownIn(m, EXTRA_PARTICLES);
export const kanjiKnownCount = (m: Record<string, 1>) => knownIn(m, KANJI);
export const bestPct = (runs: QuizRun[]) => runs.length ? Math.max(...runs.map(r => r.pct)) : 0;
export const bestStreak = (runs: QuizRun[]) => runs.length ? Math.max(...runs.map(r => r.streak)) : 0;

export const BAB1_IDS = ["1.1", "1.2", "1.3", "1.4", "1.5"];
export const BAB2_IDS = ["2.1", ...PARTICLES.map(p => p.sub), "2.11", "2.12", "2.13", "2.14", "2.15", "2.16", "2.17", "2.18", "2.19", "2.20", "2.21", "2.22", "2.23", "2.24", "2.25", "2.26", "2.27", "2.28", "2.29", "2.30"];
export const ALL_SUB_IDS = [...BAB1_IDS, ...BAB2_IDS];
export const readCount = (m: Record<string, 1>, ids: string[]) => ids.filter(id => m[id]).length;

export interface MasteryInput {
  memorized: Record<string, 1>;
  vocab: Vocab[]; vocabKnown: Record<string, 1>;
  conversations: Conversation[]; convKnown: Record<string, 1>;
  grammarKnown: Record<string, 1>; subRead: Record<string, 1>;
  extraKnown: Record<string, 1>; kanjiKnown: Record<string, 1>;
  runs: QuizRun[];
}
export function mastery(i: MasteryInput): number {
  const kana = allKanaKnown(i.memorized) / 208;
  const voc = i.vocab.length ? knownIn(i.vocabKnown, i.vocab) / i.vocab.length : 0;
  const conv = i.conversations.length ? i.conversations.filter(c => i.convKnown[c.id]).length / i.conversations.length : 0;
  const gram = grammarKnown(i.grammarKnown) / PARTICLES.length;
  const extra = extraKnownCount(i.extraKnown) / EXTRA_PARTICLES.length;
  const kanji = kanjiKnownCount(i.kanjiKnown) / KANJI.length;
  const read = readCount(i.subRead, ALL_SUB_IDS) / ALL_SUB_IDS.length;
  const quiz = bestPct(i.runs) / 100;
  return Math.round((kana * 0.34 + voc * 0.1 + conv * 0.1 + gram * 0.1 + extra * 0.06 + kanji * 0.1 + read * 0.06 + quiz * 0.14) * 100);
}
export function fase2Pct(g: Record<string, 1>, convs: Conversation[], ck: Record<string, 1>, sr: Record<string, 1>, ex: Record<string, 1>, kj: Record<string, 1>): number {
  const gram = grammarKnown(g) / PARTICLES.length;
  const extra = extraKnownCount(ex) / EXTRA_PARTICLES.length;
  const kanji = kanjiKnownCount(kj) / KANJI.length;
  const conv = convs.length ? convs.filter(c => ck[c.id]).length / convs.length : 0;
  const read = readCount(sr, BAB2_IDS) / BAB2_IDS.length;
  return Math.round((gram * 0.25 + extra * 0.1 + kanji * 0.15 + conv * 0.2 + read * 0.3) * 100);
}
export interface GateReq { label: string; done: boolean; cur: number; target: number; unit: string }
export function fase3Gate(g: Record<string, 1>, convs: Conversation[], ck: Record<string, 1>, sr: Record<string, 1>, ex: Record<string, 1>, kj: Record<string, 1>, runs: QuizRun[]): { reqs: GateReq[]; passed: boolean } {
  const read = readCount(sr, BAB2_IDS);
  const f2 = fase2Pct(g, convs, ck, sr, ex, kj);
  const best = bestPct(runs);
  const particles = grammarKnown(g) + extraKnownCount(ex);
  const reqs: GateReq[] = [
    { label: "Semua sub-bab BAB 2 ditandai paham", done: read >= BAB2_IDS.length, cur: read, target: BAB2_IDS.length, unit: "sub-bab" },
    { label: "Partikel inti + pelengkap dipahami", done: particles >= PARTICLES.length + EXTRA_PARTICLES.length, cur: particles, target: PARTICLES.length + EXTRA_PARTICLES.length, unit: "partikel" },
    { label: "Penguasaan Fase 2 minimal 90%", done: f2 >= 90, cur: f2, target: 90, unit: "%" },
    { label: "Rekor kuis minimal 90%", done: best >= 90, cur: best, target: 90, unit: "%" }
  ];
  return { reqs, passed: reqs.every(r => r.done) };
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
  srs: d.srs, grammarKnown: d.grammarKnown, conversations: d.conversations, convKnown: d.convKnown,
  subRead: d.subRead, extraKnown: d.extraKnown, kanjiKnown: d.kanjiKnown, prefs: d.prefs
});
export type { Kana };