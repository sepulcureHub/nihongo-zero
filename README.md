# NIHONGO ZERO — 日本語・ゼロから

Website belajar bahasa Jepang dari nol, ditujukan buat pemula Indonesia yang mau kerja ke Jepang. Fase 1: kuasai 92 kana (hiragana + katakana) + dakuten + yōon lewat dengar, tulis, flashcard, dan kuis.

## Fitur
- 📚 Materi Bab & Sub-bab: tabel gojūon, aturan baca, latihan tulis (kanvas trace), flashcard
- 📖 Kamus kosakata: CRUD + konverter romaji → kana otomatis (Hepburn)
- 🎯 Latihan advance: 3 mode (Baca / Tulis / Dengar), timer, drill kesalahan, grade S–D
- 📊 Progres: grafik ring gabungan, heatmap gojūon, riwayat skor, backup/restore JSON
- 🌗 Tema terang/gelap · 🔊 Web Speech API ja-JP · ⌨️ Ctrl+K command palette

## Stack
Next.js 16 (App Router) · TypeScript · Zustand (persist) · CSS design system custom

## Menjalankan
```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # tsc + eslint + build
npm run build && npm start


---

## 2. Cek Lokal (pastikan bersih sebelum push)

```powershell
npm run check