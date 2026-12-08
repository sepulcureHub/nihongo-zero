"use client";
import { useEffect, useRef, useState } from "react";
import { HIRA, KATA, type Script } from "@/lib/kana";
import { useStore, useUI } from "@/lib/store";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

const SIZE = 640;
type Stroke = { w: number; pts: { x: number; y: number }[] };
export default function WritePractice() {
  const [script, setScript] = useState<Script>("h");
  const [idx, setIdx] = useState(0);
  const [opacity, setOpacity] = useState(35);
  const [width, setWidth] = useState(12);
  const [guides, setGuides] = useState(true);
  const [nStrokes, setNStrokes] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Stroke[]>([]);
  const drawing = useRef(false);
  const redrawRef = useRef<() => void>(() => {});
  const memorized = useStore(s => s.memorized);
  const toggleKana = useStore(s => s.toggleKana);
  const list = script === "h" ? HIRA : KATA;
  const k = list[idx];

  const redraw = () => {
    const cv = canvasRef.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    ctx.clearRect(0, 0, SIZE, SIZE);
    if (guides) {
      ctx.strokeStyle = "rgba(61,83,120,.5)"; ctx.lineWidth = 2; ctx.setLineDash([10, 12]);
      ctx.beginPath(); ctx.moveTo(SIZE / 2, 20); ctx.lineTo(SIZE / 2, SIZE - 20);
      ctx.moveTo(20, SIZE / 2); ctx.lineTo(SIZE - 20, SIZE / 2); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.globalAlpha = opacity / 100;
    ctx.fillStyle = "#9db1d4";
    ctx.font = `480px "Shippori Mincho B1","Noto Sans JP",serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(k.jp, SIZE / 2, SIZE / 2 + 24);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#ff5a45"; ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (const s of strokes.current) {
      ctx.lineWidth = s.w; ctx.beginPath();
      const p = s.pts;
      if (p.length === 1) { ctx.arc(p[0].x, p[0].y, s.w / 2, 0, Math.PI * 2); ctx.fillStyle = "#ff5a45"; ctx.fill(); continue; }
      ctx.moveTo(p[0].x, p[0].y);
      for (let i = 1; i < p.length - 1; i++) ctx.quadraticCurveTo(p[i].x, p[i].y, (p[i].x + p[i + 1].x) / 2, (p[i].y + p[i + 1].y) / 2);
      ctx.lineTo(p[p.length - 1].x, p[p.length - 1].y); ctx.stroke();
    }
  };
  redrawRef.current = redraw;

  useEffect(() => { redrawRef.current(); });
  useEffect(() => { strokes.current = []; setNStrokes(0); redrawRef.current(); }, [idx, script]);
  useEffect(() => { document.fonts?.ready.then(() => redrawRef.current()); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || useUI.getState().palette || useUI.getState().kanaCtx) return;
      if (e.key === "ArrowRight") { e.preventDefault(); setIdx(i => (i + 1) % 46); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); setIdx(i => (i - 1 + 46) % 46); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); strokes.current.pop(); setNStrokes(strokes.current.length); redrawRef.current(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: (e.clientX - r.left) * SIZE / r.width, y: (e.clientY - r.top) * SIZE / r.height };
  };
  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    strokes.current.push({ w: width * 2, pts: [pos(e)] });
    setNStrokes(strokes.current.length); redraw();
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const p = pos(e), pts = strokes.current[strokes.current.length - 1].pts, last = pts[pts.length - 1];
    if (Math.hypot(p.x - last.x, p.y - last.y) < 3) return;
    pts.push(p); redraw();
  };
  const up = () => { drawing.current = false; };

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">三</span>
        <div><h2>Latihan menulis — 書き練習</h2>
          <p>Trace bayangan hurufnya dengan mouse atau jari. Setelah lancar, kecilkan opacity sampai lu bisa menulis dari ingatan. Keyboard: <kbd>←</kbd> <kbd>→</kbd> ganti huruf, <kbd>Ctrl Z</kbd> undo.</p></div>
      </div>
      <div className="write-grid">
        <canvas ref={canvasRef} width={SIZE} height={SIZE} className="wcanvas"
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} aria-label={`Kanvas latihan menulis ${k.romaji}`} />
        <div className="card ctl">
          <div className="char-pick">
            <button className="btn btn-sm" onClick={() => setIdx(i => (i - 1 + 46) % 46)} aria-label="Huruf sebelumnya">←</button>
            <span className="cj">{k.jp}</span>
            <span className="cr">{k.romaji}</span>
            <button className="btn btn-sm" onClick={() => setIdx(i => (i + 1) % 46)} aria-label="Huruf berikutnya">→</button>
            <button className="btn btn-sm" onClick={() => setIdx(Math.floor(Math.random() * 46))}>⇄</button>
            <button className="btn btn-sm" onClick={() => speak(k.jp)}>🔊</button>
          </div>
          <div className="seg">
            <button className={script === "h" ? "on" : ""} onClick={() => setScript("h")}>ひらがな</button>
            <button className={script === "k" ? "on" : ""} onClick={() => setScript("k")}>カタカナ</button>
          </div>
          <div>
            <div className="ctl-row"><span style={{ flex: 1 }}>Opacity bayangan</span><b>{opacity}%</b></div>
            <input type="range" min={0} max={80} value={opacity} onChange={e => setOpacity(+e.target.value)} aria-label="Opacity bayangan" />
          </div>
          <div>
            <div className="ctl-row"><span style={{ flex: 1 }}>Tebal kuas</span><b>{width}px</b></div>
            <input type="range" min={4} max={24} value={width} onChange={e => setWidth(+e.target.value)} aria-label="Tebal kuas" />
          </div>
          <label className="ctl-row" style={{ cursor: "pointer" }}>
            <span style={{ flex: 1 }}>Garis bantu</span>
            <button className={guides ? "sw on" : "sw"} role="switch" aria-checked={guides} onClick={() => setGuides(!guides)} aria-label="Garis bantu" />
          </label>
          <div className="ctl-row" style={{ gap: 8 }}>
            <button className="btn btn-sm" disabled={!nStrokes} onClick={() => { strokes.current.pop(); setNStrokes(strokes.current.length); redraw(); }}>↩ Undo ({nStrokes})</button>
            <button className="btn btn-sm btn-danger" disabled={!nStrokes} onClick={() => { strokes.current = []; setNStrokes(0); redraw(); }}>✕ Bersihkan</button>
          </div>
          <button className={`btn btn-block ${memorized[k.id] ? "btn-ok" : ""}`} onClick={() => toggleKana(k.id)}>
            {memorized[k.id] ? `✓ ${k.jp} sudah hafal` : `Tandai ${k.jp} sudah hafal`}
          </button>
        </div>
      </div>
    </Reveal>
  );
}