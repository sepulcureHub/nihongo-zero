"use client";
import { useState } from "react";
import Link from "next/link";
import { BAB2_DEMONSTRATIVES, BAB2_VOCAB, BAB2_EXTRA, BAB2_CONVERSATION, BAB2_PATTERNS, BAB2_QA, BAB2_DIALOG, BAB2_SCENES, BAB2_FAMILIES, BAB2_FAMILY_SOURCE, BAB2_GRAMMAR, BAB2_ZONES, BAB2_CULTURE, BAB2_LEGEND } from "@/lib/minnaBab2";
import { Reveal } from "@/components/ui";
import { speak, speakSeq } from "@/lib/audio";
import { useStore, useUI } from "@/lib/store";
import { flushSave } from "@/lib/cloudSync";
import { toDraft, type MinnaWord } from "@/lib/vocabGuard";
const IMPORT_WORDS: { id: string; w: MinnaWord; tag: string }[] = [
  ...BAB2_DEMONSTRATIVES.map((w, i) => ({ id: `mnn2d-${i + 1}`, w, tag: "kata tunjuk" })),
  ...BAB2_VOCAB.map((w, i) => ({ id: `mnn2-${i + 1}`, w, tag: "benda" })),
  ...BAB2_EXTRA.map((w, i) => ({ id: `mnn2x-${i + 1}`, w, tag: "練習 C" })),
  ...BAB2_CONVERSATION.map((w, i) => ({ id: `mnn2v-${i + 1}`, w, tag: "percakapan" })),
  ...BAB2_FAMILIES.map((f, i) => ({ id: `mnn2f-${i + 1}`, w: { jp: f.name, kanji: "", r: f.r, id: `nama keluarga Jepang (peringkat ${f.no})`, note: `marga paling umum ke-${f.no} di Jepang` }, tag: "nama keluarga" }))
];
const IMPORT_TOTAL = IMPORT_WORDS.length;
export default function BabDuaClient() {
  const [tab, setTab] = useState<"vocab" | "grammar" | "dialog" | "budaya">("vocab");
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
    let added = 0, skipped = 0, failed = 0;
    for (const it of IMPORT_WORDS) {
      try {
        const d = toDraft(it.id, it.w, `Minna I · Bab 2 · ${it.tag}`);
        if (!d) { skipped++; continue; }
        if (seen.has(d.jp) && !have.has(d.id)) { skipped++; continue; }
        if (!have.has(d.id)) added++;
        seen.add(d.jp);
        saveVocab({ id: d.id, jp: d.jp, romaji: d.romaji, arti: d.arti, cat: "buatan", note: d.note, custom: true });
      } catch { failed++; }
    }
    await flushSave();
    setImporting(false);
    toast(added ? `✓ ${added} kata Bab 2 masuk Kamus${skipped ? `, ${skipped} dilewati` : ""}${failed ? `, ${failed} gagal` : ""}.` : "Semua kata Bab 2 sudah ada di Kamus — datanya diperbarui.");
  };
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">二</span> Minna no Nihongo I · Pelajaran 2</p>
        <h1>Kata Tunjuk &amp; Benda Sehari-hari — これ・それ・あれ</h1>
        <p className="lead">{`Pelajaran kedua ini ngenalin sistem kata tunjuk dan kosakata benda yang lu temuin setiap hari. Lu juga belajar nanya "Ini punya siapa?", jawab "Ya, betul" atau "Bukan", memilih di antara dua pilihan, dan menanggapi info baru pakai そうですか. Halaman ini murni materi — semua pengujian ada di halaman Latihan.`}</p>
        <div className="head-row">
          <span className="chip gold static">37 kosakata</span>
          <span className="chip static">8 tata bahasa</span>
          <span className="chip green static">14 contoh kalimat</span>
          <span className="chip blue static">{IMPORT_TOTAL} kata siap impor</span>
          <Link href="/latihan" className="chip">練 Latihan soal →</Link>
        </div>
      </Reveal>
      <Reveal delay={60}>
        <div className="toolbar" style={{ marginBottom: 18 }}>
          <button className={`btn ${tab === "vocab" ? "btn-primary" : ""}`} onClick={() => setTab("vocab")}>語 Kosakata</button>
          <button className={`btn ${tab === "grammar" ? "btn-primary" : ""}`} onClick={() => setTab("grammar")}>文法 Tata Bahasa</button>
          <button className={`btn ${tab === "dialog" ? "btn-primary" : ""}`} onClick={() => setTab("dialog")}>会話 Dialog</button>
          <button className={`btn ${tab === "budaya" ? "btn-primary" : ""}`} onClick={() => setTab("budaya")}>礼 Budaya</button>
        </div>
      </Reveal>
      {tab === "vocab" && (
        <>
          <Reveal delay={80}>
            <div className="card">
              <p className="mini-label">IMPOR KE SISTEM</p>
              <p className="muted" style={{ fontSize: 12.5, marginTop: 8 }}>Satu klik mengirim {IMPORT_TOTAL} kata Bab 2 ke Kamus akun lu: kata tunjuk, benda sehari-hari, ekspresi 練習 C, ungkapan percakapan, dan 20 nama keluarga Jepang. Penulisan jp dan romaji dinormalkan dulu supaya aman dibaca mesin kana — tanda ～, kurung siku, dan singkatan Latin dirapikan otomatis. Kata yang sudah ada dilewati, ID tetap, jadi impor ulang cuma memperbarui.</p>
              <div className="cta-row" style={{ marginTop: 12 }}>
                <button className="btn btn-primary" onClick={() => void importAll()} disabled={importing}>{importing ? "Mengimpor…" : `⇩ Impor ${IMPORT_TOTAL} kata ke Kamus`}</button>
                <Link href="/kamus" className="btn btn-ghost">辞 Buka Kamus</Link>
              </div>
              <p className="muted" style={{ fontSize: 11.5, marginTop: 10 }}>Kata yang masuk langsung ikut jadwal tinjauan SRS begitu lu tandai hafal di Kamus, dan tersimpan di akun Supabase lu — bukan cuma di perangkat ini.</p>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">指</span>
              <div><h2>Kata Tunjuk — これ・それ・あれ</h2><p>Enam kata tunjuk, dibagi jadi dua kelompok: yang berdiri sendiri dan yang menempel di kata benda.</p></div>
            </div>
          </Reveal>
          <div className="grid g3">
            {BAB2_DEMONSTRATIVES.map((v, i) => (
              <Reveal key={v.jp} delay={i * 50}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 28, fontWeight: 700 }}>{v.jp}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{v.r}</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>{v.id}</p>
                  {v.note && <p className="trap" style={{ fontSize: 12, marginTop: 8 }}>{v.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => say(v.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">距</span>
              <div><h2>Diagram jarak — tiga panel</h2><p>Patokannya bukan jarak absolut, tapi posisi benda relatif ke lu dan ke lawan bicara.</p></div>
            </div>
          </Reveal>
          <div className="mn-zones">
            {BAB2_ZONES.map((z, i) => (
              <Reveal key={z.key} delay={i * 70}>
                <div className="card mn-zone" style={{ height: "100%" }}>
                  <p className="mini-label">{z.label}</p>
                  <div className="mn-zone-fig" aria-hidden>
                    <span className="mn-zone-pin" style={{ left: z.pin }} />
                    <span className="muted">Lu</span>
                    <span className="muted">Lawan bicara</span>
                    <span className="muted">Jauh</span>
                  </div>
                  <div className="mn-zone-word"><b className="jp">{z.pron}</b><span className="muted" style={{ fontSize: 12 }}>berdiri sendiri</span></div>
                  <div className="mn-zone-word"><b className="jp" style={{ fontSize: 18 }}>{z.det}</b><span className="muted" style={{ fontSize: 12 }}>+ kata benda</span></div>
                  <p className="muted" style={{ fontSize: 12.5 }}>{z.where}</p>
                  <div style={{ marginTop: 6, padding: 10, background: "var(--surface2)", borderRadius: 10 }}>
                    <p className="jp" style={{ fontSize: 14 }}>{z.sample}</p>
                    <p className="muted" style={{ fontSize: 11.5, marginTop: 3 }}>{z.sampleR}</p>
                    <p style={{ fontSize: 12.5, marginTop: 4 }}>{z.sampleId}</p>
                  </div>
                  <button className="btn btn-ghost" style={{ marginTop: 10 }} onClick={() => say(z.sample)}>🔊 Dengar contoh</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={140}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">物</span>
              <div><h2>Kosakata Benda Sehari-hari</h2><p>31 kata benda dan kata dasar. Digabung 6 kata tunjuk di atas, totalnya 37 kosakata pelajaran ini.</p></div>
            </div>
          </Reveal>
          <div className="grid g4">
            {BAB2_VOCAB.map((v, i) => (
              <Reveal key={v.jp} delay={i * 25}>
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
              <div><h2>Ekspresi Tambahan — 練習 C</h2><p>Tujuh ungkapan yang muncul di latihan dan percakapan pelajaran ini.</p></div>
            </div>
          </Reveal>
          <div className="grid g2">
            {BAB2_EXTRA.map((v, i) => (
              <Reveal key={v.jp} delay={i * 40}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 16, fontWeight: 600 }}>{v.jp}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{v.r}</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>{v.id}</p>
                  {v.note && <p className="trap" style={{ fontSize: 12, marginTop: 8 }}>{v.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => say(v.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={180}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">記</span>
              <div><h2>Arti tanda di daftar kosakata</h2><p>Buku pakai lima tanda ini secara konsisten di seluruh daftar kosakata.</p></div>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="mn-legend">
              {BAB2_LEGEND.map(l => (
                <div key={l.mark} className="mn-legend-row">
                  <span className="mn-legend-mark">{l.mark}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13.5 }}>{l.meaning}</p>
                    <p className="jp muted" style={{ fontSize: 12, marginTop: 3 }}>{l.sample}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </>
      )}
      {tab === "grammar" && (
        <>
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">文</span>
              <div><h2>Tata Bahasa — 8 Poin Lengkap</h2><p>Dari kata tunjuk sampai intonasi そうですか, plus satu contoh salah yang memang ditandai salah di buku.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB2_GRAMMAR.map((g, i) => (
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
                  {g.bad && g.bad.map(b => (
                    <div key={b.jp} className="mn-bad">
                      <p className="mini-label" style={{ color: "var(--red)" }}>CONTOH SALAH</p>
                      <p className="jp" style={{ fontSize: 15, marginTop: 6 }}><span className="mn-bad-x" aria-hidden>×</span>{b.jp}</p>
                      <p className="muted" style={{ fontSize: 12, marginTop: 3 }}>{b.r}</p>
                      <p style={{ fontSize: 13, marginTop: 6 }}>{b.why}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={140}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">型</span>
              <div><h2>Pola Kalimat Dasar</h2><p>Tiga pola yang jadi kerangka seluruh pelajaran ini.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB2_PATTERNS.map((p, i) => (
              <Reveal key={p.jp} delay={i * 60}>
                <div className="card">
                  <p className="jp" style={{ fontSize: 16, fontWeight: 600 }}>{p.jp}</p>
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
              <div><h2>Percakapan — Mohon Bantuan Anda</h2><p>Santos mendatangi tetangga barunya, Yamada. Dua adegan: lewat interkom dulu, lalu tatap muka sambil menyerahkan oleh-oleh.</p></div>
            </div>
          </Reveal>
          <Reveal delay={110}>
            <div className="card">
              <button className="btn btn-primary" style={{ marginBottom: 8 }} onClick={() => sayAll(BAB2_DIALOG)}>🔊 Putar Semua Dialog</button>
              {BAB2_DIALOG.map((line, i) => (
                <div key={line.jp}>
                  {(i === 0 || BAB2_DIALOG[i - 1].scene !== line.scene) && (
                    <p className="mn-scene muted">{BAB2_SCENES.find(s => s.no === line.scene)?.label}</p>
                  )}
                  <div className="card" style={{ marginTop: 8 }}>
                    <p className="mini-label" style={{ color: "var(--gold)" }}>{line.who}</p>
                    <p className="jp" style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{line.jp}</p>
                    <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{line.r}</p>
                    <p style={{ fontSize: 14, marginTop: 8 }}>{line.id}</p>
                    <button className="btn btn-ghost" style={{ marginTop: 12, padding: "4px 8px", fontSize: 12 }} onClick={() => say(line.jp)}>🔊 Dengar</button>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">問</span>
              <div><h2>Contoh Kalimat — 8 Pasang</h2><p>Delapan tanya-jawab dari buku, lengkap dengan romaji dan terjemahannya.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB2_QA.map((qa, i) => (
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
          <Reveal delay={170}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">迎</span>
              <div><h2>Ungkapan Percakapan</h2><p>Dua ungkapan kunci yang dipakai terus di dunia kerja Jepang.</p></div>
            </div>
          </Reveal>
          <div className="grid g2">
            {BAB2_CONVERSATION.map((v, i) => (
              <Reveal key={v.jp} delay={i * 60}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 15, fontWeight: 600 }}>{v.jp}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{v.r}</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>{v.id}</p>
                  {v.note && <p className="trap" style={{ fontSize: 12, marginTop: 8 }}>{v.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => say(v.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      )}
      {tab === "budaya" && (
        <>
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">礼</span>
              <div><h2>Kata-Kata Referensi dan Informasi</h2><p>Konteks budaya yang bikin dialog dan kosakatanya masuk akal, bukan sekadar daftar kata.</p></div>
            </div>
          </Reveal>
          <div className="grid g2">
            {BAB2_CULTURE.map((c, i) => (
              <Reveal key={c.id} delay={i * 70}>
                <div className="card" style={{ height: "100%" }}>
                  <div className="sec-head" style={{ marginTop: 0 }}>
                    <span className="kanji-badge">{c.kanji}</span>
                    <div><h3 style={{ fontSize: 17 }}>{c.title}</h3></div>
                  </div>
                  <p style={{ fontSize: 13.5, marginTop: 10 }}>{c.body}</p>
                  <div className="mn-sub">
                    {c.points.map((p, j) => (
                      <div key={p} className="mn-sub-row"><b>{j + 1}</b><span style={{ fontSize: 13 }}>{p}</span></div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={130}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">名</span>
              <div><h2>20 Nama Keluarga Paling Umum</h2><p>Diurutkan dari yang paling banyak dipakai di seluruh Jepang. Klik buat dengar cara bacanya, atau impor semuanya lewat tab Kosakata.</p></div>
            </div>
          </Reveal>
          <div className="grid g4">
            {BAB2_FAMILIES.map((f, i) => (
              <Reveal key={f.no} delay={i * 25}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="mini-label">#{f.no}</p>
                  <p className="jp" style={{ fontSize: 20, fontWeight: 700 }}>{f.name}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{f.r}</p>
                  <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => say(f.name)}>🔊</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={160}>
            <p className="muted mn-src">{BAB2_FAMILY_SOURCE}</p>
          </Reveal>
        </>
      )}
      <Reveal delay={100}>
        <div className="card" style={{ marginTop: 26 }}>
          <p className="mini-label">PENGUJIAN DIPINDAH</p>
          <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>Soal buat pelajaran ini nggak lagi ada di halaman materi. Semuanya sekarang di halaman Latihan, sumber <b>Minna Bab 2</b> — maksimal 20 soal per sesi, bisa dicampur dengan Bab 1.</p>
          <Link href="/latihan" className="btn btn-primary" style={{ marginTop: 12 }}>練 Buka halaman Latihan →</Link>
        </div>
      </Reveal>
    </>
  );
}