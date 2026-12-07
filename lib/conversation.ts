export type ConvCat = "sapaan" | "kerja" | "sehari" | "tanya" | "buatan";
export interface Conversation {
  id: string; jp: string; romaji: string; arti: string;
  pid: string; cat: ConvCat; note?: string; custom?: boolean;
}
export const CONV_CATS: { id: ConvCat; label: string; jp: string }[] = [
  { id: "sapaan", label: "Sapaan", jp: "あいさつ" },
  { id: "kerja", label: "Kerja", jp: "仕事" },
  { id: "sehari", label: "Sehari-hari", jp: "日常" },
  { id: "tanya", label: "Tanya-jawab", jp: "質問" },
  { id: "buatan", label: "Buatan lu", jp: "自分で" }
];
const c = (id: string, pid: string, cat: ConvCat, jp: string, romaji: string, arti: string, note?: string): Conversation =>
  ({ id, pid, cat, jp, romaji, arti, note, custom: false });
export const SEED_CONVERSATIONS: Conversation[] = [
  c("c01", "p-wa", "sapaan", "はじめまして、わたしは リナです。", "hajimemashite, watashi wa rina desu.", "Perkenalkan, saya Rina.", "Pembuka wajib saat kenalan pertama kali."),
  c("c02", "p-wa", "sapaan", "わたしは インドネシアから きました。", "watashi wa indoneshia kara kimashita.", "Saya datang dari Indonesia.", "から = dari, dipasang setelah tempat asal."),
  c("c03", "p-wa", "kerja", "きょうは よろしく おねがいします。", "kyō wa yoroshiku onegaishimasu.", "Mohon kerja samanya hari ini.", "Diucapkan saat mulai kerja bareng."),
  c("c04", "p-wa", "sapaan", "わたしは まだ にほんごが すこししか はなせません。", "watashi wa mada nihongo ga sukoshi shika hanasemasen.", "Bahasa Jepang saya masih sedikit.", "すこししか + negatif = cuma sedikit."),
  c("c05", "p-ga", "tanya", "すみません、トイレが どこに ありますか。", "sumimasen, toire ga doko ni arimasu ka.", "Permisi, toiletnya ada di mana?", "Keberadaan benda mati pakai あります."),
  c("c06", "p-ga", "sehari", "あ、ねこが いますね。", "a, neko ga imasu ne.", "Ah, ada kucing ya.", "ね di ujung = minta persetujuan halus."),
  c("c07", "p-ga", "tanya", "だれが きますか。", "dare ga kimasu ka.", "Siapa yang datang?", "Kata tanya jadi subjek wajib pakai が."),
  c("c08", "p-ga", "sapaan", "わたしは にほんごが すこし できます。", "watashi wa nihongo ga sukoshi dekimasu.", "Saya bisa sedikit bahasa Jepang.", "Topik は, sasaran kemampuan が."),
  c("c09", "p-o", "sehari", "いっしょに ごはんを たべませんか。", "issho ni gohan o tabemasen ka.", "Mau makan bareng?", "Bentuk ませんか = ajakan sopan."),
  c("c10", "p-o", "sehari", "すみません、これを おねがいします。", "sumimasen, kore o onegaishimasu.", "Permisi, minta yang ini.", "Sangat berguna saat pesan makanan."),
  c("c11", "p-o", "sehari", "まいにち にほんごを べんきょうします。", "mainichi nihongo o benkyō shimasu.", "Setiap hari saya belajar bahasa Jepang.", "まいにち tidak pakai に karena waktu relatif."),
  c("c12", "p-o", "sehari", "この みちを まっすぐ いってください。", "kono michi o massugu itte kudasai.", "Jalan lurus terus di jalan ini.", "Jalur yang dilalui pakai を, bukan で."),
  c("c13", "p-ni", "kerja", "しちじに えきで あいましょう。", "shichiji ni eki de aimashō.", "Ayo bertemu jam tujuh di stasiun.", "に untuk jam, で untuk tempat aksi bertemu."),
  c("c14", "p-ni", "tanya", "にほんに きて どのくらい ですか。", "nihon ni kite dono kurai desu ka.", "Sudah berapa lama datang ke Jepang?", "Pertanyaan umum buat teman baru."),
  c("c15", "p-ni", "kerja", "せんせいに きいて みます。", "sensei ni kiite mimasu.", "Saya coba tanya ke guru.", "てみます = coba melakukan."),
  c("c16", "p-ni", "kerja", "げつようびに かいしゃに いきます。", "getsuyōbi ni kaisha ni ikimasu.", "Hari Senin saya pergi ke kantor.", "Dua に: satu waktu, satu tujuan."),
  c("c17", "p-de", "kerja", "かいしゃで にほんごを つかいます。", "kaisha de nihongo o tsukaimasu.", "Di kantor saya pakai bahasa Jepang.", "で panggung aksi, を objek."),
  c("c18", "p-de", "tanya", "バスで いきますか、あるいて いきますか。", "basu de ikimasu ka, aruite ikimasu ka.", "Naik bus atau jalan kaki?", "Kendaraan pakai で karena sarana."),
  c("c19", "p-de", "tanya", "はしで たべられますか。", "hashi de taberaremasu ka.", "Bisa makan pakai sumpit?", "Bentuk potensial: たべられます."),
  c("c20", "p-de", "sehari", "えきで あいましょう。", "eki de aimashō.", "Ayo bertemu di stasiun.", "ましょう = ayo. Tempat aksi pakai で."),
  c("c21", "p-e", "kerja", "らいねん にほんへ いきます。", "rainen nihon e ikimasu.", "Tahun depan saya pergi ke Jepang.", "らいねん tanpa に, arah pakai へ."),
  c("c22", "p-e", "sehari", "うちへ かえりましょう。", "uchi e kaerimashō.", "Ayo pulang ke rumah.", "へ menekankan arah pulang."),
  c("c23", "p-e", "kerja", "こちらへ どうぞ。", "kochira e dōzo.", "Silakan ke arah sini.", "Sering dipakai saat mengarahkan tamu."),
  c("c24", "p-to", "sehari", "ともだちと にほんごを はなします。", "tomodachi to nihongo o hanashimasu.", "Saya bicara bahasa Jepang dengan teman.", "Teman pakai と, bahasa sebagai objek pakai を."),
  c("c25", "p-to", "sehari", "かぞくと すんでいます。", "kazoku to sunde imasu.", "Saya tinggal bersama keluarga.", "Bersama orang selalu と."),
  c("c26", "p-to", "tanya", "コーヒーと こうちゃ、どちらが いいですか。", "kōhī to kōcha, dochira ga ii desu ka.", "Kopi atau teh hitam, mau yang mana?", "Pola perbandingan dua pilihan dengan と."),
  c("c27", "p-to", "kerja", "たなかさんと いっしょに いきます。", "tanaka-san to issho ni ikimasu.", "Saya pergi bersama Tanaka.", "いっしょに = bersama-sama."),
  c("c28", "p-mo", "kerja", "わたしも そう おもいます。", "watashi mo sō omoimasu.", "Saya juga pikir begitu.", "も menggantikan は, bukan ditumpuk."),
  c("c29", "p-mo", "sehari", "わたしも いきたいです。", "watashi mo ikitai desu.", "Saya juga mau ikut.", "Bentuk たい dari いきます."),
  c("c30", "p-mo", "sehari", "きょうも つかれました。", "kyō mo tsukaremashita.", "Hari ini capek lagi.", "Sangat natural dipakai sepulang kerja."),
  c("c31", "p-mo", "sehari", "なにも たべていません。", "nani mo tabete imasen.", "Saya belum makan apa pun.", "なにも + negatif = tidak apa pun."),
  c("c32", "p-no", "sehari", "これは わたしの かばんです。", "kore wa watashi no kaban desu.", "Ini tas saya.", "Urutan pemilik di depan, dibalik dari Indonesia."),
  c("c33", "p-no", "sehari", "にほんの たべものは おいしいです。", "nihon no tabemono wa oishii desu.", "Makanan Jepang enak.", "の untuk asal, は untuk topik."),
  c("c34", "p-no", "kerja", "かいしゃの ひとに ききます。", "kaisha no hito ni kikimasu.", "Saya tanya ke orang kantor.", "の menyambung benda, に menandai penerima."),
  c("c35", "p-no", "sehari", "にほんごを べんきょうするのが たのしいです。", "nihongo o benkyō suru no ga tanoshii desu.", "Belajar bahasa Jepang itu menyenangkan.", "の membungkus kalimat jadi kata benda."),
  c("c36", "p-no", "tanya", "これは なんの ほんですか。", "kore wa nan no hon desu ka.", "Ini buku apa?", "なんの = jenis apa.")
];
export const convUid = (): string =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;