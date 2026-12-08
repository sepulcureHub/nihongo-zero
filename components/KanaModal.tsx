"use client";
import { useEffect } from "react";
import { useStore, useUI } from "@/lib/store";
import { GROUPS, GROUP_LABEL } from "@/lib/kana";
import { speak, blip } from "@/lib/audio";
import { useLockBody } from "./ui";

export default function KanaModal() {
  const ctx = useUI(s => s.kanaCtx);
  const openKana = useUI(s => s.openKana);
  const closeKana = useUI(s => s.closeKana);
  const memorized = useStore(s => s.memorized);
  const toggleKana = useStore(s => s.toggleKana);
  useLockBody(!!ctx);
  const list = ctx ? GROUPS[ctx.g] : null;
  const k = ctx && list ? list[ctx.i] : null;

  useEffect(() => {
    if (!ctx) return;
    const onKey = (e: KeyboardEvent) => {
      if (useUI.getState().palette) return;
      const l = GROUPS[ctx.g].length;
      if (e.key === "Escape") closeKana();
      else if (e.key === "ArrowRight") openKana(ctx.g, (ctx.i + 1) % l);
      else if (e.key === "ArrowLeft") openKana(ctx.g, (ctx.i - 1 + l) % l);
      else if (e.key === " ") { e.preventDefault(); speak(GROUPS[ctx.g][ctx.i].jp); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ctx, closeKana, openKana]);
  if (!ctx || !k || !list) return null;

  const known = !!memorized[k.id];
  return (
    <div className="scrim" onClick={closeKana}>
      <div className="modal kana-modal card" role="dialog" aria-modal="true" aria-label={`Detail kana ${k.jp}`} onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <span className="kanji-badge">覚</span>
          <span className="chip static">{GROUP_LABEL[ctx.g]}</span>
          <button className="icon-btn close" onClick={closeKana} aria-label="Tutup">✕</button>
        </div>
        <div className="kana-hero">
          <span className="kana-big" key={k.id}>{k.jp}</span>
          <div className="kana-side">
            <b className="kana-romaji">{k.romaji}</b>
            <button className="btn btn-primary" onClick={() => speak(k.jp)}>🔊 Dengar</button>
          </div>
        </div>
        <div className="mini-card">
          <p className="mini-label">Cara mengingat</p>
          <p>{k.mnemonic}</p>
        </div>
        <div className="mini-card">
          <p className="mini-label">Contoh kata</p>
          {k.word ? (
            <button className="word-line" onClick={() => speak(k.word!)}>
              <b>{k.word}</b><span>{k.wordRomaji}</span><em>{k.wordMeaning}</em><span className="word-spk">🔊</span>
            </button>
          ) : <p className="muted">Aksara gabungan yang jarang berdiri sendiri. Dengar bunyinya, lalu latih di Aturan Baca.</p>}
        </div>
        <button className={`btn btn-block ${known ? "btn-ok" : "btn-ghost"}`}
          onClick={() => { toggleKana(k.id); if (!known) blip(true); }}>
          {known ? "✓ Sudah hafal — klik untuk membatalkan" : "Tandai sudah hafal"}
        </button>
        <div className="modal-nav">
          <button className="btn btn-ghost" onClick={() => openKana(ctx.g, (ctx.i - 1 + list.length) % list.length)} aria-label="Sebelumnya">←</button>
          <span>{ctx.i + 1} / {list.length}</span>
          <button className="btn btn-ghost" onClick={() => openKana(ctx.g, (ctx.i + 1) % list.length)} aria-label="Berikutnya">→</button>
        </div>
        <p className="hints"><kbd>←</kbd><kbd>→</kbd> pindah · <kbd>Spasi</kbd> dengar · <kbd>Esc</kbd> tutup</p>
      </div>
    </div>
  );
}