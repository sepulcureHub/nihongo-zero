"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { COND_WORDS, COND_META, COND_TYPE_LABEL, COND_DECISION, COND_EXAMPLES, type CondKind } from "@/lib/conditional";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

const RESULT: Record<CondKind, { jp: string; romaji: string; arti: string }> = {
  to: { jp: "駅があります。", romaji: "eki ga arimasu.", arti: "ada stasiun." },
  ba: { jp: "間に合います。", romaji: "ma ni aimasu.", arti: "akan sempat." },
  tara: { jp: "電話してください。", romaji: "denwa shite kudasai.", arti: "tolong telepon." },
  nara: { jp: "このアプリがいいです。", romaji: "kono apuri ga ii desu.", arti: "aplikasi ini bagus." }
};
export default function Conditional() {
  const [pick, setPick] = useState("cw-iku");
  const [kind, setKind] = useState<CondKind>("tara");
  const [only, setOnly] = useState<"all" | CondKind>("all");
  const w = COND_WORDS.find(x => x.id === pick)!;
  const meta = COND_META.find(m => m.id === kind)!;
  const shownEx = useMemo(() => COND_EXAMPLES.filter(x => only === "all" || x.kind === only), [only]);
  const forms: Record<CondKind, string> = { to: w.to, ba: w.ba, tara: w.tara, nara: w.nara };

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">条</span>
        <div><h2>Kondisional — と・ば・たら・なら</h2>
          <p>Empat cara bilang kalau, dan semuanya benar di tempat yang berbeda. Pilih kata, lalu bandingkan keempat bentuknya sekaligus untuk melihat mana yang cocok.</p></div>
      </div>

      <div className="card prose">
        <p>Bahasa Indonesia cukup dengan satu kata <b>kalau</b>. Bahasa Jepang punya empat, dan yang membedakan bukan artinya tapi <b>jenis hubungan</b> antara syarat dan hasilnya. Salah pilih tidak selalu membuat kalimat salah tata bahasa — tapi membuat kalimat terasa aneh bagi penutur asli.</p>
        <p>Cara paling cepat memegangnya: <b>と</b> untuk hasil yang pasti dan otomatis, <b>ば</b> untuk syarat yang ditekankan, <b>たら</b> untuk urutan kalau sudah, dan <b>なら</b> untuk menanggapi ucapan orang. Kalau lu masih ragu di antara semuanya, pakai <b>たら</b> — dia paling luas dan hampir tidak pernah salah tempat.</p>
        <p>Ada satu batasan keras yang wajib dihafal: <b>と tidak boleh dipasangkan dengan permintaan, ajakan, atau keinginan</b> di kalimat utama. 押すと、開けてください salah. Untuk kasus seperti itu, hanya たら yang aman.</p>
        <p className="muted">Halaman ini alat bantu, bukan ujian. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Kondisional</b>.</p>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Alat banding empat bentuk — pilih kata, semua bentuk muncul sekaligus</p>
        <div className="cnd-ctl">
          <select className="inp" style={{ maxWidth: 260 }} value={pick} onChange={e => setPick(e.target.value)} aria-label="Pilih kata">
            {(["v1", "v2", "v3", "i", "na", "n"] as const).map(t => (
              <optgroup key={t} label={COND_TYPE_LABEL[t]}>
                {COND_WORDS.filter(x => x.type === t).map(x => <option key={x.id} value={x.id}>{x.dict} — {x.arti}</option>)}
              </optgroup>
            ))}
          </select>
          <span className="chip static">{COND_TYPE_LABEL[w.type]}</span>
          <button className="btn btn-sm" onClick={() => speak(`${forms[kind]}、${RESULT[kind].jp}`)}>🔊 Dengar kalimat</button>
          <button className="btn btn-sm" onClick={() => { setPick("cw-iku"); setKind("tara"); }}>↺ Reset</button>
        </div>
        <div className="cnd-grid">
          {COND_META.map(m => (
            <button key={m.id} className={`cnd-card ${kind === m.id ? "on" : ""}`} onClick={() => setKind(m.id)}
              style={kind === m.id ? { borderColor: m.color, background: `color-mix(in srgb, ${m.color} 12%, var(--ink2))` } : undefined}>
              <span className="cnd-mark jp" style={{ color: m.color }}>{m.mark}</span>
              <b className="cnd-form jp">{forms[m.id]}</b>
              <small>{m.name}</small>
              <span className="cnd-build">{m.build[w.type]}</span>
            </button>
          ))}
        </div>
        <div className="cnd-out" style={{ borderColor: meta.color }}>
          <p className="mini-label" style={{ color: meta.color }}>{meta.mark} · {meta.name}</p>
          <b className="cnd-out-jp jp">{forms[kind]}、{RESULT[kind].jp}</b>
          <span className="cnd-out-r">{w.romaji} → {forms[kind]}、{RESULT[kind].romaji}</span>
          <span className="cnd-out-a">{w.arti} → {RESULT[kind].arti}</span>
          <p className="cnd-out-core">{meta.core}</p>
          <div className="ep-meta" style={{ marginTop: 12 }}>
            <div><p className="mini-label" style={{ color: "var(--green)" }}>Kuat di</p><p>{meta.strength}</p></div>
            <div><p className="mini-label" style={{ color: "var(--danger)" }}>Batasan</p><p>{meta.limit}</p></div>
          </div>
          <p className="slot-tail" style={{ marginTop: 12 }}><b>Paling cocok untuk:</b> {meta.best}</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Uji cepat — jawab dari atas, berhenti di yang pertama cocok</p>
        <div className="decs">
          {COND_DECISION.map((d, i) => {
            const m = COND_META.find(x => x.id === d.a)!;
            return (
              <button key={d.id} className="dec" style={{ borderLeftColor: m.color, width: "100%", cursor: "pointer", textAlign: "left" }} onClick={() => setKind(d.a)}>
                <span className="dec-n">{i + 1}</span>
                <div className="dec-b">
                  <p className="dec-q">{d.q}</p>
                  <p className="dec-a" style={{ color: m.color }}>→ {m.mark} · {m.name} — {d.why}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="srs-head" style={{ marginBottom: 12 }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p className="mini-label">Kalimat percakapan · {shownEx.length} contoh</p>
            <p className="muted" style={{ fontSize: 12 }}>Klik untuk mendengar. Perhatikan jenis kalimat utamanya — itu yang menentukan pilihan.</p>
          </div>
        </div>
        <div className="toolbar" style={{ marginBottom: 12, gap: 6 }}>
          <button className={only === "all" ? "chip on" : "chip"} onClick={() => setOnly("all")}>Semua</button>
          {COND_META.map(m => (
            <button key={m.id} className={only === m.id ? "chip on" : "chip"} onClick={() => setOnly(m.id)}>
              <span className="jp">{m.mark}</span> {m.name}
            </button>
          ))}
        </div>
        <div className="ep-sents">
          {shownEx.map(x => {
            const m = COND_META.find(y => y.id === x.kind)!;
            return (
              <div key={x.id} className="ep-sent" style={{ borderLeft: `3px solid ${m.color}` }}>
                <button className="ep-sent-main" onClick={() => speak(x.jp)}>
                  <span className="ep-sent-jp jp">{x.jp}</span>
                  <span className="ep-sent-r">{x.romaji}</span>
                  <span className="ep-sent-a">{x.arti}</span>
                  <span className="ep-sent-spk">🔊</span>
                </button>
                <p className="ep-sent-note"><b style={{ color: m.color }}>{m.mark}</b> — {x.note}</p>
              </div>
            );
          })}
        </div>
        <div className="cta-row" style={{ marginTop: 18 }}>
          <Link href="/latihan" className="btn btn-primary">練 Uji kondisional →</Link>
          <Link href="/materi?sub=2.27" className="btn">授 Memberi &amp; menerima →</Link>
          <Link href="/materi?sub=2.25" className="btn">← Potensial</Link>
        </div>
      </div>
    </Reveal>
  );
}