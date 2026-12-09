"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { DEMO_ROWS, DEMO_DISTS, DEMO_EXAMPLES, DEMO_PSYCH, type DemoDist } from "@/lib/demonstratives";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

export default function Demonstratives() {
  const [dist, setDist] = useState<DemoDist>("ko");
  const [row, setRow] = useState("mono");
  const [cell, setCell] = useState(0);
  const [politeView, setPoliteView] = useState(false);

  const activeRow = DEMO_ROWS.find(r => r.id === row)!;
  const distMeta = DEMO_DISTS.find(d => d.id === dist)!;
  const shownRows = useMemo(() => (politeView ? DEMO_ROWS.filter(r => r.id === "basho" || r.id === "houi") : DEMO_ROWS), [politeView]);
  const activeCell = activeRow.cells[cell];
  const examples = DEMO_EXAMPLES.filter(x => x.row === row);

  const selectCell = (ri: string, ci: number) => {
    setRow(ri); setCell(ci);
    setDist(DEMO_DISTS[ci].id);
    const r = DEMO_ROWS.find(x => x.id === ri)!;
    speak(r.cells[ci].jp);
  };

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">指</span>
        <div><h2>Kata tunjuk &amp; kata tanya — こそあど</h2>
          <p>Enam baris, empat kolom, satu sistem. Pilih posisi jaraknya atau klik sel mana pun di peta untuk melihat makna, aturan, dan contoh kalimatnya.</p></div>
      </div>

      <div className="card prose">
        <p>Bahasa Indonesia cuma punya dua kata tunjuk: <b>ini</b> dan <b>itu</b>. Bahasa Jepang punya tiga, plus satu bentuk tanya. Yang membedakan bukan jauhnya dalam meter, tapi <b>siapa yang lebih dekat</b> — lu, lawan bicara, atau tidak keduanya.</p>
        <p>Sistemnya rapi: awalan <b>こ</b> untuk sisi pembicara, <b>そ</b> untuk sisi pendengar, <b>あ</b> untuk yang jauh dari keduanya, dan <b>ど</b> untuk bertanya. Awalan itu lalu dipasangkan dengan akhiran yang menentukan jenisnya: れ untuk benda, の untuk menempel kata benda, こ untuk tempat, ちら untuk arah dan orang.</p>
        <p>Yang perlu diperhatikan: jaraknya tidak selalu fisik. Kalau lawan bicara baru menyebut sesuatu, lu pakai <b>その</b> walau bendanya tidak ada di ruangan. Kalau lu dan dia sama-sama pernah mengalaminya, lu pakai <b>あの</b>. Bagian itu ada di bawah, terpisah dari peta fisik.</p>
        <p className="muted">Halaman ini alat bantu, bukan ujian. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Kata Tunjuk</b>. Tingkat kesopanan ada di <Link href="/materi?sub=2.18" style={{ color: "var(--blue)", fontWeight: 700 }}>Sopan &amp; Santai →</Link></p>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Peta jarak — klik posisi untuk menyorot satu kolom penuh</p>
        <div className="dm-dists">
          {DEMO_DISTS.map(d => (
            <button key={d.id} className={`dm-dist ${dist === d.id ? "on" : ""}`} onClick={() => { setDist(d.id); setCell(DEMO_DISTS.findIndex(x => x.id === d.id)); }}
              style={dist === d.id ? { borderColor: d.color, background: `color-mix(in srgb, ${d.color} 13%, var(--ink2))` } : undefined}>
              <span className="dm-dist-jp jp" style={{ color: d.color }}>{d.prefix}</span>
              <b>{d.label}</b>
              <small>{d.who}</small>
            </button>
          ))}
        </div>
        <p className="dm-dist-rule" style={{ borderLeftColor: distMeta.color }}>{distMeta.rule}</p>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="srs-head" style={{ marginBottom: 12 }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p className="mini-label">Peta こそあど · {shownRows.length} baris × 4 kolom</p>
            <p className="muted" style={{ fontSize: 12 }}>Klik sel untuk mendengar sekaligus membuka detail dan contoh kalimatnya.</p>
          </div>
          <label className="ctl-row" style={{ cursor: "pointer" }}>
            Hanya tempat &amp; arah
            <button className={politeView ? "sw on" : "sw"} role="switch" aria-checked={politeView} aria-label="Hanya baris tempat dan arah" onClick={() => setPoliteView(v => !v)} />
          </label>
        </div>
        <div className="dm-grid">
          <div className="dm-head">
            <span />
            {DEMO_DISTS.map(d => <span key={d.id} className="dm-head-cell" style={{ color: d.color }}>{d.prefix} · {d.label}</span>)}
          </div>
          {shownRows.map(r => (
            <div key={r.id} className="dm-row">
              <button className="dm-row-label" onClick={() => { setRow(r.id); setCell(0); }}>
                <b className="jp">{r.jp}</b><small>{r.label}</small>
              </button>
              {r.cells.map((c, ci) => (
                <button key={c.jp} className={`dm-cell ${row === r.id && cell === ci ? "on" : ""} ${DEMO_DISTS[ci].id === dist ? "lit" : ""}`}
                  onClick={() => selectCell(r.id, ci)}
                  style={row === r.id && cell === ci ? { borderColor: DEMO_DISTS[ci].color, background: `color-mix(in srgb, ${DEMO_DISTS[ci].color} 16%, var(--ink2))` } : undefined}>
                  <b className="jp">{c.jp}</b>
                  <small>{c.romaji}</small>
                  {c.polite && <i className="dm-polite">敬</i>}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="dm-detail" style={{ borderLeftColor: distMeta.color }}>
          <div className="dm-detail-head">
            <b className="dm-detail-jp jp" style={{ color: distMeta.color }}>{activeCell.jp}</b>
            <div style={{ flex: 1, minWidth: 160 }}>
              <p className="mini-label" style={{ color: distMeta.color }}>{activeRow.jp} · {activeRow.label} · {distMeta.label}</p>
              <b style={{ fontSize: 15 }}>{activeCell.arti}</b>
              <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{activeCell.romaji}</p>
            </div>
            <button className="btn btn-sm" onClick={() => speak(activeCell.jp)}>🔊 Dengar</button>
          </div>
          <div className="ep-meta" style={{ marginTop: 12 }}>
            <div><p className="mini-label">Fungsi baris ini</p><p>{activeRow.use}</p></div>
            <div><p className="mini-label" style={{ color: "var(--warn)" }}>Yang perlu diperhatikan</p><p>{activeRow.note}</p></div>
          </div>
        </div>
        <p className="mini-label" style={{ marginTop: 16 }}>Contoh kalimat baris {activeRow.label}</p>
        <div className="ep-sents">
          {examples.map(x => (
            <div key={x.id} className="ep-sent">
              <button className="ep-sent-main" onClick={() => speak(x.jp)}>
                <span className="ep-sent-jp jp">{x.jp}</span>
                <span className="ep-sent-r">{x.romaji}</span>
                <span className="ep-sent-a">{x.arti}</span>
                <span className="ep-sent-spk">🔊</span>
              </button>
              <p className="ep-sent-note">{x.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Jarak psikologis — saat bendanya tidak ada di ruangan</p>
        <p className="muted" style={{ fontSize: 12 }}>Ini bagian yang tidak bisa dijelaskan dengan peta fisik. Yang ditunjuk adalah informasi atau ingatan, bukan benda.</p>
        <div className="dm-psych">
          {DEMO_PSYCH.map(p => (
            <button key={p.id} className="dm-psych-card" onClick={() => speak(p.jp)}>
              <b>{p.title}</b>
              <p className="muted" style={{ fontSize: 12 }}>{p.rule}</p>
              <span className="dm-psych-jp jp">{p.jp}</span>
              <small>{p.romaji}</small>
              <em>{p.arti}</em>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Tempat biasa versus arah sopan</p>
        <div className="vtbl">
          {DEMO_ROWS.find(r => r.id === "basho")!.cells.map((c, i) => {
            const h = DEMO_ROWS.find(r => r.id === "houi")!.cells[i];
            return (
              <div key={c.jp} className="vrow static">
                <b className="vrow-a">{DEMO_DISTS[i].label}</b>
                <button className="dm-swap jp" onClick={() => speak(c.jp)}>{c.jp}</button>
                <button className="dm-swap jp" style={{ color: "var(--blue)" }} onClick={() => speak(h.jp)}>{h.jp}</button>
                <span className="vrow-n">{i === 3 ? "どちら juga untuk menanyakan siapa dengan hormat" : "こちら系 standar layanan dan tempat kerja"}</span>
              </div>
            );
          })}
        </div>
        <div className="cta-row" style={{ marginTop: 18 }}>
          <Link href="/latihan" className="btn btn-primary">練 Uji kata tunjuk →</Link>
          <Link href="/materi?sub=2.23" className="btn">← Kata sifat</Link>
          <Link href="/materi?sub=2.18" className="btn">敬 Sopan &amp; Santai →</Link>
        </div>
      </div>
    </Reveal>
  );
}