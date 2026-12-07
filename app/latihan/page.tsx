"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HIRA, KATA, ALL_KANA, shuffle } from "@/lib/kana";
import { useStore, useUI } from "@/lib/store";
import { bestPct, bestStreak } from "@/lib/stats";
import { speak, blip } from "@/lib/audio";
import { CATS, type Vocab, type VocabCat } from "@/lib/vocab";
import { Reveal, Ring } from "@/components/ui";

type Source = "kana" | "vocab";
type Mode = "h" | "k" | "mix";
type Scope = "base" | "all";
type Dir = "read" | "write" | "listen";
const QTIME = 8;
const COUNTS = [10, 15, 20];
const MODES: { id: Mode; label: string; jp: string }[] = [
  { id: "h", label: "Hiragana", jp: "ひらがな" }, { id: "k", label: "Katakana", jp: "カタカナ" }, { id: "mix", label: "Campur", jp: "混合" }
];
const DIRS: { id: Dir; icon: string; label: string; short: string; descKana: string; descVocab: string }[] = [
  { id: "read", icon: "読", label: "Baca", short: "Baca", descKana: "Kana muncul → pilih bacaannya", descVocab: "Kata muncul → pilih artinya" },
  { id: "write", icon: "書", label: "Tulis", short: "Tulis", descKana: "Romaji muncul → pilih kananya", descVocab: "Arti muncul → pilih kata Jepangnya" },
  { id: "listen", icon: "聞", label: "Dengar", short: "Dengar", descKana: "Audio diputar → pilih kananya", descVocab: "Audio diputar → pilih artinya" }
];
interface QItem { id: string; jp: string; romaji: string; arti: string; isVocab: boolean }
interface Q {
  item: QItem; display: string; dispClass: string; isAudio: boolean;
  opts: string[]; optRender: "kana" | "jp" | "text"; correct: number; picked: number; feedback: string;
}
interface Game {
  qs: Q[]; qi: number; streak: number; best: number; correct: number;
  wrong: { item: QItem; truth: string; picked: string }[]; phase: "play" | "done";
  prevBest: number; prevStreak: number; label: string; dir: Dir; timed: boolean; count: number;
  source: Source; pool: QItem[];
}
function makePool(source: Source, mode: Mode, scope: Scope, category: "all" | VocabCat, vocab: Vocab[]): QItem[] {
  if (source === "kana") {
    const base = scope === "base"
      ? (mode === "h" ? HIRA : mode === "k" ? KATA : [...HIRA, ...KATA])
      : ALL_KANA.filter(k => mode === "mix" || k.script === mode);
    return base.map(k => ({ id: k.id, jp: k.jp, romaji: k.romaji, arti: k.romaji, isVocab: false }));
  }
  const filtered = category === "all" ? vocab : vocab.filter(v => v.cat === category);
  return filtered.map(v => ({ id: v.id, jp: v.jp, romaji: v.romaji, arti: v.arti, isVocab: true }));
}
function optField(item: QItem, dir: Dir, source: Source): string {
  if (dir === "read") return source === "kana" ? item.romaji : item.arti;
  if (dir === "write") return item.jp;
  return source === "kana" ? item.jp : item.arti;
}
function buildOpts(item: QItem, pool: QItem[], dir: Dir, source: Source): { opts: string[]; correct: number } {
  const correctVal = optField(item, dir, source);
  const dis: string[] = [];
  for (const o of shuffle(pool.filter(x => x.id !== item.id))) {
    const v = optField(o, dir, source);
    if (v !== correctVal && !dis.includes(v)) dis.push(v);
    if (dis.length === 3) break;
  }
  const opts = shuffle([correctVal, ...dis]);
  return { opts, correct: opts.indexOf(correctVal) };
}
function build(source: Source, dir: Dir, count: number, timed: boolean, prevBest: number, prevStreak: number, pool: QItem[], label: string, forced?: QItem[]): Game {
  const picks = shuffle(forced ?? pool).slice(0, forced ? Math.min(count, forced.length) : count);
  const qs: Q[] = picks.map(item => {
    const { opts, correct } = buildOpts(item, pool, dir, source);
    let display = "", dispClass = "qj", isAudio = false;
    if (dir === "listen") isAudio = true;
    else if (dir === "read") { display = item.jp; dispClass = item.isVocab ? "qj qj-word" : "qj"; }
    else { if (source === "kana") { display = item.romaji; dispClass = "qj"; } else { display = item.arti; dispClass = "qj qj-arti"; } }
    const optRender: Q["optRender"] = dir === "write"
      ? (source === "kana" ? "kana" : "jp")
      : (dir === "listen" && source === "kana" ? "kana" : "text");
    const feedback = item.isVocab ? `${item.jp} = ${item.arti}` : `${item.jp} = ${item.romaji}`;
    return { item, display, dispClass, isAudio, opts, optRender, correct, picked: -1, feedback };
  });
  return {
    qs, qi: 0, streak: 0, best: 0, correct: 0, wrong: [], phase: "play",
    prevBest, prevStreak, label: forced ? `${label} · drill` : label,
    dir, timed, count: qs.length, source, pool
  };
}
const grade = (p: number): [string, string, string] =>
  p >= 95 ? ["S", "Sempurna! 完璧！", "var(--green)"]
    : p >= 90 ? ["A", "Stabil — fase 1 aman.", "var(--green)"]
    : p >= 75 ? ["B", "Bagus — genjot yang salah.", "var(--gold)"]
    : p >= 60 ? ["C", "Lumayan — ulang sekali lagi.", "var(--gold)"]
    : ["D", "Balik ke tabel dulu, pelan-pelan.", "var(--red)"];

