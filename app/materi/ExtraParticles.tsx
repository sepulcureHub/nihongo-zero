"use client";
import { useState } from "react";
import Link from "next/link";
import { EXTRA_PARTICLES } from "@/lib/grammarExtra";
import { useStore } from "@/lib/store";
import { blip } from "@/lib/audio";
import { Reveal } from "@/components/ui";

export default function ExtraParticles() {
  const extraKnown = useStore(s => s.extraKnown);
  const toggleExtra = useStore(s => s.toggleExtra);
  const [open, setOpen] = useState<string>(EXTRA_PARTICLES[0].id);
  const known = EXTRA_PARTICLES.filter(p => extraKnown[p.id]).length;
  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">補</span>
        <div><h2>Partikel pelengkap — 補助助詞</h2>
          <p>Tujuh partikel yang melengkapi sembilan partikel inti. Semuanya sudah disebut di sub-bab Aturan Pemakaian, dan di sini masing-masing punya aturan lengkap sendiri.</p></div>
      </div>

      <div className="card prose">
        <p>Sembilan partikel inti menyelesaikan peran dasar kalimat. Tapi kalimat Jepang yang nyata butuh tujuh partikel tambahan ini untuk menyatakan <b>contoh yang belum habis</b>, <b>rentang awal dan akhir</b>, <b>perbandingan</b>, <b>pertanyaan</b>, serta <b>nada bicara</b>.</p>
        <p>Tiga di antaranya bekerja di tingkat frasa seperti partikel inti: <b>や</b> untuk daftar contoh, <b>から</b> dan <b>まで</b> untuk rentang, <b>より</b> untuk pembanding. Tiga sisanya bekerja di ujung kalimat dan mengatur hubungan dengan pendengar: <b>か</b> bertanya, <b>ね</b> mengajak setuju, <b>よ</b> memberi tahu. Membedakan dua kelompok ini penting karena kesalahan di kelompok kedua tidak merusak struktur, tapi merusak kesopanan.</p>
        <p className="muted">Sesuai aturan halaman Materi, sub-bab ini hanya berisi aturan dan cetakan pola. Semua contoh kalimat ada di <Link href="/materi?sub=2.11" style={{ color: "var(--blue)", fontWeight: 700 }}>Kalimat Percakapan</Link>, dan semua ujian ada di <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>halaman Latihan</Link> dengan sumber <b>Partikel Pelengkap</b>.</p>
      </div>

      <div className="toolbar" style={{ marginTop: 18 }}>
        <span className="chip gold static">Sudah paham <b>{known}/7</b></span>
        <Link href="/materi?sub=2.12" className="chip">則 Aturan pemakaian inti →</Link>
        <Link href="/latihan" className="chip">練 Uji partikel pelengkap →</Link>
      </div>

      <div className="pgrid">
        {EXTRA_PARTICLES.map(p => {
          const on = open === p.id, done = !!extraKnown[p.id];
          return (
            <div key={p.id} className={`card pcard ${on ? "open" : ""} ${done ? "done" : ""}`} style={{ borderLeftColor: p.color }}>
              <button className="pcard-head" onClick={() => setOpen(on ? "" : p.id)} aria-expanded={on}>
                <span className="pcard-jp jp" style={{ color: p.color }}>{p.jp}</span>
                <span className="pcard-t"><b>{p.name}</b><small>{p.romaji} · {p.role}</small></span>
                {done && <span className="pcard-check">✓</span>}
                <span className={`chev ${on ? "open" : ""}`}>▾</span>
              </button>
              {on && (
                <div className="pcard-body">
                  <p style={{ fontSize: 13 }}>{p.rule}</p>
                  {p.trap && <p className="trap"><b>⚠ Jebakan:</b> {p.trap}</p>}
                  <div className="pd-uses">
                    {p.uses.map((u, i) => (
                      <div key={u.title} className="pd-use" style={{ borderLeftColor: p.color }}>
                        <div className="pd-use-head">
                          <span className="pd-no">{String(i + 1).padStart(2, "0")}</span>
                          <b>{u.title}</b>
                          <code className="pd-form jp" style={{ color: p.color }}>{u.form}</code>
                        </div>
                        <p>{u.explain}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mini-label" style={{ marginTop: 16 }}>Bedanya dengan yang lain</p>
                  <div className="pd-cmps">
                    {p.compare.map(c => (
                      <div key={c.other} className="pd-cmp">
                        <span className="pd-cmp-jp jp">{c.other}</span>
                        <p>{c.note}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mini-label" style={{ marginTop: 16 }}>Kesalahan yang sering terjadi</p>
                  <ul className="pd-mist">{p.mistakes.map((m, i) => <li key={i}>{m}</li>)}</ul>
                  <div className="pd-mem"><p className="mini-label">Cara mengingat</p><p>{p.memory}</p></div>
                  <button className={`btn btn-block btn-sm ${done ? "btn-ok" : "btn-primary"}`} style={{ marginTop: 14 }}
                    onClick={() => { toggleExtra(p.id); if (!done) blip(true); }}>
                    {done ? `✓ ${p.jp} sudah paham — klik untuk membatalkan` : `Tandai ${p.jp} sudah paham`}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}