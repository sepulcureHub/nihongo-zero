"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { PAT_META, PAT_BY_FORM, PAT_COMPARE, PAT_STACK, type PatForm } from "@/lib/verbPatterns";
import { speak, speakSeq } from "@/lib/audio";
import { Reveal } from "@/components/ui";

export default function VerbPatterns({ form }: { form: PatForm }) {
  const meta = PAT_META.find(m => m.id === form)!;
  const all = useMemo(() => PAT_BY_FORM(form), [form]);
  const [open, setOpen] = useState<string | null>(all[0]?.id ?? null);
  const [openAll, setOpenAll] = useState(false);
  const [q, setQ] = useState("");

  const shown = useMemo(() => {
    const ql = q.trim().toLowerCase();
    if (!ql) return all;
    return all.filter(p => [p.suffix, p.name, p.meaning, p.build, p.when, p.avoid, ...p.examples.flatMap(x => [x.jp, x.romaji, x.arti])].join(" ").toLowerCase().includes(ql));
  }, [all, q]);
  const isOpen = (id: string) => openAll || open === id;
  const toggle = (id: string) => { setOpenAll(false); setOpen(open === id && !openAll ? null : id); };
  const others = PAT_META.filter(m => m.id !== form);

  return (
    <Reveal>
      <div className="sec-head">
        <span className="kanji-badge" style={{ background: `linear-gradient(135deg,${meta.color},color-mix(in srgb,${meta.color} 60%,black))` }}>{meta.kanji}</span>
        <div><h2>{meta.label} — {meta.jp}</h2><p>{all.length} pola yang berangkat dari satu bentuk yang sama. Klik kartu untuk membuka rumus, syarat pakai, dan contoh kalimatnya.</p></div>
      </div>

      <div className="card prose"><p>{meta.intro}</p></div>

      <div className="vp-base" style={{ borderLeftColor: meta.color }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <p className="mini-label" style={{ color: meta.color }}>Bentuk dasarnya</p>
          <b className="vp-base-kana jp">{meta.kana}</b>
          <p className="muted" style={{ fontSize: 12, marginTop: 6 }}>{meta.baseNote}</p>
        </div>
        <Link href="/materi?sub=2.16" className="btn btn-sm">{meta.base} →</Link>
      </div>

      <div className="toolbar" style={{ marginTop: 18 }}>
        <input className="inp" style={{ maxWidth: 230 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari pola atau kalimat…" aria-label="Cari pola" />
        <span className="chip gold static">{shown.length} dari {all.length} pola</span>
        <span className="chip static">{all.reduce((n, p) => n + p.examples.length, 0)} kalimat</span>
        <label className="ctl-row" style={{ marginLeft: "auto", cursor: "pointer" }}>
          Buka semua
          <button className={openAll ? "sw on" : "sw"} role="switch" aria-checked={openAll} aria-label="Buka semua kartu pola" onClick={() => setOpenAll(v => !v)} />
        </label>
      </div>

      <nav className="rule-nav" aria-label="Navigasi pola">
        {all.map(p => (
          <button key={p.id} className="rule-anchor" onClick={() => { setOpenAll(false); setOpen(p.id); }}>{p.suffix}</button>
        ))}
        <span className="rule-nav-stat">klik kalimat untuk mendengar</span>
      </nav>

      {shown.length === 0 && <div className="empty">Belum ada pola yang cocok dengan “{q}”. Coba kata seperti <b>boleh</b>, <b>harus</b>, atau <b>pernah</b>.</div>}

      <div className="ep-grid">
        {shown.map(p => {
          const on = isOpen(p.id);
          return (
            <div key={p.id} className={`card ep-card ${on ? "open" : ""}`} style={{ borderLeftColor: meta.color }}>
              <button className="ep-head" onClick={() => toggle(p.id)} aria-expanded={on}>
                <span className="ep-mark long jp" style={{ color: meta.color }}>{p.suffix}</span>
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
                  <div className="vp-reg">
                    <button className="vp-reg-cell" onClick={() => speak(p.polite)}>
                      <span className="mini-label" style={{ color: "var(--teal)" }}>丁寧 Sopan</span>
                      <b className="jp">{p.polite}</b>
                    </button>
                    <button className="vp-reg-cell" onClick={() => speak(p.casual.split(" → ")[0])}>
                      <span className="mini-label" style={{ color: "var(--gold)" }}>普通 Biasa</span>
                      <b className="jp">{p.casual}</b>
                    </button>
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
                        {x.reply && (
                          <div className="ep-reply">
                            <div className="dlg-line">
                              <span className="dlg-sp b">B</span>
                              <button className="ep-reply-btn" onClick={() => speak(x.reply!.jp)}>
                                <span className="jp">{x.reply.jp}</span>
                                <small>{x.reply.romaji}</small>
                                <em>{x.reply.arti}</em>
                              </button>
                            </div>
                            <button className="btn btn-sm" style={{ marginTop: 8 }} onClick={() => speakSeq([x.jp, x.reply!.jp])}>▶ Putar dialog A→B</button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Pola bisa bertumpuk — satu bentuk, beberapa ekor</p>
        <p className="muted" style={{ fontSize: 12 }}>Ini yang bikin kalimat Jepang terasa panjang tapi tetap rapi. Setiap ekor menambah satu lapis makna, dan urutannya tetap.</p>
        <div className="vp-stacks">
          {PAT_STACK.map(s => (
            <button key={s.result} className="vp-stack" onClick={() => speak(s.result)}>
              <span className="vp-stack-steps">
                {s.steps.map((st, i) => (
                  <span key={st + i} className="vp-step jp" style={i === s.steps.length - 1 ? { color: meta.color, fontWeight: 700 } : undefined}>{st}{i < s.steps.length - 1 && <i>→</i>}</span>
                ))}
              </span>
              <span className="vp-stack-r">{s.romaji}</span>
              <span className="vp-stack-a">{s.arti}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Pasangan yang sering tertukar</p>
        <div className="pd-cmps">
          {PAT_COMPARE.map(c => (
            <div key={c.a + c.b} className="pd-cmp">
              <span className="pd-cmp-jp jp" style={{ minWidth: "7em", fontSize: 14 }}>{c.a}<br /><small style={{ color: "var(--faint)" }}>vs</small><br />{c.b}</span>
              <p>{c.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="cta-row" style={{ marginTop: 18 }}>
        <Link href="/latihan" className="btn btn-primary">練 Uji pola bentuk →</Link>
        {others.map(m => <Link key={m.id} href={`/materi?sub=${m.sub}`} className="btn">{m.kanji} {m.label} →</Link>)}
        <Link href="/materi?sub=2.16" className="btn">← Kata kerja &amp; bentuk て</Link>
      </div>
    </Reveal>
  );
}