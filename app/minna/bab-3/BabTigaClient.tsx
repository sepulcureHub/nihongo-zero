"use client";
import { useState } from "react";
import Link from "next/link";
import { BAB3_DEMONSTRATIVES, BAB3_VOCAB, BAB3_EXTRA, BAB3_CONVERSATION, BAB3_PATTERNS, BAB3_QA, BAB3_DIALOG, BAB3_DIALOG_TITLE, BAB3_DIALOG_SCENE, BAB3_FLOORS, BAB3_GRAMMAR, BAB3_DEPT_NOTE, type B3Word } from "@/lib/minnaBab3";
import { Reveal } from "@/components/ui";
import { speak, speakSeq } from "@/lib/audio";
import { useStore, useUI } from "@/lib/store";
import { flushSave } from "@/lib/cloudSync";
const IMPORT_TOTAL = BAB3_DEMONSTRATIVES.length + BAB3_VOCAB.length + BAB3_EXTRA.length + BAB3_CONVERSATION.length;
export default function BabTigaClient() {
  const [tab, setTab] = useState<"vocab" | "grammar" | "dialog" | "ref">("vocab");
  const [importing, setImporting] = useState(false);
  const vocab = useStore(s => s.vocab);
  const saveVocab = useStore(s => s.saveVocab);
  const audio = useStore(s => s.audio);
  const toast = useUI(s => s.toast);
  const say = (text: string) => { if (audio) speak(text); };
  const sayAll = (lines: { jp: string }[]) => { if (audio) speakSeq(lines.map(l => l.jp)); };
  const importAll = async () => {
    setImporting(true);
    const have = new Set(vocab.map(v => v.id));
    const seen = new Set(vocab.map(v => v.jp));
    const batch: { id: string; jp: string; romaji: string; arti: string; note: string }[] = [];
    const push = (id: string, x: B3Word, tag: string) => batch.push({ id, jp: x.kanji || x.jp, romaji: x.r, arti: x.id, note: x.note ? `${tag} — ${x.note}` : tag });
    BAB3_DEMONSTRATIVES.forEach((x, i) => push(`mnn3d-${i + 1}`, x, "Minna I · Bab 3 · kata tunjuk"));
    BAB3_VOCAB.forEach((x, i) => push(`mnn3-${i + 1}`, x, "Minna I · Bab 3"));
    BAB3_EXTRA.forEach((x, i) => push(`mnn3x-${i + 1}`, x, "Minna I · Bab 3 · 練習 C"));
    BAB3_CONVERSATION.forEach((x, i) => push(`mnn3c-${i + 1}`, x, "Minna I · Bab 3 · percakapan"));
    let added = 0, skipped = 0, failed = 0;
    for (const b of batch) {
      try {
        if (!b.jp || !b.romaji || !b.arti) { skipped++; continue; }
        if (seen.has(b.jp) && !have.has(b.id)) { skipped++; continue; }
        if (!have.has(b.id)) added++;
        seen.add(b.jp);
        saveVocab({ id: b.id, jp: b.jp, romaji: b.romaji, arti: b.arti, cat: "buatan", note: b.note, custom: true });
      } catch { failed++; }
    }
    await flushSave();
    setImporting(false);
    toast(added ? `✓ ${added} kata Bab 3 masuk Kamus${skipped ? `, ${skipped} dilewati` : ""}${failed ? `, ${failed} gagal` : ""}.` : "Semua kata Bab 3 sudah ada di Kamus — datanya diperbarui.");
  };
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">三</span> Minna no Nihongo I · Pelajaran 3</p>
        <h1>Tempat &amp; Lokasi — ここ・そこ・あそこ・どちら</h1>
        <p className="lead">Pelajaran ketiga ngenalin sistem kata tunjuk tempat dan kata tanya lokasi, plus kosakata yang lu butuh saat nyasar di toserba, stasiun, atau kantor: lift, tangga, toilet, meja informasi, dan angka harga sampai puluhan ribu yen. Halaman ini murni materi — semua pengujian ada di halaman Latihan.</p>
        <div className="head-row">
          <span className="chip gold static">{IMPORT_TOTAL} kosakata</span>
          <span className="chip static">{BAB3_GRAMMAR.length} tata bahasa</span>
          <span className="chip green static">10 contoh kalimat</span>
          <span className="chip blue static">{BAB3_FLOORS.length} lantai toserba</span>
          <Link href="/latihan" className="chip">練 Latihan soal →</Link>
        </div>
      </Reveal>
      <Reveal delay={60}>
        <div className="toolbar" style={{ marginBottom: 18 }}>
          <button className={`btn ${tab === "vocab" ? "btn-primary" : ""}`} onClick={() => setTab("vocab")}>語 Kosakata</button>
          <button className={`btn ${tab === "grammar" ? "btn-primary" : ""}`} onClick={() => setTab("grammar")}>文法 Tata Bahasa</button>
          <button className={`btn ${tab === "dialog" ? "btn-primary" : ""}`} onClick={() => setTab("dialog")}>会話 Dialog</button>
          <button className={`btn ${tab === "ref" ? "btn-primary" : ""}`} onClick={() => setTab("ref")}>参 Referensi</button>
        </div>
      </Reveal>
      {tab === "vocab" && (
        <>
          <Reveal delay={80}>
            <div className="card">
              <p className="mini-label">IMPOR KE SISTEM</p>
              <p className="muted" style={{ fontSize: 12.5, marginTop: 8 }}>Satu klik mengirim {IMPORT_TOTAL} kata Bab 3 ke Kamus akun lu: 8 kata tunjuk tempat, 28 kata lokasi & harga, 6 ekspresi 練習 C, dan 7 nama kota asing. ID-nya tetap, jadi impor ulang cuma memperbarui — nggak bikin dobel.</p>
              <div className="cta-row" style={{ marginTop: 12 }}>
                <button className="btn btn-primary" onClick={() => void importAll()} disabled={importing}>{importing ? "Mengimpor…" : `⇩ Impor ${IMPORT_TOTAL} kata ke Kamus`}</button>
                <Link href="/kamus" className="btn btn-ghost">辞 Buka Kamus</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">指</span>
              <div><h2>Kata Tunjuk Tempat — ここ・そこ・あそこ</h2><p>Delapan kata tunjuk tempat, dibagi jadi dua pasang: biasa vs sopan.</p></div>
            </div>
          </Reveal>
          <div className="grid g4">
            {BAB3_DEMONSTRATIVES.map((v, i) => (
              <Reveal key={v.jp} delay={i * 40}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 22, fontWeight: 700 }}>{v.jp}</p>
                  <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{v.r}</p>
                  <p style={{ fontSize: 13.5, marginTop: 8 }}>{v.id}</p>
                  {v.note && <p className="trap" style={{ fontSize: 11, marginTop: 6 }}>{v.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 10, padding: "4px 8px", fontSize: 12 }} onClick={() => say(v.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={130}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">場</span>
              <div><h2>Kata Tempat &amp; Lokasi</h2><p>28 kata benda yang lu butuh saat navigasi gedung, toserba, atau kota: dari toilet sampai mesin jual otomatis, dari lantai 1 sampai puluhan ribu yen.</p></div>
            </div>
          </Reveal>
          <div className="grid g4">
            {BAB3_VOCAB.map((v, i) => (
              <Reveal key={v.jp} delay={i * 22}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 18, fontWeight: 600 }}>{v.kanji || v.jp}</p>
                  {v.kanji && <p className="jp muted" style={{ fontSize: 14, marginTop: 2 }}>{v.jp}</p>}
                  <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{v.r}</p>
                  <p style={{ fontSize: 13, marginTop: 8 }}>{v.id}</p>
                  {v.note && <p className="trap" style={{ fontSize: 11, marginTop: 6 }}>{v.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => say(v.jp)}>🔊</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={160}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">表</span>
              <div><h2>Ekspresi 練習 C — di toko &amp; restoran</h2><p>Enam ungkapan yang lu pakai saat belanja atau dilayani staf. Dua di antaranya (いらっしゃいませ, どうも) nggak perlu jawaban.</p></div>
            </div>
          </Reveal>
          <div className="grid g2">
            {BAB3_EXTRA.map((v, i) => (
              <Reveal key={v.jp} delay={i * 50}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 15, fontWeight: 600 }}>{v.jp}</p>
                  <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{v.r}</p>
                  <p style={{ fontSize: 13.5, marginTop: 8 }}>{v.id}</p>
                  {v.note && <p className="trap" style={{ fontSize: 11, marginTop: 6 }}>{v.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 10, padding: "4px 8px", fontSize: 12 }} onClick={() => say(v.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={190}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">都</span>
              <div><h2>Nama Kota Asing</h2><p>7 kota asing yang dipakai di dialog & contoh kalimat pelajaran ini.</p></div>
            </div>
          </Reveal>
          <div className="grid g4">
            {BAB3_CONVERSATION.map((v, i) => (
              <Reveal key={v.jp} delay={i * 40}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 17, fontWeight: 600 }}>{v.kanji || v.jp}</p>
                  {v.kanji && <p className="jp muted" style={{ fontSize: 13, marginTop: 2 }}>{v.jp}</p>}
                  <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{v.r}</p>
                  <p style={{ fontSize: 13, marginTop: 8 }}>{v.id}</p>
                  {v.note && <p className="trap" style={{ fontSize: 11, marginTop: 6 }}>{v.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => say(v.jp)}>🔊</button>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      )}
      {tab === "grammar" && (
        <>
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">文</span>
              <div><h2>Tata Bahasa — {BAB3_GRAMMAR.length} Poin</h2><p>Empat pola inti pelajaran ini: menunjuk tempat, menyatakan lokasi, bertanya lokasi, dan menyebut asal barang.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB3_GRAMMAR.map((g, i) => (
              <Reveal key={g.no} delay={i * 60}>
                <div className="card">
                  <div className="sec-head" style={{ marginTop: 0 }}>
                    <span className="kanji-badge">{g.no}</span>
                    <div><h3 style={{ fontSize: 18 }}>{g.title}</h3><p className="muted">{g.formula}</p></div>
                  </div>
                  <p style={{ fontSize: 14, marginTop: 12 }}>{g.body}</p>
                  {g.sub && (
                    <div className="mn-sub">
                      {g.sub.map(s => (
                        <div key={s.label} className="mn-sub-row"><b>{s.label})</b><span style={{ fontSize: 13 }}>{s.body}</span></div>
                      ))}
                    </div>
                  )}
                  {g.note && <p className="trap" style={{ fontSize: 13, marginTop: 12 }}><b>Catatan:</b> {g.note}</p>}
                  {g.ex.length > 0 && (
                    <div style={{ marginTop: 16 }}>
                      <p className="mini-label">Contoh</p>
                      {g.ex.map(ex => (
                        <div key={ex.jp} className="card" style={{ marginTop: 8, padding: 12 }}>
                          <div className="mn-ex-row">
                            {ex.n && <span className="mn-ex-n" aria-hidden>{ex.n}</span>}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <p className="jp" style={{ fontSize: 15 }}>{ex.jp}</p>
                              <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{ex.r}</p>
                              <p style={{ fontSize: 13, marginTop: 6 }}>{ex.id}</p>
                            </div>
                          </div>
                          <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => say(ex.jp)}>🔊 Dengar</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={140}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">型</span>
              <div><h2>Pola Kalimat Dasar</h2><p>Dua pola kerangka yang jadi template seluruh kalimat lokasi di pelajaran ini.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB3_PATTERNS.map((p, i) => (
              <Reveal key={p.jp} delay={i * 60}>
                <div className="card">
                  <p className="jp" style={{ fontSize: 16, fontWeight: 600 }}><b style={{ color: "var(--gold)" }}>{i + 1}.</b> {p.jp}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{p.r}</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>{p.id}</p>
                  <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => say(p.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      )}
      {tab === "dialog" && (
        <>
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">会</span>
              <div><h2>Percakapan — {BAB3_DIALOG_TITLE}</h2><p>Maria belanja anggur di toserba. Dua pramuniaga (A di info, B di counter), dua adegan. Dialog ini tempat semua ekspresi 練習 C dipakai sekaligus.</p></div>
            </div>
          </Reveal>
          <Reveal delay={110}>
            <div className="card">
              <button className="btn btn-primary" style={{ marginBottom: 8 }} onClick={() => sayAll(BAB3_DIALOG)}>🔊 Putar Semua Dialog</button>
              <p className="mn-scene muted">{BAB3_DIALOG_SCENE}</p>
              {BAB3_DIALOG.map((l, i) => (
                <div key={l.jp}>
                  {(i === 0 || BAB3_DIALOG[i - 1].who !== l.who) && (
                    <p className="mn-scene muted" style={{ marginTop: i === 0 ? 0 : 14 }}>· {l.who}</p>
                  )}
                  <div className="card" style={{ marginTop: 8 }}>
                    <p className="jp" style={{ fontSize: 16, fontWeight: 600 }}>{l.jp}</p>
                    <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{l.r}</p>
                    <p style={{ fontSize: 14, marginTop: 8 }}>{l.id}</p>
                    <button className="btn btn-ghost" style={{ marginTop: 12, padding: "4px 8px", fontSize: 12 }} onClick={() => say(l.jp)}>🔊 Dengar</button>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">問</span>
              <div><h2>Contoh Kalimat — {BAB3_QA.length} Pasang</h2><p>Tujuh tanya-jawab dari buku, lengkap dengan romaji dan terjemahannya. Banyak yang terjadi di toserba atau di gedung.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB3_QA.map((qa, i) => (
              <Reveal key={qa.q} delay={i * 50}>
                <div className="card">
                  <p className="mini-label">Contoh {i + 1}</p>
                  <p className="jp" style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{qa.q}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{qa.qr}</p>
                  <p style={{ fontSize: 14, marginTop: 6 }}>{qa.qid}</p>
                  <div style={{ marginTop: 16, padding: 12, background: "var(--surface2)", borderRadius: 8 }}>
                    <p className="mini-label" style={{ color: "var(--green)" }}>Jawaban</p>
                    <p className="jp" style={{ fontSize: 15, fontWeight: 600, marginTop: 8 }}>{qa.a}</p>
                    <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{qa.ar}</p>
                    <p style={{ fontSize: 13, marginTop: 6 }}>{qa.aid}</p>
                  </div>
                  <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                    <button className="btn btn-ghost" style={{ padding: "4px 8px", fontSize: 12 }} onClick={() => say(qa.q)}>🔊 Pertanyaan</button>
                    <button className="btn btn-ghost" style={{ padding: "4px 8px", fontSize: 12 }} onClick={() => say(qa.a)}>🔊 Jawaban</button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      )}
      {tab === "ref" && (
        <>
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">参</span>
              <div><h2>Tata Letak Toserba · デパート</h2><p>11 lantai toserba Jepang — dari tempat hiburan di atap sampai tempat parkir di basement. Klik lantai buat dengar cara bacanya.</p></div>
            </div>
          </Reveal>
          <Reveal delay={110}>
            <div className="card">
              <p className="mini-label">URUTAN DARI ATAS KE BAWAH</p>
              <div className="mn-sub" style={{ marginTop: 12 }}>
                {BAB3_FLOORS.map(f => (
                  <div key={f.no} className="mn-sub-row">
                    <b className="jp">{f.no}</b>
                    <span style={{ fontSize: 13 }}>{f.id}</span>
                    <button className="btn btn-ghost" style={{ marginLeft: "auto", padding: "3px 8px", fontSize: 11 }} onClick={() => say(f.r)}>🔊</button>
                  </div>
                ))}
              </div>
              <p className="trap" style={{ fontSize: 12, marginTop: 14 }}><b>Pola tata letak:</b> {BAB3_DEPT_NOTE}</p>
            </div>
          </Reveal>
        </>
      )}
      <Reveal delay={100}>
        <div className="card" style={{ marginTop: 26 }}>
          <p className="mini-label">PENGUJIAN DIPINDAH</p>
          <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>Soal buat pelajaran ini nggak lagi ada di halaman materi. Semuanya sekarang di halaman Latihan, sumber <b>Minna Bab 3</b> — maksimal 20 soal per sesi, bisa dicampur dengan Bab 1 & 2.</p>
          <Link href="/latihan" className="btn btn-primary" style={{ marginTop: 12 }}>練 Buka halaman Latihan →</Link>
        </div>
      </Reveal>
    </>
  );
}