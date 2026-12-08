"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HIRA, KATA, ALL_KANA, shuffle } from "@/lib/kana";
import { DRILLS, PARTICLES, PARTICLE_MAP, drillAnswer, drillBlank, segJoin } from "@/lib/grammar";
import { CONV_CATS, convBlank, type Conversation, type ConvCat } from "@/lib/conversation";
import { useStore, useUI } from "@/lib/store";
import { bestPct, bestStreak } from "@/lib/stats";
import { speak, blip } from "@/lib/audio";
import { CATS, type Vocab, type VocabCat } from "@/lib/vocab";
import { Reveal, Ring } from "@/components/ui";

type Source = "kana" | "vocab" | "grammar" | "conv";
type Mode = "h" | "k" | "mix";
type Scope = "base" | "all";
type Dir = "read" | "write" | "listen";
const QTIME = 8;
const COUNTS = [10, 15, 20];
const MODES: { id: Mode; label: string; jp: string }[] = [
  { id: "h", label: "Hiragana", jp: "ひらがな" }, { id: "k", label: "Katakana", jp: "カタカナ" }, { id: "mix", label: "Campur", jp: "混合" }
];
const DIRS: { id: Dir; icon: string; label: string; short: string; desc: Record<Source, string> }[] = [
  { id: "read", icon: "読", label: "Baca", short: "Baca", desc: { kana: "Kana muncul, lu pilih bacaannya", vocab: "Kata muncul, lu pilih artinya", grammar: "Kalimat bolong, lu pilih partikelnya", conv: "Kalimat muncul, lu pilih artinya" } },
  { id: "write", icon: "書", label: "Tulis", short: "Tulis", desc: { kana: "Romaji muncul, lu pilih kananya", vocab: "Arti muncul, lu pilih kata Jepangnya", grammar: "Kalimat muncul, lu pilih artinya", conv: "Arti muncul, lu pilih kalimat Jepangnya" } },
  { id: "listen", icon: "聞", label: "Dengar", short: "Dengar", desc: { kana: "Audio diputar, lu pilih kananya", vocab: "Audio diputar, lu pilih artinya", grammar: "Audio kalimat, lu pilih artinya", conv: "Audio kalimat, lu pilih artinya" } }
];
interface QItem { id: string; jp: string; romaji: string; arti: string; kind: Source; blank?: string; answer?: string; hint?: string }
interface Q {
  item: QItem; display: string; dispClass: string; isAudio: boolean;
  opts: string[]; optRender: "kana" | "jp" | "sent" | "text"; correct: number; picked: number; feedback: string;
}
interface Game {
  qs: Q[]; qi: number; streak: number; best: number; correct: number;
  wrong: { item: QItem; truth: string; picked: string }[]; phase: "play" | "done";
  prevBest: number; prevStreak: number; label: string; dir: Dir; timed: boolean; count: number;
  source: Source; pool: QItem[]; palette: boolean;
}
interface PoolOpts {
  source: Source; mode: Mode; scope: Scope; category: "all" | VocabCat; vocab: Vocab[];
  conversations: Conversation[]; convCat: "all" | ConvCat; convFill: boolean;
}
function convPool(o: PoolOpts): QItem[] {
  const base = o.convCat === "all" ? o.conversations : o.conversations.filter(c => c.cat === o.convCat);
  if (!o.convFill) return base.map(c => ({ id: c.id, jp: c.jp, romaji: c.romaji, arti: c.arti, kind: "conv" as Source }));
  const out: QItem[] = [];
  for (const c of base) {
    const p = PARTICLE_MAP[c.pid];
    if (!p) continue;
    const blank = convBlank(c.jp, p.jp);
    if (!blank) continue;
    out.push({ id: c.id, jp: c.jp, romaji: c.romaji, arti: c.arti, kind: "conv", blank, answer: p.jp, hint: `${p.name} — ${p.role}` });
  }
  return out;
}
function makePool(o: PoolOpts): QItem[] {
  if (o.source === "kana") {
    const base = o.scope === "base"
      ? (o.mode === "h" ? HIRA : o.mode === "k" ? KATA : [...HIRA, ...KATA])
      : ALL_KANA.filter(k => o.mode === "mix" || k.script === o.mode);
    return base.map(k => ({ id: k.id, jp: k.jp, romaji: k.romaji, arti: k.romaji, kind: "kana" as Source }));
  }
  if (o.source === "grammar") {
    return DRILLS.map(d => ({
      id: d.id, jp: segJoin(d.seg), romaji: d.romaji, arti: d.arti, kind: "grammar" as Source,
      blank: drillBlank(d), answer: drillAnswer(d), hint: d.hint
    }));
  }
  if (o.source === "conv") return convPool(o);
  const filtered = o.category === "all" ? o.vocab : o.vocab.filter(v => v.cat === o.category);
  return filtered.map(v => ({ id: v.id, jp: v.jp, romaji: v.romaji, arti: v.arti, kind: "vocab" as Source }));
}
function optField(item: QItem, dir: Dir): string {
  if (item.kind === "grammar") return dir === "read" ? item.answer! : item.arti;
  if (item.kind === "conv") return item.blank ? item.answer! : dir === "write" ? item.jp : item.arti;
  if (dir === "read") return item.kind === "kana" ? item.romaji : item.arti;
  if (dir === "write") return item.jp;
  return item.kind === "kana" ? item.jp : item.arti;
}
function buildOpts(item: QItem, pool: QItem[], dir: Dir, palette: boolean): { opts: string[]; correct: number } {
  const correctVal = optField(item, dir);
  if (palette) {
    const opts = PARTICLES.map(p => p.jp);
    return { opts, correct: opts.indexOf(correctVal) };
  }
  const dis: string[] = [];
  if (item.kind === "grammar" && dir === "read") {
    for (const p of shuffle(PARTICLES)) {
      if (p.jp !== correctVal && !dis.includes(p.jp)) dis.push(p.jp);
      if (dis.length === 3) break;
    }
  } else {
    for (const o of shuffle(pool.filter(x => x.id !== item.id))) {
      const v = optField(o, dir);
      if (v !== correctVal && !dis.includes(v)) dis.push(v);
      if (dis.length === 3) break;
    }
  }
  const opts = shuffle([correctVal, ...dis]);
  return { opts, correct: opts.indexOf(correctVal) };
}
const particleName = (jp?: string) => (jp ? PARTICLES.find(p => p.jp === jp)?.name ?? "" : "");
function build(source: Source, dir: Dir, count: number, timed: boolean, paletteOn: boolean, prevBest: number, prevStreak: number, pool: QItem[], label: string, forced?: QItem[]): Game {
  const usePalette = paletteOn;
  const picks = shuffle(forced ?? pool).slice(0, forced ? Math.min(count, forced.length) : count);
  const qs: Q[] = picks.map(item => {
    const { opts, correct } = buildOpts(item, pool, dir, usePalette);
    let display = "", dispClass = "qj", isAudio = false;
    if (item.blank) { display = item.blank; dispClass = "qj qj-sent"; }
    else if (dir === "listen") isAudio = true;
    else if (item.kind === "grammar" || item.kind === "conv") {
      display = dir === "write" ? item.arti : item.jp;
      dispClass = dir === "write" ? "qj qj-arti" : "qj qj-sent";
    } else if (dir === "read") {
      display = item.jp; dispClass = item.kind === "vocab" ? "qj qj-word" : "qj";
    } else {
      display = item.kind === "kana" ? item.romaji : item.arti;
      dispClass = item.kind === "kana" ? "qj" : "qj qj-arti";
    }
    const optRender: Q["optRender"] = usePalette ? "jp"
      : dir === "write" && item.kind !== "grammar" && item.kind !== "conv" ? (item.kind === "kana" ? "kana" : "jp")
      : dir === "write" && item.kind === "conv" ? "sent"
      : dir === "listen" && item.kind === "kana" ? "kana"
      : item.kind === "grammar" && dir === "read" ? "jp" : "text";
    const feedback = item.kind === "grammar" || item.blank
      ? `${item.answer} (${particleName(item.answer)}) — ${item.arti}`
      : item.kind === "vocab" || item.kind === "conv" ? `${item.jp} = ${item.arti}` : `${item.jp} = ${item.romaji}`;
    return { item, display, dispClass, isAudio, opts, optRender, correct, picked: -1, feedback };
  });
  return {
    qs, qi: 0, streak: 0, best: 0, correct: 0, wrong: [], phase: "play",
    prevBest, prevStreak, label: forced ? `${label} · drill` : label,
    dir, timed, count: qs.length, source, pool, palette: usePalette
  };
}
const grade = (p: number): [string, string, string] =>
  p >= 95 ? ["S", "Sempurna. 完璧！", "var(--green)"]
    : p >= 90 ? ["A", "Stabil. Fase 1 sudah aman.", "var(--green)"]
    : p >= 75 ? ["B", "Bagus. Tinggal yang salah.", "var(--gold)"]
    : p >= 60 ? ["C", "Cukup. Ulang sekali lagi.", "var(--gold)"]
    : ["D", "Baca dulu materinya, pelan-pelan.", "var(--red)"];