export default function Latihan() {
  const runs = useStore(s => s.runs);
  const addRun = useStore(s => s.addRun);
  const vocab = useStore(s => s.vocab);
  const [source, setSource] = useState<Source>("kana");
  const [mode, setMode] = useState<Mode>("mix");
  const [scope, setScope] = useState<Scope>("base");
  const [category, setCategory] = useState<"all" | VocabCat>("all");
  const [dir, setDir] = useState<Dir>("read");
  const [count, setCount] = useState(10);
  const [timed, setTimed] = useState(false);
  const [g, setG] = useState<Game | null>(null);
  const [tick, setTick] = useState(QTIME);
  const gRef = useRef<Game | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advanceRef = useRef<() => void>(() => {});
  const answerRef = useRef<(i: number) => void>(() => {});
  const startRef = useRef<() => void>(() => {});
  useEffect(() => { gRef.current = g; }, [g]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const record = bestPct(runs);
  const topStreak = bestStreak(runs);
  const vocabCount = source === "vocab"
    ? (category === "all" ? vocab.length : vocab.filter(v => v.cat === category).length)
    : 0;
  const vocabOk = source !== "vocab" || vocabCount >= 4;

  const computeLabel = () => {
    const dirShort = DIRS.find(d => d.id === dir)!.short;
    if (source === "kana") return `${MODES.find(m => m.id === mode)!.jp}${scope === "all" ? " +拡張" : ""} · ${dirShort}`;
    const cat = category === "all" ? "" : ` · ${CATS.find(c => c.id === category)!.label}`;
    return `Kosakata${cat} · ${dirShort}`;
  };
  const beginGame = (pool: QItem[], forced?: QItem[]) => {
    if (timer.current) clearTimeout(timer.current);
    setTick(QTIME);
    setG(build(source, dir, count, timed, bestPct(runs), bestStreak(runs), pool, computeLabel(), forced));
  };
  const start = () => {
    const pool = makePool(source, mode, scope, category, vocab);
    if (source === "vocab" && pool.length < 4) return;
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
    } else setG({ ...cur, qi: cur.qi + 1 });
  };
  advanceRef.current = advance;
  const answer = (i: number) => {
    const cur = gRef.current;
    if (!cur || cur.phase !== "play" || cur.qs[cur.qi].picked !== -1 || i < 0 || i > 3) return;
    const q = cur.qs[cur.qi], ok = i === q.correct;
    blip(ok);
    const truth = q.item.isVocab ? q.item.arti : q.item.romaji;
    setG({
      ...cur,
      qs: cur.qs.map((x, xi) => xi === cur.qi ? { ...x, picked: i } : x),
      streak: ok ? cur.streak + 1 : 0,
      best: Math.max(cur.best, ok ? cur.streak + 1 : 0),
      correct: cur.correct + (ok ? 1 : 0),
      wrong: ok ? cur.wrong : [...cur.wrong, { item: q.item, truth, picked: q.opts[i] }]
    });
    timer.current = setTimeout(advance, 1000);
  };
  answerRef.current = answer;
  const drill = () => {
    const cur = gRef.current;
    if (!cur) return;
    const wrongItems = [...new Map(cur.wrong.map(w => [w.item.id, w.item])).values()];
    if (wrongItems.length) beginGame(cur.pool, wrongItems);
  };

    // timer per soal (mode tekanan waktu)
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
          wrong: [...c.wrong, { item: it, truth: it.isVocab ? it.arti : it.romaji, picked: "⏱ waktu habis" }]
        });
        timer.current = setTimeout(() => advanceRef.current(), 1100);
      }
    }, 100);
    return () => clearInterval(iv);
  }, [g]);

  useEffect(() => {
    const cur = gRef.current;
    if (cur && cur.phase === "play" && cur.dir === "listen" && cur.qs[cur.qi].picked === -1) speak(cur.qs[cur.qi].item.jp);
  }, [g?.qi, g?.phase, g?.dir]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || useUI.getState().palette || useUI.getState().kanaCtx) return;
      const cur = gRef.current;
      if (!cur) return;
      if (cur.phase === "play") {
        if (["1", "2", "3", "4"].includes(e.key)) answerRef.current(+e.key - 1);
        else if (e.key === "Enter") advanceRef.current();
        else if (e.key.toLowerCase() === "r" && cur.dir === "listen") speak(cur.qs[cur.qi].item.jp);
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

  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">練</span> Halaman Latihan · 練習</p>
        <h1>Latihan — ためして buktiin, bukan nebak</h1>
        <p className="lead">Kuis uji <b>kana &amp; kosakata</b> lu dengan 3 mode soal: <b>Baca</b>, <b>Tulis</b>, dan <b>Dengar</b>. Pilih sumber soal (Kana atau Kosakata). Salah dicatat buat di-review — terus bisa langsung <b>drill cuma soal yang salah</b>. Keyboard: <kbd>1</kbd>–<kbd>4</kbd> buat jawab.</p>
        <div className="head-row">
          <span className="chip gold static">Rekor <b>{record}%</b></span>
          <span className="chip static">Dimainkan <b>{runs.length}×</b></span>
          <span className="chip static">Streak terbaik <b>🔥 {topStreak}</b></span>
          <span className="chip green static">Target fase 1: stabil 90%+</span>
        </div>
      </Reveal>

      {!g && (
        <Reveal delay={100}>
          <div className="card" style={{ maxWidth: 720, margin: "0 auto" }}>
            <p className="setup-label">Sumber soal</p>
            <div className="seg">
              <button className={source === "kana" ? "on" : ""} onClick={() => setSource("kana")}>仮名 Kana</button>
              <button className={source === "vocab" ? "on" : ""} onClick={() => setSource("vocab")}>語 Kosakata</button>
            </div>

            <p className="setup-label">Mode soal</p>
            <div className="dir-grid">
              {DIRS.map(d => (
                <button key={d.id} className={`dir-card ${dir === d.id ? "on" : ""}`} onClick={() => setDir(d.id)}>
                  <span className="di jp">{d.icon}</span>
                  <b>{d.label}</b>
                  <small>{source === "kana" ? d.descKana : d.descVocab}</small>
                </button>
              ))}
            </div>

            {source === "kana" ? (
              <>
                <p className="setup-label">Aksara</p>
                <div className="seg">
                  {MODES.map(m => <button key={m.id} className={mode === m.id ? "on" : ""} onClick={() => setMode(m.id)}>{m.jp} {m.label}</button>)}
                </div>
                <p className="setup-label">Cakupan</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={`chip ${scope === "base" ? "on" : ""}`} onClick={() => setScope("base")}>Dasar 92</button>
                  <button className={`chip ${scope === "all" ? "on" : ""}`} onClick={() => setScope("all")}>+ Dakuten &amp; Yōon (208)</button>
                </div>
              </>
            ) : (
              <>
                <p className="setup-label">Kategori</p>
                <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
                  <button className={`chip ${category === "all" ? "on" : ""}`} onClick={() => setCategory("all")}>Semua</button>
                  {CATS.map(c => <button key={c.id} className={`chip ${category === c.id ? "on" : ""}`} onClick={() => setCategory(c.id)}>{c.jp} {c.label}</button>)}
                </div>
                <p className="vocab-count" style={{ marginTop: 8 }}>{vocabCount} kata tersedia</p>
                {!vocabOk && (
                  <p className="vocab-warn">⚠ Butuh minimal 4 kata buat bikin kuis. Tambah dulu di <Link href="/kamus">Kamus →</Link></p>
                )}
              </>
            )}

            <p className="setup-label">Jumlah soal</p>
            <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
              {COUNTS.map(c => <button key={c} className={`chip ${count === c ? "on" : ""}`} onClick={() => setCount(c)}>{c} soal</button>)}
            </div>
            <p className="setup-label">Tekanan waktu</p>
            <label className="ctl-row" style={{ cursor: "pointer" }}>
              <span style={{ flex: 1 }}>{timed ? `${QTIME} detik per soal — habis waktu dihitung salah.` : "Tanpa timer — santai dulu, kecepatan nyusul."}</span>
              <button className={`sw ${timed ? "on" : ""}`} role="switch" aria-checked={timed} aria-label="Mode tekanan waktu" onClick={() => setTimed(!timed)} />
            </label>
            <div className="cta-row" style={{ justifyContent: "center", marginTop: 22 }}>
              <button className="btn btn-primary" onClick={start} disabled={!vocabOk}>Mulai latihan →</button>
            </div>
            <p className="hints"><kbd>1</kbd>–<kbd>4</kbd> jawab · <kbd>Enter</kbd> lanjut{dir === "listen" ? <> · <kbd>R</kbd> ulang audio</> : null}</p>
          </div>
        </Reveal>
      )}

      {g && g.phase === "play" && q && (
        <div className="card" style={{ maxWidth: 680, margin: "0 auto" }}>
          <div className="hud">
            <span>Soal <b>{g.qi + 1}/{g.count}</b></span>
            <span>✓ Bener <b>{g.correct}</b></span>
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
            <p className="mini-label" style={{ marginTop: 10 }}>
              {g.dir === "read" ? (g.source === "kana" ? "Bacanya apa?" : "Artinya apa?")
                : g.dir === "write" ? (g.source === "kana" ? "Kananya yang mana?" : "Kata Jepangnya yang mana?")
                : (g.source === "kana" ? "Dengar & pilih kananya" : "Dengar & pilih artinya")}
            </p>
            {q.isAudio ? (
              <div className="listen-wrap">
                <button className="btn-replay" onClick={() => speak(q.item.jp)} aria-label="Putar ulang audio">🔊</button>
                <span className="muted" style={{ fontSize: 12 }}>klik / tekan <kbd>R</kbd> buat dengar lagi</span>
              </div>
            ) : (
              <span className={q.dispClass} key={q.item.id}>{q.display}</span>
            )}
          </div>
          <div className="opts">
            {q.opts.map((o, oi) => {
              const cls = q.picked === -1 ? "" : oi === q.correct ? "ok" : oi === q.picked ? "bad" : "dim";
              return (
                <button key={oi} className={`opt ${cls}`} disabled={q.picked !== -1} onClick={() => answer(oi)}>
                  <kbd>{oi + 1}</kbd>
                  {q.optRender === "kana" ? <span className="opt-kana">{o}</span>
                    : q.optRender === "jp" ? <span className="opt-jp">{o}</span>
                    : o}
                </button>
              );
            })}
          </div>
          <p className={`feedback ${q.picked === -1 ? "" : q.picked === q.correct ? "good" : "nope"}`}>
            {q.picked === -1 ? "\u00A0"
              : q.picked === q.correct ? `✓ Bener! ${q.feedback}`
              : q.picked === -2 ? `⏱ Waktu habis — ${q.feedback}.`
              : `✗ Salah — ${q.feedback}.`}
          </p>
          {q.picked !== -1 && <div style={{ textAlign: "center" }}><button className="btn btn-sm" onClick={advance}>Lanjut → (Enter)</button></div>}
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
              {pct > g.prevBest && <span className="chip gold static">🏅 Rekor baru!</span>}
              {g.best > g.prevStreak && g.best > 0 && <span className="chip green static">🔥 Streak baru: {g.best}</span>}
              <span className="chip static">{g.label}</span>
            </div>
            <div className="grid g3" style={{ marginTop: 16 }}>
              <div className="card stat"><b>{g.correct}/{g.qs.length}</b><span>bener</span></div>
              <div className="card stat"><b>{g.qs.length - g.correct}</b><span>salah / habis waktu</span></div>
              <div className="card stat"><b>🔥 {g.best}</b><span>streak terbaik</span></div>
            </div>
            {g.wrong.length > 0 && (
              <div style={{ textAlign: "left", marginTop: 18 }}>
                <p className="mini-label">Review kesalahan lu — klik buat dengar</p>
                {g.wrong.map((w, i) => (
                  <button key={i} className="review-item" style={{ width: "100%" }} onClick={() => speak(w.item.jp)}>
                    <b>{w.item.jp}</b>
                    <span>{w.item.isVocab ? "artinya" : "dibaca"} <b style={{ color: "var(--green)", fontSize: 15 }}>{w.truth}</b> · lu jawab <b style={{ color: "var(--red)", fontSize: 15 }}>{w.picked}</b></span>
                    <span style={{ marginLeft: "auto" }}>🔊</span>
                  </button>
                ))}
              </div>
            )}
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <button className="btn btn-primary" onClick={start}>↻ Main lagi (Enter)</button>
              {wrongUnique > 0 && <button className="btn" onClick={drill}>🎯 Drill yang salah ({wrongUnique})</button>}
              <button className="btn" onClick={() => setG(null)}>⚙ Ganti mode</button>
            </div>
          </div>
        </Reveal>
      )}
    </>
  );
}