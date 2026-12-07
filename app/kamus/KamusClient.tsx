"use client";
import { useSearchParams } from "next/navigation";
import VocabSection from "@/components/VocabSection";
import { Reveal } from "@/components/ui";
export default function KamusClient() {
  const sp = useSearchParams();
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">辞</span> Kamus · 辞書</p>
        <h1>Kamus — kata inti + buatan lu</h1>
        <p className="lead">Tambah atau edit kata: ketik romaji-nya aja, huruf Jepangnya <b>keisi otomatis</b> — sistem memilih <b>ひらがな</b> buat kata &amp; nama Jepang, dan <b>カタカナ</b> buat kata serapan &amp; nama asing. Nggak ada pilihan aksara lagi, tapi tiap kata tetap bisa lu ganti sendiri. ✎ buat edit, 🗑 buat hapus (bisa di-undo), semua langsung kesimpan. Kata yang lu tandai ★ masuk jadwal tinjauan Leitner dan kehitung di Progres.</p>
        <div className="head-row">
          <span className="chip static">mizu → <b className="jp">みず</b></span>
          <span className="chip static">rani → <b className="jp">らに</b></span>
          <span className="chip blue static">pensil → <b className="jp">ペンシル</b></span>
          <span className="chip blue static">koohii → <b className="jp">コーヒー</b></span>
          <span className="chip blue static">evan → <b className="jp">エヴァン</b></span>
        </div>
      </Reveal>
      <VocabSection q={sp.get("q") ?? ""} />
    </>
  );
}