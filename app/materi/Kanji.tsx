"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { KANJI, KANJI_GROUPS } from "@/lib/kanji";
import { useStore } from "@/lib/store";
import { speak, blip } from "@/lib/audio";
import { Reveal } from "@/components/ui";

export default function Kanji() {
  const kanjiKnown = useStore(s => s.kanjiKnown);
  const toggleKanji = useStore(s => s.toggleKanji);
  const [group, setGroup] = useState("all");
  const [reading, setReading] = useState<"kun" | "on">("kun");
  const [open, setOpen] = useState<string | null>(null);
  const list = useMemo(() => KANJI.filter(k => group === "all" || k.group === group), [group]);
  const known = KANJI.filter(k => kanjiKnown[k.id]).length;
  const pct = Math.round(known / KANJI.length * 100);

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">漢</span>
        <div><h2>Kanji pertama — 基礎漢字三十</h2>
          <p>Tiga puluh kanji yang paling sering muncul di harga, jadwal, rambu, dan dokumen kerja. Klik kartu untuk membuka cara ingat dan contoh katanya.</p></div>
      </div>

      <div className="card prose">
        <p>Kanji bukan huruf baru yang harus dihafal dari nol. Sebagian besar adalah <b>gambar yang disederhanakan</b>, dan tiap kanji punya cerita bentuk yang bisa lu pegang. Tiga puluh kanji di sini dipilih karena langsung terpakai, bukan karena urutan buku teks.</p>
        <p>Tiap kanji punya dua jenis bacaan. <b>On&apos;yomi</b> adalah bacaan serapan dari Tiongkok, biasanya muncul saat kanji digabung dengan kanji lain seperti 一月 atau 時間. <b>Kun&apos;yomi</b> adalah bacaan asli Jepang, biasanya muncul saat kanji berdiri sendiri atau diikuti hiragana seperti ひと atau おおきい. Tidak ada aturan mutlak, tapi kecenderungan ini benar untuk sebagian besar kasus.</p>
        <p className="muted">Menandai kanji sebagai hafal memasukkannya ke jadwal tinjauan yang sama dengan kana. Untuk mengukur bacaan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Kanji</b>.</p>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="heat-meter">
          <span className="track">
            <span className="fill" style={{ width: `${pct}%`, background: "linear-gradient(90deg,var(--gold),var(--green))" }} />
          </span>
          <b>{known}/{KANJI.length}</b>
        </div>
        <div className="toolbar" style={{ marginBottom: 0, gap: 6 }}>
          <button className={group === "all" ? "chip on" : "chip"} onClick={() => setGroup("all")}>Semua</button>
          {KANJI_GROUPS.map(g => (
            <button key={g.id} className={group === g.id ? "chip on" : "chip"} onClick={() => setGroup(g.id)}>{g.label}</button>
          ))}
          <div className="seg" style={{ marginLeft: "auto" }}>
            <button className={reading === "kun" ? "on" : ""} onClick={() => setReading("kun")}>訓 Kun</button>
            <button className={reading === "on" ? "on" : ""} onClick={() => setReading("on")}>音 On</button>
          </div>
        </div>
      </div>

      <div className="kanji-grid">
        {list.map(k => {
          const on = open === k.id, done = !!kanjiKnown[k.id];
          const g = KANJI_GROUPS.find(x => x.id === k.group)!;
          return (
            <div key={k.id} className={`card kanji-card ${done ? "on" : ""} ${on ? "open" : ""}`} style={{ borderLeftColor: g.color }}>
              <button className="kanji-head" onClick={() => setOpen(on ? null : k.id)} aria-expanded={on}>
                <span className="kj-big jp">{k.char}</span>
                <span className="kanji-t">
                  <b>{k.arti}</b>
                  <small className="jp">{reading === "kun" ? k.kun : k.on}</small>
                  <small className="kanji-meta">{k.stroke} goresan · {g.label}</small>
                </span>
                {done && <span className="pcard-check">✓</span>}
              </button>
              {on && (
                <div className="kanji-body">
                  <p className="mini-label">Cara mengingat</p>
                  <p style={{ fontSize: 12.5 }}>{k.mnemonic}</p>
                  <p className="mini-label" style={{ marginTop: 12 }}>Bacaan</p>
                  <div className="kanji-read">
                    <span><b>音 On</b> <span className="jp">{k.on}</span></span>
                    <span><b>訓 Kun</b> <span className="jp">{k.kun}</span></span>
                  </div>
                  <p className="mini-label" style={{ marginTop: 12 }}>Contoh kata</p>
                  <div className="exlist">
                    {k.words.map(w => (
                      <button key={w.jp} className="exline" onClick={() => speak(w.jp)}>
                        <span className="exline-jp jp">{w.jp}</span>
                        <span className="exline-r">{w.kana} · {w.romaji}</span>
                        <span className="exline-a">{w.arti}</span>
                        <span className="exline-spk">🔊</span>
                      </button>
                    ))}
                  </div>
                  <button className={`btn btn-block btn-sm ${done ? "btn-ok" : "btn-primary"}`} style={{ marginTop: 12 }}
                    onClick={() => { toggleKanji(k.id); if (!done) blip(true); }}>
                    {done ? `✓ ${k.char} sudah hafal — klik untuk membatalkan` : `Tandai ${k.char} sudah hafal`}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}