# NIHONGO ZERO — 日本語・ゼロから

Website belajar bahasa Jepang dari nol, dibangun untuk pemula Indonesia yang menargetkan kerja ke Jepang.

**Fase 1** menuntaskan **208 kana** (92 dasar + 50 dakuten/handakuten + 66 yōon) lewat siklus **dengar → tulis → hafal → uji → review**.
**Fase 2** membuka **9 partikel inti**, **aturan pemakaian lengkap**, dan **kalimat percakapan berdialog A→B** yang bisa lu tambah sendiri.

Semua materi terhubung ke satu sistem retensi: **SRS Leitner 5 kotak**, streak harian, target harian, kalender aktivitas, dan 26 achievement.

> Dibangun tanpa framework CSS, tanpa library chart, tanpa backend, tanpa login. Semua progres tersimpan di `localStorage` browser. Build 100% offline-safe.

---

## Daftar Isi

- [Fitur](#fitur)
- [Stack Teknologi](#stack-teknologi)
- [Menjalankan Proyek](#menjalankan-proyek)
- [Struktur File](#struktur-file)
- [Model Data & Persistensi](#model-data--persistensi)
- [Auto-Kana: Deteksi Aksara Otomatis](#auto-kana-deteksi-aksara-otomatis)
- [SRS Leitner](#srs-leitner)
- [Sistem Desain](#sistem-desain)
- [Navigasi & Routing](#navigasi--routing)
- [Shortcut Keyboard](#shortcut-keyboard)
- [Audio](#audio)
- [Backup & Restore](#backup--restore)
- [Quality Gate](#quality-gate)
- [Deploy](#deploy)
- [Riwayat Perbaikan Teknis](#riwayat-perbaikan-teknis)
- [Roadmap](#roadmap)
- [Catatan & Batasan](#catatan--batasan)

---

## Fitur

### 📚 Materi (`/materi`, kanji 材) — 2 Bab · 17 Sub-bab

Halaman ini **murni materi**. Semua ujian, drill, dan kuis hanya ada di halaman Latihan.

Navigasi bab model **dropdown beranimasi cascade** (bukan sidebar sempit), dengan tombol per bab yang membuka daftar sub-babnya. Tutup otomatis via klik luar / `Esc` / pindah sub-bab.

#### BAB 1 · Hiragana & Katakana (仮名) — 5 sub-bab

| Sub | Isi |
|---|---|
| **1.1 Pengenalan 3 Huruf** | Hiragana vs katakana vs kanji, kalimat campuran interaktif (klik = dengar), kartu "Cara pakai halaman Materi" |
| **1.2 Tabel Kana** | Tampilan **identik dengan Peta Hafalan di Progres**: label baris (あ行…ん), sel kana + romaji, counter hafal per baris (hijau bila penuh), progress meter. Toggle ひらがな/カタカナ, filter per baris, **mode hafalan** (romaji disembunyikan). Klik sel = dengar + modal detail |
| **1.3 Aturan Baca** | Toggle aksara untuk **semua** contoh — tabel dakuten (25) & yōon (33) ikut berganti. Sokuon, vokal panjang, kana kembar punya versi katakana. **Pengecualian disengaja**: partikel は・へ・を selalu hiragana, dengan catatan otomatis di mode katakana |
| **1.4 Latihan Menulis** | Kanvas trace 640×640, opacity bayangan 0–80%, tebal kuas, garis bantu, undo (`Ctrl+Z`), ganti huruf (`←`/`→`), tandai hafal |
| **1.5 Flashcard** | **7 deck**: 復習 Tinjauan · ひらがな · カタカナ · 混合 · 語 Kosakata · 会話 Percakapan · 助詞 Partikel. Tebak → balik (`Spasi`) → nilai jujur (`←` belum diulang, `→` hafal naik kotak SRS) |

#### BAB 2 · Tata Bahasa Dasar (文法) — 12 sub-bab

| Sub | Isi |
|---|---|
| **2.1 Pengantar Partikel** | Peta besar 9 partikel, prinsip pembagian tugas, 6 pola kalimat sebagai **cetakan** (bukan contoh), navigasi cepat ke tiap partikel |
| **2.2–2.10 Partikel** | Satu sub-bab per partikel: **は が を に で へ と も の**. Tiap sub-bab berisi intro panjang, 3–5 fungsi detail dengan pola abstrak, perbandingan dengan partikel lain, kesalahan umum, cara ingat, jebakan ejaan, tombol "Tandai paham" |
| **2.11 Kalimat Percakapan** | **CRUD penuh** seperti Kamus. 36 kalimat seed, **16 di antaranya punya balasan dialog A→B** yang bisa diputar berurutan. Filter per partikel + per situasi + "cuma dialog". Auto-Kana otomatis, drag reorder, undo, ★ hafal → masuk SRS |
| **2.12 Aturan Pemakaian** | Referensi lengkap: **8 aturan umum**, **6 blok urutan kalimat**, **3 grup partikel** (peran inti / ruang-waktu / penyusun frasa), **9 kartu aturan per partikel** (pakai kalau · jangan pakai kalau · cara menempel · posisi), **uji cepat** per grup, tabel **10 kombinasi sah + 10 dilarang**, **prosedur 7 langkah menyusun kalimat**. Dilengkapi filter grup, pencarian, "buka semua", dan anchor nav in-page |

**Progres baca**: setiap sub-bab punya bar **"Tandai dipahami"** di ujungnya, dengan progress per bab. Ini yang bikin angka progres jujur — bukan cuma menghitung kana yang dihafal.

### 📖 Kamus (`/kamus`, kanji 辞)

- **CRUD kosakata** penuh: tambah, edit, hapus (dengan **undo** via toast).
- **Auto-Kana**: ketik romaji → sistem otomatis memilih ひらがな / カタカナ per kata. **Tidak ada lagi toggle aksara.** Tiap hasil bisa di-flip manual per kata.
- 4 kategori (Sapaan あいさつ / Rumah 家庭 / Kerja 仕事 / Buatan lu 自分で), catatan per kata, pratinjau kartu live.
- Pencarian, sortir (manual / A–Z / kategori), **drag reorder**, ★ hafal → masuk SRS.
- 12 kata seed siap pakai.

### 🎯 Latihan (`/latihan`, kanji 練) — Kuis Adaptif

Satu-satunya tempat untuk menguji diri.

- **4 sumber soal**: `仮名 Kana` · `語 Kosakata` · `文 Tata Bahasa` · `会話 Percakapan`
- **3 mode soal**: **Baca** (読) · **Tulis** (書) · **Dengar** (聞 — audio auto-play, replay `R`)
- **Mode 9 partikel**: untuk Tata Bahasa (mode Baca) dan Percakapan (bentuk "Isi partikel"), jawaban dipilih dari **palette 9 partikel**, bukan 4 pilihan. Ada tombol **petunjuk** (`H`).
- **Isi partikel dari kalimat lu sendiri**: kalimat yang lu tambah di Percakapan otomatis jadi soal isi-rumpang. Hanya kalimat yang partikelnya muncul **tepat sekali** yang dipakai, supaya jawabannya tidak ambigu.
- **Cakupan kana**: Dasar 92 atau +Dakuten & Yōon (208). **Filter kategori** untuk kosakata, **filter situasi** untuk percakapan.
- **Jumlah soal**: 10 / 15 / 20.
- **Tekanan waktu** opsional: 8 detik/soal, bar countdown hijau → emas → merah, habis waktu dihitung salah.
- Feedback instan + blip audio, streak berjalan, **review kesalahan** di akhir (klik = dengar).
- **Drill yang salah**: ulang hanya soal yang salah.
- **Grade S/A/B/C/D** + badge "Rekor baru" / "Streak baru".
- Guard jumlah minimum soal dengan peringatan + link ke sumber materi.

### 📊 Progres (`/progres`, kanji 録) — Dashboard

- **Profil editable** (nama + level otomatis: 新入生 → 忍者, 6 tingkatan).
- **Ring penguasaan keseluruhan** dengan bobot transparan: kana 40% · kosakata 12% · percakapan 12% · partikel 12% · sub-bab dibaca 8% · kuis 16%.
- **ReadPanel** — progres baca per bab (BAB 1: x/5, BAB 2: y/12) dengan chip per sub-bab yang bisa diklik.
- **GrammarPanel** — ring 9 partikel + tile per partikel (klik → sub-bab teorinya) + statistik kalimat & dialog.
- **SrsPanel** — distribusi 5 kotak Leitner + **forecast jadwal 7 hari ke depan** + jumlah jatuh tempo.
- **RingsChart** — grafik **multi-ring konsentris** yang menyatukan seluruh variabel BAB 1 (4 ring), pusat menampilkan total /208.
- **KanaHeatmap** — peta gojūon interaktif (klik kotak → modal detail + audio), toggle aksara, counter per baris.
- **AreaChart** — riwayat skor kuis, kurva bezier halus, gradient fill, garis target 90%.
- **ActivityCalendar** — heatmap aktivitas ala GitHub, 16 minggu, 5 level intensitas, outline hari ini.
- **StreakTargetCard** — ring target harian (5/10/15/20 aksi) + streak 🔥.
- **BadgeGallery** — **26 achievement** (terbuka / terkunci).
- 6 kartu statistik + 6 kartu tambahan + riwayat sesi terakhir.
- **Backup/restore JSON** + **danger zone reset** (dengan undo).

### 🗺️ Ke Jepang (`/ke-jepang`, kanji 道)

Peta jalan 5 fase (accordion):

- **Fase 1 AKTIF** — kana, dengan % penguasaan live.
- **Fase 2 AKTIF SEBAGIAN** — partikel + aturan + percakapan sudah dibuka; progres dihitung dari **partikel 40% + kalimat dihafal 30% + sub-bab dibaca 30%**. Item yang belum dibangun ditandai "menyusul" secara jujur.
- **Fase 3–5 MENYUSUL** — target JFT-Basic / JLPT N5–N4, jalur kerja (Tokutei Ginō / Ginō Jisshū / Gijinkoku), survival kerja & budaya (Hōrensō, keigo).

### ⚙️ Global

- **Command palette** (`Ctrl`/`Cmd` + `K`): cari kana, kata, **kalimat percakapan**, dan halaman (termasuk 9 sub-bab partikel). Navigasi `↑` `↓` `Enter` `Esc`.
- **Toast + undo** untuk semua aksi destruktif.
- **Tema terang/gelap** toggle ☀️/🌙, tersimpan, anti-flash via script inline di `<head>`.
- **Sidebar collapsible** animasi smooth `cubic-bezier(.22,.85,.25,1)`, state tersimpan; di mobile jadi **drawer + scrim**.
- **Pill jatuh tempo 🗓** di topbar + kartu tinjauan di sidebar — langsung ke deck 復習.
- **Deep-link penuh**: `?sub=1.2&row=ka&script=h`, `?sub=2.11&pid=p-ni`, `?sub=1.5&deck=review`.
- **Bottom navigation** di mobile.

---

## Stack Teknologi

| Layer | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js 16** (App Router, Turbopack) | Routing file-based, deep-link, code-splitting |
| Bahasa | **TypeScript** (strict) | Dataset 208 kana + 45 drill + 36 kalimat butuh tipe ketat |
| UI | **React 19** | |
| State | **Zustand 5** + `persist` | Ringan, satu store terpusat, mudah dimigrasi ke cloud nanti |
| Styling | **CSS custom** (design tokens) | Nol dependensi, kontrol penuh palet "nol ungu" |
| Grafik | **SVG manual** (`Charts.tsx`) | Nol library chart, bundle kecil |
| Font | **Google Fonts CDN** + fallback font JP sistem | Build tidak butuh jaringan; kana tetap benar walau CDN diblokir |
| Audio | **Web Speech API** (`ja-JP`) + WebAudio blip | Nol aset audio eksternal |
| Persist | **localStorage** | Offline-first, tanpa backend |
| Lint | **ESLint 8** + `.eslintrc.json` | Stabil dengan `eslint-config-next` |

Kompatibel dengan **Node ≥ 20** (divalidasi pada Node v24.20.0 / npm 12.2.2). Dideklarasikan via `engines` di `package.json`.

**Catatan font:** proyek ini sengaja **tidak** memakai `next/font/google`. Font CJK seperti Noto Sans JP dipecah Google jadi ±120 slice per weight; dengan 4 weight berarti ±700 request saat build, dan satu request gagal membatalkan seluruh build. Memakai CDN memindahkan beban itu ke runtime browser dan membuat build deterministik.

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
```

**Ritual harian:** `npm run check` sebelum berhenti kerja atau sebelum push.

**Kalau build/cache aneh** (Windows PowerShell) — matikan dev server dulu:

```powershell
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm run dev
```

**Habis paste file panjang**, jalankan `npx tsc --noEmit` duluan. Dia menunjuk nomor baris persis kalau ada karakter hilang akibat copy-paste, lebih cepat daripada menunggu rantai `check` berhenti di tahap pertama.

---

## Struktur File

```
nihongo-zero/
├── app/
│   ├── icon.svg                  # favicon 零 (hanko merah)
│   ├── globals.css               # design system 2 tema — satu sumber kebenaran visual
│   ├── layout.tsx                # root layout, font CDN, anti-flash theme script
│   ├── page.tsx                  # 零 Mulai di Sini
│   ├── materi/
│   │   ├── page.tsx              # Suspense boundary
│   │   ├── MateriClient.tsx      # dropdown bab + router sub-bab + SubReadBar
│   │   ├── sections.tsx          # 1.1 Intro + 1.3 Rules
│   │   ├── KanaTable.tsx         # 1.2 (tampilan = heatmap)
│   │   ├── WritePractice.tsx     # 1.4 kanvas trace
│   │   ├── Flashcards.tsx        # 1.5 (7 deck + tinjauan SRS)
│   │   ├── Grammar.tsx           # 2.1 ParticleIntro + 2.2–2.10 ParticleDetail
│   │   ├── Conversations.tsx     # 2.11 CRUD kalimat + dialog A→B
│   │   └── ParticleRules.tsx     # 2.12 aturan pemakaian
│   ├── kamus/
│   │   ├── page.tsx
│   │   └── KamusClient.tsx
│   ├── latihan/page.tsx          # kuis adaptif 4 sumber
│   ├── progres/page.tsx          # dashboard
│   └── ke-jepang/page.tsx        # peta jalan 5 fase
├── components/
│   ├── ui.tsx                    # Reveal, Ring, BarRow, useLockBody
│   ├── Shell.tsx                 # topbar (due/streak/tema/audio), sidebar, bottombar, footer
│   ├── CommandPalette.tsx        # Ctrl+K
│   ├── KanaModal.tsx             # detail kana (mnemonik, contoh, tandai hafal)
│   ├── Toasts.tsx                # notifikasi + undo
│   ├── Charts.tsx                # AreaChart, RingsChart, KanaHeatmap, ActivityCalendar
│   ├── Retensi.tsx               # StreakTargetCard, ReadPanel, GrammarPanel, SrsPanel, BadgeGallery
│   ├── VocabSection.tsx          # CRUD kosakata + AutoKanaInput
│   └── AutoKana.tsx              # input romaji + chip hasil yang bisa di-flip
├── lib/
│   ├── kana.ts                   # 208 kana + grid gojūon + shuffle
│   ├── vocab.ts                  # tipe + 12 seed + 4 kategori + uid()
│   ├── conversation.ts           # tipe + 36 seed (16 dialog) + convBlank()
│   ├── grammar.ts                # 9 partikel (teori) + 6 pola + 45 drill
│   ├── particleRules.ts          # 8 aturan umum, 6 slot, 3 grup, 9 aturan, kombinasi, 7 langkah
│   ├── autoKana.ts               # deteksi ひらがな/カタカナ per kata
│   ├── romaji.ts                 # ⚠ legacy — sudah tidak dipakai, boleh dihapus
│   ├── store.ts                  # Zustand data (persist) + UI store + migrasi
│   ├── stats.ts                  # metrik turunan + mastery + fase2Pct + pickData
│   ├── audio.ts                  # speak() · speakSeq() · blip()
│   ├── dates.ts                  # dateKey / todayKey / addDays / calcStreak
│   ├── srs.ts                    # Leitner: interval, due, boxes, forecast
│   └── badges.ts                 # 26 definisi achievement
├── .eslintrc.json
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Model Data & Persistensi

Store Zustand (`nihongo-zero-v1` di localStorage) menyimpan **15 field**:

| Field | Isi |
|---|---|
| `memorized` | `Record<kanaId, 1>` — kana ditandai hafal |
| `vocab` | `Vocab[]` — seed + buatan user |
| `vocabKnown` | `Record<vocabId, 1>` |
| `conversations` | `Conversation[]` — 36 seed + buatan user, opsional `reply` (dialog B) |
| `convKnown` | `Record<convId, 1>` |
| `grammarKnown` | `Record<particleId, 1>` — partikel dipahami |
| `subRead` | `Record<subId, 1>` — sub-bab ditandai dipahami |
| `srs` | `Record<itemId, { box, due }>` — jadwal Leitner |
| `runs` | `QuizRun[]` — riwayat kuis (maks 60) |
| `flashSessions` | jumlah sesi flashcard selesai |
| `activityLog` | `Record<"YYYY-MM-DD", number>` — pencatat otomatis semua aksi belajar |
| `dailyTarget` | target aksi harian (5/10/15/20) |
| `unlockedBadges` | `string[]` — permanen |
| `name`, `audio` | profil & preferensi suara |

**Pencatatan aktivitas otomatis** (tanpa user sadari):

- Tandai kana / kata / partikel / kalimat hafal → +1
- Tandai sub-bab dipahami → +2
- Simpan kata / kalimat baru → +1
- Selesai kuis → +jumlah soal
- Selesai flashcard → +jumlah kartu yang dihafal
- Tiap penilaian SRS → +1

**Streak** dihitung dari `activityLog`: hari berturut-turut ada aktivitas. Kalau hari ini belum belajar, streak belum reset (dihitung dari kemarin) — memberi ruang sampai akhir hari.

**Achievement** dicek otomatis (`checkBadges`) tiap aksi belajar; unlock memicu toast 🏅.

**Dua migrasi aman** berjalan saat rehydrate dan setelah restore:

- `migrateSrs()` — item yang sudah ditandai hafal tapi belum punya jadwal dimasukkan ke **kotak 2, jatuh tempo sekarang**; entri yatim (item sudah dihapus) dibuang. Idempotent.
- `migrateConv()` — kalimat seed lama yang belum punya `reply` diperkaya dengan balasan dari seed. Tidak menghidupkan kembali kalimat yang sudah dihapus, tidak menyentuh kalimat buatan user.

Field baru punya default di `initial` dan `restoreAll`, jadi cadangan versi lama tetap bisa dipulihkan tanpa crash.

---

## Auto-Kana: Deteksi Aksara Otomatis

Berlaku di **Kamus** dan **Kalimat Percakapan** (kalimat A maupun balasan B). Tidak ada lagi toggle ひらがな/カタカナ.

### Urutan klasifikasi per kata

1. **Partikel** (は・が・を・に・で・へ・と・も・の・か・ね・よ…) → **selalu ひらがな**
2. **Kata serapan** (leksikon) → カタカナ, dengan ejaan benar termasuk ー
3. **Negara / kota asing** → カタカナ
4. **Nama orang asing** → カタカナ
5. **Nama orang Jepang** → ひらがな
6. **Kata asli Jepang** (leksikon) → ひらがな
7. **Fallback fonotaktik** — kalau ada `l/v/q/x`, gabungan bunyi asing (`fa/ti/di/tu/she/je/tsa`…), akhir konsonan selain ん, atau tumpukan konsonan → カタカナ; selain itu → ひらがな

### Contoh

| Input | Output |
|---|---|
| `watashi wa rani desu` | わたしは らにです。 |
| `evan wa pensil o kaimasu` | エヴァンは ペンシルを かいます。 |
| `misaki wa koohii o nomimasu` | みさきは コーヒーを のみます。 |

### Yang bisa lu lakukan

- **Klik kotak hasil mana pun** untuk memaksa ganti aksaranya. Ada label alasan di bawah tiap kotak ("Partikel — selalu ひらがな", "Ada bunyi l / v / q / x…", "pilihan lu").
- **Edit langsung** kolom Jepang → status berubah jadi "✎ Mode manual", auto berhenti menimpa.
- **⚡ Isi otomatis** → kembali ke mode otomatis dan reset semua pilihan manual.
- **↺ Reset pilihan** → buang override tanpa keluar dari mode otomatis.

Saat membuka kata/kalimat yang **sudah ada**, mode awal adalah manual supaya kana lama tidak tertimpa. Begitu lu mengetik di kolom romaji, auto aktif lagi.

**Deteksi kata menyambung**: `watashiwa` otomatis dipecah jadi `watashi` + `wa` kalau kepalanya ada di leksikon.

**Batasannya jujur**: kata yang tidak ada di leksikon diproses best-effort secara fonetik. Nama asing yang ejaannya jauh dari bunyi Jepang (`michael`, `john`) sudah ada di leksikon; yang belum terdaftar mungkin perlu lu flip manual.

---

## SRS Leitner

Satu sistem jadwal untuk **kana, kosakata, partikel, dan kalimat percakapan**.

| Kotak | Label | Interval |
|---|---|---|
| 1 | 新規 Baru | 1 hari |
| 2 | 弱い Rapuh | 3 hari |
| 3 | 成長 Tumbuh | 7 hari |
| 4 | 強い Kuat | 14 hari |
| 5 | 熟成 Matang | 30 hari |

- Item masuk SRS **saat ditandai hafal** (dari tabel kana, kamus, partikel, percakapan, atau flashcard).
- Jawab **Hafal →** naik satu kotak (maks 5), jatuh tempo digeser sesuai interval.
- Jawab **← Belum** balik ke kotak 1, jatuh tempo sekarang — masuk ulang di sesi yang sama.
- Batal menandai hafal → item keluar dari SRS.
- Deck **復習 Tinjauan Hari Ini** mengumpulkan semua item yang jatuh tempo, diurutkan dari yang paling lama tertunda.
- Jumlah jatuh tempo muncul di **topbar 🗓** dan **sidebar**, klik langsung membuka deck tinjauan.
- **SrsPanel** di Progres menampilkan distribusi kotak + forecast 7 hari, jadi lu tahu beban belajar minggu depan.

---

## Sistem Desain

- **Identitas Jepang**: kanji sebagai ikon (零 材 練 六 七 道 辞 覚 語 文 助 則), label bilingual, tipografi mincho untuk kana besar, aksen merah hanko.
- **Palet "nol ungu"** dijaga eksplisit:
  - *Terang* (default): washi paper + tinta sumi — vermillion, emas, biru elektrik, hijau matcha, teal.
  - *Gelap*: sumi ink navy dengan aksen serupa.
- **Semua token visual terpusat** di blok `:root` / `html[data-theme]` pada `app/globals.css`. Ubah warna/font/radius cukup di satu tempat.
- **Skala spacing konsisten**: intra-komponen 8–14px · antar-kartu 16–18px · antar-section 20–26px · level halaman 28–32px.
- **Aksesibilitas**: `:focus-visible` ring, `aria-*` di toggle/modal/palette, `prefers-reduced-motion` mematikan animasi, kontras dijaga di kedua tema.
- **Font fallback JP sistem** (Yu Gothic / Hiragino / Meiryo / Noto Sans CJK) supaya kana tetap terbaca kalau CDN tidak terjangkau.

---

## Navigasi & Routing

| Route | Halaman |
|---|---|
| `/` | 零 Mulai di Sini |
| `/materi?sub=1.1` … `1.5` | BAB 1 — Pengantar, Tabel Kana, Aturan Baca, Menulis, Flashcard |
| `/materi?sub=1.2&row=ka&script=h` | Tabel Kana terfilter |
| `/materi?sub=1.5&deck=review` | Flashcard langsung deck tinjauan |
| `/materi?sub=2.1` | BAB 2 — Pengantar Partikel |
| `/materi?sub=2.2` … `2.10` | は が を に で へ と も の |
| `/materi?sub=2.11` | Kalimat Percakapan |
| `/materi?sub=2.11&pid=p-ni` | Percakapan terfilter partikel に |
| `/materi?sub=2.11&q=…` | Percakapan hasil pencarian |
| `/materi?sub=2.12` | Aturan Pemakaian Partikel |
| `/kamus` | 辞 Kamus |
| `/kamus?q=…` | Kamus hasil pencarian |
| `/latihan` | 練 Latihan |
| `/progres` | 録 Progres |
| `/ke-jepang` | 道 Ke Jepang |

Sidebar 6 item + bottom bar mobile. State sidebar (`nihongo-zero-sidebar`) dan tema (`nihongo-zero-theme`) tersimpan terpisah dari store utama.

---

## Shortcut Keyboard

| Tombol | Fungsi | Konteks |
|---|---|---|
| `Ctrl` / `Cmd` + `K` | Buka/tutup command palette | Global |
| `↑` `↓` `Enter` `Esc` | Pilih / buka / tutup | Palette |
| `←` `→` | Pindah kana | Modal kana |
| `Spasi` | Dengar kana | Modal kana |
| `Esc` | Tutup modal / dropdown | Modal, dropdown bab |
| `←` `→` | Ganti huruf | Latihan Menulis |
| `Ctrl` + `Z` | Undo goresan | Latihan Menulis |
| `Spasi` | Balik kartu | Flashcard |
| `←` `→` | Belum / Hafal | Flashcard |
| `1`–`4` | Jawab soal | Latihan (mode 4 pilihan) |
| `1`–`9` | Jawab soal | Latihan (mode 9 partikel) |
| `Enter` | Lanjut / main lagi | Latihan |
| `R` | Ulang audio | Latihan |
| `H` | Petunjuk | Latihan (tata bahasa / isi partikel) |

Handler global memakai **guard** (tidak menangkap saat fokus di `input`/`textarea` atau saat palette/modal terbuka) dan pola **fnRef** (`advanceRef` / `answerRef` / `startRef`) agar dependency array `useEffect` tetap kosong — bersih dari warning `react-hooks/exhaustive-deps`.

---

## Audio

- **`speak(text)`** — Web Speech API `ja-JP`, voice dipilih otomatis via `voiceschanged`.
- **`speakSeq([...])`** — memutar beberapa utterance berurutan tanpa saling membatalkan; dipakai untuk **dialog A→B**. Pitch pembicara B sedikit dinaikkan supaya terasa dua orang.
- **`blip(ok)`** — feedback benar/salah via WebAudio oscillator, tanpa file audio.
- **Toggle 🔊 ON/OFF** di topbar (tersimpan di store) mematikan seluruh suara termasuk blip.
- **Fallback graceful**: kalau device tidak punya voice Jepang, fitur tetap jalan (visual), hanya tanpa suara.

---

## Backup & Restore

- **⇩ Unduh cadangan** → JSON berisi seluruh 15 field (termasuk `srs`, `subRead`, `conversations` beserta dialognya), nama file bertanggal, `version: 6`.
- **⇧ Pulihkan** → validasi struktur sebelum restore; file tidak valid → toast error, state tidak rusak. Setelah restore, kedua migrasi dijalankan.
- **Reset** → modal konfirmasi + **undo** via toast (snapshot sebelum hapus).
- Karena localStorage bersifat **per-browser/per-domain**, backup/restore adalah cara memindahkan progres antar device (mis. `localhost` → Vercel).

---

## Quality Gate

- **TypeScript strict** — `npx tsc --noEmit` harus 0 error.
- **ESLint 8** + `.eslintrc.json` (`next/core-web-vitals` + `next/typescript`) — `npx eslint .` harus 0 error / 0 warning.
- **`next build`** sebagai gerbang terlengkap: type-check ulang + validasi route App Router + prerender tiap halaman (menangkap error runtime server, termasuk `useSearchParams` tanpa `<Suspense>`).
- **`npm run check`** menjalankan ketiganya berurutan.

Status saat ini: **0 error, 0 warning, build sukses, build tidak butuh jaringan.**

---

## Deploy

### Vercel (CLI — tanpa GitHub pun bisa)

```powershell
npm i -g vercel
vercel login          # buka browser, authorize
vercel                # deploy pertama (preview)
vercel --prod         # publish ke URL produksi
```

Perintah berguna: `vercel ls`, `vercel inspect <url>`, `vercel logs <url>`, `vercel open`.

### GitHub (opsional, untuk auto-deploy)

```powershell
git init
git add .
git commit -m "feat: NIHONGO ZERO — Fase 1 + Fase 2 + SRS + Auto-Kana"
git branch -M main
git remote add origin https://github.com/<username>/nihongo-zero.git
git push -u origin main
```

Pastikan `node_modules/` dan `.next/` **tidak** ter-push (sudah di `.gitignore`). Untuk auto-deploy tiap push: Vercel dashboard → Settings → Git → Connect Repo.

**Konfigurasi Vercel:** framework terdeteksi otomatis (Next.js), build `next build`, install `npm install`. **Tidak perlu environment variable** — zero backend. Versi Node dipaksa via `engines` (`>=20`).

---

## Riwayat Perbaikan Teknis

Dicatat supaya tidak diulang.

| Masalah | Penyebab | Solusi permanen |
|---|---|---|
| `TypeError: Converting circular structure to JSON` saat lint | ESLint 9 flat config + `FlatCompat` belum kompatibel dengan `eslint-config-next` | Turun ke **ESLint 8** + `.eslintrc.json` legacy |
| `Invalid project directory … \lint` | `next lint` **dihapus** di Next.js 16 | Semua script pakai **`eslint .`** langsung |
| Warning `@next/next/no-page-custom-font` | Rule era Pages Router, false positive di App Router | Rule di-`off` dengan alasan teknis di `.eslintrc.json` |
| Build gagal: `Error while requesting resource …woff2` | `next/font/google` mengunduh ±700 slice CJK saat build; satu request gagal membatalkan semuanya | Font pindah ke **CDN + fallback JP sistem**; build jadi offline-safe |
| `TS2739: missing properties from type 'Data'` | `pickData` di `stats.ts` tidak ikut di-update saat `Data` bertambah field | **Setiap menambah field store, update 6 tempat**: `Data`, `initial`, `partialize`, `snapshot`, `restoreAll`, `pickData` |
| Warning `react-hooks/exhaustive-deps` pada `advance` | Fungsi di-recreate tiap render, dimasukkan ke deps bikin timer ke-reset | Pola **fnRef** (`advanceRef.current()`), deps tetap kosong |
| `TS1117: object literal cannot have multiple properties with the same name` | Kunci duplikat di leksikon `LOAN` / `FOREIGN` | Leksikon dibersihkan; kunci kapital dibuang karena `norm()` meng-lowercase input |
| `TS1005` / template literal tidak tertutup | Karakter penutup hilang saat copy-paste file panjang | Chip setup改用三元 biasa (`cond ? "chip on" : "chip"`); jalankan `npx tsc --noEmit` segera setelah paste |

---

## Roadmap

| Batch | Fitur | Status |
|---|---|---|
| Migrasi produksi | Next.js + TS + Zustand + design system | ✅ |
| Tema & sidebar | Light/dark, collapsible, mobile drawer | ✅ |
| Restrukturisasi Materi | Dropdown bab, Kamus terpisah | ✅ |
| Upgrade visual | Tabel kana = heatmap, RingsChart, AreaChart, ActivityCalendar | ✅ |
| Latihan advance | 3 mode, timer, drill, grade | ✅ |
| **A** | Kuis kosakata + flashcard kosakata | ✅ |
| **B** | Streak, target harian, kalender aktivitas, achievement | ✅ |
| **C** | SRS Leitner 5 kotak + tinjauan terjadwal + forecast | ✅ |
| **D** | BAB 2: 9 sub-bab partikel + Kalimat Percakapan CRUD | ✅ |
| **D+** | Sub-bab 2.12 Aturan Pemakaian Partikel | ✅ |
| **D-1** | Percakapan masuk SRS & Latihan, dialog A→B, `subRead`, mastery & Fase 2 jujur | ✅ |
| **Auto-Kana** | Deteksi ひらがな/カタカナ otomatis di Percakapan **dan Kamus** | ✅ |
| **D-2** | Partikel yang sudah disebut di teks tapi belum punya sub-bab: **や · から · まで** (+ か・ね・よ) | ⏳ Berikutnya |
| **D-3** | Sisa Fase 2: konjugasi です/ます · kata kerja ます/ません/ました/て · angka, jam, tanggal, counter · 30 kanji pertama · ±300 kosakata harian | ⏳ |
| **D-4** | Sub-grup di dropdown BAB 2 (Partikel · Pola & Angka · Kanji · Percakapan · Aturan) + gerbang kelulusan Fase 2 → Fase 3 | ⏳ |
| Fase 3–5 | Drill JFT/JLPT, jalur kerja, survival kerja & budaya | ⏳ |
| — | Login / cloud sync (Supabase/Firebase) — **baru relevan** kalau butuh sinkron antar-device atau multi-user | 🔒 Ditunda |

**Alasan urutan:** D-2 menutup janji yang sudah disebut di dalam konten sendiri. D-3 menambah konten besar — dikerjakan setelah pipa (SRS + Latihan + progres) terbukti menampung semua jenis materi, supaya konten baru tidak mengulang masalah "dikumpulkan tapi tidak diuji".

---

## Catatan & Batasan

1. **Progres lokal ≠ progres live.** localStorage per-browser/per-domain. Pindahkan via Backup/Restore.
2. **Audio bergantung device.** Tidak semua browser/HP punya voice `ja-JP`; fitur tetap berfungsi visual.
3. **Auto-Kana best-effort** untuk kata di luar leksikon. Selalu bisa di-flip manual per kata atau diedit langsung.
4. **Soal "isi partikel" dari kalimat sendiri** hanya memakai kalimat yang partikelnya muncul tepat sekali, supaya jawabannya tidak ambigu.
5. **Nol ungu** adalah constraint desain yang dijaga eksplisit di token warna.
6. **Zero-dependency styling & charting** sengaja dipilih: bundle kecil, kontrol penuh, mudah diaudit.
7. **Tanpa backend** berarti tanpa analitik server-side; kalau dibutuhkan, itu fase tersendiri setelah konten stabil.
8. **`lib/romaji.ts` sudah tidak dipakai** sejak Kamus dan Percakapan pindah ke Auto-Kana. Aman dihapus.
9. **Kode produksi wajib lolos `npm run check`** — setiap penambahan harus mempertahankan status 0 error / 0 warning.

---

*Dibangun untuk pemula Indonesia yang mau kerja ke Jepang.*

**継続は力なり。** — kegigihan adalah kekuatan.