"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { NUM_BASE, COUNTERS, HOURS, MINUTES, DATE_DAYS, MONTHS, WEEKDAYS, toJapanese, clockToJapanese, type TimeRow } from "@/lib/numbers";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

const TABS = [
  { id: "angka", label: "Angka", jp: "数字" },
  { id: "counter", label: "Counter", jp: "助数詞" },
  { id: "jam", label: "Jam & menit", jp: "時刻" },
  { id: "tanggal", label: "Tanggal", jp: "日付" }
];
function TimeTable({ rows, title, note }: { rows: TimeRow[]; title: string; note: string }) {
  return (
    <div className="card">
      <p className="mini-label">{title}</p>
      <p className="muted" style={{ fontSize: 12 }}>{note}</p>
      <div className="vtbl">
        {rows.map(r => (
          <button key={`${r.n}-${r.label}`} className="vrow" onClick={() => speak(r.kana.split(" / ")[0])}>
            <b className="jp vrow-a">{r.label}</b>
            <span className="jp vrow-b">{r.kana}</span>
            <span className="vrow-c">{r.romaji}</span>
            {r.note ? <span className="vrow-n">{r.note}</span> : <span className="vrow-n muted">🔊</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
export default function Numbers() {
  const [tab, setTab] = useState("angka");
  const [n, setN] = useState(1234);
  const [h, setH] = useState(7);
  const [m, setM] = useState(30);
  const [ci, setCi] = useState(0);
  const conv = useMemo(() => toJapanese(n), [n]);
  const clock = useMemo(() => clockToJapanese(h, m), [h, m]);
  const counter = COUNTERS[ci];

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">数</span>
        <div><h2>Angka, waktu, dan counter — 数字と助数詞</h2>
          <p>Bagian yang paling cepat terpakai di kehidupan nyata: harga, jam kerja, jumlah barang, dan tanggal. Semua tabel bisa diklik untuk mendengar, dan ada alat ubah angka jadi bahasa Jepang.</p></div>
      </div>

      <div className="card prose">
        <p>Angka Jepang punya dua lapis kesulitan. Lapis pertama adalah bacaannya berubah tergantung konteks: <b>四</b> bisa よん atau し, <b>七</b> bisa なな atau しち, <b>九</b> bisa きゅう atau く. Lapis kedua adalah <b>counter</b> — kata bantu yang wajib dipakai saat menghitung benda, dan bentuknya berubah menurut jenis benda.</p>
        <p>Kabar baiknya, perubahan bunyi itu polanya konsisten. Angka <b>1, 3, 6, 8, 10</b> yang memicu perubahan hampir di semua counter. Kalau lu hafal lima angka itu plus pola 促音 dan dakuten, sebagian besar counter langsung bisa ditebak.</p>
        <p className="muted">Halaman ini alat bantu, bukan ujian. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Angka &amp; Waktu</b>.</p>
      </div>

      <div className="toolbar" style={{ marginTop: 18 }}>
        <div className="seg">
          {TABS.map(t => (
            <button key={t.id} className={tab === t.id ? "on" : ""} onClick={() => setTab(t.id)}>{t.jp} {t.label}</button>
          ))}
        </div>
        <Link href="/latihan" className="chip">練 Uji angka &amp; waktu →</Link>
      </div>

      {tab === "angka" && (
        <>
          <div className="card">
            <p className="mini-label">Alat ubah angka — geser atau ketik</p>
            <div className="conv-row">
              <input className="inp" type="number" min={0} max={99999999} value={n} onChange={e => setN(Math.max(0, Math.min(99999999, +e.target.value || 0)))} aria-label="Angka" style={{ maxWidth: 160 }} />
              <input type="range" min={0} max={100000} step={1} value={Math.min(n, 100000)} onChange={e => setN(+e.target.value)} aria-label="Geser angka" style={{ flex: 1, minWidth: 160 }} />
              <button className="btn btn-sm" onClick={() => speak(conv.kana)}>🔊 Dengar</button>
            </div>
            <div className="conv-out">
              <b className="jp conv-kanji">{conv.kanji}</b>
              <span className="jp conv-kana">{conv.kana}</span>
              <span className="conv-romaji">{conv.romaji}</span>
            </div>
            <div className="toolbar" style={{ marginTop: 14, marginBottom: 0, gap: 6 }}>
              {[4, 7, 9, 300, 600, 800, 3000, 8000, 10000, 24680].map(v => (
                <button key={v} className={n === v ? "chip on" : "chip"} onClick={() => setN(v)}>{v.toLocaleString("id-ID")}</button>
              ))}
            </div>
          </div>
          <div className="card" style={{ marginTop: 18 }}>
            <p className="mini-label">Angka dasar — klik untuk mendengar</p>
            <div className="tbl-scroll">
              <div className="mini-table mt5" style={{ minWidth: 420 }}>
                {NUM_BASE.map(r => (
                  <button key={r.n} className="mcell" onClick={() => speak(r.kana.split(" / ")[0])}>
                    <b className="jp" style={{ fontSize: 24 }}>{r.kanji}</b>
                    <span className="jp">{r.kana}</span>
                    <span>{r.n.toLocaleString("id-ID")} · {r.romaji}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="card" style={{ marginTop: 18 }}>
            <p className="mini-label">Perubahan bunyi yang wajib dihafal</p>
            <div className="vtbl">
              {[
                { a: "300", b: "さんびゃく", c: "sanbyaku", n: "ひゃく → びゃく" },
                { a: "600", b: "ろっぴゃく", c: "roppyaku", n: "促音 + ぴゃく" },
                { a: "800", b: "はっぴゃく", c: "happyaku", n: "促音 + ぴゃく" },
                { a: "3000", b: "さんぜん", c: "sanzen", n: "せん → ぜん" },
                { a: "8000", b: "はっせん", c: "hassen", n: "促音 + せん" },
                { a: "10000", b: "いちまん", c: "ichiman", n: "万 selalu pakai いち" }
              ].map(r => (
                <button key={r.a} className="vrow" onClick={() => speak(r.b)}>
                  <b className="vrow-a">{r.a}</b><span className="jp vrow-b">{r.b}</span>
                  <span className="vrow-c">{r.c}</span><span className="vrow-n">{r.n}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === "counter" && (
        <>
          <div className="toolbar" style={{ gap: 6 }}>
            {COUNTERS.map((c, i) => (
              <button key={c.id} className={ci === i ? "chip on" : "chip"} onClick={() => setCi(i)}>
                <span className="jp">{c.suffix}</span>
              </button>
            ))}
          </div>
          <div className="card">
            <p className="mini-label">{counter.suffix} · {counter.use}</p>
            <p className="muted" style={{ fontSize: 12 }}>{counter.note}</p>
            <div className="vtbl">
              {counter.forms.map((f, i) => (
                <button key={f + i} className="vrow" onClick={() => speak(f)}>
                  <b className="vrow-a">{i + 1}</b>
                  <span className="jp vrow-b">{f}</span>
                  <span className="vrow-c">{i + 1}{counter.suffix.replace("〜", "")}</span>
                  <span className="vrow-n muted">🔊</span>
                </button>
              ))}
            </div>
          </div>
          <div className="card" style={{ marginTop: 18 }}>
            <p className="mini-label">Pola perubahan bunyi counter</p>
            <div className="vtbl">
              {[
                { a: "1", b: "促音 + ふん/ほん/さつ", c: "いっぷん · いっぽん · いっさつ", n: "いち memendek jadi いっ" },
                { a: "3", b: " Dakuten", c: "さんぷん · さんぼん · さんびゃく", n: "ふ/ほ/ひ jadi ぶ/ぼ/び" },
                { a: "6", b: "促音 + dakuten", c: "ろっぷん · ろっぽん · ろっぴゃく", n: "ろく memendek jadi ろっ" },
                { a: "8", b: "促音", c: "はっぷん · はっぽん · はっぴゃく", n: "はち memendek jadi はっ" },
                { a: "10", b: "促音", c: "じゅっぷん · じゅっぽん · じゅっさつ", n: "じゅう memendek jadi じゅっ" }
              ].map(r => (
                <div key={r.a} className="vrow static">
                  <b className="vrow-a">{r.a}</b><span className="vrow-b">{r.b}</span>
                  <span className="jp vrow-c">{r.c}</span><span className="vrow-n">{r.n}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === "jam" && (
        <>
          <div className="card">
            <p className="mini-label">Alat ubah jam — geser jam dan menit</p>
            <div className="conv-row">
              <label className="ctl-row" style={{ flex: 1, minWidth: 180 }}>
                <span style={{ minWidth: 44 }}>Jam</span>
                <input type="range" min={1} max={12} value={h} onChange={e => setH(+e.target.value)} aria-label="Jam" />
                <b>{h}</b>
              </label>
              <label className="ctl-row" style={{ flex: 1, minWidth: 180 }}>
                <span style={{ minWidth: 44 }}>Menit</span>
                <input type="range" min={0} max={59} value={m} onChange={e => setM(+e.target.value)} aria-label="Menit" />
                <b>{m}</b>
              </label>
              <button className="btn btn-sm" onClick={() => speak(clock.kana)}>🔊 Dengar</button>
            </div>
            <div className="conv-out">
              <b className="jp conv-kanji">{clock.label}</b>
              <span className="jp conv-kana">{clock.kana}</span>
              <span className="conv-romaji">{clock.romaji}</span>
            </div>
            <div className="toolbar" style={{ marginTop: 14, marginBottom: 0, gap: 6 }}>
              {[[4, 0], [7, 0], [9, 0], [7, 30], [6, 1], [8, 10]].map(([hh, mm]) => (
                <button key={`${hh}-${mm}`} className={h === hh && m === mm ? "chip on" : "chip"} onClick={() => { setH(hh); setM(mm); }}>{hh}:{String(mm).padStart(2, "0")}</button>
              ))}
            </div>
          </div>
          <div className="grid g2" style={{ marginTop: 18 }}>
            <TimeTable rows={HOURS} title="Jam — 〜時" note="Empat, tujuh, dan sembilan punya bacaan khusus yang tidak bisa ditebak dari angka biasa." />
            <TimeTable rows={MINUTES} title="Menit — 〜分" note="ふん dan ぷん bergantian. Perhatikan 促音 di 1, 6, 8, dan 10." />
          </div>
        </>
      )}

      {tab === "tanggal" && (
        <>
          <TimeTable rows={DATE_DAYS} title="Tanggal — 〜日" note="Tanggal 1 sampai 10 memakai bacaan asli Jepang, bukan angka biasa. Tanggal 14, 20, dan 24 juga khusus." />
          <div className="grid g2" style={{ marginTop: 18 }}>
            <TimeTable rows={MONTHS} title="Bulan — 〜月" note="April, Juli, dan September memakai し, しち, dan く." />
            <TimeTable rows={WEEKDAYS} title="Hari — 〜曜日" note="Tujuh hari dinamai dari unsur: bulan, api, air, kayu, logam, tanah, matahari." />
          </div>
        </>
      )}
    </Reveal>
  );
}