"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { POT_VERBS, POT_GROUP_INFO, POT_LADDER, POT_EXAMPLES, type PotGroup } from "@/lib/potential";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

export default function Potential() {
  const [pick, setPick] = useState("pv-hanasu");
  const [group, setGroup] = useState<"all" | PotGroup>("all");
  const [particle, setParticle] = useState<"ga" | "o">("ga");
  const [raNuki, setRaNuki] = useState(false);
  const [polite, setPolite] = useState(true);
  const [negative, setNegative] = useState(false);

  const v = POT_VERBS.find(x => x.id === pick)!;
  const shown = useMemo(() => POT_VERBS.filter(x => group === "all" || x.group === group), [group]);
  const potForm = useMemo(() => {
    const base = raNuki ? v.raNuki : v.pot;
    if (!negative) return base + (polite ? "ます" : "");
    const stem = base.endsWith("る") ? base.slice(0, -1) : base;
    return stem + "ない" + (polite ? "です" : "");
  }, [v, raNuki, negative, polite]);
  const sentence = `日本語${particle === "ga" ? "が" : "を"} ${potForm}。`;

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">能</span>
        <div><h2>Potensial &amp; perintah — 可能形と命令形</h2>
          <p>Dua sistem yang berangkat dari kata kerja yang sama. Pilih kata kerja, lalu lihat bentuk bisa, bentuk perintah, dan tingkat kekasarannya berubah langsung.</p></div>
      </div>

      <div className="card prose">
        <p>Bentuk potensial menyatakan <b>bisa</b>. Ini pertanyaan pertama yang lu terima di wawancara kerja: 日本語が話せますか. Karena itu bentuk ini bukan pelengkap — dia salah satu yang paling cepat terpakai dari seluruh tata bahasa dasar.</p>
        <p>Yang bikin menarik: setelah jadi potensial, <b>semua kata kerja berubah golongan</b>. かえる, たべられる, dan できる semuanya berkonjugasi seperti kata kerja grup 2, apa pun golongan asalnya. Jadi lu cuma perlu hafal satu pola lanjutan untuk semuanya.</p>
        <p>Bentuk perintah ada di sisi lain. Bahasa Jepang punya tangga kekasaran yang tajam: dari て yang ringan, ke なさい yang tegas tapi sopan, sampai ろ yang keras. Salah pilih tingkat bisa membuat lu terdengar kasar walau tata bahasanya benar.</p>
        <p className="muted">Halaman ini alat bantu, bukan ujian. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Potensial</b>. Golongan kata kerja ada di <Link href="/materi?sub=2.16" style={{ color: "var(--blue)", fontWeight: 700 }}>Kata Kerja &amp; Bentuk て →</Link></p>
      </div>

      <div className="grid g3" style={{ marginTop: 18 }}>
        {POT_GROUP_INFO.map(g => (
          <div key={g.g} className="card" style={{ borderLeft: `3px solid ${g.color}` }}>
            <p className="mini-label" style={{ color: g.color }}>{g.name}</p>
            <p style={{ fontSize: 13 }}>{g.rule}</p>
            <p className="pot-chain jp" style={{ color: g.color }}>{g.chain}</p>
            <p className="trap"><b>⚠ Jebakan:</b> {g.trap}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Alat ubah potensial — semua switch langsung diterapkan</p>
        <div className="pot-ctl">
          <select className="inp" style={{ maxWidth: 250 }} value={pick} onChange={e => setPick(e.target.value)} aria-label="Pilih kata kerja">
            {POT_GROUP_INFO.map(g => (
              <optgroup key={g.g} label={g.name}>
                {POT_VERBS.filter(x => x.group === g.g).map(x => <option key={x.id} value={x.id}>{x.dict} — {x.arti}</option>)}
              </optgroup>
            ))}
          </select>
          <div className="seg">
            <button className={particle === "ga" ? "on" : ""} onClick={() => setParticle("ga")}>が</button>
            <button className={particle === "o" ? "on" : ""} onClick={() => setParticle("o")}>を</button>
          </div>
          <label className="ctl-row" style={{ cursor: "pointer" }}>
            Sopan
            <button className={polite ? "sw on" : "sw"} role="switch" aria-checked={polite} aria-label="Bentuk sopan" onClick={() => setPolite(x => !x)} />
          </label>
          <label className="ctl-row" style={{ cursor: "pointer" }}>
            Negatif
            <button className={negative ? "sw on" : "sw"} role="switch" aria-checked={negative} aria-label="Bentuk negatif" onClick={() => setNegative(x => !x)} />
          </label>
          <label className="ctl-row" style={{ cursor: "pointer" }}>
            ら抜き
            <button className={raNuki ? "sw on" : "sw"} role="switch" aria-checked={raNuki} aria-label="Bentuk ら抜き" onClick={() => setRaNuki(x => !x)} />
          </label>
          <button className="btn btn-sm" onClick={() => speak(sentence)}>🔊 Dengar</button>
          <button className="btn btn-sm" onClick={() => { setPick("pv-hanasu"); setParticle("ga"); setPolite(true); setNegative(false); setRaNuki(false); }}>↺ Reset</button>
        </div>
        <div className="pot-out">
          <span className="pot-out-chain jp">{v.kana} <i>→</i> <b style={{ color: "var(--gold)" }}>{raNuki ? v.raNuki : v.pot}</b> <i>→</i> {potForm}</span>
          <b className="pot-out-jp jp">{sentence}</b>
          <span className="pot-out-note">
            {particle === "ga" ? "が paling alami untuk potensial. Ini yang dipakai di ujian dan tulisan resmi." : "を juga dipakai di percakapan modern, tapi が tetap lebih aman."}
            {raNuki && v.group === 2 && " ら抜き hanya untuk lisan santai — jangan dipakai di JFT atau JLPT."}
            {raNuki && v.group !== 2 && " ら抜き hanya berlaku untuk grup 2. Kata ini tidak berubah."}
          </span>
        </div>
        <div className="vtbl">
          {[
            { l: "Bentuk bisa", f: potForm, r: v.potRomaji },
            { l: "Perintah keras", f: v.cmd, r: "bentuk perintah" },
            { l: "Tegas sopan", f: v.nasai, r: "batang ます + なさい" },
            { l: "Bentuk ない", f: v.nai, r: "untuk larangan halus" }
          ].map(x => (
            <button key={x.l} className="vrow" onClick={() => speak(x.f)}>
              <b className="vrow-a">{x.l}</b>
              <span className="jp vrow-b">{x.f}</span>
              <span className="vrow-c">{x.r}</span>
              <span className="vrow-n muted">🔊</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Tangga perintah — dari paling ringan ke paling keras</p>
        <p className="muted" style={{ fontSize: 12 }}>Contoh memakai たべる. Klik untuk mendengar. Yang berubah bukan tata bahasanya, tapi hubungan lu dengan pendengar.</p>
        <div className="pot-ladder">
          {POT_LADDER.map((l, i) => (
            <button key={l.id} className="pot-rung" onClick={() => speak(l.form)} style={{ borderLeftColor: i < 2 ? "var(--green)" : i < 3 ? "var(--gold)" : "var(--danger)" }}>
              <span className="pot-rung-n">{i + 1}</span>
              <span className="pot-rung-t">
                <b className="jp">{l.form}</b>
                <small>{l.romaji}</small>
              </span>
              <span className="pot-rung-lv">{l.level}<small>{l.who}</small></span>
              <span className="pot-rung-note">{l.note}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="srs-head" style={{ marginBottom: 12 }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p className="mini-label">Inventaris · {POT_VERBS.length} kata kerja</p>
            <p className="muted" style={{ fontSize: 12 }}>Klik untuk memuat ke alat ubah di atas sekaligus mendengar bentuk potensialnya.</p>
          </div>
        </div>
        <div className="toolbar" style={{ marginBottom: 12, gap: 6 }}>
          <button className={group === "all" ? "chip on" : "chip"} onClick={() => setGroup("all")}>Semua</button>
          {POT_GROUP_INFO.map(g => (
            <button key={g.g} className={group === g.g ? "chip on" : "chip"} onClick={() => setGroup(g.g)}>Grup {g.g} ({POT_VERBS.filter(x => x.group === g.g).length})</button>
          ))}
        </div>
        <div className="pot-inv">
          {shown.map(x => (
            <button key={x.id} className={`pot-chip g${x.group} ${pick === x.id ? "on" : ""}`} onClick={() => { setPick(x.id); speak(x.pot); }}>
              <b className="jp">{x.dict}</b>
              <span className="jp pot-chip-pot">{x.pot}</span>
              <em>{x.arti}</em>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Kalimat percakapan — klik untuk mendengar</p>
        <div className="ep-sents">
          {POT_EXAMPLES.map(x => (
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
          <Link href="/latihan" className="btn btn-primary">練 Uji potensial →</Link>
          <Link href="/materi?sub=2.26" className="btn">条 Kondisional →</Link>
          <Link href="/materi?sub=2.16" className="btn">← Kata kerja</Link>
        </div>
      </div>
    </Reveal>
  );
}