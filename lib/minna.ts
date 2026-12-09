export interface MinnaBook { id: string; num: 1 | 2; title: string; jp: string; lang: string; pages: number; lessons: number; lessonRange: [number, number]; edition?: string; archiveId: string }
export interface MinnaLesson { no: number; book: 1 | 2; pages: [number, number] }
export interface MinnaSection { no: string; label: string; jp: string; desc: string }
export interface MinnaBatch { id: string; label: string; desc: string; status: "aktif" | "menyusul" }
export const MINNA_ARCHIVE_BASE = "https://nemuirenren.github.io/renren-archive"
export const MINNA_BOOKS: MinnaBook[] = [
  { id: "002", num: 1, title: "Minna no Nihongo I", jp: "みんなの日本語 初級 I", lang: "id", pages: 204, lessons: 25, lessonRange: [1, 25], edition: "Edisi 2", archiveId: "minna-no-nihongo-1-indo" },
  { id: "005", num: 2, title: "Minna no Nihongo II", jp: "みんなの日本語 初級 II", lang: "id", pages: 101, lessons: 25, lessonRange: [26, 50], archiveId: "minna-no-nihongo-2-indo" }
]
const built: MinnaLesson[] = []
for (let n = 1; n <= 25; n++) {
  const start = n <= 24 ? 31 + (n - 1) * 6 : 175
  built.push({ no: n, book: 1, pages: [start, n <= 24 ? start + 5 : 184] })
}
for (let n = 26; n <= 50; n++) {
  const start = 2 + (n - 26) * 4
  built.push({ no: n, book: 2, pages: [start, start + 3] })
}
export const MINNA_LESSONS: MinnaLesson[] = built
export const MINNA_SECTIONS: MinnaSection[] = [
  { no: "I", label: "Kosa Kata", jp: "語彙", desc: "Daftar kata baru pelajaran ini beserta terjemahan Indonesianya." },
  { no: "II", label: "Terjemahan", jp: "翻訳", desc: "Terjemahan kalimat contoh dan dialog dari buku utama." },
  { no: "III", label: "Referensi & Info", jp: "参考", desc: "Catatan budaya, konteks pemakaian, dan informasi tambahan." },
  { no: "IV", label: "Keterangan Tata Bahasa", jp: "文法解説", desc: "Penjelasan pola kalimat lengkap dengan rumus dan contoh." }
]
export const MINNA_BATCHES: MinnaBatch[] = [
  { id: "M1", label: "Halaman & Reader", desc: "Pusat Minna, daftar pelajaran, dan reader per pelajaran.", status: "aktif" },
  { id: "M2", label: "Impor Kosakata", desc: "Kosa kata tiap pelajaran masuk ke Kamus + jadwal tinjauan SRS.", status: "menyusul" },
  { id: "M3", label: "Impor Dialog", desc: "Percakapan tiap pelajaran masuk ke Kalimat Percakapan (2.11).", status: "menyusul" },
  { id: "M4", label: "Drill Latihan", desc: "Pola tata bahasa jadi sumber soal baru di halaman Latihan.", status: "menyusul" },
  { id: "M5", label: "Progress & Pencapaian", desc: "Pelacakan pelajaran yang sudah dibaca plus pencapaian Minna.", status: "menyusul" }
]
export const minnaBookOf = (no: number): MinnaBook => MINNA_BOOKS.find(b => no >= b.lessonRange[0] && no <= b.lessonRange[1])!
export const minnaLessonsOf = (num: 1 | 2): MinnaLesson[] => MINNA_LESSONS.filter(l => l.book === num)