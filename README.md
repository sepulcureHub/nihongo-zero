# NIHONGO ZERO — 日本語・ゼロから

Website belajar bahasa Jepang dari nol, dibangun untuk pemula Indonesia yang menargetkan kerja ke Jepang. Fase 1 berfokus penguasaan **208 kana** (92 dasar + 50 dakuten/handakuten + 66 yōon) lewat siklus **dengar → tulis → hafal → uji → review**, dilengkapi kamus kosakata dengan konverter romaji otomatis, kuis adaptif 3 mode, dan sistem retensi (streak, target harian, achievement).

> Dibangun tanpa framework CSS, tanpa library chart, tanpa backend, tanpa login. Semua progres tersimpan di `localStorage` browser.

---

## Daftar Isi

- [Fitur](#fitur)
- [Stack Teknologi](#stack-teknologi)
- [Menjalankan Proyek](#menjalankan-proyek)
- [Struktur File](#struktur-file)
- [Model Data & Persistensi](#model-data--persistensi)
- [Sistem Desain](#sistem-desain)
- [Navigasi & Routing](#navigasi--routing)
- [Halaman](#halaman)
- [Shortcut Keyboard](#shortcut-keyboard)
- [Audio](#audio)
- [Backup & Restore](#backup--restore)
- [Quality Gate (Linting & Type-check)](#quality-gate-linting--type-check)
- [Deploy](#deploy)
- [Roadmap](#roadmap)
- [Catatan & Batasan](#catatan--batasan)

---

## Fitur

### 📚 Materi (Bab & Sub-bab)
- **Struktur kurikulum**: 1 bab aktif (BAB 1 · Hiragana & Katakana) dengan 5 sub-bab, plus navigasi bab model **dropdown** beranimasi cascade (bukan sidebar sempit).
- **1.1 Pengenalan 3 Huruf**: hiragana vs katakana vs kanji, kalimat campuran interaktif, kartu "Cara pakai halaman Materi".
- **1.2 Tabel Kana**: tampilan **identik dengan Peta Hafalan di Progres** — label baris (あ行…w), sel berisi kana + romaji, counter hafal per baris (hijau bila penuh), progress meter di atas. Toggle ひらがな/カタカナ, filter per baris, **mode hafalan** (sembunyikan romaji), klik sel = dengar + buka modal detail.
- **1.3 Aturan Baca**: toggle aksara untuk **semua** contoh — tabel dakuten (25) & yōon (33) ikut berganti hiragana/katakana; sokuon, vokal panjang, kana kembar punya versi katakana. **Pengecualian disengaja**: partikel は・へ・を selalu hiragana (aturan asli), dengan catatan otomatis muncul di mode katakana.
- **1.4 Latihan Menulis**: kanvas trace 640×640, opacity bayangan 0–80%, tebal kuas, garis bantu, undo (Ctrl+Z / ↩), ganti huruf (←/→), tandai hafal.
- **1.5 Flashcard**: 4 deck — **ひらがな / カタカナ / 混合 / 語 Kosakata**. Tebak → balik (Spasi) → nilai jujur (← belum diulang, → hafal). Menilai "hafal" pada deck kosakata otomatis menandai kata di kamus.

### 📖 Kamus (`/kamus`, kanji 辞)
- **CRUD kosakata** penuh: tambah, edit, hapus (dengan **undo** via toast).
- **Konverter romaji → kana otomatis** (sistem Hepburn): menangani `shi/chi/tsu/fu`, dakuten/handakuten (ga/za/da/ba/pa), yōon (kya/sha/cha/ja…), sokuon (っ), vokal panjang (`ou → おう / オー`), serta pemisahan hiragana/katakana. Tetap bisa diedit manual.
- 4 kategori (Sapaan あいさつ / Rumah 家庭 / Kerja 仕事 / Buatan lu 自分で), catatan per kata, pratinjau kartu, pencarian, sortir (manual/A–Z/kategori), **drag reorder**, bintang ★ hafal.
- 12 kata seed siap pakai.

### 🎯 Latihan (`/latihan`, kanji 練) — Kuis Adaptif
- **Sumber soal**: `仮名 Kana` atau `語 Kosakata` (dari Kamus).
- **3 mode soal**: **Baca** (読 — stimulus → pilihan romaji/arti), **Tulis** (書 — romaji/arti → pilihan kana), **Dengar** (聞 — audio auto-play → pilihan, tombol replay 🔊 + `R`).
- **Cakupan kana**: Dasar 92 atau +Dakuten & Yōon (208). **Filter kategori** untuk kosakata.
- **Jumlah soal**: 10 / 15 / 20. **Tekanan waktu** opsional (8 detik/soal, bar countdown hijau→emas→merah, habis waktu = salah).
- **Feedback instan** + blip audio, streak berjalan, review kesalahan di akhir (klik = dengar).
- **Drill yang salah**: ulang hanya soal yang salah.
- **Grade S/A/B/C/D** + badge "Rekor baru" / "Streak baru".
- Guard: kosakata butuh minimal 4 kata (untuk 4 pengecoh), dengan peringatan + link ke Kamus.

### 📊 Progres (`/progres`, kanji 録) — Dashboard
- **Profil editable** (nama + level otomatis: 新入生 → 忍者, 6 tingkatan).
- **Ring penguasaan keseluruhan** (bobot: kana 60% + kosakata 20% + kuis 20%).
- **RingsChart** — grafik **multi-ring konsentris** yang menyatukan seluruh variabel BAB 1 (4 ring: hiragana/katakana/dakuten/yōon), pusat menampilkan total /208.
- **KanaHeatmap** — peta gojūon interaktif (klik kotak → modal detail + audio), toggle aksara, counter per baris.
- **AreaChart** riwayat skor kuis — kurva bezier halus, gradient fill, garis target 90%.
- **ActivityCalendar** — heatmap aktivitas ala GitHub, 16 minggu, 5 level intensitas, outline hari ini.
- **StreakTargetCard** — ring target harian (5/10/15/20 aksi) + streak 🔥.
- **BadgeGallery** — 15 achievement (terbuka/terkunci).
- Statistik: kana dasar, kosakata, rekor kuis, sesi flash, kata buatan, total kata, riwayat sesi terakhir.
- **Backup/restore JSON** + **danger zone reset** (dengan undo).

### 🗺️ Ke Jepang (`/ke-jepang`, kanji 道)
Peta jalan 5 fase (accordion): Fase 1 aktif (dengan % penguasaan live), Fase 2–5 menyusul — kosakata & tata bahasa, target JFT-Basic/JLPT N5–N4, jalur kerja (Tokutei Ginō / Ginō Jisshū / Gijinkoku), survival kerja & budaya (Hōrensō, keigo).

### ⚙️ Global
- **Command palette** (`Ctrl`/`Cmd` + `K`): cari kana (romaji/kana), kata (jp/romaji/arti), halaman. Navigasi ↑↓ Enter Esc.
- **Toast + undo** untuk semua aksi destruktif (hapus kata, reset progres).
- **Tema terang/gelap** toggle ☀️/🌙, tersimpan, anti-flash (script inline di `<head>`).
- **Sidebar collapsible** animasi smooth (`cubic-bezier(.22,.85,.25,1)`), state tersimpan; di mobile jadi **drawer + scrim**.
- **Deep-link** penuh: `?sub=1.2&row=ka&script=h` dari Progres membuka Tabel Kana terfilter.
- **Bottom navigation** di mobile.

---

## Stack Teknologi

| Layer | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js 16** (App Router) | Routing file-based, deep-link, code-splitting, SSR/SSG |
| Bahasa | **TypeScript** (strict) | Dataset 208 kana butuh tipe ketat, anti-typo |
| UI | **React 19** | |
| State | **Zustand 5** + `persist` | Ringan, satu store terpusat, mudah dimigrasi ke cloud nanti |
| Styling | **CSS custom** (design tokens) | Nol dependensi, kontrol penuh palet "nol ungu" |
| Grafik | **SVG manual** (`Charts.tsx`) | Nol library chart, bundle kecil |
| Font | **`next/font`** (Shippori Mincho B1 + Noto Sans JP) | Self-hosted, auto-optimize, zero-warning |
| Audio | **Web Speech API** (`ja-JP`) + WebAudio blip | Nol aset audio eksternal |
| Persist | **localStorage** | Offline-first, tanpa backend |

Kompatibel dengan **Node ≥ 20** (divalidasi pada Node v24.20.0 / npm 12.2.2). Dideklarasikan via `engines` di `package.json`.

---

## Menjalankan Proyek

```bash
npm install

npm run dev        # http://localhost:3000

npm run check      # gate kualitas: tsc --noEmit && eslint . && next build
npm run typecheck  # hanya type-check
npm run lint       # hanya lint
npm run lint:fix   # lint + auto-fix

npm run build      # build produksi
npm start          # jalankan hasil build