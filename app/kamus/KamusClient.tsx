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
        <p className="lead">Tambah kata baru: ketik romaji-nya aja, huruf Jepangnya <b>keisi otomatis</b> (bisa pilih hiragana/katakana, tetap bisa diedit manual). ✎ buat edit, 🗑 buat hapus (bisa di-undo), semua langsung kesimpan. Kata yang lu tandai ★ ikut kehitung di Progres.</p>
      </Reveal>
      <VocabSection q={sp.get("q") ?? ""} />
    </>
  );
}