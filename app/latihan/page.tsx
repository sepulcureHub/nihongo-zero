"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HIRA, KATA, ALL_KANA, shuffle } from "@/lib/kana";
import { DRILLS, PARTICLES, PARTICLE_MAP, drillAnswer, drillBlank, segJoin, type GDrill } from "@/lib/grammar";
import { EXTRA_DRILLS, EXTRA_PARTICLES, EXTRA_MAP } from "@/lib/grammarExtra";
import { NUM_DRILLS } from "@/lib/numbers";
import { CONJ_DRILLS } from "@/lib/conjugation";
import { KANJI_DRILLS } from "@/lib/kanji";
import { REG_DRILLS } from "@/lib/register";
import { END_DRILLS } from "@/lib/endParticles";
import { PAT_DRILLS, PAT_META, type PatForm } from "@/lib/verbPatterns";
import { ADJ_DRILLS } from "@/lib/adjectives";
import { DEMO_DRILLS } from "@/lib/demonstratives";
import { POT_DRILLS } from "@/lib/potential";
import { COND_DRILLS } from "@/lib/conditional";
import { J_DRILLS } from "@/lib/juju";
import { COMP_DRILLS } from "@/lib/comparison";
import { CONN_DRILLS } from "@/lib/connectors";
import { NOM_DRILLS } from "@/lib/nominalization";
import { CONV_CATS, convBlank, type Conversation, type ConvCat } from "@/lib/conversation";
import { useStore, useUI } from "@/lib/store";
import { bestPct, bestStreak } from "@/lib/stats";
import { speak, blip } from "@/lib/audio";
import { CATS, type Vocab, type VocabCat } from "@/lib/vocab";
import { Reveal, Ring } from "@/components/ui";

