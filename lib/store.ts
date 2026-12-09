import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { SEED_VOCAB, type Vocab } from "./vocab";
import { SEED_CONVERSATIONS, type Conversation } from "./conversation";
import { HIRA, KATA, type Group } from "./kana";
import { knownIn, baseKnown, allKanaKnown, bestPct, readCount, BAB2_IDS } from "./stats";
import { todayKey, calcStreak } from "./dates";
import { schedule, SRS_MAX, srsMature, type SrsCard } from "./srs";
import { BADGES, type BadgeCtx } from "./badges";
export type LearnKind = "kana" | "vocab" | "grammar" | "conv" | "extra" | "kanji";
export type Density = "cozy" | "compact";
export type FontSize = "s" | "m" | "l";
export interface Prefs {
  fontSize: FontSize; density: Density; reduceMotion: boolean; sidebarDefault: boolean;
  speechRate: number; speechPitch: number; blip: boolean;
  quizCount: number; quizTimed: boolean; quizSeconds: number; quizPalette: boolean; quizAutoAudio: boolean;
  showRomaji: boolean; defaultScript: "h" | "k"; deckDefault: string;
  reviewLimit: number; srsIntervals: number[];
}
export const DEFAULT_PREFS: Prefs = {
  fontSize: "m", density: "cozy", reduceMotion: false, sidebarDefault: true,
  speechRate: 0.82, speechPitch: 1, blip: true,
  quizCount: 10, quizTimed: false, quizSeconds: 8, quizPalette: true, quizAutoAudio: true,
  showRomaji: true, defaultScript: "h", deckDefault: "h",
  reviewLimit: 0, srsIntervals: [1, 3, 7, 14, 30]
};
export interface QuizRun { at: number; pct: number; correct: number; total: number; mode: string; streak: number }
export interface Data {
  memorized: Record<string, 1>; vocab: Vocab[]; vocabKnown: Record<string, 1>;
  runs: QuizRun[]; flashSessions: number; name: string; audio: boolean;
  activityLog: Record<string, number>; dailyTarget: number; unlockedBadges: string[];
  srs: Record<string, SrsCard>; grammarKnown: Record<string, 1>;
  conversations: Conversation[]; convKnown: Record<string, 1>; subRead: Record<string, 1>;
  extraKnown: Record<string, 1>; kanjiKnown: Record<string, 1>; prefs: Prefs;
}
interface Actions {
  toggleKana(id: string): void; toggleVocab(id: string): void; toggleGrammar(id: string): void; toggleConv(id: string): void;
  toggleExtra(id: string): void; toggleKanji(id: string): void; toggleSubRead(id: string): void;
  saveVocab(v: Vocab): void; removeVocab(id: string): void; restoreVocab(v: Vocab, known: boolean): void;
  reorderVocab(from: string, to: string): void; clearAllVocab(): void;
  saveConv(v: Conversation): void; removeConv(id: string): void; restoreConv(v: Conversation, known: boolean): void;
  reorderConv(from: string, to: string): void; clearAllConv(): void;
  addRun(r: QuizRun): void; addFlash(n?: number): void; setName(n: string): void; setAudio(a: boolean): void;
  setDailyTarget(n: number): void; checkBadges(): void;
  setPref<K extends keyof Prefs>(key: K, value: Prefs[K]): void; resetPrefs(): void; resetPrefGroup(keys: (keyof Prefs)[]): void;
  srsGrade(id: string, ok: boolean): void; markLearned(id: string, kind: LearnKind): void;
  migrateSrs(): void; migrateConv(): void;
  resetAll(): void; restoreAll(d: Data): void;
}
const freshPrefs = (): Prefs => ({ ...DEFAULT_PREFS, srsIntervals: [...DEFAULT_PREFS.srsIntervals] });
const initial: Data = {
  memorized: {}, vocab: SEED_VOCAB, vocabKnown: {}, runs: [], flashSessions: 0,
  name: "Pembelajar", audio: true, activityLog: {}, dailyTarget: 10, unlockedBadges: [], srs: {}, grammarKnown: {},
  conversations: SEED_CONVERSATIONS, convKnown: {}, subRead: {}, extraKnown: {}, kanjiKnown: {}, prefs: freshPrefs()
};
const del = <T,>(m: Record<string, T>, id: string) => { const n = { ...m }; delete n[id]; return n; };
const bumpLog = (log: Record<string, number>, n: number): Record<string, number> => {
  const t = todayKey();
  return { ...log, [t]: (log[t] ?? 0) + n };
};
const enrol = (srs: Record<string, SrsCard>, id: string, box = 1, iv: number[] = DEFAULT_PREFS.srsIntervals): Record<string, SrsCard> =>
  ({ ...srs, [id]: { box, due: schedule(box, Date.now(), iv) } });
