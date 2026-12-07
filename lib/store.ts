import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { SEED_VOCAB, type Vocab } from "./vocab";
import { HIRA, KATA, type Group } from "./kana";
import { knownIn, baseKnown, allKanaKnown, bestPct } from "./stats";
import { todayKey, calcStreak } from "./dates";
import { BADGES, type BadgeCtx } from "./badges";

export interface QuizRun { at: number; pct: number; correct: number; total: number; mode: string; streak: number }
export interface Data {
  memorized: Record<string, 1>; vocab: Vocab[]; vocabKnown: Record<string, 1>;
  runs: QuizRun[]; flashSessions: number; name: string; audio: boolean;
  activityLog: Record<string, number>; dailyTarget: number; unlockedBadges: string[];
}
interface Actions {
  toggleKana(id: string): void; toggleVocab(id: string): void;
  saveVocab(v: Vocab): void; removeVocab(id: string): void; restoreVocab(v: Vocab, known: boolean): void;
  reorderVocab(from: string, to: string): void;
  addRun(r: QuizRun): void; addFlash(n?: number): void; setName(n: string): void; setAudio(a: boolean): void;
  setDailyTarget(n: number): void; checkBadges(): void;
  resetAll(): void; restoreAll(d: Data): void;
}
const initial: Data = {
  memorized: {}, vocab: SEED_VOCAB, vocabKnown: {}, runs: [], flashSessions: 0,
  name: "Pembelajar", audio: true, activityLog: {}, dailyTarget: 10, unlockedBadges: []
};
const del = (m: Record<string, 1>, id: string) => { const n = { ...m }; delete n[id]; return n; };
const bumpLog = (log: Record<string, number>, n: number): Record<string, number> => {
  const t = todayKey();
  return { ...log, [t]: (log[t] ?? 0) + n };
};

// ---- UI store (dideklarasikan duluan supaya bisa dipakai checkBadges) ----
export interface Toast { id: number; msg: string; undo?: () => void }
interface UI {
  palette: boolean; kanaCtx: { g: Group; i: number } | null; toasts: Toast[];
  setPalette(b: boolean): void; openKana(g: Group, i: number): void; closeKana(): void;
  toast(msg: string, undo?: () => void): void; dismiss(id: number): void;
}
let tid = 0;
const timers = new Map<number, ReturnType<typeof setTimeout>>();
export const useUI = create<UI>((set, get) => ({
  palette: false, kanaCtx: null, toasts: [],
  setPalette: palette => set({ palette }),
  openKana: (g, i) => set({ kanaCtx: { g, i }, palette: false }),
  closeKana: () => set({ kanaCtx: null }),
  toast: (msg, undo) => {
    const id = ++tid;
    set(s => ({ toasts: [...s.toasts.slice(-2), { id, msg, undo }] }));
    timers.set(id, setTimeout(() => get().dismiss(id), 6500));
  },
  dismiss: id => {
    const t = timers.get(id); if (t) clearTimeout(t); timers.delete(id);
    set(s => ({ toasts: s.toasts.filter(x => x.id !== id) }));
  }
}));

