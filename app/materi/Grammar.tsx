"use client";
import Link from "next/link";
import { PARTICLES, PATTERNS, PARTICLE_MAP } from "@/lib/grammar";
import { useStore } from "@/lib/store";
import { blip } from "@/lib/audio";
import { Reveal } from "@/components/ui";

export function ParticleIntro() {
  const grammarKnown = useStore(s => s.grammarKnown);
  const conversations = useStore(s => s.conversations);
  const known = PARTICLES.filter(p => grammarKnown[p.id]).length;
  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">文</span>
        <div><h2>Pengantar partikel — 助詞の役割</h2>
          <p>Peta besar dulu: apa itu partikel, kenapa dia menentukan makna, dan bagaimana sembilan partikel inti saling membagi tugas. Setiap partikel punya sub-bab sendiri di bawah bab ini.</p></div>
      </div>

      <div className="card prose">
        <p>Dalam bahasa Indonesia, urutan kata yang menentukan makna: &quot;anjing menggigit orang&quot; beda total dari &quot;orang menggigit anjing&quot;. Bahasa Jepang tidak bekerja begitu. Yang menentukan peran sebuah kata adalah <b>partikel</b> — kata kecil yang ditempel di belakangnya. Selama partikelnya benar, urutannya bisa digeser tanpa mengubah makna inti.</p>
        <p>Itu sebabnya partikel bukan hiasan, tapi <b>rangka kalimat</b>. Kalau lu salah partikel, lawan bicara bisa salah menangkap siapa melakukan apa ke siapa, walaupun semua kosakatanya benar. Sebaliknya, kalau partikel lu tepat, kalimat yang panjang dan bertingkat pun tetap jernih.</p>
        <p>Sembilan partikel di bab ini membagi tugas dengan cukup rapi: <b>は</b> mengatur topik pembicaraan, <b>が</b> menyorot pelaku, <b>を</b> menandai sasaran tindakan, <b>に</b> menunjuk titik, <b>で</b> menandai panggung dan alat, <b>へ</b> menunjuk arah, <b>と</b> mengikat &quot;dan / dengan&quot;, <b>も</b> menambahkan &quot;juga&quot;, dan <b>の</b> menyambung kata benda. Pegang peta ini, lalu masuk ke sub-bab masing-masing buat detailnya.</p>
        <p className="muted">Semua contoh kalimat dan percakapan sengaja <b>tidak</b> ditaruh di sub-bab teori. Semuanya berkumpul di <Link href="/materi?sub=2.11" style={{ color: "var(--blue)", fontWeight: 700 }}>Kalimat Percakapan →</Link>. Syarat pakai, kombinasi yang sah dan dilarang, urutan blok, serta prosedur menyusun kalimat ada di <Link href="/materi?sub=2.12" style={{ color: "var(--blue)", fontWeight: 700 }}>Aturan Pemakaian →</Link>. Buat menguji diri, semua latihan ada di <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>halaman Latihan →</Link>.</p>
      </div>

      <div className="toolbar" style={{ marginTop: 18 }}>
        <span className="chip gold static">Dipahami <b>{known}/9</b></span>
        <span className="chip static">{conversations.length} kalimat percakapan</span>
        <Link href="/materi?sub=2.12" className="chip">則 Aturan pemakaian →</Link>
        <Link href="/materi?sub=2.11" className="chip">語 Kalimat percakapan →</Link>
      </div>

      <div className="pnav">
        {PARTICLES.map(p => (
          <Link key={p.id} href={`/materi?sub=${p.sub}`} className={`pnav-item ${grammarKnown[p.id] ? "on" : ""}`}
            style={{ borderLeftColor: p.color }}>
            <span className="pnav-jp jp" style={{ color: p.color }}>{p.jp}</span>
            <span className="pnav-t"><b>{p.romaji} · {p.name}</b><small>{p.role}</small></span>
            {grammarKnown[p.id] && <span className="pnav-check">✓</span>}
          </Link>
        ))}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">6 pola kalimat — kerangka, bukan contoh</p>
        <p className="muted" style={{ fontSize: 12 }}>Ini cetakan kalimat. Isinya lu ambil dari sub-bab Kalimat Percakapan, aturan lengkapnya di sub-bab Aturan Pemakaian.</p>
        <div className="ptgrid">
          {PATTERNS.map(pt => (
            <div key={pt.id} className="ptcard">
              <b className="jp ptform">{pt.form}</b>
              <p className="ptarti">{pt.arti}</p>
              <p className="muted" style={{ fontSize: 11 }}>{pt.note}</p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function ParticleDetail({ pid }: { pid: string }) {
  const p = PARTICLE_MAP[pid];
  const grammarKnown = useStore(s => s.grammarKnown);
  const toggleGrammar = useStore(s => s.toggleGrammar);
  const conversations = useStore(s => s.conversations);
  if (!p) return null;
  const done = !!grammarKnown[p.id];
  const idx = PARTICLES.findIndex(x => x.id === p.id);
  const prev = PARTICLES[idx - 1], next = PARTICLES[idx + 1];
  const count = conversations.filter(c => c.pid === p.id).length;
  return (
    <Reveal>
      <div className="sec-head">
        <span className="kanji-badge" style={{ background: `linear-gradient(135deg,${p.color},color-mix(in srgb,${p.color} 60%,black))` }}>{p.jp}</span>
        <div><h2>{p.jp} — {p.name}</h2><p>Dibaca <b>{p.romaji}</b> · {p.role}</p></div>
      </div>

      <div className="card prose">
        <p>{p.intro}</p>
        {p.trap && <p className="trap"><b>⚠ Jebakan ejaan:</b> {p.trap}</p>}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Fungsi detail — {p.uses.length} pemakaian</p>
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
      </div>

      <div className="grid g2" style={{ marginTop: 18 }}>
        <div className="card">
          <p className="mini-label">Beda dengan partikel lain</p>
          <div className="pd-cmps">
            {p.compare.map(c => (
              <div key={c.other} className="pd-cmp">
                <span className="pd-cmp-jp jp">{c.other}</span>
                <p>{c.note}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <p className="mini-label">Kesalahan yang sering kejadian</p>
          <ul className="pd-mist">
            {p.mistakes.map((m, i) => <li key={i}>{m}</li>)}
          </ul>
          <div className="pd-mem">
            <p className="mini-label">Cara ingat</p>
            <p>{p.memory}</p>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="srs-head" style={{ marginBottom: 0 }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p className="mini-label">Lanjut ke mana?</p>
            <p className="muted" style={{ fontSize: 12 }}>Ada <b>{count}</b> kalimat percakapan yang memakai partikel ini. Syarat pakai &amp; kombinasi lengkap ada di sub-bab Aturan Pemakaian; semua ujian ada di halaman Latihan.</p>
          </div>
          <div className="cta-row" style={{ marginTop: 0 }}>
            <Link href="/materi?sub=2.12" className="btn btn-sm">則 Aturan pakai →</Link>
            <Link href={`/materi?sub=2.11&pid=${p.id}`} className="btn btn-sm">語 Lihat {count} kalimat →</Link>
            <Link href="/latihan" className="btn btn-sm">練 Uji di Latihan →</Link>
          </div>
        </div>
        <button className={`btn btn-block ${done ? "btn-ok" : "btn-primary"}`} style={{ marginTop: 16 }}
          onClick={() => { toggleGrammar(p.id); if (!done) blip(true); }}>
          {done ? `✓ ${p.jp} udah paham (klik buat batalin)` : `Tandai ${p.jp} paham`}
        </button>
      </div>

      <div className="sub-nav">
        {prev ? <Link className="btn" href={`/materi?sub=${prev.sub}`}>← {prev.jp} {prev.romaji}</Link> : <Link className="btn" href="/materi?sub=2.1">← Pengantar</Link>}
        {next ? <Link className="btn btn-primary" href={`/materi?sub=${next.sub}`}>{next.jp} {next.romaji} →</Link> : <Link className="btn btn-primary" href="/materi?sub=2.11">Kalimat percakapan →</Link>}
      </div>
    </Reveal>
  );
}