const cleanPrefs = (p?: Partial<Prefs>): Prefs => {
  const m = { ...DEFAULT_PREFS, ...(p ?? {}) };
  const iv = Array.isArray(m.srsIntervals) && m.srsIntervals.length === 5
    ? m.srsIntervals.map(n => Math.min(90, Math.max(1, Math.round(Number(n) || 1))))
    : [...DEFAULT_PREFS.srsIntervals];
  return {
    ...m, srsIntervals: iv,
    speechRate: Math.min(1.3, Math.max(0.5, Number(m.speechRate) || 0.82)),
    speechPitch: Math.min(1.4, Math.max(0.7, Number(m.speechPitch) || 1)),
    quizSeconds: Math.min(30, Math.max(3, Math.round(Number(m.quizSeconds) || 8))),
    quizCount: [10, 15, 20].includes(Number(m.quizCount)) ? Number(m.quizCount) : 10,
    reviewLimit: [0, 10, 20, 30, 50].includes(Number(m.reviewLimit)) ? Number(m.reviewLimit) : 0
  };
};
export interface Toast { id: number; msg: string; undo?: () => void }
interface UI {
  palette: boolean; kanaCtx: { g: Group; i: number } | null; toasts: Toast[]; gate: boolean;
  setPalette(b: boolean): void; openKana(g: Group, i: number): void; closeKana(): void;
  setGate(b: boolean): void; toast(msg: string, undo?: () => void): void; dismiss(id: number): void;
}
let tid = 0;
const timers = new Map<number, ReturnType<typeof setTimeout>>();
export const useUI = create<UI>((set, get) => ({
  palette: false, kanaCtx: null, toasts: [], gate: false,
  setPalette: palette => set({ palette }),
  openKana: (g, i) => set({ kanaCtx: { g, i }, palette: false }),
  closeKana: () => set({ kanaCtx: null }),
  setGate: gate => set({ gate }),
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
export const useStore = create<Data & Actions>()(persist((set, get) => {
  const mark = (field: "memorized" | "vocabKnown" | "grammarKnown" | "convKnown" | "extraKnown" | "kanjiKnown", id: string) => {
    const marking = !get()[field][id];
    const iv = get().prefs.srsIntervals;
    set(s => ({
      [field]: marking ? { ...s[field], [id]: 1 as const } : del(s[field], id),
      srs: marking ? enrol(s.srs, id, 1, iv) : del(s.srs, id),
      activityLog: marking ? bumpLog(s.activityLog, 1) : s.activityLog
    }));
    if (marking) get().checkBadges();
  };
  return {
    ...initial,
    toggleKana: id => mark("memorized", id),
    toggleVocab: id => mark("vocabKnown", id),
    toggleGrammar: id => mark("grammarKnown", id),
    toggleConv: id => mark("convKnown", id),
    toggleExtra: id => mark("extraKnown", id),
    toggleKanji: id => mark("kanjiKnown", id),
    toggleSubRead: id => {
      const marking = !get().subRead[id];
      set(s => ({
        subRead: marking ? { ...s.subRead, [id]: 1 } : del(s.subRead, id),
        activityLog: marking ? bumpLog(s.activityLog, 2) : s.activityLog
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
    removeVocab: id => set(s => ({ vocab: s.vocab.filter(v => v.id !== id), vocabKnown: del(s.vocabKnown, id), srs: del(s.srs, id) })),
    restoreVocab: (v, known) => set(s => ({
      vocab: [...s.vocab, v],
      vocabKnown: known ? { ...s.vocabKnown, [v.id]: 1 } : s.vocabKnown,
      srs: known ? enrol(s.srs, v.id, 1, s.prefs.srsIntervals) : s.srs
    })),
    reorderVocab: (from, to) => set(s => {
      const v = [...s.vocab], fi = v.findIndex(x => x.id === from), ti = v.findIndex(x => x.id === to);
      if (fi < 0 || ti < 0 || fi === ti) return {};
      const [m] = v.splice(fi, 1); v.splice(ti, 0, m); return { vocab: v };
    }),
    clearAllVocab: () => {
      const s = get();
      let srs = s.srs;
      if (s.vocab.length) {
        srs = { ...srs };
        for (const v of s.vocab) delete srs[v.id];
      }
      set({ vocab: [], vocabKnown: {}, srs });
    },
    saveConv: v => {
      const isNew = get().conversations.findIndex(x => x.id === v.id) < 0;
      set(s => {
        const i = s.conversations.findIndex(x => x.id === v.id);
        const conversations = [...s.conversations];
        if (i >= 0) conversations[i] = v; else conversations.push(v);
        return { conversations, activityLog: isNew ? bumpLog(s.activityLog, 1) : s.activityLog };
      });
      get().checkBadges();
    },
    removeConv: id => set(s => ({ conversations: s.conversations.filter(v => v.id !== id), convKnown: del(s.convKnown, id), srs: del(s.srs, id) })),
    restoreConv: (v, known) => set(s => ({
      conversations: [...s.conversations, v],
      convKnown: known ? { ...s.convKnown, [v.id]: 1 } : s.convKnown,
      srs: known ? enrol(s.srs, v.id, 1, s.prefs.srsIntervals) : s.srs
    })),
    reorderConv: (from, to) => set(s => {
      const v = [...s.conversations], fi = v.findIndex(x => x.id === from), ti = v.findIndex(x => x.id === to);
      if (fi < 0 || ti < 0 || fi === ti) return {};
      const [m] = v.splice(fi, 1); v.splice(ti, 0, m); return { conversations: v };
    }),
    clearAllConv: () => {
      const s = get();
      let srs = s.srs;
      if (s.conversations.length) {
        srs = { ...srs };
        for (const c of s.conversations) delete srs[c.id];
      }
      set({ conversations: [], convKnown: {}, srs });
    },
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
    setPref: <K extends keyof Prefs>(key: K, value: Prefs[K]) => set(s => ({ prefs: { ...s.prefs, [key]: value } as Prefs })),
    resetPrefs: () => set({ prefs: freshPrefs() }),
    resetPrefGroup: keys => set(s => {
      const next = { ...s.prefs };
      for (const k of keys) Object.assign(next, { [k]: DEFAULT_PREFS[k] });
      return { prefs: cleanPrefs(next) };
    }),
    srsGrade: (id, ok) => {
      const cur = get().srs[id];
      if (!cur) return;
      const box = ok ? Math.min(SRS_MAX, cur.box + 1) : 1;
      const iv = get().prefs.srsIntervals;
      set(s => ({
        srs: { ...s.srs, [id]: { box, due: ok ? schedule(box, Date.now(), iv) : Date.now() } },
        activityLog: bumpLog(s.activityLog, 1)
      }));
      get().checkBadges();
    },
    markLearned: (id, kind) => {
      const s = get();
      const map = { kana: s.memorized, vocab: s.vocabKnown, grammar: s.grammarKnown, conv: s.convKnown, extra: s.extraKnown, kanji: s.kanjiKnown };
      const act = { kana: get().toggleKana, vocab: get().toggleVocab, grammar: get().toggleGrammar, conv: get().toggleConv, extra: get().toggleExtra, kanji: get().toggleKanji };
      if (!map[kind][id]) act[kind](id);
      else if (s.srs[id]) get().srsGrade(id, true);
    },
    migrateSrs: () => {
      const s = get();
      const valid = new Set([
        ...Object.keys(s.memorized), ...Object.keys(s.vocabKnown), ...Object.keys(s.grammarKnown),
        ...Object.keys(s.convKnown), ...Object.keys(s.extraKnown), ...Object.keys(s.kanjiKnown)
      ]);
      const next: Record<string, SrsCard> = {};
      let changed = false;
      for (const id in s.srs) { if (valid.has(id)) next[id] = s.srs[id]; else changed = true; }
      const now = Date.now();
      valid.forEach(id => { if (!next[id]) { next[id] = { box: 2, due: now }; changed = true; } });
      if (changed) set({ srs: next });
    },
    migrateConv: () => {
      const s = get();
      let changed = false;
      const conversations = s.conversations.map(c => {
        if (c.custom || c.reply) return c;
        const seed = SEED_CONVERSATIONS.find(x => x.id === c.id);
        if (seed?.reply) { changed = true; return { ...c, reply: seed.reply }; }
        return c;
      });
      if (changed) set({ conversations });
    },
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
        totalActions: Object.values(s.activityLog).reduce((a, b) => a + b, 0),
        srsTotal: Object.keys(s.srs).length,
        srsMature: srsMature(s.srs),
        srsBox5: Object.values(s.srs).filter(c => c.box >= 5).length,
        grammarKnown: Object.keys(s.grammarKnown).length,
        convTotal: s.conversations.length,
        convKnown: Object.keys(s.convKnown).length,
        convDialogs: s.conversations.filter(v => v.reply).length,
        subRead: Object.keys(s.subRead).length,
        bab2Read: readCount(s.subRead, BAB2_IDS),
        extraKnown: Object.keys(s.extraKnown).length,
        kanjiKnown: Object.keys(s.kanjiKnown).length
      };
      const newly = BADGES.filter(b => !s.unlockedBadges.includes(b.id) && b.condition(ctx));
      if (!newly.length) return;
      set({ unlockedBadges: [...s.unlockedBadges, ...newly.map(b => b.id)] });
      if (newly.length === 1) useUI.getState().toast(`🏅 Pencapaian baru: ${newly[0].icon} ${newly[0].name}`);
      else useUI.getState().toast(`🏅 ${newly.length} pencapaian baru terbuka. Cek Progres.`);
    },
    resetAll: () => set({
      memorized: {}, vocab: [...SEED_VOCAB], vocabKnown: {}, runs: [], flashSessions: 0,
      activityLog: {}, dailyTarget: 10, unlockedBadges: [], srs: {}, grammarKnown: {},
      conversations: [...SEED_CONVERSATIONS], convKnown: {}, subRead: {}, extraKnown: {}, kanjiKnown: {}
    }),
    restoreAll: d => {
      set({
        memorized: d.memorized ?? {}, vocab: Array.isArray(d.vocab) ? d.vocab : [...SEED_VOCAB],
        vocabKnown: d.vocabKnown ?? {}, runs: Array.isArray(d.runs) ? d.runs : [],
        flashSessions: d.flashSessions ?? 0, name: d.name ?? "Pembelajar", audio: d.audio ?? true,
        activityLog: d.activityLog ?? {}, dailyTarget: d.dailyTarget ?? 10,
        unlockedBadges: d.unlockedBadges ?? [], srs: d.srs ?? {}, grammarKnown: d.grammarKnown ?? {},
        conversations: Array.isArray(d.conversations) ? d.conversations : [...SEED_CONVERSATIONS],
        convKnown: d.convKnown ?? {}, subRead: d.subRead ?? {},
        extraKnown: d.extraKnown ?? {}, kanjiKnown: d.kanjiKnown ?? {}, prefs: cleanPrefs(d.prefs)
      });
      get().migrateSrs();
      get().migrateConv();
    }
  };
}, {
  name: "nihongo-zero-v1",
  storage: createJSONStorage(() => localStorage),
  skipHydration: true,
  onRehydrateStorage: () => state => { state?.migrateSrs(); state?.migrateConv(); },
  partialize: s => ({
    memorized: s.memorized, vocab: s.vocab, vocabKnown: s.vocabKnown, runs: s.runs,
    flashSessions: s.flashSessions, name: s.name, audio: s.audio,
    activityLog: s.activityLog, dailyTarget: s.dailyTarget, unlockedBadges: s.unlockedBadges,
    srs: s.srs, grammarKnown: s.grammarKnown, conversations: s.conversations, convKnown: s.convKnown,
    subRead: s.subRead, extraKnown: s.extraKnown, kanjiKnown: s.kanjiKnown, prefs: s.prefs
  }),
  merge: (persisted, current) => {
    const p = (persisted ?? {}) as Partial<Data>;
    return { ...current, ...p, prefs: cleanPrefs(p.prefs) };
  }
}));
export const snapshot = (): Data => {
  const { memorized, vocab, vocabKnown, runs, flashSessions, name, audio, activityLog, dailyTarget, unlockedBadges, srs, grammarKnown, conversations, convKnown, subRead, extraKnown, kanjiKnown, prefs } = useStore.getState();
  return { memorized, vocab, vocabKnown, runs, flashSessions, name, audio, activityLog, dailyTarget, unlockedBadges, srs, grammarKnown, conversations, convKnown, subRead, extraKnown, kanjiKnown, prefs };
};