type Source = "kana" | "vocab" | "grammar" | "conv" | "extra" | "num" | "conj" | "kanji" | "reg" | "end" | "pola" | "adj" | "demo" | "pot" | "cond" | "juju" | "comp" | "conn" | "nom" | "gate";
type Mode = "h" | "k" | "mix";
type Scope = "base" | "all";
type Dir = "read" | "write" | "listen";
type Render = "kana" | "jp" | "sent" | "text";
type Fixed = "num" | "conj" | "kanji" | "reg" | "end" | "adj" | "demo" | "pot" | "cond" | "juju" | "comp" | "conn" | "nom";
const COUNTS = [10, 15, 20];
const SOURCES: { id: Source; jp: string; label: string; desc: string; color: string; href?: string }[] = [
  { id: "kana", jp: "仮", label: "Kana", desc: "208 hiragana & katakana", color: "var(--red)" },
  { id: "vocab", jp: "語", label: "Kosakata", desc: "Kata dari Kamus lu", color: "var(--gold)" },
  { id: "grammar", jp: "文", label: "Partikel Inti", desc: "45 kalimat, 9 partikel", color: "var(--teal)", href: "/materi?sub=2.12" },
  { id: "extra", jp: "補", label: "Partikel Pelengkap", desc: "や から まで より か ね よ", color: "var(--blue)", href: "/materi?sub=2.13" },
  { id: "pola", jp: "型", label: "Pola Bentuk", desc: "て・た・ない jadi kalimat", color: "var(--green)", href: "/materi?sub=2.20" },
  { id: "comp", jp: "比", label: "Perbandingan", desc: "より・のほうが・いちばん・ほど・くらい", color: "var(--teal)", href: "/materi?sub=2.28" },
  { id: "conn", jp: "続", label: "Penyambung", desc: "ので・けど・し・ても・だから", color: "var(--blue)", href: "/materi?sub=2.29" },
  { id: "nom", jp: "名", label: "Nominalisasi", desc: "のがすき・ことができる・ことにする", color: "var(--gold)", href: "/materi?sub=2.30" },
  { id: "adj", jp: "形", label: "Kata Sifat", desc: "い & な, jebakan, pola turunan", color: "var(--warn)", href: "/materi?sub=2.23" },
  { id: "demo", jp: "指", label: "Kata Tunjuk", desc: "こそあど enam baris", color: "var(--info)", href: "/materi?sub=2.24" },
  { id: "pot", jp: "能", label: "Potensial", desc: "Bisa melakukan & perintah", color: "var(--ok)", href: "/materi?sub=2.25" },
  { id: "cond", jp: "条", label: "Kondisional", desc: "と・ば・たら・なら", color: "var(--teal)", href: "/materi?sub=2.26" },
  { id: "juju", jp: "授", label: "Memberi & Terima", desc: "あげる・くれる・もらう", color: "var(--red)", href: "/materi?sub=2.27" },
  { id: "conv", jp: "会", label: "Percakapan", desc: "Kalimat & dialog lu sendiri", color: "var(--green)", href: "/materi?sub=2.11" },
  { id: "num", jp: "数", label: "Angka & Waktu", desc: "Jam, counter, tanggal, bulan", color: "var(--gold)", href: "/materi?sub=2.14" },
  { id: "conj", jp: "活", label: "Konjugasi", desc: "です・ます・て-form kata kerja", color: "var(--blue)", href: "/materi?sub=2.15" },
  { id: "kanji", jp: "漢", label: "Kanji", desc: "Bacaan 30 kanji dasar", color: "var(--danger)", href: "/materi?sub=2.17" },
  { id: "reg", jp: "敬", label: "Sopan & Santai", desc: "Biasa ↔ sopan, 敬語, singkatan", color: "var(--info)", href: "/materi?sub=2.18" },
  { id: "end", jp: "終", label: "Partikel Akhir", desc: "な じゃん よね でしょうか", color: "var(--warn)", href: "/materi?sub=2.19" },
  { id: "gate", jp: "検", label: "Uji Kelulusan", desc: "Campuran semua materi BAB 2 · syarat gerbang Fase 3", color: "var(--red)", href: "/ke-jepang" }
];
const MODES: { id: Mode; label: string; jp: string }[] = [
  { id: "h", label: "Hiragana", jp: "ひらがな" }, { id: "k", label: "Katakana", jp: "カタカナ" }, { id: "mix", label: "Campur", jp: "混合" }
];
const DIRS: { id: Dir; icon: string; label: string; short: string }[] = [
  { id: "read", icon: "読", label: "Baca", short: "Baca" },
  { id: "write", icon: "書", label: "Tulis", short: "Tulis" },
  { id: "listen", icon: "聞", label: "Dengar", short: "Dengar" }
];
interface QItem {
  id: string; kind: Source; jp: string; prompt: string; answer: string; arti: string;
  hint?: string; render: Render; promptClass: string; audioOnly?: boolean;
}
interface Q { item: QItem; opts: string[]; correct: number; picked: number; feedback: string }
interface Game {
  qs: Q[]; qi: number; streak: number; best: number; correct: number;
  wrong: { item: QItem; picked: string }[]; phase: "play" | "done";
  prevBest: number; prevStreak: number; label: string; timed: boolean; count: number;
  pool: QItem[]; palette: boolean; source: Source; seconds: number;
}
interface PoolOpts {
  source: Source; dir: Dir; mode: Mode; scope: Scope; category: "all" | VocabCat; vocab: Vocab[];
  conversations: Conversation[]; convCat: "all" | ConvCat; convFill: boolean; paletteOn: boolean;
  patForm: "all" | PatForm;
}
const itemName = (jp?: string) => (jp ? PARTICLES.find(p => p.jp === jp)?.name ?? EXTRA_PARTICLES.find(p => p.jp === jp)?.name ?? "" : "");
function kanaPool(o: PoolOpts): QItem[] {
  const base = o.scope === "base"
    ? (o.mode === "h" ? HIRA : o.mode === "k" ? KATA : [...HIRA, ...KATA])
    : ALL_KANA.filter(k => o.mode === "mix" || k.script === o.mode);
  return base.map(k => {
    if (o.dir === "read") return { id: k.id, kind: "kana" as Source, jp: k.jp, prompt: k.jp, answer: k.romaji, arti: k.romaji, render: "text" as Render, promptClass: "qj" };
    if (o.dir === "write") return { id: k.id, kind: "kana" as Source, jp: k.jp, prompt: k.romaji, answer: k.jp, arti: k.romaji, render: "kana" as Render, promptClass: "qj" };
    return { id: k.id, kind: "kana" as Source, jp: k.jp, prompt: "", answer: k.jp, arti: k.romaji, render: "kana" as Render, promptClass: "qj", audioOnly: true };
  });
}
function vocabPool(o: PoolOpts): QItem[] {
  const base = o.category === "all" ? o.vocab : o.vocab.filter(v => v.cat === o.category);
  return base.map(v => {
    if (o.dir === "write") return { id: v.id, kind: "vocab" as Source, jp: v.jp, prompt: v.arti, answer: v.jp, arti: v.arti, render: "jp" as Render, promptClass: "qj qj-arti" };
    if (o.dir === "listen") return { id: v.id, kind: "vocab" as Source, jp: v.jp, prompt: "", answer: v.arti, arti: v.arti, render: "text" as Render, promptClass: "qj", audioOnly: true };
    return { id: v.id, kind: "vocab" as Source, jp: v.jp, prompt: v.jp, answer: v.arti, arti: v.arti, render: "text" as Render, promptClass: "qj qj-word" };
  });
}
function particlePool(o: PoolOpts, extra: boolean): QItem[] {
  const src: GDrill[] = extra ? EXTRA_DRILLS : DRILLS;
  const map: Record<string, { name: string }> = extra ? EXTRA_MAP : PARTICLE_MAP;
  const kind: Source = extra ? "extra" : "grammar";
  return src.map(d => {
    const answer = drillAnswer(d);
    const full = segJoin(d.seg);
    const blank = drillBlank(d);
    const hint = `${map[d.pid]?.name ?? ""} — ${d.hint}`;
    if (o.dir === "read") return { id: d.id, kind, jp: full, prompt: blank, answer, arti: d.arti, hint, render: "jp" as Render, promptClass: "qj qj-sent" };
    if (o.dir === "write") return { id: d.id, kind, jp: full, prompt: full, answer: d.arti, arti: d.arti, hint, render: "text" as Render, promptClass: "qj qj-sent" };
    return { id: d.id, kind, jp: full, prompt: "", answer: d.arti, arti: d.arti, hint, render: "text" as Render, promptClass: "qj", audioOnly: true };
  });
}
function convPool(o: PoolOpts): QItem[] {
  const base = o.convCat === "all" ? o.conversations : o.conversations.filter(c => c.cat === o.convCat);
  if (o.convFill) {
    const out: QItem[] = [];
    for (const c of base) {
      const p = PARTICLE_MAP[c.pid];
      if (!p) continue;
      const b = convBlank(c.jp, p.jp);
      if (!b) continue;
      out.push({ id: c.id, kind: "conv", jp: c.jp, prompt: b, answer: p.jp, arti: c.arti, hint: `${p.name} — ${p.role}`, render: "jp", promptClass: "qj qj-sent" });
    }
    return out;
  }
  return base.map(c => {
    if (o.dir === "write") return { id: c.id, kind: "conv" as Source, jp: c.jp, prompt: c.arti, answer: c.jp, arti: c.arti, render: "sent" as Render, promptClass: "qj qj-arti" };
    if (o.dir === "listen") return { id: c.id, kind: "conv" as Source, jp: c.jp, prompt: "", answer: c.arti, arti: c.arti, render: "text" as Render, promptClass: "qj", audioOnly: true };
    return { id: c.id, kind: "conv" as Source, jp: c.jp, prompt: c.jp, answer: c.arti, arti: c.arti, render: "text" as Render, promptClass: "qj qj-sent" };
  });
}
function patternPool(o: PoolOpts): QItem[] {
  const base = o.patForm === "all" ? PAT_DRILLS : PAT_DRILLS.filter(d => d.form === o.patForm);
  return base.map(d => ({
    id: d.id, kind: "pola" as Source, jp: d.kana, prompt: d.prompt, answer: d.answer, arti: d.arti,
    hint: d.hint, render: "jp" as Render, promptClass: "qj qj-arti"
  }));
}
function fixedPool(kind: Fixed): QItem[] {
  const src = kind === "num" ? NUM_DRILLS : kind === "conj" ? CONJ_DRILLS : kind === "kanji" ? KANJI_DRILLS
    : kind === "reg" ? REG_DRILLS : kind === "end" ? END_DRILLS : kind === "adj" ? ADJ_DRILLS
    : kind === "demo" ? DEMO_DRILLS : kind === "pot" ? POT_DRILLS : kind === "cond" ? COND_DRILLS : kind === "comp" ?COMP_DRILLS : kind === "conn" ? CONN_DRILLS : kind === "nom" ? NOM_DRILLS : J_DRILLS;
  return src.map(d => ({
    id: d.id, kind, jp: d.kana, prompt: d.prompt, answer: d.answer, arti: d.arti, hint: d.hint,
    render: "jp" as Render, promptClass: kind === "kanji" || kind === "num" ? "qj qj-word" : "qj qj-arti"
  }));
}
function gatePool(): QItem[] {
  const o: PoolOpts = { source: "grammar", dir: "write", mode: "mix", scope: "base", category: "all", vocab: [], conversations: [], convCat: "all", convFill: false, paletteOn: false, patForm: "all" };
  return [
    ...particlePool(o, false), ...particlePool(o, true),
    ...fixedPool("num"), ...fixedPool("conj"), ...fixedPool("kanji"), ...fixedPool("reg"), ...fixedPool("end"),
    ...fixedPool("adj"), ...fixedPool("demo"), ...fixedPool("pot"), ...fixedPool("cond"), ...fixedPool("juju"),
    ...fixedPool("comp"), ...fixedPool("conn"), ...fixedPool("nom"),
    ...PAT_DRILLS.map(d => ({ id: d.id, kind: "pola" as Source, jp: d.kana, prompt: d.prompt, answer: d.answer, arti: d.arti, hint: d.hint, render: "jp" as Render, promptClass: "qj qj-arti" }))
  ];
}
function makePool(o: PoolOpts): QItem[] {
  if (o.source === "kana") return kanaPool(o);
  if (o.source === "vocab") return vocabPool(o);
  if (o.source === "grammar") return particlePool(o, false);
  if (o.source === "extra") return particlePool(o, true);
  if (o.source === "conv") return convPool(o);
  if (o.source === "pola") return patternPool(o);
  if (o.source === "gate") return gatePool();
  return fixedPool(o.source);
}
function distractors(item: QItem, pool: QItem[]): string[] {
  const out: string[] = [];
  for (const o of shuffle(pool.filter(x => x.id !== item.id))) {
    if (o.answer !== item.answer && !out.includes(o.answer)) out.push(o.answer);
    if (out.length === 3) break;
  }
  return out;
}
function build(o: PoolOpts, count: number, timed: boolean, seconds: number, prevBest: number, prevStreak: number, pool: QItem[], label: string, forced?: QItem[]): Game {
  const picks = shuffle(forced ?? pool).slice(0, forced ? Math.min(count, forced.length) : count);
  const qs: Q[] = picks.map(item => {
    const opts = o.paletteOn ? PARTICLES.map(p => p.jp) : shuffle([item.answer, ...distractors(item, pool)]);
    const feedback = item.kind === "grammar" || item.kind === "extra" || (item.kind === "conv" && o.convFill)
      ? `${item.answer} (${itemName(item.answer)}) — ${item.arti}`
      : item.kind === "kana" ? `${item.jp} = ${item.arti}` : `${item.prompt || item.jp} = ${item.arti}`;
    return { item, opts, correct: opts.indexOf(item.answer), picked: -1, feedback };
  });
  return {
    qs, qi: 0, streak: 0, best: 0, correct: 0, wrong: [], phase: "play",
    prevBest, prevStreak, label: forced ? `${label} · drill` : label,
    timed, count: qs.length, pool, palette: o.paletteOn, source: o.source, seconds
  };
}
const grade = (p: number): [string, string, string] =>
  p >= 95 ? ["S", "Sempurna. 完璧！", "var(--green)"]
    : p >= 90 ? ["A", "Stabil. Fase ini sudah aman.", "var(--green)"]
    : p >= 75 ? ["B", "Bagus. Tinggal yang salah.", "var(--gold)"]
    : p >= 60 ? ["C", "Cukup. Ulang sekali lagi.", "var(--gold)"]
    : ["D", "Baca dulu materinya, pelan-pelan.", "var(--red)"];

