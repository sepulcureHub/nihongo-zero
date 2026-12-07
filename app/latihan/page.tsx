"use client";
import { useEffect, useRef, useState } from "react";
import { HIRA, KATA, ALL_KANA, shuffle, type Kana } from "@/lib/kana";
import { useStore, useUI } from "@/lib/store";
import { bestPct, bestStreak } from "@/lib/stats";
import { speak, blip } from "@/lib/audio";
import { Reveal, Ring } from "@/components/ui";

type Mode = "h" | "k" | "mix";
type Scope = "base" | "all";
type Dir = "read" | "write" | "listen";
const QTIME = 8;
const MODES: { id: Mode; label: string; jp: string }[] = [
  { id: "h", label: "Hiragana", jp: "ひらがな" }, { id: "k", label: "Katakana", jp: "カタカナ" }, { id: "mix", label: "Campur", jp: "混合" }
];
const DIRS: { id: Dir; icon: string; label: string; short: string; desc: string }[] = [
  { id: "read", icon: "読", label: "Baca", short: "Baca", desc: "Kana muncul → pilih bacaannya" },
  { id: "write", icon: "書", label: "Tulis", short: "Tulis", desc: "Romaji muncul → pilih kananya" },
  { id: "listen", icon: "聞", label: "Dengar", short: "Dengar", desc: "Audio diputar → pilih kananya" }
];
const COUNTS = [10, 15, 20];
interface Q { k: Kana; opts: Kana[]; correct: number; picked: number }
interface Game {
  qs: Q[]; qi: number; streak: number; best: number; correct: number;
  wrong: { k: Kana; picked: string }[]; phase: "play" | "done";
  prevBest: number; prevStreak: number; label: string; dir: Dir; timed: boolean; count: number;
}
function build(mode: Mode, scope: Scope, dir: Dir, count: number, timed: boolean, prevBest: number, prevStreak: number, forced?: Kana[]): Game {
  const basePool = scope === "base"
    ? (mode === "h" ? HIRA : mode === "k" ? KATA : [...HIRA, ...KATA])
    : ALL_KANA.filter(k => mode === "mix" || k.script === mode);
  const picks = shuffle(forced ?? basePool).slice(0, forced ? Math.min(count, forced.length) : count);
  const qs: Q[] = picks.map(k => {
    const dis = shuffle(basePool.filter(x => x.script === k.script && x.romaji !== k.romaji && x.jp !== k.jp)).slice(0, 3);
    const opts = shuffle([k, ...dis]);
    return { k, opts, correct: opts.findIndex(o => o.id === k.id), picked: -1 };
  });
  const label = `${MODES.find(m => m.id === mode)!.jp}${scope === "all" ? " +拡張" : ""} · ${DIRS.find(d => d.id === dir)!.short}${forced ? " · drill" : ""}`;
  return { qs, qi: 0, streak: 0, best: 0, correct: 0, wrong: [], phase: "play", prevBest, prevStreak, label, dir, timed, count: qs.length };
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
  const [mode, setMode] = useState<Mode>("mix");
  const [scope, setScope] = useState<Scope>("base");
  const [dir, setDir] = useState<Dir>("read");
  const [count, setCount] = useState(10);
  const [timed, setTimed] = useState(false);
  const [g, setG] = useState<Game | null>(null);
  const [tick, setTick] = useState(QTIME);
  const gRef = useRef<Game | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advanceRef = useRef<() => void>(() => {});
  const answerRef = useRef<(i: number) => void>(() => {});
  const startRef = useRef<(forced?: Kana[]) => void>(() => {});
  useEffect(() => { gRef.current = g; }, [g]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const record = bestPct(runs);
  const topStreak = bestStreak(runs);
  const start = (forced?: Kana[]) => {
    if (timer.current) clearTimeout(timer.current);
    setTick(QTIME);
    setG(build(mode, scope, dir, count, timed, record, topStreak, forced));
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
    setG({
      ...cur,
      qs: cur.qs.map((x, xi) => xi === cur.qi ? { ...x, picked: i } : x),
      streak: ok ? cur.streak + 1 : 0,
      best: Math.max(cur.best, ok ? cur.streak + 1 : 0),
      correct: cur.correct + (ok ? 1 : 0),
      wrong: ok ? cur.wrong : [...cur.wrong, { k: q.k, picked: q.opts[i].romaji }]
    });
    timer.current = setTimeout(advance, 1000);
  };
  answerRef.current = answer;
  const drill = () => {
    const cur = gRef.current;
    if (!cur) return;
    const pool = [...new Map(cur.wrong.map(w => [w.k.id, w.k])).values()];
    if (pool.length) start(pool);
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
        blip(false);
        setG({
          ...c,
          qs: c.qs.map((x, xi) => xi === c.qi ? { ...x, picked: -2 } : x),
          streak: 0,
          wrong: [...c.wrong, { k: c.qs[c.qi].k, picked: "⏱ waktu habis" }]
        });
        timer.current = setTimeout(advance, 1100);
      }
    }, 100);
    return () => clearInterval(iv);
  }, [g]);

  // auto-play audio buat mode Dengar
  useEffect(() => {
    const cur = gRef.current;
    if (cur && cur.phase === "play" && cur.dir === "listen" && cur.qs[cur.qi].picked === -1) speak(cur.qs[cur.qi].k.jp);
  }, [g?.qi, g?.phase, g?.dir]);

  // keyboard: 1–4 jawab, Enter lanjut, R ulang audio — pakai fnRef biar dependency array kosong
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || useUI.getState().palette || useUI.getState().kanaCtx) return;
      const cur = gRef.current;
      if (!cur) return;
      if (cur.phase === "play") {
        if (["1", "2", "3", "4"].includes(e.key)) answerRef.current(+e.key - 1);
        else if (e.key === "Enter") advanceRef.current();
        else if (e.key.toLowerCase() === "r" && cur.dir === "listen") speak(cur.qs[cur.qi].k.jp);
      } else if (e.key === "Enter") startRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const q = g?.phase === "play" ? g.qs[g.qi] : null;
  const pct = g ? Math.round(g.correct / g.qs.length * 100) : 0;
  const [gl, gm, gc] = grade(pct);
  const ratio = tick / QTIME;
  const wrongUnique = g ? new Set(g.wrong.map(w => w.k.id)).size : 0;

  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">練</span> Halaman Latihan · 練習</p>
        <h1>Latihan — ためして buktiin, bukan nebak</h1>
        <p className="lead">Kuis uji kana lu dengan 3 mode soal: <b>Baca</b>, <b>Tulis</b>, dan <b>Dengar</b>. Salah dicatat buat di-review di akhir — terus bisa langsung <b>drill cuma soal yang salah</b>. Keyboard: <kbd>1</kbd>–<kbd>4</kbd> buat jawab.</p>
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
            <p className="setup-label">Mode soal</p>
            <div className="dir-grid">
              {DIRS.map(d => (
                <button key={d.id} className={`dir-card ${dir === d.id ? "on" : ""}`} onClick={() => setDir(d.id)}>
                  <span className="di jp">{d.icon}</span>
                  <b>{d.label}</b>
                  <small>{d.desc}</small>
                </button>
              ))}
            </div>
            <p className="setup-label">Aksara</p>
            <div className="seg">
              {MODES.map(m => <button key={m.id} className={mode === m.id ? "on" : ""} onClick={() => setMode(m.id)}>{m.jp} {m.label}</button>)}
            </div>
            <p className="setup-label">Cakupan</p>
            <div className="toolbar" style={{ marginBottom: 0, gap: 8 }}>
              <button className={`chip ${scope === "base" ? "on" : ""}`} onClick={() => setScope("base")}>Dasar 92</button>
              <button className={`chip ${scope === "all" ? "on" : ""}`} onClick={() => setScope("all")}>+ Dakuten &amp; Yōon (208)</button>
            </div>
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
              <button className="btn btn-primary" onClick={() => start()}>Mulai latihan →</button>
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
              {g.dir === "read" ? "Bacanya apa?" : g.dir === "write" ? "Kananya yang mana?" : "Dengar & pilih kananya"}
            </p>
            {g.dir === "listen" ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "10px 0" }}>
                <button className="btn-replay" onClick={() => speak(q.k.jp)} aria-label="Putar ulang audio">🔊</button>
                <span className="muted" style={{ fontSize: 12 }}>klik / tekan <kbd>R</kbd> buat dengar lagi</span>
              </div>
            ) : (
              <span className="qj" key={q.k.id}>{g.dir === "read" ? q.k.jp : q.k.romaji}</span>
            )}
          </div>
          <div className="opts">
            {q.opts.map((o, oi) => {
              const cls = q.picked === -1 ? "" : oi === q.correct ? "ok" : oi === q.picked ? "bad" : "dim";
              return (
                <button key={o.id} className={`opt ${cls}`} disabled={q.picked !== -1} onClick={() => answer(oi)}>
                  <kbd>{oi + 1}</kbd>
                  {g.dir === "read" ? o.romaji : <span className="opt-kana">{o.jp}</span>}
                </button>
              );
            })}
          </div>
          <p className={`feedback ${q.picked === -1 ? "" : q.picked === q.correct ? "good" : "nope"}`}>
            {q.picked === -1 ? "\u00A0"
              : q.picked === q.correct ? `✓ Bener! ${q.k.jp} = ${q.k.romaji}`
              : q.picked === -2 ? `⏱ Waktu habis — ${q.k.jp} dibaca ${q.k.romaji}.`
              : `✗ Salah — ${q.k.jp} dibaca ${q.k.romaji}.`}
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
                  <button key={i} className="review-item" style={{ width: "100%" }} onClick={() => speak(w.k.jp)}>
                    <b>{w.k.jp}</b>
                    <span>benernya <b style={{ color: "var(--green)", fontSize: 15 }}>{w.k.romaji}</b> · lu jawab <b style={{ color: "var(--red)", fontSize: 15 }}>{w.picked}</b></span>
                    <span style={{ marginLeft: "auto" }}>🔊</span>
                  </button>
                ))}
              </div>
            )}
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <button className="btn btn-primary" onClick={() => start()}>↻ Main lagi (Enter)</button>
              {wrongUnique > 0 && <button className="btn" onClick={drill}>🎯 Drill yang salah ({wrongUnique})</button>}
              <button className="btn" onClick={() => setG(null)}>⚙ Ganti mode</button>
            </div>
          </div>
        </Reveal>
      )}
    </>
  );
}