const truthOf = (it: QItem) =>
  it.kind === "grammar" || it.blank ? `${it.answer} (${particleName(it.answer)}) — ${it.arti}`
    : it.kind === "vocab" || it.kind === "conv" ? it.arti : it.romaji;

export default function Latihan() {
  const runs = useStore(s => s.runs);
  const addRun = useStore(s => s.addRun);
  const vocab = useStore(s => s.vocab);
  const conversations = useStore(s => s.conversations);
  const [source, setSource] = useState<Source>("kana");
  const [mode, setMode] = useState<Mode>("mix");
  const [scope, setScope] = useState<Scope>("base");
  const [category, setCategory] = useState<"all" | VocabCat>("all");
  const [convCat, setConvCat] = useState<"all" | ConvCat>("all");
  const [convFill, setConvFill] = useState(false);
  const [dir, setDir] = useState<Dir>("read");
  const [count, setCount] = useState(10);
  const [timed, setTimed] = useState(false);
  const [palette, setPalette] = useState(true);
  const [g, setG] = useState<Game | null>(null);
  const [tick, setTick] = useState(QTIME);
  const [hint, setHint] = useState(false);
  const gRef = useRef<Game | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advanceRef = useRef<() => void>(() => {});
  const answerRef = useRef<(i: number) => void>(() => {});
  const startRef = useRef<() => void>(() => {});
  useEffect(() => { gRef.current = g; }, [g]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const opts: PoolOpts = { source, mode, scope, category, vocab, conversations, convCat, convFill };
  const poolCount = makePool(opts).length;
  const paletteOn = (source === "grammar" && dir === "read" && palette) || (source === "conv" && convFill);
  const minPool = paletteOn ? 1 : 4;
  const ready = poolCount >= minPool;
  const record = bestPct(runs);
  const topStreak = bestStreak(runs);

  const computeLabel = () => {
    const d = DIRS.find(x => x.id === dir)!.short;
    if (source === "grammar") return `文法 · ${d}${paletteOn ? " · 9 partikel" : ""}`;
    if (source === "conv") {
      const cat = convCat === "all" ? "" : ` · ${CONV_CATS.find(c => c.id === convCat)!.label}`;
      return `会話${cat} · ${convFill ? "isi partikel" : d}`;
    }
    if (source === "kana") return `${MODES.find(m => m.id === mode)!.jp}${scope === "all" ? " +拡張" : ""} · ${d}`;
    const cat = category === "all" ? "" : ` · ${CATS.find(c => c.id === category)!.label}`;
    return `Kosakata${cat} · ${d}`;
  };
  const beginGame = (pool: QItem[], forced?: QItem[]) => {
    if (timer.current) clearTimeout(timer.current);
    setTick(QTIME); setHint(false);
    setG(build(source, dir, count, timed, paletteOn, bestPct(runs), bestStreak(runs), pool, computeLabel(), forced));
  };
  const start = () => {
    const pool = makePool(opts);
    if (pool.length < minPool) return;
    beginGame(pool);
  };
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
      wrong: ok ? cur.wrong : [...cur.wrong, { item: q0.item, truth: truthOf(q0.item), picked: q0.opts[i] }]
    });
    timer.current = setTimeout(() => advanceRef.current(), 1000);
  };
  answerRef.current = answer;
  const drill = () => {
    const cur = gRef.current;
    if (!cur) return;
    const items = [...new Map(cur.wrong.map(w => [w.item.id, w.item])).values()];
    if (items.length) beginGame(cur.pool, items);
  };

  useEffect(() => {
    const cur = gRef.current;
    if (!cur || cur.phase !== "play" || !cur.timed || cur.qs[cur.qi].picked !== -1) return;
    setTick(QTIME);
    const started = Date.now();
    const iv = setInterval(() => {
      const left = QTIME - (Date.now() - started) / 1000;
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
          streak: 0,
          wrong: [...c.wrong, { item: it, truth: truthOf(it), picked: "⏱ waktu habis" }]
        });
        timer.current = setTimeout(() => advanceRef.current(), 1100);
      }
    }, 100);
    return () => clearInterval(iv);
  }, [g]);

  useEffect(() => {
    const cur = gRef.current;
    if (cur && cur.phase === "play" && cur.dir === "listen" && !cur.palette && cur.qs[cur.qi].picked === -1) speak(cur.qs[cur.qi].item.jp);
  }, [g?.qi, g?.phase, g?.dir]);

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
  const ratio = tick / QTIME;
  const wrongUnique = g ? new Set(g.wrong.map(w => w.item.id)).size : 0;
  const prompt = !g ? "" : g.palette ? "Partikel mana yang tepat?"
    : g.source === "grammar" || g.source === "conv"
      ? (g.dir === "write" ? (g.source === "conv" ? "Kalimat Jepangnya yang mana?" : "Apa arti kalimat ini?") : g.dir === "listen" ? "Dengar, lalu pilih artinya" : "Apa arti kalimat ini?")
      : g.dir === "read" ? (g.source === "kana" ? "Bacanya apa?" : "Artinya apa?")
      : g.dir === "write" ? (g.source === "kana" ? "Kananya yang mana?" : "Kata Jepangnya yang mana?")
      : (g.source === "kana" ? "Dengar, lalu pilih kananya" : "Dengar, lalu pilih artinya");

  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">練</span> Latihan · 練習</p>
        <h1>Latihan — ukur yang lu tahu, bukan yang lu rasa</h1>
        <p className="lead">Semua ujian ada di sini: <b>kana, kosakata, tata bahasa, dan kalimat percakapan</b>. Tiga mode soal, timer opsional, dan drill khusus soal yang salah. Untuk partikel ada mode <b>sembilan pilihan</b> supaya lu benar-benar harus memahami bedanya. Keyboard: <kbd>1</kbd>–<kbd>9</kbd> menjawab, <kbd>H</kbd> petunjuk, <kbd>R</kbd> ulang audio.</p>
        <div className="head-row">
          <span className="chip gold static">Rekor <b>{record}%</b></span>
          <span className="chip static">Dimainkan <b>{runs.length}×</b></span>
          <span className="chip static">Streak terbaik <b>🔥 {topStreak}</b></span>
          <span className="chip green static">Target Fase 1: stabil 90%+</span>
        </div>
      </Reveal>

      {!g && (
        <Reveal delay={100}>
          <div className="card" style={{ maxWidth: 720, margin: "0 auto" }}>
            <p className="setup-label">Sumber soal</p>
            <div className="seg">
              <button className={source === "kana" ? "on" : ""} onClick={() => setSource("kana")}>仮名 Kana</button>
              <button className={source === "vocab" ? "on" : ""} onClick={() => setSource("vocab")}>語 Kosakata</button>
              <button className={source === "grammar" ? "on" : ""} onClick={() => setSource("grammar")}>文 Tata Bahasa</button>
              <button className={source === "conv" ? "on" : ""} onClick={() => setSource("conv")}>会話 Percakapan</button>
            </div>

            {!(source === "conv" && convFill) && (
              <>
                <p className="setup-label">Mode soal</p>
                <div className="dir-grid">
                  {DIRS.map(d => (
                    <button key={d.id} className={`dir-card ${dir === d.id ? "on" : ""}`} onClick={() => setDir(d.id)}>
                      <span className="di jp">{d.icon}</span>
                      <b>{d.label}</b>
                      <small>{d.desc[source]}</small>
                    </button>
                  ))}
                </div>
              </>
            )}

            {source === "kana" && (
              <>
                <p className="setup-label">Aksara</p>
                <div className="seg">
                  {MODES.map(m => (
                    <button key={m.id} className={mode === m.id ? "on" : ""} onClick={() => setMode(m.id)}>{m.jp} {m.label}</button>
                  ))}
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
                  {CATS.map(c => (
                    <button key={c.id} className={category === c.id ? "chip on" : "chip"} onClick={() => setCategory(c.id)}>{c.jp} {c.label}</button>
                  ))}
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
                <p className="vocab-count" style={{ marginTop: 8 }}>
                  {DRILLS.length} kalimat · 9 partikel inti{dir !== "read" ? " · mode 9 pilihan hanya aktif di mode Baca" : ""} · <Link href="/materi?sub=2.1" style={{ color: "var(--blue)", fontWeight: 700 }}>baca teorinya dulu →</Link>
                </p>
              </>
            )}
            {source === "conv" && (
              <>
                <p className="setup-label">Situasi</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={convCat === "all" ? "chip on" : "chip"} onClick={() => setConvCat("all")}>Semua</button>
                  {CONV_CATS.map(c => (
                    <button key={c.id} className={convCat === c.id ? "chip on" : "chip"} onClick={() => setConvCat(c.id)}>{c.jp} {c.label}</button>
                  ))}
                </div>
                <p className="setup-label">Bentuk soal</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={!convFill ? "chip on" : "chip"} onClick={() => setConvFill(false)}>Pilih arti atau kalimat</button>
                  <button className={convFill ? "chip on" : "chip"} onClick={() => setConvFill(true)}>Isi partikel · 9 pilihan</button>
                </div>
                <p className="vocab-count" style={{ marginTop: 8 }}>
                  {poolCount} kalimat siap diuji{convFill ? " — hanya kalimat yang partikelnya muncul sekali, supaya jawabannya tidak ambigu" : ""} · <Link href="/materi?sub=2.11" style={{ color: "var(--blue)", fontWeight: 700 }}>tambah kalimat →</Link>
                </p>
              </>
            )}

            <p className="setup-label">Jumlah soal</p>
            <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
              {COUNTS.map(c => (
                <button key={c} className={count === c ? "chip on" : "chip"} onClick={() => setCount(c)}>{c} soal</button>
              ))}
            </div>
            <p className="setup-label">Tekanan waktu</p>
            <label className="ctl-row" style={{ cursor: "pointer" }}>
              <span style={{ flex: 1 }}>{timed ? `${QTIME} detik per soal. Waktu habis dihitung salah.` : "Tanpa timer. Santai dulu, kecepatan menyusul."}</span>
              <button className={timed ? "sw on" : "sw"} role="switch" aria-checked={timed} aria-label="Mode tekanan waktu" onClick={() => setTimed(!timed)} />
            </label>
            {!ready && <p className="vocab-warn">⚠ Perlu minimal {minPool} kalimat atau kata yang cocok. Longgarkan filter, atau tambahkan dulu di Kamus dan Percakapan.</p>}
            <div className="cta-row" style={{ justifyContent: "center", marginTop: 22 }}>
              <button className="btn btn-primary" onClick={start} disabled={!ready}>Mulai latihan →</button>
            </div>
            <p className="hints"><kbd>1</kbd>–{paletteOn ? <kbd>9</kbd> : <kbd>4</kbd>} menjawab · <kbd>Enter</kbd> lanjut · <kbd>R</kbd> ulang audio{source === "grammar" || (source === "conv" && convFill) ? <> · <kbd>H</kbd> petunjuk</> : null}</p>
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
            <div className="tbar">
              <span className="fill" style={{ width: `${ratio * 100}%`, background: ratio > 0.5 ? "var(--green)" : ratio > 0.25 ? "var(--gold)" : "var(--red)" }} />
            </div>
          )}
          <div className="quiz-q">
            <p className="mini-label" style={{ marginTop: 10 }}>{prompt}</p>
            {q.isAudio ? (
              <div className="listen-wrap">
                <button className="btn-replay" onClick={() => speak(q.item.jp)} aria-label="Putar ulang audio">🔊</button>
                <span className="muted" style={{ fontSize: 12 }}>klik atau tekan <kbd>R</kbd> untuk mendengar lagi</span>
              </div>
            ) : (
              <span className={q.dispClass} key={q.item.id}>{q.display}</span>
            )}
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
                    {q.optRender === "kana" ? <span className="opt-kana">{o}</span>
                      : q.optRender === "jp" ? <span className="opt-jp">{o}</span>
                      : q.optRender === "sent" ? <span className="opt-sent jp">{o}</span>
                      : o}
                  </button>
                );
              })}
            </div>
          )}
          <p className={`feedback ${q.picked === -1 ? "" : q.picked === q.correct ? "good" : "nope"}`}>
            {q.picked === -1 ? "\u00A0"
              : q.picked === q.correct ? `✓ Benar. ${q.feedback}`
              : q.picked === -2 ? `⏱ Waktu habis — ${q.feedback}`
              : `✗ Belum tepat — ${q.feedback}`}
          </p>
          <div className="cta-row" style={{ justifyContent: "center" }}>
            {q.picked === -1
              ? <>
                  {q.item.hint && <button className="btn btn-sm" onClick={() => setHint(v => !v)}>💡 Petunjuk (H)</button>}
                  {(q.item.kind === "grammar" || q.item.kind === "conv") && <button className="btn btn-sm" onClick={() => speak(q.item.jp)}>🔊 Dengar</button>}
                </>
              : <>
                  <button className="btn btn-sm btn-primary" onClick={advance}>Lanjut → (Enter)</button>
                  {(q.item.kind === "grammar" || q.item.kind === "conv") && <button className="btn btn-sm" onClick={() => speak(q.item.jp)}>🔊 Kalimat</button>}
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
                    <b className={w.item.kind === "conv" ? "jp sent" : w.item.kind === "grammar" || w.item.blank ? "jp" : ""}>
                      {w.item.kind === "conv" ? w.item.jp : w.item.blank ? w.item.answer : w.item.jp}
                    </b>
                    <span>seharusnya <b style={{ color: "var(--green)", fontSize: 14 }}>{w.truth}</b> · lu menjawab <b style={{ color: "var(--red)", fontSize: 14 }}>{w.picked}</b></span>
                    <span style={{ marginLeft: "auto" }}>🔊</span>
                  </button>
                ))}
              </div>
            )}
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <button className="btn btn-primary" onClick={start}>↻ Main lagi (Enter)</button>
              {wrongUnique > 0 && <button className="btn" onClick={drill}>🎯 Drill yang salah ({wrongUnique})</button>}
              <button className="btn" onClick={() => setG(null)}>⚙ Ubah pengaturan</button>
            </div>
          </div>
        </Reveal>
      )}
    </>
  );
}