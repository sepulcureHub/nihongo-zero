"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { END_GROUPS, END_TOTAL, END_DIALOGS, type EndParticle } from "@/lib/endParticles";
import { REG_LEVELS, END_PARTICLES } from "@/lib/register";
import { speak, speakSeq } from "@/lib/audio";
import { Reveal } from "@/components/ui";

export default function EndParticles() {
  const [level, setLevel] = useState("all");
  const [q, setQ] = useState("");
  const [onlyDialog, setOnlyDialog] = useState(false);
  const [openAll, setOpenAll] = useState(false);
  const [open, setOpen] = useState<string | null>(END_GROUPS[0].id);

  const shown = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return REG_LEVELS
      .filter(l => level === "all" || l.id === level)
      .map(l => ({
        level: l,
        note: END_PARTICLES.find(e => e.level === l.id)?.note ?? "",
        groups: END_GROUPS.filter(g => {
          if (g.level !== l.id) return false;
          if (onlyDialog && !g.sentences.some(x => x.reply)) return false;
          if (!ql) return true;
          const hay = [g.mark, g.name, g.feel, g.when, g.avoid, ...g.sentences.flatMap(x => [x.jp, x.romaji, x.arti, x.note])].join(" ").toLowerCase();
          return hay.includes(ql);
        })
      }))
      .filter(x => x.groups.length > 0);
  }, [level, q, onlyDialog]);

  const shownSent = shown.reduce((n, x) => n + x.groups.reduce((m, g) => m + g.sentences.length, 0), 0);
  const isOpen = (id: string) => openAll || open === id;
  const toggle = (id: string) => { setOpenAll(false); setOpen(open === id && !openAll ? null : id); };

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">終</span>
        <div><h2>Partikel akhir — 文末表現</h2>
          <p>Kalimat percakapan yang disusun menurut partikel di ujungnya, lalu dikelompokkan lagi ke lima tingkat kesopanan. Isinya sama, nadanya berbeda total.</p></div>
      </div>

      <div className="card prose">
        <p>Sub-bab Sopan dan Santai sudah memetakan partikel akhir per tingkat. Yang belum ada adalah <b>kalimat lengkapnya</b>. Di sini setiap partikel punya tiga kalimat percakapan yang bisa lu dengar, plus catatan kapan dipakai dan kapan sebaiknya dihindari.</p>
        <p>Partikel akhir tidak mengubah isi kalimat. Yang diubah adalah <b>hubungan lu dengan pendengar</b>. Kalimat &quot;besok libur&quot; bisa terdengar sebagai kabar, ajakan setuju, peringatan, atau gumaman — semuanya tergantung satu atau dua huruf di ujungnya.</p>
        <p>Dua entri terakhir di tingkat Pelanggan, yaitu <b>恐れ入りますが</b> dan <b>申し訳ございませんが</b>, sebenarnya <b>pembuka kalimat</b>, bukan partikel akhir. Keduanya tetap dimasukkan karena jadi ciri khas tingkat itu dan selalu berpasangan dengan ekor hormat di belakangnya.</p>
        <p className="muted">Halaman ini kumpulan kalimat untuk dibaca dan didengar, bukan ujian. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Partikel Akhir</b>. Peta tingkatnya ada di <Link href="/materi?sub=2.18" style={{ color: "var(--blue)", fontWeight: 700 }}>Sopan &amp; Santai →</Link></p>
      </div>

      <div className="toolbar" style={{ marginTop: 18 }}>
        <div className="seg">
          <button className={level === "all" ? "on" : ""} onClick={() => setLevel("all")}>Semua tingkat</button>
          {REG_LEVELS.map(l => (
            <button key={l.id} className={level === l.id ? "on" : ""} onClick={() => setLevel(l.id)}>{l.jp}</button>
          ))}
        </div>
        <input className="inp" style={{ maxWidth: 210 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari partikel atau kalimat…" aria-label="Cari partikel akhir" />
        <button className={onlyDialog ? "chip on" : "chip"} onClick={() => setOnlyDialog(v => !v)}>🎬 Hanya dialog</button>
        <label className="ctl-row" style={{ marginLeft: "auto", cursor: "pointer" }}>
          Buka semua
          <button className={openAll ? "sw on" : "sw"} role="switch" aria-checked={openAll} aria-label="Buka semua kartu partikel" onClick={() => setOpenAll(v => !v)} />
        </label>
      </div>

      <div className="toolbar" style={{ gap: 8 }}>
        <span className="chip gold static">{shown.length} tingkat · {shown.reduce((n, x) => n + x.groups.length, 0)} partikel</span>
        <span className="chip static">{shownSent} kalimat ditampilkan</span>
        <span className="chip green static">Total {END_TOTAL} kalimat</span>
        <span className="chip blue static">🎬 {END_DIALOGS} dialog</span>
      </div>

      <nav className="rule-nav" aria-label="Navigasi tingkat">
        {REG_LEVELS.map(l => (
          <a key={l.id} href={`#ep-${l.id}`} className="rule-anchor" onClick={() => setLevel("all")}>{l.jp} {l.name}</a>
        ))}
        <span className="rule-nav-stat">klik kalimat untuk mendengar</span>
      </nav>

      {shown.length === 0 && <div className="empty">Belum ada yang cocok dengan “{q}”. Coba kata seperti <b>jan</b>, <b>よね</b>, atau <b>maaf</b>.</div>}

      {shown.map(({ level: l, note, groups }) => (
        <section key={l.id} id={`ep-${l.id}`} className="rule-sec">
          <div className="ep-lvhead" style={{ borderLeftColor: l.color }}>
            <span className="ep-lvjp jp" style={{ color: l.color }}>{l.jp}</span>
            <div className="ep-lvt">
              <b>{l.name}</b>
              <small>{l.who}</small>
            </div>
            <span className="ep-lvn">{groups.length} partikel</span>
          </div>
          <p className="ep-lvnote">{note}</p>

          <div className="ep-grid">
            {groups.map((g: EndParticle) => {
              const on = isOpen(g.id);
              return (
                <div key={g.id} className={`card ep-card ${on ? "open" : ""}`} style={{ borderLeftColor: l.color }}>
                  <button className="ep-head" onClick={() => toggle(g.id)} aria-expanded={on}>
                    <span className={`ep-mark jp ${g.opener ? "long" : ""}`} style={{ color: l.color }}>{g.mark}</span>
                    <span className="ep-t">
                      <b>{g.name}</b>
                      <small>{g.feel}</small>
                    </span>
                    <span className="ep-count">{g.sentences.length}</span>
                    <span className={`chev ${on ? "open" : ""}`}>▾</span>
                  </button>
                  {on && (
                    <div className="ep-body">
                      <div className="ep-meta">
                        <div><p className="mini-label">Dipakai saat</p><p>{g.when}</p></div>
                        <div><p className="mini-label" style={{ color: "var(--danger)" }}>Sebaiknya hindari</p><p>{g.avoid}</p></div>
                      </div>
                      {g.tone && <p className="trap"><b>⚠ Catatan nada:</b> {g.tone}</p>}
                      {g.opener && <p className="trap"><b>⚠ Posisi:</b> ini pembuka kalimat, bukan partikel akhir. Letaknya selalu di depan.</p>}
                      <p className="mini-label" style={{ marginTop: 16 }}>Kalimat percakapan — klik untuk mendengar</p>
                      <div className="ep-sents">
                        {g.sentences.map(x => (
                          <div key={x.id} className="ep-sent">
                            <button className="ep-sent-main" onClick={() => speak(x.jp)}>
                              <span className="ep-sent-jp jp">{x.jp}</span>
                              <span className="ep-sent-r">{x.romaji}</span>
                              <span className="ep-sent-a">{x.arti}</span>
                              <span className="ep-sent-spk">🔊</span>
                            </button>
                            <p className="ep-sent-note">{x.note}</p>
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
        </section>
      ))}

      <div className="cta-row" style={{ marginTop: 20 }}>
        <Link href="/latihan" className="btn btn-primary">練 Uji partikel akhir →</Link>
        <Link href="/materi?sub=2.18" className="btn">← Sopan &amp; Santai</Link>
        <Link href="/materi?sub=2.11" className="btn">語 Kalimat percakapan →</Link>
      </div>
    </Reveal>
  );
}