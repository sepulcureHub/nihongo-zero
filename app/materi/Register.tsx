"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { REG_LEVELS, REG_SCENARIOS, REG_RULES, KEIGO_ROWS, KEIGO_TIERS, CONTRACTIONS, SITUATIONS, REQUEST_LADDER, END_PARTICLES, REG_MISTAKES, REG_INDEX } from "@/lib/register";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

const ANCHORS = [
  { id: "g-tangga", label: "Tangga kesopanan" },
  { id: "g-rumus", label: "Rumus ubah bentuk" },
  { id: "g-keigo", label: "Tiga tingkat 敬語" },
  { id: "g-situasi", label: "Siapa pakai apa" },
  { id: "g-minta", label: "Tangga permintaan" },
  { id: "g-singkat", label: "Singkatan santai" },
  { id: "g-salah", label: "Kesalahan umum" }
];
export default function Register() {
  const [lvl, setLvl] = useState(2);
  const [si, setSi] = useState(0);
  const [compare, setCompare] = useState(false);
  const [cls, setCls] = useState(REG_RULES[0].id);
  const [tier, setTier] = useState<"all" | "sonkei" | "kenjou">("all");
  const [kq, setKq] = useState("");

  const level = REG_LEVELS[lvl];
  const scenario = REG_SCENARIOS[si];
  const form = scenario.forms[lvl];
  const rule = REG_RULES.find(r => r.id === cls)!;
  const keigo = useMemo(() => {
    const q = kq.trim().toLowerCase();
    return KEIGO_ROWS.filter(r => !q || r.kana.includes(kq.trim()) || r.dict.includes(kq.trim()) || r.arti.toLowerCase().includes(q) || r.sonkei.includes(kq.trim()) || r.kenjou.includes(kq.trim()));
  }, [kq]);

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">敬</span>
        <div><h2>Sopan dan santai — 敬語と普通体</h2>
          <p>Isi kalimatnya bisa sama persis, tapi salah tingkat kesopanan bisa membuat lu terdengar kurang ajar atau justru aneh. Sub-bab ini membedah rumusnya, lalu menunjukkan satu pesan yang sama di lima tingkat berbeda.</p></div>
      </div>

      <div className="card prose">
        <p>Sub-bab konjugasi sebelumnya sudah memperlihatkan dua kolom: sopan dan biasa. Yang belum dijelaskan adalah <b>kapan memakai yang mana</b>, dan <b>bagaimana rumus mengubahnya</b> untuk setiap jenis kata. Dua hal itu yang dibahas di sini.</p>
        <p>Bahasa Jepang sebenarnya memisahkan dua sumbu yang sering tertukar. Sumbu pertama adalah <b>文体</b> — bentuk kalimat, yaitu です・ます versus bentuk biasa. Sumbu kedua adalah <b>敬語</b> — pilihan kata kerja khusus untuk meninggikan orang lain atau merendahkan diri sendiri. Lu bisa memakai bentuk biasa tanpa 敬語, atau memakai 敬語 penuh dengan です・ます. Keduanya berdiri sendiri.</p>
        <p>Kunci praktisnya satu: <b>jarak sosial menentukan tingkat</b>. Semakin besar jarak jabatan, semakin baru hubungannya, atau semakin lu mewakili perusahaan di depan pihak luar, semakin tinggi tingkat yang dipakai. Kalau ragu, pakai <b>丁寧体</b> — sopan netral tidak pernah dianggap salah.</p>
        <p className="muted">Halaman ini alat bantu untuk membandingkan bentuk, bukan ujian. Semua contoh kalimat lengkap ada di <Link href="/materi?sub=2.11" style={{ color: "var(--blue)", fontWeight: 700 }}>Kalimat Percakapan</Link>. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Sopan &amp; Santai</b>.</p>
      </div>

      <nav className="rule-nav" aria-label="Navigasi bagian">
        {ANCHORS.map(a => <a key={a.id} href={`#${a.id}`} className="rule-anchor">{a.label}</a>)}
      </nav>

      <section id="g-tangga" className="rule-sec">
        <div className="card">
          <p className="mini-label">A · Tangga kesopanan — geser dan lihat kalimatnya berubah</p>
          <p className="muted" style={{ fontSize: 12 }}>Pilih satu pesan, lalu geser tingkatnya. Yang berubah bukan cuma ekor kalimat, tapi juga pilihan kata, partikel, dan pembuka.</p>

          <div className="toolbar" style={{ marginTop: 14, gap: 6 }}>
            {REG_SCENARIOS.map((s, i) => (
              <button key={s.id} className={si === i ? "chip on" : "chip"} onClick={() => setSi(i)}>{s.intent}</button>
            ))}
          </div>

          <div className="reg-ctl">
            <label className="ctl-row" style={{ flex: 1, minWidth: 240 }}>
              <span style={{ minWidth: 96 }}>Tingkat</span>
              <input type="range" min={0} max={4} step={1} value={lvl} onChange={e => setLvl(+e.target.value)} aria-label="Tingkat kesopanan" />
              <b style={{ color: level.color, minWidth: 104, textAlign: "right" }}>{lvl + 1}/5 · {level.name}</b>
            </label>
            <button className="btn btn-sm" onClick={() => speak(form.jp)}>🔊 Dengar</button>
            <button className="btn btn-sm" onClick={() => { setLvl(2); setCompare(false); }}>↺ Reset</button>
            <label className="ctl-row" style={{ cursor: "pointer" }}>
              Bandingkan semua
              <button className={compare ? "sw on" : "sw"} role="switch" aria-checked={compare} aria-label="Bandingkan semua tingkat" onClick={() => setCompare(v => !v)} />
            </label>
          </div>

          <div className="reg-rungs">
            {REG_LEVELS.map((l, i) => (
              <button key={l.id} className={`rung ${lvl === i ? "on" : ""}`} onClick={() => setLvl(i)}
                style={lvl === i ? { borderColor: l.color, background: `color-mix(in srgb, ${l.color} 14%, var(--ink2))` } : undefined}>
                <span className="rung-n" style={lvl === i ? { background: l.color } : undefined}>{i + 1}</span>
                <span className="rung-jp jp" style={{ color: lvl === i ? l.color : undefined }}>{l.jp}</span>
                <small>{l.name}</small>
              </button>
            ))}
          </div>

          <div className="reg-stage" style={{ borderColor: level.color }}>
            <p className="mini-label" style={{ color: level.color }}>{level.jp} · {level.name}</p>
            <b className="reg-jp jp">{form.jp}</b>
            <span className="reg-romaji">{form.romaji}</span>
            <span className="reg-arti">{form.arti}</span>
            <p className="reg-note"><b>Yang berubah:</b> {form.note}</p>
          </div>

          <div className="grid g3" style={{ marginTop: 16 }}>
            <div className="mini-card" style={{ marginTop: 0 }}><p className="mini-label">Kepada siapa</p><p style={{ fontSize: 12.5 }}>{level.who}</p></div>
            <div className="mini-card" style={{ marginTop: 0 }}><p className="mini-label">Kapan</p><p style={{ fontSize: 12.5 }}>{level.when}</p></div>
            <div className="mini-card" style={{ marginTop: 0 }}><p className="mini-label">Rasanya</p><p style={{ fontSize: 12.5 }}>{level.feel}</p></div>
          </div>

          <div className="mini-card">
            <p className="mini-label">Ciri bentuk di tingkat ini</p>
            <ul className="pd-mist" style={{ marginTop: 4 }}>
              {level.marks.map((m, i) => <li key={i} style={{ color: "var(--muted)" }}>{m}</li>)}
            </ul>
          </div>

          {compare && (
            <div className="reg-compare">
              <p className="mini-label">Pesan yang sama di lima tingkat — klik untuk mendengar</p>
              {REG_LEVELS.map((l, i) => (
                <button key={l.id} className="cmp-row" onClick={() => speak(scenario.forms[i].jp)}
                  style={{ borderLeftColor: l.color }}>
                  <span className="cmp-lv" style={{ color: l.color }}>{l.jp}</span>
                  <span className="cmp-jp jp">{scenario.forms[i].jp}</span>
                  <span className="cmp-arti">{scenario.forms[i].arti}</span>
                  <span className="cmp-spk">🔊</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="g-rumus" className="rule-sec">
        <div className="card">
          <p className="mini-label">B · Rumus ubah sopan ↔ biasa, per jenis kata</p>
          <p className="muted" style={{ fontSize: 12 }}>Empat jenis kata, empat rumus berbeda. Ini bagian yang paling sering salah karena pemula mengira semuanya cukup membuang です.</p>
          <div className="toolbar" style={{ marginTop: 12, gap: 6 }}>
            {REG_RULES.map(r => (
              <button key={r.id} className={cls === r.id ? "chip on" : "chip"} onClick={() => setCls(r.id)}>
                <span className="jp">{r.jp}</span> {r.cls}
              </button>
            ))}
          </div>
          <p className="trap"><b>⚠ Jebakan:</b> {rule.trap}</p>
          <div className="pair-head">
            <span>Bentuk</span><span style={{ color: "var(--teal)" }}>丁寧 Sopan</span><span style={{ color: "var(--gold)" }}>普通 Biasa</span><span>Rumus</span>
          </div>
          <div className="vtbl" style={{ marginTop: 6 }}>
            {rule.rows.map(r => (
              <div key={r.tense} className="pair-row">
                <b className="pair-t">{r.tense}</b>
                <button className="pair-cell jp polite" onClick={() => speak(r.polite)} title="Dengar bentuk sopan">{r.polite}</button>
                <button className="pair-cell jp plain" onClick={() => speak(r.plain)} title="Dengar bentuk biasa">{r.plain}</button>
                <span className="pair-f"><b>{r.formula}</b><small>{r.note}</small></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="g-keigo" className="rule-sec">
        <div className="grid g3">
          {KEIGO_TIERS.map(t => (
            <div key={t.id} className="card" style={{ borderLeft: `3px solid ${t.color}` }}>
              <p className="mini-label" style={{ color: t.color }}>{t.name}</p>
              <p style={{ fontSize: 13 }}>{t.rule}</p>
              <p className="muted" style={{ fontSize: 12, marginTop: 8 }}><b style={{ color: t.color }}>Dipakai untuk:</b> {t.who}</p>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginTop: 18 }}>
          <div className="srs-head" style={{ marginBottom: 12 }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <p className="mini-label">Enam belas kata kerja yang wajib dihafal</p>
              <p className="muted" style={{ fontSize: 12 }}>Klik sel mana pun untuk mendengar. Sonkeigo untuk orang lain, kenjōgo untuk diri sendiri — jangan tertukar.</p>
            </div>
            <input className="inp" style={{ maxWidth: 200 }} value={kq} onChange={e => setKq(e.target.value)} placeholder="Cari kata kerja atau arti…" aria-label="Cari kata kerja" />
          </div>
          <div className="toolbar" style={{ marginBottom: 12, gap: 6 }}>
            <button className={tier === "all" ? "chip on" : "chip"} onClick={() => setTier("all")}>Semua kolom</button>
            <button className={tier === "sonkei" ? "chip on" : "chip"} onClick={() => setTier("sonkei")}>Sonkeigo saja</button>
            <button className={tier === "kenjou" ? "chip on" : "chip"} onClick={() => setTier("kenjou")}>Kenjōgo saja</button>
          </div>
          <div className="keigo-head">
            <span>Kamus</span><span style={{ color: "var(--teal)" }}>丁寧</span>
            {tier !== "kenjou" && <span style={{ color: "var(--blue)" }}>尊敬 Sonkeigo</span>}
            {tier !== "sonkei" && <span style={{ color: "var(--gold)" }}>謙譲 Kenjōgo</span>}
          </div>
          <div className="vtbl" style={{ marginTop: 6 }}>
            {keigo.map(r => (
              <div key={r.dict} className={`keigo-row t-${tier}`}>
                <span className="kg-dict"><b className="jp">{r.dict}</b><small>{r.arti}</small></span>
                <button className="kg-cell jp" style={{ color: "var(--teal)" }} onClick={() => speak(r.teinei)}>{r.teinei}</button>
                {tier !== "kenjou" && <button className="kg-cell jp" style={{ color: "var(--blue)" }} onClick={() => speak(r.sonkei)}>{r.sonkei}</button>}
                {tier !== "sonkei" && <button className="kg-cell jp" style={{ color: "var(--gold)" }} onClick={() => speak(r.kenjou)}>{r.kenjou}</button>}
              </div>
            ))}
          </div>
          {keigo.length === 0 && <div className="empty">Belum ada kata kerja yang cocok dengan “{kq}”.</div>}
        </div>
      </section>

      <section id="g-situasi" className="rule-sec">
        <div className="card">
          <p className="mini-label">C · Siapa pakai tingkat apa</p>
          <p className="muted" style={{ fontSize: 12 }}>Klik baris untuk menaikkan tangga di atas ke tingkat yang disarankan.</p>
          <div className="vtbl" style={{ marginTop: 12 }}>
            {SITUATIONS.map(s => {
              const l = REG_LEVELS[REG_INDEX[s.level]];
              return (
                <button key={s.who} className="sit-row" onClick={() => { setLvl(REG_INDEX[s.level]); setCompare(true); }} style={{ borderLeftColor: l.color }}>
                  <span className="sit-who"><b>{s.who}</b><small className="jp">{s.jp}</small></span>
                  <span className="sit-lv" style={{ color: l.color }}>{l.jp}<small>{l.name}</small></span>
                  <span className="sit-why">{s.why}</span>
                  <span className="sit-sample jp">{s.sample}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="g-minta" className="rule-sec">
        <div className="grid g2">
          <div className="card">
            <p className="mini-label">D · Tujuh tingkat permintaan</p>
            <p className="muted" style={{ fontSize: 12 }}>Meminta adalah tindakan paling rawan kesopanan. Ini tangga lengkapnya memakai たべる.</p>
            <div className="vtbl" style={{ marginTop: 12 }}>
              {REQUEST_LADDER.map((r, i) => {
                const l = REG_LEVELS[REG_INDEX[r.level]];
                return (
                  <button key={r.form} className="vrow" onClick={() => speak(r.form)}>
                    <b className="vrow-a" style={{ color: l.color }}>{i + 1} · {l.jp}</b>
                    <span className="jp vrow-b">{r.form}</span>
                    <span className="vrow-c">{r.romaji}</span>
                    <span className="vrow-n">{r.note}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="card">
            <p className="mini-label">E · Partikel akhir menurut tingkat</p>
            <p className="muted" style={{ fontSize: 12 }}>Partikel di ujung kalimat membawa nada. Memilih yang salah bisa membuat kalimat sopan terasa akrab secara tidak sengaja.</p>
            {END_PARTICLES.map(e => {
              const l = REG_LEVELS[REG_INDEX[e.level]];
              return (
                <div key={e.level} className="mini-card" style={{ borderLeft: `3px solid ${l.color}` }}>
                  <p className="mini-label" style={{ color: l.color }}>{l.jp} · {l.name}</p>
                  <div className="ex-chips" style={{ marginTop: 6 }}>
                    {e.items.map(x => (
                      <button key={x} className="ex" onClick={() => speak(x)}><b className="jp">{x}</b></button>
                    ))}
                  </div>
                  <p className="muted" style={{ fontSize: 11.5, marginTop: 8 }}>{e.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="g-singkat" className="rule-sec">
        <div className="card">
          <p className="mini-label">F · Dua belas singkatan yang membuat kalimat terasa santai</p>
          <p className="muted" style={{ fontSize: 12 }}>Ini yang membuat bahasa Jepang lisan terdengar sangat berbeda dari buku teks. Semua hanya untuk percakapan santai — jangan dipakai di email kerja.</p>
          <div className="vtbl" style={{ marginTop: 12 }}>
            {CONTRACTIONS.map(c => (
              <button key={c.full} className="vrow" onClick={() => speak(c.short)}>
                <b className="jp vrow-a">{c.full}</b>
                <span className="jp vrow-b" style={{ color: "var(--red)" }}>{c.short}</span>
                <span className="vrow-c">{c.romaji} · {c.arti}</span>
                <span className="vrow-n">{c.note}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="g-salah" className="rule-sec">
        <div className="card">
          <p className="mini-label">G · Sepuluh kesalahan yang paling sering terjadi</p>
          <ul className="pd-mist" style={{ marginTop: 12 }}>
            {REG_MISTAKES.map((m, i) => <li key={i}>{m}</li>)}
          </ul>
          <div className="cta-row" style={{ marginTop: 18 }}>
            <Link href="/latihan" className="btn btn-primary">練 Uji sopan &amp; santai →</Link>
            <Link href="/materi?sub=2.15" className="btn">← Konjugasi です &amp; ます</Link>
            <Link href="/materi?sub=2.11" className="btn">語 Kalimat percakapan →</Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
}