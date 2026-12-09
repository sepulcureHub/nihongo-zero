"use client";
import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";
export interface BoardExample { id: string; jp: string; romaji: string; arti: string; note?: string }
export interface BoardPattern { id: string; mark: string; name: string; meaning: string; build: string; when: string; avoid: string; examples: BoardExample[] }
interface Props {
  kanji: string; title: string; jp: string; intro: string; color: string;
  patterns: BoardPattern[]; drillLabel: string; children?: ReactNode;
  prevHref?: string; prevLabel?: string; nextHref?: string; nextLabel?: string;
}
export default function PatternBoard({ kanji, title, jp, intro, color, patterns, drillLabel, children, prevHref, prevLabel, nextHref, nextLabel }: Props) {
  const [open, setOpen] = useState<string | null>(patterns[0]?.id ?? null);
  const [openAll, setOpenAll] = useState(false);
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const ql = q.trim().toLowerCase();
    if (!ql) return patterns;
    return patterns.filter(p => [p.mark, p.name, p.meaning, p.build, p.when, p.avoid, ...p.examples.flatMap(x => [x.jp, x.romaji, x.arti])].join(" ").toLowerCase().includes(ql));
  }, [patterns, q]);
  const isOpen = (id: string) => openAll || open === id;
  const toggle = (id: string) => { setOpenAll(false); setOpen(open === id && !openAll ? null : id); };
  const exCount = patterns.reduce((n, p) => n + p.examples.length, 0);
  return (
    <Reveal>
      <div className="sec-head">
        <span className="kanji-badge" style={{ background: `linear-gradient(135deg,${color},color-mix(in srgb,${color} 60%,black))` }}>{kanji}</span>
        <div><h2>{title} — {jp}</h2><p>{patterns.length} pola. Klik kartu untuk membuka rumus, syarat pakai, dan contoh kalimatnya.</p></div>
      </div>
      <div className="card prose"><p>{intro}</p></div>
      {children}
      <div className="toolbar" style={{ marginTop: 18 }}>
        <input className="inp" style={{ maxWidth: 230 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari pola atau kalimat…" aria-label="Cari pola" />
        <span className="chip gold static">{shown.length} dari {patterns.length} pola</span>
        <span className="chip static">{exCount} kalimat</span>
        <label className="ctl-row" style={{ marginLeft: "auto", cursor: "pointer" }}>
          Buka semua
          <button className={openAll ? "sw on" : "sw"} role="switch" aria-checked={openAll} aria-label="Buka semua kartu pola" onClick={() => setOpenAll(v => !v)} />
        </label>
      </div>
      <nav className="rule-nav" aria-label="Navigasi pola">
        {patterns.map(p => (
          <button key={p.id} className="rule-anchor" onClick={() => { setOpenAll(false); setOpen(p.id); }}>{p.mark}</button>
        ))}
        <span className="rule-nav-stat">klik kalimat untuk mendengar</span>
      </nav>
      {shown.length === 0 && <div className="empty">Belum ada pola yang cocok dengan “{q}”. Coba kata lain.</div>}
      <div className="ep-grid">
        {shown.map(p => {
          const on = isOpen(p.id);
          return (
            <div key={p.id} className={`card ep-card ${on ? "open" : ""}`} style={{ borderLeftColor: color }}>
              <button className="ep-head" onClick={() => toggle(p.id)} aria-expanded={on}>
                <span className="ep-mark long jp" style={{ color }}>{p.mark}</span>
                <span className="ep-t"><b>{p.name}</b><small>{p.meaning}</small></span>
                <span className="ep-count">{p.examples.length}</span>
                <span className={`chev ${on ? "open" : ""}`}>▾</span>
              </button>
              {on && (
                <div className="ep-body">
                  <div className="vp-formula">
                    <span className="mini-label" style={{ margin: 0 }}>Rumus</span>
                    <code className="jp">{p.build}</code>
                  </div>
                  <div className="ep-meta">
                    <div><p className="mini-label">Dipakai saat</p><p>{p.when}</p></div>
                    <div><p className="mini-label" style={{ color: "var(--danger)" }}>Sebaiknya hindari</p><p>{p.avoid}</p></div>
                  </div>
                  <p className="mini-label" style={{ marginTop: 16 }}>Kalimat percakapan — klik untuk mendengar</p>
                  <div className="ep-sents">
                    {p.examples.map(x => (
                      <div key={x.id} className="ep-sent">
                        <button className="ep-sent-main" onClick={() => speak(x.jp)}>
                          <span className="ep-sent-jp jp">{x.jp}</span>
                          <span className="ep-sent-r">{x.romaji}</span>
                          <span className="ep-sent-a">{x.arti}</span>
                          <span className="ep-sent-spk">🔊</span>
                        </button>
                        {x.note && <p className="ep-sent-note">{x.note}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="cta-row" style={{ marginTop: 18 }}>
        <Link href="/latihan" className="btn btn-primary">練 {drillLabel} →</Link>
        {prevHref && prevLabel && <Link href={prevHref} className="btn">← {prevLabel}</Link>}
        {nextHref && nextLabel && <Link href={nextHref} className="btn">{nextLabel} →</Link>}
      </div>
    </Reveal>
  );
}