export default function Latihan() {
  const runs = useStore(s => s.runs);
  const addRun = useStore(s => s.addRun);
  const vocab = useStore(s => s.vocab);
  const conversations = useStore(s => s.conversations);
  const prefs = useStore(s => s.prefs);
  const [source, setSource] = useState<Source>("kana");
  const [mode, setMode] = useState<Mode>("mix");
  const [scope, setScope] = useState<Scope>("base");
  const [category, setCategory] = useState<"all" | VocabCat>("all");
  const [convCat, setConvCat] = useState<"all" | ConvCat>("all");
  const [convFill, setConvFill] = useState(false);
  const [patForm, setPatForm] = useState<"all" | PatForm>("all");
  const [dir, setDir] = useState<Dir>("read");
  const [count, setCount] = useState(prefs.quizCount);
  const [timed, setTimed] = useState(prefs.quizTimed);
  const [palette, setPalette] = useState(prefs.quizPalette);
  const [g, setG] = useState<Game | null>(null);
  const [tick, setTick] = useState(prefs.quizSeconds);
  const [hint, setHint] = useState(false);
  const gRef = useRef<Game | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advanceRef = useRef<() => void>(() => {});
  const answerRef = useRef<(i: number) => void>(() => {});
  const startRef = useRef<() => void>(() => {});
  useEffect(() => { gRef.current = g; }, [g]);
  useEffect(() => {
    if (useUI.getState().gate) { useUI.getState().setGate(false); setSource("gate"); setCount(20); }
  }, []);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const seconds = prefs.quizSeconds;
  const usesDir = source === "kana" || source === "vocab" || source === "grammar" || source === "extra" || (source === "conv" && !convFill);
  const paletteOn = (source === "grammar" && dir === "read" && palette) || (source === "conv" && convFill);
  const opts: PoolOpts = { source, dir, mode, scope, category, vocab, conversations, convCat, convFill, paletteOn, patForm };
  const pool = makePool(opts);
  const minPool = paletteOn ? 1 : 4;
  const ready = pool.length >= minPool;
  const record = bestPct(runs);
  const topStreak = bestStreak(runs);
  const src = SOURCES.find(s => s.id === source)!;

  const label = () => {
    const d = DIRS.find(x => x.id === dir)!.short;
    if (source === "kana") return `${MODES.find(m => m.id === mode)!.jp}${scope === "all" ? " +拡張" : ""} · ${d}`;
    if (source === "vocab") return `語${category === "all" ? "" : ` · ${CATS.find(c => c.id === category)!.label}`} · ${d}`;
    if (source === "grammar") return `文法 · ${d}${paletteOn ? " · 9 partikel" : ""}`;
    if (source === "extra") return `補助 · ${d}`;
    if (source === "conv") return `会話${convCat === "all" ? "" : ` · ${CONV_CATS.find(c => c.id === convCat)!.label}`} · ${convFill ? "isi partikel" : d}`;
    if (source === "pola") return `型${patForm === "all" ? "" : ` · ${PAT_META.find(m => m.id === patForm)!.kana}`}`;
    return `${src.jp} ${src.label}`;
  };
  const begin = (p: QItem[], forced?: QItem[]) => {
    if (timer.current) clearTimeout(timer.current);
    setTick(seconds); setHint(false);
    setG(build(opts, count, timed, seconds, bestPct(runs), bestStreak(runs), p, label(), forced));
  };
  const start = () => { const p = makePool(opts); if (p.length >= minPool) begin(p); };
  startRef.current = start;
  const advance = () => {
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
    const cur = gRef.current;
    if (!cur || cur.phase !== "play" || cur.qs[cur.qi].picked === -1) return;
    if (cur.qi === cur.qs.length - 1) {
      addRun({ at: Date.now(), pct: Math.round(cur.correct / cur.qs.length * 100), correct: cur.correct, total: cur.qs.length, mode: cur.label, streak: cur.best });
      setG({ ...cur, phase: "done" });
    } else { setHint(false); setG({ ...cur, qi: cur.qi + 1 }); }
  };
  advanceRef.current = advance;
  const answer = (i: number) => {
    const cur = gRef.current;
    if (!cur || cur.phase !== "play") return;
    const q0 = cur.qs[cur.qi];
    if (q0.picked !== -1 || i < 0 || i >= q0.opts.length) return;
    const ok = i === q0.correct;
    blip(ok);
    setG({
      ...cur,
      qs: cur.qs.map((x, xi) => xi === cur.qi ? { ...x, picked: i } : x),
      streak: ok ? cur.streak + 1 : 0,
      best: Math.max(cur.best, ok ? cur.streak + 1 : 0),
      correct: cur.correct + (ok ? 1 : 0),
      wrong: ok ? cur.wrong : [...cur.wrong, { item: q0.item, picked: q0.opts[i] }]
    });
    timer.current = setTimeout(() => advanceRef.current(), 1000);
  };
  answerRef.current = answer;
  const drill = () => {
    const cur = gRef.current;
    if (!cur) return;
    const items = [...new Map(cur.wrong.map(w => [w.item.id, w.item])).values()];
    if (items.length) begin(cur.pool, items);
  };

  useEffect(() => {
    const cur = gRef.current;
    if (!cur || cur.phase !== "play" || !cur.timed || cur.qs[cur.qi].picked !== -1) return;
    const span = cur.seconds;
    setTick(span);
    const started = Date.now();
    const iv = setInterval(() => {
      const left = span - (Date.now() - started) / 1000;
      setTick(Math.max(0, left));
      if (left <= 0) {
        clearInterval(iv);
        const c = gRef.current;
        if (!c || c.phase !== "play" || c.qs[c.qi].picked !== -1) return;
        const it = c.qs[c.qi].item;
        blip(false);
        setG({
          ...c,
          qs: c.qs.map((x, xi) => xi === c.qi ? { ...x, picked: -2 } : x),
          streak: 0, wrong: [...c.wrong, { item: it, picked: "⏱ waktu habis" }]
        });
        timer.current = setTimeout(() => advanceRef.current(), 1100);
      }
    }, 100);
    return () => clearInterval(iv);
  }, [g]);

  useEffect(() => {
    const cur = gRef.current;
    if (!cur || cur.phase !== "play") return;
    const it = cur.qs[cur.qi].item;
    if (it.audioOnly && cur.qs[cur.qi].picked === -1 && useStore.getState().prefs.quizAutoAudio) speak(it.jp);
  }, [g?.qi, g?.phase]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || useUI.getState().palette || useUI.getState().kanaCtx) return;
      const cur = gRef.current;
      if (!cur) return;
      if (cur.phase === "play") {
        const max = cur.palette ? 9 : 4;
        const n = Number(e.key);
        if (n >= 1 && n <= max) { e.preventDefault(); answerRef.current(n - 1); }
        else if (e.key === "Enter") advanceRef.current();
        else if (e.key.toLowerCase() === "r") speak(cur.qs[cur.qi].item.jp);
        else if (e.key.toLowerCase() === "h" && cur.qs[cur.qi].item.hint) setHint(v => !v);
      } else if (e.key === "Enter") startRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const q = g?.phase === "play" ? g.qs[g.qi] : null;
  const pct = g ? Math.round(g.correct / g.qs.length * 100) : 0;
  const [gl, gm, gc] = grade(pct);
  const ratio = g ? tick / g.seconds : 1;
  const wrongUnique = g ? new Set(g.wrong.map(w => w.item.id)).size : 0;
  const prompt = !q ? "" : g?.palette ? "Partikel mana yang tepat?"
    : q.item.audioOnly ? "Dengar, lalu pilih yang cocok"
    : q.item.kind === "num" ? "Bacaannya apa?"
    : q.item.kind === "conj" ? "Bentuk yang tepat?"
    : q.item.kind === "reg" ? "Bentuk atau tingkat yang tepat?"
    : q.item.kind === "end" ? "Akhiran mana yang tepat?"
    : q.item.kind === "pola" ? "Ekor pola mana yang tepat?"
    : q.item.kind === "adj" ? "Bentuk kata sifat yang tepat?"
    : q.item.kind === "demo" ? "Kata tunjuk mana yang tepat?"
    : q.item.kind === "pot" ? "Bentuk bisa atau perintah yang tepat?"
    : q.item.kind === "cond" ? "Kondisional mana yang tepat?"
    : q.item.kind === "juju" ? "Kata kerja 授受 mana yang tepat?"
    : q.item.kind === "comp" ? "Pola perbandingan mana yang tepat?"
    : q.item.kind === "conn" ? "Penyambung mana yang tepat?"
    : q.item.kind === "nom" ? "Pembungkus mana yang tepat?"
    : q.item.kind === "kanji" ? "Bacaan kata ini?"
    : dir === "write" ? "Pilih yang cocok" : "Apa bacanya atau artinya?";
  const hasHints = source !== "kana" && source !== "vocab" && !(source === "conv" && !convFill);

  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">練</span> Latihan · 練習</p>
        <h1>Latihan — ukur yang lu tahu, bukan yang lu rasa</h1>
        <p className="lead">Dua puluh sumber soal: kana, kosakata, partikel inti dan pelengkap, pola bentuk, perbandingan, penyambung kalimat, nominalisasi の・こと, kata sifat, kata tunjuk, potensial, kondisional, 授受, percakapan, angka dan waktu, konjugasi, kanji, sopan dan santai, partikel akhir, dan uji kelulusan campuran. Nilai awalnya mengikuti Pengaturan, dan tetap bisa lu ubah di sini. Keyboard: <kbd>1</kbd>–<kbd>9</kbd> menjawab, <kbd>H</kbd> petunjuk, <kbd>R</kbd> ulang audio.</p>
        <div className="head-row">
          <span className="chip gold static">Rekor <b>{record}%</b></span>
          <span className="chip static">Dimainkan <b>{runs.length}×</b></span>
          <span className="chip static">Streak terbaik <b>🔥 {topStreak}</b></span>
          <span className="chip green static">Target Fase 1: stabil 90%+</span>
        </div>
      </Reveal>

      {!g && (
        <Reveal delay={100}>
          <div className="card" style={{ maxWidth: 820, margin: "0 auto" }}>
            <p className="setup-label">Sumber soal</p>
            <div className="src-grid">
              {SOURCES.map(s => (
                <button key={s.id} className={`src-card ${source === s.id ? "on" : ""}`} onClick={() => setSource(s.id)}
                  style={source === s.id ? { borderColor: s.color, background: `color-mix(in srgb, ${s.color} 12%, var(--ink2))` } : undefined}>
                  <span className="src-jp jp" style={{ color: s.color }}>{s.jp}</span>
                  <b>{s.label}</b>
                  <small>{s.desc}</small>
                </button>
              ))}
            </div>

            {usesDir && (
              <>
                <p className="setup-label">Mode soal</p>
                <div className="dir-grid">
                  {DIRS.map(d => (
                    <button key={d.id} className={`dir-card ${dir === d.id ? "on" : ""}`} onClick={() => setDir(d.id)}>
                      <span className="di jp">{d.icon}</span><b>{d.label}</b>
                      <small>{d.id === "read" ? "Lihat, lalu pilih jawabannya" : d.id === "write" ? "Diberi arti, pilih Jepangnya" : "Audio diputar otomatis"}</small>
                    </button>
                  ))}
                </div>
              </>
            )}

            {source === "kana" && (
              <>
                <p className="setup-label">Aksara</p>
                <div className="seg">
                  {MODES.map(m => <button key={m.id} className={mode === m.id ? "on" : ""} onClick={() => setMode(m.id)}>{m.jp} {m.label}</button>)}
                </div>
                <p className="setup-label">Cakupan</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={scope === "base" ? "chip on" : "chip"} onClick={() => setScope("base")}>Dasar 92</button>
                  <button className={scope === "all" ? "chip on" : "chip"} onClick={() => setScope("all")}>+ Dakuten &amp; Yōon (208)</button>
                </div>
              </>
            )}
            {source === "vocab" && (
              <>
                <p className="setup-label">Kategori</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={category === "all" ? "chip on" : "chip"} onClick={() => setCategory("all")}>Semua</button>
                  {CATS.map(c => <button key={c.id} className={category === c.id ? "chip on" : "chip"} onClick={() => setCategory(c.id)}>{c.jp} {c.label}</button>)}
                </div>
              </>
            )}
            {source === "grammar" && (
              <>
                <p className="setup-label">Jumlah pilihan jawab</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={palette ? "chip on" : "chip"} onClick={() => setPalette(true)} disabled={dir !== "read"}>9 partikel — lebih menantang</button>
                  <button className={!palette ? "chip on" : "chip"} onClick={() => setPalette(false)}>4 pilihan — biasa</button>
                </div>
                <p className="vocab-count" style={{ marginTop: 8 }}>{dir !== "read" ? "Mode 9 pilihan hanya aktif di mode Baca." : "Sembilan partikel ditampilkan sekaligus, jadi lu harus benar-benar paham bedanya."}</p>
              </>
            )}
            {source === "pola" && (
              <>
                <p className="setup-label">Bentuk yang diuji</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={patForm === "all" ? "chip on" : "chip"} onClick={() => setPatForm("all")}>Semua bentuk</button>
                  {PAT_META.map(m => (
                    <button key={m.id} className={patForm === m.id ? "chip on" : "chip"} onClick={() => setPatForm(m.id)}>
                      <span className="jp">{m.kana}</span> {m.label.replace("Pola Bentuk ", "")}
                    </button>
                  ))}
                </div>
                <p className="vocab-count" style={{ marginTop: 8 }}>
                  Soalnya berupa kalimat bolong. Lu pilih ekor pola yang tepat, bukan cuma bentuk kata kerjanya.
                  {patForm !== "all" && <> · <Link href={`/materi?sub=${PAT_META.find(m => m.id === patForm)!.sub}`} style={{ color: "var(--blue)", fontWeight: 700 }}>baca polanya →</Link></>}
                </p>
              </>
            )}
            {source === "conv" && (
              <>
                <p className="setup-label">Situasi</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={convCat === "all" ? "chip on" : "chip"} onClick={() => setConvCat("all")}>Semua</button>
                  {CONV_CATS.map(c => <button key={c.id} className={convCat === c.id ? "chip on" : "chip"} onClick={() => setConvCat(c.id)}>{c.jp} {c.label}</button>)}
                </div>
                <p className="setup-label">Bentuk soal</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={!convFill ? "chip on" : "chip"} onClick={() => setConvFill(false)}>Pilih arti atau kalimat</button>
                  <button className={convFill ? "chip on" : "chip"} onClick={() => setConvFill(true)}>Isi partikel · 9 pilihan</button>
                </div>
              </>
            )}
            {src.href && source !== "pola" && <p className="vocab-count" style={{ marginTop: 14 }}>{pool.length} soal tersedia · <Link href={src.href} style={{ color: "var(--blue)", fontWeight: 700 }}>baca materinya dulu →</Link></p>}
            {source === "pola" && <p className="vocab-count" style={{ marginTop: 8 }}>{pool.length} soal tersedia dari bentuk yang dipilih.</p>}

            <p className="setup-label">Jumlah soal</p>
            <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
              {COUNTS.map(c => <button key={c} className={count === c ? "chip on" : "chip"} onClick={() => setCount(c)}>{c} soal</button>)}
            </div>
            <p className="setup-label">Tekanan waktu</p>
            <label className="ctl-row" style={{ cursor: "pointer" }}>
              <span style={{ flex: 1 }}>{timed ? `${seconds} detik per soal. Waktu habis dihitung salah.` : "Tanpa timer. Santai dulu, kecepatan menyusul."}</span>
              <button className={timed ? "sw on" : "sw"} role="switch" aria-checked={timed} aria-label="Mode tekanan waktu" onClick={() => setTimed(!timed)} />
            </label>
            <p className="vocab-count" style={{ marginTop: 8 }}>Bawaan dari Pengaturan: {prefs.quizCount} soal · {prefs.quizTimed ? `${prefs.quizSeconds}s` : "tanpa timer"} · {prefs.quizPalette ? "9 partikel" : "4 pilihan"} · audio otomatis {prefs.quizAutoAudio ? "nyala" : "mati"}.</p>
            {!ready && <p className="vocab-warn">⚠ Perlu minimal {minPool} soal yang cocok. Longgarkan filter, atau tambahkan dulu materi di Kamus dan Percakapan.</p>}
            <div className="cta-row" style={{ justifyContent: "center", marginTop: 22 }}>
              <button className="btn btn-primary" onClick={start} disabled={!ready}>Mulai latihan →</button>
            </div>
            <p className="hints"><kbd>1</kbd>–{paletteOn ? <kbd>9</kbd> : <kbd>4</kbd>} menjawab · <kbd>Enter</kbd> lanjut · <kbd>R</kbd> ulang audio{hasHints ? <> · <kbd>H</kbd> petunjuk</> : null}</p>
          </div>
        </Reveal>
      )}

      {g && g.phase === "play" && q && (
        <div className="card" style={{ maxWidth: 680, margin: "0 auto" }}>
          <div className="hud">
            <span>Soal <b>{g.qi + 1}/{g.count}</b></span>
            <span>✓ Benar <b>{g.correct}</b></span>
            <span>🔥 Streak <b>{g.streak}</b></span>
            <span className="chip static" style={{ fontSize: 11 }}>{g.label}</span>
            {g.timed && <span className="chip gold static" style={{ fontSize: 11 }}>⏱ {Math.ceil(tick)}s</span>}
          </div>
          <span className="track" style={{ marginBottom: 10 }}>
            <span className="fill" style={{ width: `${(g.qi + (q.picked !== -1 ? 1 : 0)) / g.count * 100}%`, background: "linear-gradient(90deg,var(--blue),var(--teal))" }} />
          </span>
          {g.timed && q.picked === -1 && (
            <div className="tbar"><span className="fill" style={{ width: `${ratio * 100}%`, background: ratio > 0.5 ? "var(--green)" : ratio > 0.25 ? "var(--gold)" : "var(--red)" }} /></div>
          )}
          <div className="quiz-q">
            <p className="mini-label" style={{ marginTop: 10 }}>{prompt}</p>
            {q.item.audioOnly ? (
              <div className="listen-wrap">
                <button className="btn-replay" onClick={() => speak(q.item.jp)} aria-label="Putar ulang audio">🔊</button>
                <span className="muted" style={{ fontSize: 12 }}>klik atau tekan <kbd>R</kbd> untuk mendengar lagi</span>
              </div>
            ) : <span className={q.item.promptClass} key={q.item.id}>{q.item.prompt}</span>}
            {hint && q.picked === -1 && q.item.hint && <p className="ghint">💡 {q.item.hint}</p>}
          </div>
          {g.palette ? (
            <div className="gpal">
              {q.opts.map((o, oi) => {
                const cls = q.picked === -1 ? "" : oi === q.correct ? "ok" : oi === q.picked ? "bad" : "dim";
                const p = PARTICLES[oi];
                return (
                  <button key={o} className={`gp-btn ${cls}`} disabled={q.picked !== -1} onClick={() => answer(oi)} title={p ? `${p.name} — ${p.role}` : o}>
                    <kbd>{oi + 1}</kbd>
                    <span className="jp gp-jp" style={{ color: q.picked === -1 && p ? p.color : undefined }}>{o}</span>
                    <small>{p?.romaji}</small>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="opts">
              {q.opts.map((o, oi) => {
                const cls = q.picked === -1 ? "" : oi === q.correct ? "ok" : oi === q.picked ? "bad" : "dim";
                return (
                  <button key={oi} className={`opt ${cls}`} disabled={q.picked !== -1} onClick={() => answer(oi)}>
                    <kbd>{oi + 1}</kbd>
                    {q.item.render === "kana" ? <span className="opt-kana">{o}</span>
                      : q.item.render === "jp" ? <span className="opt-jp">{o}</span>
                      : q.item.render === "sent" ? <span className="opt-sent jp">{o}</span> : o}
                  </button>
                );
              })}
            </div>
          )}
          <p className={`feedback ${q.picked === -1 ? "" : q.picked === q.correct ? "good" : "nope"}`}>
            {q.picked === -1 ? "\u00A0" : q.picked === q.correct ? `✓ Benar. ${q.feedback}` : q.picked === -2 ? `⏱ Waktu habis — ${q.feedback}` : `✗ Belum tepat — ${q.feedback}`}
          </p>
          <div className="cta-row" style={{ justifyContent: "center" }}>
            {q.picked === -1 ? <>
              {q.item.hint && <button className="btn btn-sm" onClick={() => setHint(v => !v)}>💡 Petunjuk (H)</button>}
              <button className="btn btn-sm" onClick={() => speak(q.item.jp)}>🔊 Dengar</button>
            </> : <>
              <button className="btn btn-sm btn-primary" onClick={advance}>Lanjut → (Enter)</button>
              <button className="btn btn-sm" onClick={() => speak(q.item.jp)}>🔊 Dengar</button>
            </>}
          </div>
        </div>
      )}

      {g && g.phase === "done" && (
        <Reveal>
          <div className="card" style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 26, flexWrap: "wrap" }}>
              <span className="grade" style={{ color: gc }}>{gl}</span>
              <Ring pct={pct} size={110} stroke={10} color={gc} />
            </div>
            <h2 style={{ marginTop: 12 }}>{gm}</h2>
            <div className="head-row" style={{ justifyContent: "center" }}>
              {pct > g.prevBest && <span className="chip gold static">🏅 Rekor baru</span>}
              {g.best > g.prevStreak && g.best > 0 && <span className="chip green static">🔥 Streak baru: {g.best}</span>}
              <span className="chip static">{g.label}</span>
            </div>
            <div className="grid g3" style={{ marginTop: 16 }}>
              <div className="card stat"><b>{g.correct}/{g.qs.length}</b><span>benar</span></div>
              <div className="card stat"><b>{g.qs.length - g.correct}</b><span>salah atau waktu habis</span></div>
              <div className="card stat"><b>🔥 {g.best}</b><span>streak terbaik</span></div>
            </div>
            {g.wrong.length > 0 && (
              <div style={{ textAlign: "left", marginTop: 18 }}>
                <p className="mini-label">Soal yang perlu diulang — klik untuk mendengar</p>
                {g.wrong.map((w, i) => (
                  <button key={i} className="review-item" style={{ width: "100%" }} onClick={() => speak(w.item.jp)}>
                    <b className={w.item.render === "text" ? "" : "jp"}>{w.item.answer}</b>
                    <span>{w.item.prompt || w.item.jp} · <b style={{ color: "var(--green)", fontSize: 14 }}>{w.item.arti}</b> · lu menjawab <b style={{ color: "var(--red)", fontSize: 14 }}>{w.picked}</b></span>
                    <span style={{ marginLeft: "auto" }}>🔊</span>
                  </button>
                ))}
              </div>
            )}
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <button className="btn btn-primary" onClick={start}>↻ Main lagi (Enter)</button>
              {wrongUnique > 0 && <button className="btn" onClick={drill}>🎯 Drill yang salah ({wrongUnique})</button>}
              <button className="btn" onClick={() => setG(null)}>⚙ Ubah pengaturan sesi</button>
            </div>
          </div>
        </Reveal>
      )}
    </>
  );
}