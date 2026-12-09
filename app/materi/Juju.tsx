"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { J_PEOPLE, J_VERBS, J_RULES, J_EXAMPLES, buildJuju, type JPerson, type JView } from "@/lib/juju";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

export default function Juju() {
  const [giver, setGiver] = useState<JPerson>("tanaka");
  const [receiver, setReceiver] = useState<JPerson>("watashi");
  const [view, setView] = useState<JView>("give");
  const [keigo, setKeigo] = useState(false);
  const [te, setTe] = useState(false);
  const res = useMemo(() => buildJuju(giver, receiver, view, keigo, te), [giver, receiver, view, keigo, te]);
  const swap = () => { setGiver(receiver); setReceiver(giver); };

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">授</span>
        <div><h2>Memberi &amp; menerima — 授受表現</h2>
          <p>Tiga kata kerja yang menentukan siapa memberi ke siapa. Geser pemberi dan penerimanya, lalu lihat kata kerjanya berubah sendiri — termasuk versi hormatnya.</p></div>
      </div>

      <div className="card prose">
        <p>Bahasa Indonesia cukup dengan <b>memberi</b> dan <b>menerima</b>. Bahasa Jepang punya tiga kata kerja, dan yang menentukan bukan artinya tapi <b>arah dan sudut pandang</b>. あげる untuk bantuan yang keluar dari saya, くれる untuk bantuan yang masuk ke saya, dan もらう kalau saya bicara sebagai penerima.</p>
        <p>Aturan yang tidak bisa ditawar cuma satu: <b>kalau penerimanya saya atau kelompok saya, wajib くれる</b>. Walau subjek kalimatnya orang lain. Ini yang paling sering salah, karena terasa seperti subjek yang menentukan — padahal bukan.</p>
        <p>Sistem ini juga jadi dasar <b>ucapan terima kasih</b> di tempat kerja. 手伝ってくれて、ありがとうございます berarti terima kasih sudah membantu. Tanpa 授受, lu tidak bisa berterima kasih atas tindakan seseorang secara alami.</p>
        <p className="muted">Halaman ini alat bantu, bukan ujian. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Memberi &amp; Menerima</b>. Tingkat hormatnya ada di <Link href="/materi?sub=2.18" style={{ color: "var(--blue)", fontWeight: 700 }}>Sopan &amp; Santai →</Link></p>
      </div>

      <div className="grid g3" style={{ marginTop: 18 }}>
        {J_VERBS.map(v => (
          <div key={v.base} className="card" style={{ borderLeft: `3px solid ${v.dir === "keluar" ? "var(--red)" : v.dir === "masuk" ? "var(--blue)" : "var(--gold)"}` }}>
            <p className="mini-label" style={{ color: v.dir === "keluar" ? "var(--red)" : v.dir === "masuk" ? "var(--blue)" : "var(--gold)" }}>
              {v.dir === "keluar" ? "↗ Keluar" : v.dir === "masuk" ? "↙ Masuk" : "⇄ Terima"}
            </p>
            <b className="jj-card-jp jp">{v.base}</b>
            <p style={{ fontSize: 12.5, marginTop: 6 }}>{v.use}</p>
            <p className="jj-card-keigo"><b>敬語:</b> <span className="jp">{v.keigo}</span> · <span className="jp">{v.teKeigo}</span></p>
            <p className="muted" style={{ fontSize: 11.5, marginTop: 6 }}>{v.honorNote}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Alat arah pemberian — geser orangnya, kata kerjanya ikut berubah</p>
        <div className="jj-ctl">
          <label className="jj-pick">
            <span className="mini-label" style={{ margin: 0 }}>Pemberi</span>
            <select className="inp" value={giver} onChange={e => setGiver(e.target.value as JPerson)} aria-label="Pemberi">
              {J_PEOPLE.map(p => <option key={p.id} value={p.id}>{p.jp} — {p.label}</option>)}
            </select>
          </label>
          <button className="btn jj-swap" onClick={swap} title="Tukar pemberi dan penerima" aria-label="Tukar">⇄</button>
          <label className="jj-pick">
            <span className="mini-label" style={{ margin: 0 }}>Penerima</span>
            <select className="inp" value={receiver} onChange={e => setReceiver(e.target.value as JPerson)} aria-label="Penerima">
              {J_PEOPLE.map(p => <option key={p.id} value={p.id}>{p.jp} — {p.label}</option>)}
            </select>
          </label>
          <div className="seg">
            <button className={view === "give" ? "on" : ""} onClick={() => setView("give")}>授 Sudut pemberi</button>
            <button className={view === "receive" ? "on" : ""} onClick={() => setView("receive")}>受 Sudut penerima</button>
          </div>
          <label className="ctl-row" style={{ cursor: "pointer" }}>
            敬語
            <button className={keigo ? "sw on" : "sw"} role="switch" aria-checked={keigo} aria-label="Bentuk hormat" onClick={() => setKeigo(x => !x)} />
          </label>
          <label className="ctl-row" style={{ cursor: "pointer" }}>
            Bentuk て
            <button className={te ? "sw on" : "sw"} role="switch" aria-checked={te} aria-label="Bentuk て" onClick={() => setTe(x => !x)} />
          </label>
          <button className="btn btn-sm" onClick={() => { setGiver("tanaka"); setReceiver("watashi"); setView("give"); setKeigo(false); setTe(false); }}>↺ Reset</button>
        </div>

        <div className="jj-flow">
          <span className={`jj-node ${giver === "watashi" ? "me" : ""}`}>{J_PEOPLE.find(p => p.id === giver)!.jp}</span>
          <span className="jj-arrow">{te ? "教えて" : "本"} {view === "receive" ? "⇠" : "→"}</span>
          <span className={`jj-node ${receiver === "watashi" ? "me" : ""}`}>{J_PEOPLE.find(p => p.id === receiver)!.jp}</span>
        </div>

        {res.ok ? (
          <div className="jj-out">
            <div className="jj-out-head">
              <b className="jj-out-verb jp">{res.verb}</b>
              <button className="btn btn-sm" onClick={() => speak(res.jp)}>🔊 Dengar</button>
            </div>
            <b className="jj-out-jp jp">{res.jp}</b>
            <span className="jj-out-r">{res.romaji}</span>
            <span className="jj-out-a">{res.arti}</span>
            <p className="jj-out-note">{res.note}</p>
          </div>
        ) : (
          <p className="vocab-warn">⚠ {res.warn}</p>
        )}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Enam aturan yang menentukan pilihan</p>
        <div className="jj-rules">
          {J_RULES.map((r, i) => (
            <div key={r.id} className="jj-rule">
              <span className="jj-rule-n">{i + 1}</span>
              <div className="jj-rule-b">
                <b>{r.title}</b>
                <p className="muted" style={{ fontSize: 12.5 }}>{r.body}</p>
                <button className="jj-rule-ex" onClick={() => speak(r.jp)}>
                  <span className="jp">{r.jp}</span>
                  <small>{r.romaji}</small>
                  <em>{r.arti}</em>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Kalimat percakapan — klik untuk mendengar</p>
        <div className="ep-sents">
          {J_EXAMPLES.map(x => (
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
          <Link href="/latihan" className="btn btn-primary">練 Uji 授受 →</Link>
          <Link href="/materi?sub=2.18" className="btn">敬 Sopan &amp; Santai →</Link>
          <Link href="/materi?sub=2.26" className="btn">← Kondisional</Link>
        </div>
      </div>
    </Reveal>
  );
}