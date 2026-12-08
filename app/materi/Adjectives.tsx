"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ADJECTIVES, ADJ_FORMS, ADJ_TRAPS, ADJ_DERIVE, ADJ_EXAMPLES, conjAdj, detectType, type AdjForm, type AdjType } from "@/lib/adjectives";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

const QUICK = ["a-oishii", "a-shizuka", "a-ii", "a-kirei", "a-takai", "a-genki"];
export default function Adjectives() {
  const [pick, setPick] = useState("a-oishii");
  const [form, setForm] = useState<AdjForm>("pos");
  const [polite, setPolite] = useState(true);
  const [probe, setProbe] = useState("");
  const [invType, setInvType] = useState<"all" | AdjType>("all");
  const [q, setQ] = useState("");

  const adj = ADJECTIVES.find(a => a.id === pick)!;
  const result = useMemo(() => conjAdj(adj.kana, adj.type, form, polite), [adj, form, polite]);
  const formMeta = ADJ_FORMS.find(f => f.id === form)!;
  const verdict = useMemo(() => (probe.trim() ? detectType(probe) : null), [probe]);
  const inv = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return ADJECTIVES.filter(a => (invType === "all" || a.type === invType) && (!ql || a.kana.includes(q.trim()) || a.romaji.includes(ql) || a.arti.toLowerCase().includes(ql)));
  }, [invType, q]);

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">形</span>
        <div><h2>Kata sifat い &amp; な — 形容詞</h2>
          <p>Dua jenis kata sifat dengan aturan yang sama sekali berbeda. Pilih kata, pilih bentuk, dan lihat hasilnya berubah langsung — termasuk enam jebakan yang berakhiran い tapi sebenarnya な.</p></div>
      </div>

      <div className="card prose">
        <p>Bahasa Jepang punya dua jenis kata sifat, dan yang menentukan cara mengubahnya bukan artinya, tapi <b>jenisnya</b>. Kata sifat い berkonjugasi sendiri seperti kata kerja: い di ujung bisa berubah jadi くない, かった, くて, atau く. Kata sifat な tidak bisa berubah sendiri — dia meminjam です dan だ, dan cuma menambah な saat menempel ke kata benda.</p>
        <p>Kesalahan paling sering bukan salah bentuk, tapi <b>salah jenis</b>. Menulis おいしいだ atau しずかいです dua-duanya salah, dan penyebabnya sama: mencampur aturan dua jenis. Karena itu langkah pertama selalu memastikan jenisnya, bukan langsung menghafal bentuk.</p>
        <p>Yang bikin rumit: ada kata sifat yang <b>berakhiran い tapi sebenarnya な</b>. きれい, ゆうめい, きらい, ていねい, しつれい, dan あいまい semuanya masuk kelompok ini. Tidak ada cara menebaknya dari bentuk — harus dihafal. Enam kata ini ada di daftar jebakan di bawah.</p>
        <p className="muted">Halaman ini alat bantu untuk melihat pola, bukan ujian. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Kata Sifat</b>. Rumus sopan dan biasa ada di <Link href="/materi?sub=2.18" style={{ color: "var(--blue)", fontWeight: 700 }}>Sopan &amp; Santai →</Link></p>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Alat ubah bentuk — pilih kata, pilih bentuk, hasilnya langsung</p>
        <div className="toolbar" style={{ marginTop: 12, gap: 6 }}>
          {QUICK.map(id => {
            const a = ADJECTIVES.find(x => x.id === id)!;
            return (
              <button key={id} className={pick === id ? "chip on" : "chip"} onClick={() => setPick(id)}>
                <span className="jp">{a.kana}</span> {a.arti}
              </button>
            );
          })}
        </div>
        <div className="adj-ctl">
          <select className="inp" style={{ maxWidth: 260 }} value={pick} onChange={e => setPick(e.target.value)} aria-label="Pilih kata sifat">
            <optgroup label="い形容詞">
              {ADJECTIVES.filter(a => a.type === "i").map(a => <option key={a.id} value={a.id}>{a.kana} — {a.arti}</option>)}
            </optgroup>
            <optgroup label="な形容詞">
              {ADJECTIVES.filter(a => a.type === "na").map(a => <option key={a.id} value={a.id}>{a.kana} — {a.arti}{a.trap ? " ⚠ jebakan" : ""}</option>)}
            </optgroup>
          </select>
          <span className={adj.type === "i" ? "chip gold static" : "chip blue static"}>{adj.type === "i" ? "い形容詞" : "な形容詞"}</span>
          {adj.trap && <span className="chip static" style={{ color: "var(--warn)", borderColor: "var(--warn)" }}>⚠ berakhiran い tapi な</span>}
          {adj.irregular && <span className="chip static" style={{ color: "var(--danger)", borderColor: "var(--danger)" }}>⚠ tidak beraturan</span>}
          <label className="ctl-row" style={{ marginLeft: "auto", cursor: "pointer" }}>
            Sopan
            <button className={polite ? "sw on" : "sw"} role="switch" aria-checked={polite} aria-label="Bentuk sopan" onClick={() => setPolite(v => !v)} />
          </label>
          <button className="btn btn-sm" onClick={() => speak(result.text)}>🔊 Dengar</button>
          <button className="btn btn-sm" onClick={() => { setPick("a-oishii"); setForm("pos"); setPolite(true); }}>↺ Reset</button>
        </div>
        <div className="toolbar" style={{ marginTop: 12, gap: 6 }}>
          {ADJ_FORMS.map(f => (
            <button key={f.id} className={form === f.id ? "chip on" : "chip"} onClick={() => setForm(f.id)}>{f.label}</button>
          ))}
        </div>
        <div className="adj-out" style={{ borderColor: adj.type === "i" ? "var(--gold)" : "var(--blue)" }}>
          <b className="adj-out-jp jp">{result.text}{form === "noun" && <span className="adj-out-noun">＋へや</span>}</b>
          <span className="adj-out-formula">{result.formula}</span>
          <span className="adj-out-use">{formMeta.use}</span>
        </div>
        {form === "noun" && (
          <p className="trap" style={{ marginTop: 12 }}>
            <b>Contoh jadi:</b> <span className="jp">{adj.type === "i" ? `${adj.kana}へや` : `${adj.kana}なへや`}</span> — {adj.type === "i" ? "い-adj langsung menempel, tanpa な." : "な-adj wajib pakai な sebelum kata benda."}
          </p>
        )}
      </div>

      <div className="grid g2" style={{ marginTop: 18 }}>
        <div className="card">
          <p className="mini-label">Detektor jenis — ketik kata sifat apa pun</p>
          <p className="muted" style={{ fontSize: 12 }}>Kalau katanya ada di daftar, jenisnya pasti. Kalau tidak ada, ini cuma dugaan dari akhirannya — dan dugaan itu bisa salah untuk kata jebakan.</p>
          <input className="inp" style={{ marginTop: 12 }} value={probe} onChange={e => setProbe(e.target.value)} placeholder="mis. きれい / おいしい / ゆうめい" aria-label="Kata sifat yang diperiksa" />
          {verdict ? (
            <div className="adj-probe" style={{ borderColor: verdict.trap ? "var(--warn)" : verdict.type === "i" ? "var(--gold)" : "var(--blue)" }}>
              <b className="jp" style={{ fontSize: 22, color: verdict.trap ? "var(--warn)" : verdict.type === "i" ? "var(--gold)" : "var(--blue)" }}>
                {verdict.type === "i" ? "い形容詞" : "な形容詞"}
              </b>
              <p style={{ fontSize: 12.5, marginTop: 6 }}>
                {verdict.trap ? "Ini jebakan. Berakhiran い tapi memakai aturan な. Hafalkan, jangan ditebak."
                  : verdict.irregular ? "いい tidak beraturan. Semua bentuk selain sekarang positif memakai よ-."
                  : verdict.known ? "Ada di daftar, jenisnya pasti."
                  : "Belum ada di daftar. Dugaan dari akhiran い — periksa lagi kalau ini kata jebakan."}
              </p>
              <button className="btn btn-sm" style={{ marginTop: 10 }} onClick={() => speak(probe.trim())}>🔊 Dengar</button>
            </div>
          ) : <div className="empty" style={{ marginTop: 12 }}>Ketik sesuatu untuk memeriksa jenisnya.</div>}
        </div>
        <div className="card">
          <p className="mini-label" style={{ color: "var(--warn)" }}>Enam jebakan yang wajib dihafal</p>
          <p className="muted" style={{ fontSize: 12 }}>Semuanya berakhiran い, tapi semuanya memakai な. Ini sumber kesalahan nomor satu di tingkat ini.</p>
          <div className="adj-traps">
            {ADJ_TRAPS.map(a => (
              <button key={a.id} className="adj-trap" onClick={() => { setPick(a.id); speak(a.kana); }}>
                <b className="jp">{a.kana}</b>
                <span>{a.arti}</span>
                <em className="jp">{a.kana}な</em>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Pola turunan — diterapkan langsung ke kata yang lu pilih</p>
        <p className="muted" style={{ fontSize: 12 }}>Sekarang memakai <b className="jp" style={{ color: "var(--gold)" }}>{adj.kana}</b>. Ganti kata di alat ubah bentuk di atas, tabel ini ikut berubah.</p>
        <div className="vtbl">
          {ADJ_DERIVE.map(d => {
            const out = d.apply(adj.kana, adj.type);
            return (
              <button key={d.id} className="vrow" onClick={() => speak(out)}>
                <b className="jp vrow-a">{d.label}</b>
                <span className="jp vrow-b">{out}</span>
                <span className="vrow-c">{d.meaning}</span>
                <span className="vrow-n">{adj.type === "i" ? d.iRule : d.naRule}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="srs-head" style={{ marginBottom: 12 }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p className="mini-label">Inventaris · {ADJECTIVES.length} kata sifat</p>
            <p className="muted" style={{ fontSize: 12 }}>Klik untuk mendengar sekaligus memuatnya ke alat ubah bentuk di atas.</p>
          </div>
          <input className="inp" style={{ maxWidth: 200 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari kata atau arti…" aria-label="Cari kata sifat" />
        </div>
        <div className="toolbar" style={{ marginBottom: 12, gap: 6 }}>
          <button className={invType === "all" ? "chip on" : "chip"} onClick={() => setInvType("all")}>Semua ({ADJECTIVES.length})</button>
          <button className={invType === "i" ? "chip on" : "chip"} onClick={() => setInvType("i")}>い ({ADJECTIVES.filter(a => a.type === "i").length})</button>
          <button className={invType === "na" ? "chip on" : "chip"} onClick={() => setInvType("na")}>な ({ADJECTIVES.filter(a => a.type === "na").length})</button>
        </div>
        {inv.length === 0 ? <div className="empty">Belum ada kata yang cocok dengan “{q}”.</div> : (
          <div className="adj-inv">
            {inv.map(a => (
              <button key={a.id} className={`adj-chip ${a.type} ${pick === a.id ? "on" : ""}`} onClick={() => { setPick(a.id); speak(a.kana); }}>
                <b className="jp">{a.kana}</b>
                <span>{a.romaji}</span>
                <em>{a.arti}</em>
                {a.trap && <i>⚠</i>}
                {a.irregular && <i>!</i>}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Kalimat percakapan — klik untuk mendengar</p>
        <div className="ep-sents">
          {ADJ_EXAMPLES.map(x => (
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
        <div className="cta-row" style={{ marginTop: 18 }}>
          <Link href="/latihan" className="btn btn-primary">練 Uji kata sifat →</Link>
          <Link href="/materi?sub=2.24" className="btn">指 Kata tunjuk →</Link>
          <Link href="/materi?sub=2.18" className="btn">← Sopan &amp; Santai</Link>
        </div>
      </div>
    </Reveal>
  );
}