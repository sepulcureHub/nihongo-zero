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
        <h1>Kamus — kata siap pakai, plus kata lu sendiri</h1>
        <p className="lead">Ketik romaji-nya, huruf Jepangnya terisi otomatis. Sistem memilih <b>ひらがな</b> untuk kata dan nama Jepang, serta <b>カタカナ</b> untuk kata serapan dan nama asing. Setiap kata tetap bisa lu ganti aksaranya sendiri. ✎ untuk mengubah, 🗑 untuk menghapus dan masih bisa dibatalkan. Kata yang lu tandai ★ masuk jadwal tinjauan dan ikut terhitung di Progres.</p>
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