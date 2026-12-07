"use client";
import { useEffect, useState } from "react";
import { HIRA, KATA, shuffle, type Kana, GROUP_LABEL } from "@/lib/kana";
import { useStore, useUI } from "@/lib/store";
import { speak, blip } from "@/lib/audio";
import { Reveal } from "@/components/ui";

type Scope = "h" | "k" | "mix";
const DECKS: { id: Scope; label: string; jp: string; n: number }[] = [
  { id: "h", label: "Hiragana", jp: "ひらがな", n: 46 },
  { id: "k", label: "Katakana", jp: "カタカナ", n: 46 },
  { id: "mix", label: "Campur", jp: "混合", n: 92 }
];
export default function Flashcards() {
  const [scope, setScope] = useState<Scope>("h");
  const [phase, setPhase] = useState<"setup" | "run" | "done">("setup");
  const [queue, setQueue] = useState<Kana[]>([]);
  const [flip, setFlip] = useState(false);
  const [done, setDone] = useState(0);
  const [again, setAgain] = useState(0);
  const addFlash = useStore(s => s.addFlash);
  const flashSessions = useStore(s => s.flashSessions);

  const start = (sc: Scope) => {
    setScope(sc);
    setQueue(shuffle(sc === "h" ? HIRA : sc === "k" ? KATA : [...HIRA, ...KATA]));
    setFlip(false); setDone(0); setAgain(0); setPhase("run");
  };
  const rate = (hafal: boolean) => {
    if (phase !== "run" || !flip || !queue.length) return;
    const cur = queue[0];
    let next: Kana[];
    if (hafal) {
      if (!useStore.getState().memorized[cur.id]) useStore.getState().toggleKana(cur.id);
      blip(true); setDone(d => d + 1); next = queue.slice(1);
    } else { setAgain(a => a + 1); next = [...queue.slice(1), cur]; }
    setFlip(false); setQueue(next);
    if (!next.length) { addFlash(); setPhase("done"); }
  };
  useEffect(() => {
    if (phase !== "run") return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || useUI.getState().palette || useUI.getState().kanaCtx) return;
      if (e.key === " ") { e.preventDefault(); setFlip(f => !f); }
      else if (e.key === "ArrowLeft") rate(false);
      else if (e.key === "ArrowRight") rate(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const cur = queue[0];
  const total = done + queue.length;
  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">四</span>
        <div><h2>Flashcard — 暗記カード</h2>
          <p>Tebak dalam hati, balik kartu, nilai jujur. Yang &quot;belum&quot; diulang sampai hafal. Keyboard: <kbd>Spasi</kbd> balik, <kbd>←</kbd> belum, <kbd>→</kbd> hafal.</p></div>
      </div>

      {phase === "setup" && (
        <div className="grid g3">
          {DECKS.map(d => (
            <button key={d.id} className="card" style={{ cursor: "pointer", textAlign: "center" }} onClick={() => start(d.id)}>
              <p className="jp" style={{ fontSize: 26, color: "var(--gold)" }}>{d.jp}</p>
              <b>{d.label}</b>
              <p className="muted" style={{ fontSize: 12 }}>{d.n} kartu · mulai →</p>
            </button>
          ))}
        </div>
      )}

      {phase === "run" && cur && (
        <div className="card">
          <div className="hud">
            <span>Sisa <b>{queue.length}</b></span><span>✓ Hafal <b>{done}</b></span><span>↻ Diulang <b>{again}</b></span>
            <span className="chip static">{GROUP_LABEL[cur.group]}</span>
          </div>
          <span className="track" style={{ marginBottom: 18 }}><span className="fill" style={{ width: `${total ? done / total * 100 : 0}%`, background: "linear-gradient(90deg,var(--green),var(--teal))" }} /></span>
          <div className="fc">
            <div className={`fc-in ${flip ? "flip" : ""}`} onClick={() => setFlip(f => !f)} role="button" aria-label="Balik kartu" tabIndex={0}
              onKeyDown={e => { if (e.key === "Enter") setFlip(f => !f); }}>
              <div className="fc-face fc-front">
                <span className="fj">{cur.jp}</span>
                <button className="btn btn-sm" onClick={e => { e.stopPropagation(); speak(cur.jp); }}>🔊 Dengar</button>
                <p className="muted" style={{ fontSize: 11 }}>tebak dulu… <kbd>Spasi</kbd> buat balik</p>
              </div>
              <div className="fc-face fc-back">
                <span className="fr">{cur.romaji}</span>
                <p>{cur.mnemonic}</p>
                {cur.word && <p><b className="jp" style={{ color: "var(--paper)", fontSize: 17 }}>{cur.word}</b> · {cur.wordRomaji} · <em style={{ color: "var(--teal)", fontStyle: "normal" }}>{cur.wordMeaning}</em></p>}
              </div>
            </div>
          </div>
          <div className="fc-btns">
            <button className="btn" disabled={!flip} onClick={() => rate(false)} style={{ borderColor: "var(--warn)", color: "var(--warn)" }}>← Belum</button>
            <button className="btn btn-ok" disabled={!flip} onClick={() => rate(true)}>Hafal →</button>
          </div>
        </div>
      )}

      {phase === "done" && (
        <div className="card" style={{ textAlign: "center", padding: 36 }}>
          <p style={{ fontSize: 44 }}>🎉</p>
          <h2>Sesi kelar — semua kartu hafal!</h2>
          <p className="muted" style={{ marginTop: 8 }}>Sesi flashcard ke-<b style={{ color: "var(--gold)" }}>{flashSessions}</b> kesimpan. {done} kartu hafal, {again}× diulang.</p>
          <div className="cta-row" style={{ justifyContent: "center" }}>
            <button className="btn btn-primary" onClick={() => start(scope)}>↻ Sesi baru ({DECKS.find(d => d.id === scope)?.label})</button>
            <button className="btn" onClick={() => setPhase("setup")}>Ganti deck</button>
          </div>
        </div>
      )}
    </Reveal>
  );
}