export const useStore = create<Data & Actions>()(persist((set, get) => ({
  ...initial,
  toggleKana: id => {
    const marking = !get().memorized[id];
    set(s => ({
      memorized: marking ? { ...s.memorized, [id]: 1 } : del(s.memorized, id),
      activityLog: marking ? bumpLog(s.activityLog, 1) : s.activityLog
    }));
    if (marking) get().checkBadges();
  },
  toggleVocab: id => {
    const marking = !get().vocabKnown[id];
    set(s => ({
      vocabKnown: marking ? { ...s.vocabKnown, [id]: 1 } : del(s.vocabKnown, id),
      activityLog: marking ? bumpLog(s.activityLog, 1) : s.activityLog
    }));
    if (marking) get().checkBadges();
  },
  saveVocab: v => {
    const isNew = get().vocab.findIndex(x => x.id === v.id) < 0;
    set(s => {
      const i = s.vocab.findIndex(x => x.id === v.id);
      const vocab = [...s.vocab];
      if (i >= 0) vocab[i] = v; else vocab.push(v);
      return { vocab, activityLog: isNew ? bumpLog(s.activityLog, 1) : s.activityLog };
    });
    get().checkBadges();
  },
  removeVocab: id => set(s => ({ vocab: s.vocab.filter(v => v.id !== id), vocabKnown: del(s.vocabKnown, id) })),
  restoreVocab: (v, known) => set(s => ({ vocab: [...s.vocab, v], vocabKnown: known ? { ...s.vocabKnown, [v.id]: 1 } : s.vocabKnown })),
  reorderVocab: (from, to) => set(s => {
    const v = [...s.vocab], fi = v.findIndex(x => x.id === from), ti = v.findIndex(x => x.id === to);
    if (fi < 0 || ti < 0 || fi === ti) return {};
    const [m] = v.splice(fi, 1); v.splice(ti, 0, m); return { vocab: v };
  }),
  addRun: r => {
    set(s => ({ runs: [...s.runs, r].slice(-60), activityLog: bumpLog(s.activityLog, r.total) }));
    get().checkBadges();
  },
  addFlash: (n = 5) => {
    set(s => ({ flashSessions: s.flashSessions + 1, activityLog: bumpLog(s.activityLog, n) }));
    get().checkBadges();
  },
  setName: name => set({ name }),
  setAudio: audio => set({ audio }),
  setDailyTarget: dailyTarget => set({ dailyTarget }),
  checkBadges: () => {
    const s = get();
    const ctx: BadgeCtx = {
      hiraKnown: knownIn(s.memorized, HIRA),
      kataKnown: knownIn(s.memorized, KATA),
      baseKanaKnown: baseKnown(s.memorized),
      allKanaKnown: allKanaKnown(s.memorized),
      vocabTotal: s.vocab.length,
      vocabKnown: knownIn(s.vocabKnown, s.vocab),
      customVocab: s.vocab.filter(v => v.custom).length,
      quizRuns: s.runs.length,
      bestQuizPct: bestPct(s.runs),
      flashSessions: s.flashSessions,
      streak: calcStreak(s.activityLog),
      totalActions: Object.values(s.activityLog).reduce((a, b) => a + b, 0)
    };
    const newly = BADGES.filter(b => !s.unlockedBadges.includes(b.id) && b.condition(ctx));
    if (!newly.length) return;
    set({ unlockedBadges: [...s.unlockedBadges, ...newly.map(b => b.id)] });
    if (newly.length === 1) useUI.getState().toast(`🏅 Badge baru: ${newly[0].icon} ${newly[0].name}`);
    else useUI.getState().toast(`🏅 ${newly.length} badge baru unlocked! Cek Progres.`);
  },
  resetAll: () => set({
    memorized: {}, vocab: [...SEED_VOCAB], vocabKnown: {}, runs: [], flashSessions: 0,
    activityLog: {}, dailyTarget: 10, unlockedBadges: []
  }),
  restoreAll: d => set({
    memorized: d.memorized ?? {}, vocab: Array.isArray(d.vocab) ? d.vocab : [...SEED_VOCAB],
    vocabKnown: d.vocabKnown ?? {}, runs: Array.isArray(d.runs) ? d.runs : [],
    flashSessions: d.flashSessions ?? 0, name: d.name ?? "Pembelajar", audio: d.audio ?? true,
    activityLog: d.activityLog ?? {}, dailyTarget: d.dailyTarget ?? 10, unlockedBadges: d.unlockedBadges ?? []
  })
}), {
  name: "nihongo-zero-v1",
  storage: createJSONStorage(() => localStorage),
  skipHydration: true,
  partialize: s => ({
    memorized: s.memorized, vocab: s.vocab, vocabKnown: s.vocabKnown, runs: s.runs,
    flashSessions: s.flashSessions, name: s.name, audio: s.audio,
    activityLog: s.activityLog, dailyTarget: s.dailyTarget, unlockedBadges: s.unlockedBadges
  })
}));

export const snapshot = (): Data => {
  const { memorized, vocab, vocabKnown, runs, flashSessions, name, audio, activityLog, dailyTarget, unlockedBadges } = useStore.getState();
  return { memorized, vocab, vocabKnown, runs, flashSessions, name, audio, activityLog, dailyTarget, unlockedBadges };
};