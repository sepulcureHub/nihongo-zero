"use client";
import { MINNA_ARCHIVE_BASE, MINNA_BOOKS, MINNA_LESSONS, MINNA_SECTIONS, MINNA_BATCHES } from "@/lib/minna";
import Link from "next/link";
import { Reveal } from "@/components/ui";
export default function MinnaClient() {
  const totalLessons = MINNA_LESSONS.length;
  const totalArchivePages = MINNA_BOOKS.reduce((n, b) => n + b.pages, 0);
  return (
    <>
      <Reveal className="page-head mn-head">
        <span className="mn-hero-kanji" aria-hidden>皆</span>
        <div className="mn-head-t">
          <p className="eyebrow"><span className="kanji-badge">皆</span> Minna no Nihongo · みんなの日本語</p>
          <h1>Minna no Nihongo — buku teks legendaris, kini menetap di app lu</h1>
          <p className="lead">{totalLessons} pelajaran terstruktur dari dua buku terbitan 3A Corporation, versi Terjemahan &amp; Keterangan Tata Bahasa berbahasa Indonesia. Halaman ini pusatnya: baca pelajarannya, lalu impor kosakata, dialog, dan pola kalimatnya ke sistem NIHONGO ZERO yang sudah lu punya.</p>
          <div className="head-row">
            <span className="chip gold static">2 buku · {totalLessons} pelajaran</span>
            <span className="chip static">{totalArchivePages} halaman arsip</span>
            <span className="chip green static">Bahasa Indonesia</span>
            <span className="chip blue static">Terjemahan &amp; Tata Bahasa</span>
          </div>
        </div>
      </Reveal>
      <Reveal delay={60}>
        <div className="card prose">
          <p>Minna no Nihongo adalah buku teks bahasa Jepang yang paling banyak dipakai di kelas dan lembaga pelatihan di seluruh dunia, termasuk Indonesia. Yang lu lihat di sini adalah volume pendampingnya: <b>Terjemahan dan Keterangan Tata Bahasa</b>. Isinya bukan dialog penuh dalam bahasa Jepang, melainkan <b>kosa kata dengan terjemahan, penjelasan pola kalimat yang runtut, dan catatan pemakaian</b> — persis bahan yang lu butuh untuk paham, bukan sekadar meniru.</p>
          <p>Materinya diambil dari arsip terbuka <b>renren-archive</b> (skema JSON per halaman), jadi tiap pelajaran dibaca langsung dari sumbernya saat lu membukanya. Kosakata, dialog, dan pola yang lu temukan di sini nantinya bisa diimpor ke Kamus, Kalimat Percakapan, dan Latihan — masuk ke jadwal tinjauan yang sama dengan materi Fase 1 dan 2 lu.</p>
          <div className="cta-row">
            <Link href="/minna/intro" className="btn btn-primary">📖 Mulai Pengenalan</Link>
            <a href={MINNA_ARCHIVE_BASE} target="_blank" rel="noopener noreferrer" className="btn">🌐 Buka arsip sumber</a>
            <a href="https://github.com/nemuirenren/renren-archive" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub renren-archive</a>
          </div>
        </div>
      </Reveal>
      <Reveal delay={90}>
        <div className="sec-head" style={{ marginTop: 26 }}>
          <span className="kanji-badge">本</span>
          <div><h2>Dua buku, satu jalur yang sambung</h2><p>Buku I membangun dasarnya, Buku II meneruskan sampai lu siap menghadapi materi ujian. Nomor pelajarannya berurutan tanpa putus.</p></div>
        </div>
      </Reveal>
      <div className="grid g2">
        {MINNA_BOOKS.map((b, i) => (
          <Reveal key={b.id} delay={120 + i * 70}>
            <div className="card" style={{ borderLeft: `3px solid ${i === 0 ? "var(--red)" : "var(--blue)"}`, height: "100%" }}>
              <p className="mini-label" style={{ color: i === 0 ? "var(--red)" : "var(--blue)" }}>Buku {b.num} · {b.jp}</p>
              <h3 style={{ fontSize: 18 }}>{b.title}{b.edition ? ` (${b.edition})` : ""}</h3>
              <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>Pelajaran {b.lessonRange[0]}–{b.lessonRange[1]} · {b.pages} halaman arsip · bahasa {b.lang}</p>
              <div className="toolbar" style={{ marginTop: 12, marginBottom: 0, gap: 6 }}>
                <span className="chip static">{b.lessons} pelajaran</span>
                <span className="chip static">4 seksi / pelajaran</span>
              </div>
                {b.num === 1
                ? <div className="cta-row" style={{ marginTop: 12 }}>
                    <Link href="/minna/intro" className="btn btn-primary btn-sm">📖 Mulai Pengenalan →</Link>
                    <Link href="/minna/bab-1" className="btn btn-sm">📘 Bab 1</Link>
                  </div>
                : <p className="slot-tail" style={{ marginTop: 12 }}>Reader Pelajaran 26–50 menyusul setelah Buku I.</p>}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={90}>
        <div className="sec-head" style={{ marginTop: 26 }}>
          <span className="kanji-badge">構</span>
          <div><h2>Anatomi satu pelajaran</h2><p>Setiap pelajaran dari nomor 1 sampai 50 dibangun dari empat seksi yang sama, jadi ritmenya konsisten dari awal sampai akhir.</p></div>
        </div>
      </Reveal>
      <div className="grid g4">
        {MINNA_SECTIONS.map((s, i) => (
          <Reveal key={s.no} delay={i * 60}>
            <div className="card" style={{ height: "100%" }}>
              <p className="mini-label">{s.no} · {s.jp}</p>
              <h3 style={{ fontSize: 15 }}>{s.label}</h3>
              <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={90}>
        <div className="sec-head" style={{ marginTop: 26 }}>
          <span className="kanji-badge">計</span>
          <div><h2>Rencana integrasi ke app</h2><p>Minna tidak berdiri sendiri — tiap potongannya akan masuk ke sistem yang sudah lu punya, selangkah demi selangkah.</p></div>
        </div>
      </Reveal>
      <div className="grid" style={{ gap: 12 }}>
        {MINNA_BATCHES.map((b, i) => (
          <Reveal key={b.id} delay={i * 50}>
            <div className="card mn-batch-row">
              <span className="mn-batch-id">{b.id.slice(1)}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <b style={{ fontSize: 14 }}>{b.id} · {b.label}</b>
                <p className="muted" style={{ fontSize: 12, marginTop: 2 }}>{b.desc}</p>
              </div>
              <span className={`chip static mn-batch-status ${b.status === "aktif" ? "green" : ""}`}>{b.status === "aktif" ? "● sedang dibangun" : "menyusul"}</span>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={120}>
        <p className="trap" style={{ marginTop: 18 }}>
          <b>⚠ Sumber &amp; hak cipta:</b> Minna no Nihongo adalah hak cipta 3A Corporation. Teks diambil dari arsip renren-archive (perlu koneksi internet saat membuka pelajaran) dan ditampilkan untuk belajar pribadi, bukan untuk dikomersialkan. Suara yang lu dengar dihasilkan Web Speech API bawaan browser, bukan audio asli bukunya.
        </p>
      </Reveal>
    </>
  );
}