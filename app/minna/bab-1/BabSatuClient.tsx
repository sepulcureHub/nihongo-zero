"use client";
import { useState } from "react";
import Link from "next/link";
import { BAB1_VOCAB, BAB1_EXTRA, BAB1_COUNTRIES, BAB1_ORGS, BAB1_PATTERNS, BAB1_QA, BAB1_DIALOG, BAB1_DIALOG_TITLE, BAB1_DIALOG_SCENE, BAB1_NATIONS, BAB1_LANGS, BAB1_GRAMMAR, BAB1_LEGEND, BAB1_USAGE, BAB1_REF_NOTE, BAB1_REF_SOURCE } from "@/lib/minnaBab1";
import { Reveal } from "@/components/ui";
import { speak, speakSeq } from "@/lib/audio";
import { useStore, useUI } from "@/lib/store";
import { flushSave } from "@/lib/cloudSync";
import { toDraft, type MinnaWord } from "@/lib/vocabGuard";
const LANG_MAP = new Map(BAB1_LANGS.map(l => [l.jp, l] as const));
const IMPORT_WORDS: { id: string; w: MinnaWord; tag: string }[] = [
  ...BAB1_VOCAB.map((w, i) => ({ id: `mnn1-${i + 1}`, w, tag: "kosakata inti" })),
  ...BAB1_EXTRA.map((w, i) => ({ id: `mnn1x-${i + 1}`, w, tag: "練習 C" })),
  ...BAB1_COUNTRIES.map((w, i) => ({ id: `mnn1c-${i + 1}`, w, tag: "negara" })),
  ...BAB1_ORGS.map((w, i) => ({ id: `mnn1o-${i + 1}`, w, tag: "organisasi" })),
  ...BAB1_NATIONS.map((n, i) => ({ id: `mnn1n-${i + 1}`, w: { jp: n.people, kanji: "", r: `${n.r}jin`, id: `orang ${n.id}`, note: `warga negara ${n.id}` }, tag: "warga negara" })),
  ...BAB1_LANGS.map((l, i) => ({ id: `mnn1l-${i + 1}`, w: { jp: l.jp, kanji: "", r: l.r, id: l.id }, tag: "bahasa" }))
];
const IMPORT_TOTAL = IMPORT_WORDS.length;
export default function BabSatuClient() {
  const [tab, setTab] = useState<"vocab" | "grammar" | "dialog" | "ref">("vocab");
  const [importing, setImporting] = useState(false);
  const vocab = useStore(s => s.vocab);
  const saveVocab = useStore(s => s.saveVocab);
  const audio = useStore(s => s.audio);
  const toast = useUI(s => s.toast);
  const say = (text: string) => { if (audio) speak(text); };
  const sayAll = (lines: string[]) => { if (audio) speakSeq(lines); };
  const importAll = async () => {
    setImporting(true);
    const have = new Set(vocab.map(v => v.id));
    const seen = new Set(vocab.map(v => v.jp));
    let added = 0, skipped = 0, failed = 0;
    for (const it of IMPORT_WORDS) {
      try {
        const d = toDraft(it.id, it.w, `Minna I · Bab 1 · ${it.tag}`);
        if (!d) { skipped++; continue; }
        if (seen.has(d.jp) && !have.has(d.id)) { skipped++; continue; }
        if (!have.has(d.id)) added++;
        seen.add(d.jp);
        saveVocab({ id: d.id, jp: d.jp, romaji: d.romaji, arti: d.arti, cat: "buatan", note: d.note, custom: true });
      } catch { failed++; }
    }
    await flushSave();
    setImporting(false);
    toast(added ? `✓ ${added} kata Bab 1 masuk Kamus${skipped ? `, ${skipped} dilewati` : ""}${failed ? `, ${failed} gagal` : ""}.` : "Semua kata Bab 1 sudah ada di Kamus — datanya diperbarui.");
  };
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">一</span> Minna no Nihongo I · Pelajaran 1</p>
        <h1>Perkenalan Diri — は・です・か・も・の・さん</h1>
        <p className="lead">Pelajaran pertama membangun cara memperkenalkan diri dan menyebut profesi orang lain. Isinya 20 kosakata inti, ungkapan perkenalan, empat pola kalimat, dialog 初めまして, tabel negara·orang·bahasa, dan enam poin tata bahasa dengan sepuluh contoh bernomor. Halaman ini murni materi — semua pengujian ada di halaman Latihan.</p>
        <div className="head-row">
          <span className="chip gold static">{BAB1_VOCAB.length} kosakata inti</span>
          <span className="chip static">{BAB1_GRAMMAR.length} tata bahasa</span>
          <span className="chip green static">10 contoh kalimat</span>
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
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">語</span>
              <div><h2>Kosakata Inti — {BAB1_VOCAB.length} Kata</h2><p>Kata yang punya kanji ditampilkan dalam kanji; romaji dan artinya menyusul di bawah.</p></div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="card">
              <p className="mini-label">IMPOR KE SISTEM</p>
              <p className="muted" style={{ fontSize: 12.5, marginTop: 8 }}>Satu klik mengirim {IMPORT_TOTAL} kata Bab 1 ke Kamus akun lu: kosakata inti, ungkapan 練習 C, nama negara, organisasi contoh, sebutan ～人, dan semua nama bahasa. ID-nya tetap, jadi impor ulang cuma memperbarui — nggak bikin dobel.</p>
              <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => void importAll()} disabled={importing}>{importing ? "Mengimpor…" : `⇩ Impor ${IMPORT_TOTAL} kata ke Kamus`}</button>
            </div>
          </Reveal>
          <div className="grid g4" style={{ marginTop: 16 }}>
            {BAB1_VOCAB.map((v, i) => (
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
          <Reveal delay={130}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">注</span>
              <div><h2>Catatan Pemakaian yang Sering Ketuker</h2><p>Lima pasangan yang bikin pemula salah pilih kata. Baca ini sebelum latihan.</p></div>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="mn-sub">
              {BAB1_USAGE.map((u, i) => (
                <div key={u} className="mn-sub-row"><b>{i + 1}</b><span style={{ fontSize: 13 }}>{u}</span></div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">表</span>
              <div><h2>Ungkapan Perkenalan — 練習 C</h2><p>Delapan ungkapan yang dipakai di latihan dan percakapan pelajaran ini.</p></div>
            </div>
          </Reveal>
          <div className="grid g2">
            {BAB1_EXTRA.map((v, i) => (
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
          <Reveal delay={170}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">国</span>
              <div><h2>Negara yang Dipakai di Latihan</h2><p>Sepuluh negara yang muncul di contoh kalimat dan dialog.</p></div>
            </div>
          </Reveal>
          <div className="grid g3">
            {BAB1_COUNTRIES.map((v, i) => (
              <Reveal key={v.jp} delay={i * 30}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 18, fontWeight: 600 }}>{v.jp}</p>
                  <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{v.r}</p>
                  <p style={{ fontSize: 13, marginTop: 8 }}>{v.id}</p>
                  <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => say(v.jp)}>🔊</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={180}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">組</span>
              <div><h2>Organisasi Contoh</h2><p>Tujuh nama perusahaan, rumah sakit, dan universitas fiksi dari buku. Dipakai bareng partikel の.</p></div>
            </div>
          </Reveal>
          <div className="grid g3">
            {BAB1_ORGS.map((v, i) => (
              <Reveal key={v.jp} delay={i * 30}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 17, fontWeight: 600 }}>{v.jp}</p>
                  <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{v.r}</p>
                  <p style={{ fontSize: 13, marginTop: 8 }}>{v.id}</p>
                  <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => say(v.jp)}>🔊</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={190}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">記</span>
              <div><h2>Arti Tanda di Daftar Kosakata</h2><p>Empat tanda ini dipakai konsisten di seluruh buku. Kalau lu paham artinya, semua daftar kosakata jadi lebih gampang dibaca.</p></div>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="mn-legend">
              {BAB1_LEGEND.map(l => (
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
              <div><h2>Tata Bahasa — {BAB1_GRAMMAR.length} Poin Lengkap</h2><p>Poin 1 dan 3 punya sub-poin bernomor seperti di buku, dan contohnya pakai nomor ① sampai ⑩.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB1_GRAMMAR.map((g, i) => (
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
                  {g.note && <p className="trap" style={{ fontSize: 13, marginTop: 12 }}><b>Perhatian:</b> {g.note}</p>}
                  <div style={{ marginTop: 16 }}>
                    <p className="mini-label">Contoh</p>
                    {g.ex.map(x => (
                      <div key={x.jp} className="card" style={{ marginTop: 8, padding: 12 }}>
                        <div className="mn-ex-row">
                          {x.n && <span className="mn-ex-n" aria-hidden>{x.n}</span>}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p className="jp" style={{ fontSize: 15 }}>{x.jp}</p>
                            <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{x.r}</p>
                            <p style={{ fontSize: 13, marginTop: 6 }}>{x.id}</p>
                          </div>
                        </div>
                        <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => say(x.jp)}>🔊 Dengar</button>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={140}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">型</span>
              <div><h2>Pola Kalimat Dasar</h2><p>Empat pola yang jadi kerangka seluruh pelajaran ini.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB1_PATTERNS.map((p, i) => (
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
              <div><h2>Percakapan — {BAB1_DIALOG_TITLE}</h2><p>Yamada memperkenalkan Miller kepada Sato. Klik baris buat mendengar satu kalimat, atau putar semuanya berurutan.</p></div>
            </div>
          </Reveal>
          <Reveal delay={110}>
            <div className="card">
              <button className="btn btn-primary" style={{ marginBottom: 8 }} onClick={() => sayAll(BAB1_DIALOG.map(l => l.jp))}>🔊 Putar Semua Dialog</button>
              <p className="mn-scene muted">{BAB1_DIALOG_SCENE}</p>
              {BAB1_DIALOG.map(l => (
                <div key={l.jp} className="card" style={{ marginTop: 8 }}>
                  <p className="mini-label" style={{ color: "var(--gold)" }}>{l.who}</p>
                  <p className="jp" style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{l.jp}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{l.r}</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>{l.id}</p>
                  <button className="btn btn-ghost" style={{ marginTop: 12, padding: "4px 8px", fontSize: 12 }} onClick={() => say(l.jp)}>🔊 Dengar</button>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">問</span>
              <div><h2>Contoh Kalimat — {BAB1_QA.length} Pasang</h2><p>Tujuh tanya-jawab dari buku, lengkap dengan romaji dan terjemahannya.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB1_QA.map((x, i) => (
              <Reveal key={x.q} delay={i * 50}>
                <div className="card">
                  <p className="mini-label">Contoh {i + 1}</p>
                  <p className="jp" style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{x.q}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{x.qr}</p>
                  <p style={{ fontSize: 14, marginTop: 6 }}>{x.qid}</p>
                  <div style={{ marginTop: 16, padding: 12, background: "var(--surface2)", borderRadius: 8 }}>
                    <p className="mini-label" style={{ color: "var(--green)" }}>Jawaban</p>
                    <p className="jp" style={{ fontSize: 15, fontWeight: 600, marginTop: 8 }}>{x.a}</p>
                    <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{x.ar}</p>
                    <p style={{ fontSize: 13, marginTop: 6 }}>{x.aid}</p>
                  </div>
                  <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                    <button className="btn btn-ghost" style={{ padding: "4px 8px", fontSize: 12 }} onClick={() => say(x.q)}>🔊 Pertanyaan</button>
                    <button className="btn btn-ghost" style={{ padding: "4px 8px", fontSize: 12 }} onClick={() => sayAll([x.q, x.a])}>▶ Putar berurutan</button>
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
              <div><h2>Kata-Kata Referensi dan Informasi</h2><p>国・人・ことば — nama negara, sebutan warga negaranya, dan bahasa yang dipakai. Tabel tiga kolom dari buku, bukan cuma daftar negara.</p></div>
            </div>
          </Reveal>
          <div className="grid g4">
            {BAB1_NATIONS.map((n, i) => (
              <Reveal key={n.country} delay={i * 25}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 17, fontWeight: 700 }}>{n.country}</p>
                  <p style={{ fontSize: 12.5, marginTop: 2 }}>{n.id}</p>
                  <p className="muted" style={{ fontSize: 11.5, marginTop: 2 }}>{n.r}</p>
                  <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => say(n.country)}>🔊 Negara</button>
                  <div style={{ marginTop: 10, padding: 10, background: "var(--surface2)", borderRadius: 10 }}>
                    <p className="mini-label">人 · ORANG</p>
                    <p className="jp" style={{ fontSize: 15, marginTop: 4 }}>{n.people}</p>
                    <button className="btn btn-ghost" style={{ marginTop: 6, padding: "3px 8px", fontSize: 11.5 }} onClick={() => say(n.people)}>🔊</button>
                  </div>
                  <p className="mini-label" style={{ marginTop: 10 }}>ことば · BAHASA</p>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
                    {n.lang.map(l => (
                      <button key={l} className="chip static" style={{ cursor: "pointer", font: "inherit" }} onClick={() => say(l)} title={LANG_MAP.get(l)?.id ?? l}>{l} 🔊</button>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={140}>
            <p className="trap" style={{ marginTop: 18 }}>{BAB1_REF_NOTE}</p>
          </Reveal>
          <Reveal delay={150}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">語</span>
              <div><h2>{BAB1_LANGS.length} Nama Bahasa</h2><p>Semua bahasa yang muncul di tabel di atas, dikumpulkan jadi satu. Akhiran ～語 inilah yang dipakai lagi di Pelajaran 2.</p></div>
            </div>
          </Reveal>
          <div className="grid g3">
            {BAB1_LANGS.map((l, i) => (
              <Reveal key={l.jp} delay={i * 30}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 18, fontWeight: 600 }}>{l.jp}</p>
                  <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{l.r}</p>
                  <p style={{ fontSize: 13, marginTop: 8 }}>{l.id}</p>
                  <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => say(l.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={170}>
            <p className="muted mn-src">{BAB1_REF_SOURCE}</p>
          </Reveal>
        </>
      )}
      <Reveal delay={100}>
        <div className="card" style={{ marginTop: 26 }}>
          <p className="mini-label">PENGUJIAN DIPINDAH</p>
          <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>Soal buat pelajaran ini nggak lagi ada di halaman materi. Semuanya sekarang di halaman Latihan, sumber <b>Minna Bab 1</b> — maksimal 20 soal per sesi, bisa dicampur dengan Bab 2.</p>
          <Link href="/latihan" className="btn btn-primary" style={{ marginTop: 12 }}>練 Buka halaman Latihan →</Link>
        </div>
      </Reveal>
    </>
  );
}