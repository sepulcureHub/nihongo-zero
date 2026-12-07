import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { SEED_VOCAB, type Vocab } from "./vocab";
import type { Group } from "./kana";

export interface QuizRun { at: number; pct: number; correct: number; total: number; mode: string; streak: number }
export interface Data {
  memorized: Record<string, 1>; vocab: Vocab[]; vocabKnown: Record<string, 1>;
  runs: QuizRun[]; flashSessions: number; name: string; audio: boolean;
}
interface Actions {
  toggleKana(id: string): void; toggleVocab(id: string): void;
  saveVocab(v: Vocab): void; removeVocab(id: string): void; restoreVocab(v: Vocab, known: boolean): void;
  reorderVocab(from: string, to: string): void;
  addRun(r: QuizRun): void; addFlash(): void; setName(n: string): void; setAudio(a: boolean): void;
  resetAll(): void; restoreAll(d: Data): void;
}
const initial: Data = { memorized: {}, vocab: SEED_VOCAB, vocabKnown: {}, runs: [], flashSessions: 0, name: "Pembelajar", audio: true };
const del = (m: Record<string, 1>, id: string) => { const n = { ...m }; delete n[id]; return n; };

export const useStore = create<Data & Actions>()(persist((set) => ({
  ...initial,
  toggleKana: id => set(s => ({ memorized: s.memorized[id] ? del(s.memorized, id) : { ...s.memorized, [id]: 1 } })),
  toggleVocab: id => set(s => ({ vocabKnown: s.vocabKnown[id] ? del(s.vocabKnown, id) : { ...s.vocabKnown, [id]: 1 } })),
  saveVocab: v => set(s => { const i = s.vocab.findIndex(x => x.id === v.id); const vocab = [...s.vocab]; if (i >= 0) vocab[i] = v; else vocab.push(v); return { vocab }; }),
  removeVocab: id => set(s => ({ vocab: s.vocab.filter(v => v.id !== id), vocabKnown: del(s.vocabKnown, id) })),
  restoreVocab: (v, known) => set(s => ({ vocab: [...s.vocab, v], vocabKnown: known ? { ...s.vocabKnown, [v.id]: 1 } : s.vocabKnown })),
  reorderVocab: (from, to) => set(s => {
    const v = [...s.vocab], fi = v.findIndex(x => x.id === from), ti = v.findIndex(x => x.id === to);
    if (fi < 0 || ti < 0 || fi === ti) return {};
    const [m] = v.splice(fi, 1); v.splice(ti, 0, m); return { vocab: v };
  }),
  addRun: r => set(s => ({ runs: [...s.runs, r].slice(-60) })),
  addFlash: () => set(s => ({ flashSessions: s.flashSessions + 1 })),
  setName: name => set({ name }),
  setAudio: audio => set({ audio }),
  resetAll: () => set({ memorized: {}, vocab: [...SEED_VOCAB], vocabKnown: {}, runs: [], flashSessions: 0 }),
  restoreAll: d => set({
    memorized: d.memorized ?? {}, vocab: Array.isArray(d.vocab) ? d.vocab : [...SEED_VOCAB],
    vocabKnown: d.vocabKnown ?? {}, runs: Array.isArray(d.runs) ? d.runs : [],
    flashSessions: d.flashSessions ?? 0, name: d.name ?? "Pembelajar", audio: d.audio ?? true
  })
}), {
  name: "nihongo-zero-v1",
  storage: createJSONStorage(() => localStorage),
  skipHydration: true,
  partialize: s => ({ memorized: s.memorized, vocab: s.vocab, vocabKnown: s.vocabKnown, runs: s.runs, flashSessions: s.flashSessions, name: s.name, audio: s.audio })
}));

export const snapshot = (): Data => {
  const { memorized, vocab, vocabKnown, runs, flashSessions, name, audio } = useStore.getState();
  return { memorized, vocab, vocabKnown, runs, flashSessions, name, audio };
};

// ---- UI store (non-persist): palette, modal kana, toast + undo ----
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