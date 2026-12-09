export type JPerson = "watashi" | "anata" | "tanaka" | "sensei";
export type JView = "give" | "receive";
export interface JPersonMeta { id: JPerson; jp: string; romaji: string; label: string; honor: boolean; ingroup: boolean }
export const J_PEOPLE: JPersonMeta[] = [
  { id: "watashi", jp: "わたし", romaji: "watashi", label: "Saya", honor: false, ingroup: true },
  { id: "anata", jp: "あなた", romaji: "anata", label: "Kamu", honor: false, ingroup: false },
  { id: "tanaka", jp: "田中さん", romaji: "tanaka-san", label: "Rekan Tanaka", honor: false, ingroup: false },
  { id: "sensei", jp: "先生", romaji: "sensei", label: "Guru / atasan", honor: true, ingroup: false }
];
export const J_BY_ID: Record<JPerson, JPersonMeta> = Object.fromEntries(J_PEOPLE.map(p => [p.id, p])) as Record<JPerson, JPersonMeta>;
export interface JVerb { base: string; romaji: string; keigo: string; keigoRomaji: string; te: string; teKeigo: string; dir: string; use: string; honorNote: string }
export const J_VERBS: JVerb[] = [
  {
    base: "あげる", romaji: "ageru", keigo: "差し上げる", keigoRomaji: "sashiageru", te: "てあげる", teKeigo: "て差し上げる",
    dir: "keluar", use: "Subjek adalah pemberi. Penerima bukan saya dan bukan kelompok saya.",
    honorNote: "Kalau penerimanya atasan atau pelanggan, ganti jadi 差し上げる."
  },
  {
    base: "くれる", romaji: "kureru", keigo: "くださる", keigoRomaji: "kudasaru", te: "てくれる", teKeigo: "てくださる",
    dir: "masuk", use: "Subjek adalah pemberi, tapi penerimanya saya atau kelompok saya.",
    honorNote: "Kalau pemberinya atasan atau pelanggan, ganti jadi くださる."
  },
  {
    base: "もらう", romaji: "morau", keigo: "いただく", keigoRomaji: "itadaku", te: "てもらう", teKeigo: "ていただく",
    dir: "terima", use: "Subjek adalah penerima. Pemberi ditandai に atau から.",
    honorNote: "Kalau pemberinya atasan atau pelanggan, ganti jadi いただく."
  }
];
export interface JResult { ok: boolean; jp: string; romaji: string; arti: string; verb: string; note: string; warn?: string }
export function buildJuju(giver: JPerson, receiver: JPerson, view: JView, keigo: boolean, te: boolean): JResult {
  if (giver === receiver) return { ok: false, jp: "", romaji: "", arti: "", verb: "", note: "", warn: "Pemberi dan penerima tidak boleh orang yang sama. Ganti salah satunya." };
  const g = J_BY_ID[giver], r = J_BY_ID[receiver];
  const obj = te ? "日本語を" : "本を";
  const objR = te ? "nihongo o" : "hon o";
  const objA = te ? "bahasa Jepang" : "buku";
  const act = te ? "mengajari" : "memberi";
  if (view === "receive") {
    if (!r.ingroup) return { ok: false, jp: "", romaji: "", arti: "", verb: "", note: "", warn: "もらう hanya dipakai kalau penerimanya saya atau kelompok saya. Ganti penerima ke わたし, atau ubah sudut pandang ke pemberi." };
    const useKeigo = keigo && g.honor;
    const verb = te ? (useKeigo ? "ていただきます" : "てもらいます") : (useKeigo ? "いただきます" : "もらいます");
    const verbR = te ? (useKeigo ? "te itadakimasu" : "te moraimasu") : (useKeigo ? "itadakimasu" : "moraimasu");
    const mark = g.honor ? "から" : "に";
    return {
      ok: true, verb: useKeigo ? "いただく" : "もらう",
      jp: `${r.jp}は ${g.jp}${mark} ${obj}${verb}。`,
      romaji: `${r.romaji} wa ${g.romaji} ${mark} ${objR} ${verbR}.`,
      arti: `Saya ${te ? "diajari" : "menerima"} ${objA} dari ${g.label}.`,
      note: `Subjeknya penerima. Pemberi ditandai ${mark}${g.honor ? " — から lebih hormat daripada に untuk atasan" : ""}.${useKeigo ? " いただく adalah bentuk merendah dari もらう." : ""}`
    };
  }
  if (r.ingroup) {
    const useKeigo = keigo && g.honor;
    const verb = te ? (useKeigo ? "てくださいます" : "てくれます") : (useKeigo ? "くださいます" : "くれます");
    const verbR = te ? (useKeigo ? "te kudasaimasu" : "te kuremasu") : (useKeigo ? "kudasaimasu" : "kuremasu");
    return {
      ok: true, verb: useKeigo ? "くださる" : "くれる",
      jp: `${g.jp}は ${r.jp}に ${obj}${verb}。`,
      romaji: `${g.romaji} wa ${r.romaji} ni ${objR} ${verbR}.`,
      arti: `${g.label} ${act} ${objA} ke saya.`,
      note: `Penerimanya saya, jadi wajib くれる walau subjeknya pemberi.${useKeigo ? " くださる adalah bentuk hormat dari くれる." : ""}`
    };
  }
  const useKeigo = keigo && r.honor;
  const verb = te ? (useKeigo ? "て差し上げます" : "てあげます") : (useKeigo ? "差し上げます" : "あげます");
  const verbR = te ? (useKeigo ? "te sashiagemasu" : "te agemasu") : (useKeigo ? "sashiagemasu" : "agemasu");
  return {
    ok: true, verb: useKeigo ? "差し上げる" : "あげる",
    jp: `${g.jp}は ${r.jp}に ${obj}${verb}。`,
    romaji: `${g.romaji} wa ${r.romaji} ni ${objR} ${verbR}.`,
    arti: `${g.label} ${act} ${objA} ke ${r.label}.`,
    note: `Penerimanya bukan saya, jadi pakai あげる.${useKeigo ? " 差し上げる adalah bentuk merendah karena penerimanya atasan." : ""}${giver === "watashi" ? "" : " Kalau tidak ada pihak saya yang terlibat, tetap pakai あげる."}`
  };
}
export interface JRule { id: string; title: string; body: string; jp: string; romaji: string; arti: string }
export const J_RULES: JRule[] = [
  { id: "jr1", title: "Yang menentukan bukan siapa yang memberi, tapi siapa yang menerima", body: "Kalau penerimanya saya atau kelompok saya, wajib くれる. Kalau bukan, pakai あげる. Ini satu-satunya aturan yang tidak bisa ditawar di sistem ini.", jp: "田中さんは わたしに 本を くれます。", romaji: "tanaka-san wa watashi ni hon o kuremasu.", arti: "Tanaka memberi buku ke saya." },
  { id: "jr2", title: "もらう membalik sudut pandang", body: "Dengan もらう, yang jadi subjek adalah penerima, bukan pemberi. Pemberi digeser ke belakang dan ditandai に atau から. Isinya sama, tapi kamera berpindah.", jp: "わたしは 田中さんに 本を もらいます。", romaji: "watashi wa tanaka-san ni hon o moraimasu.", arti: "Saya menerima buku dari Tanaka." },
  { id: "jr3", title: "から lebih hormat daripada に untuk pemberi atasan", body: "Kalau pemberinya atasan atau perusahaan, から terasa lebih sopan karena menegaskan sumber. に tetap benar, tapi から lebih aman di tulisan kerja.", jp: "わたしは 先生から 本を いただきます。", romaji: "watashi wa sensei kara hon o itadakimasu.", arti: "Saya menerima buku dari guru." },
  { id: "jr4", title: "Bentuk て mengubah benda jadi bantuan", body: "てあげる berarti melakukan sesuatu untuk orang lain. てくれる berarti orang lain melakukan untuk saya. てもらう berarti saya menerima tindakan orang lain. Objeknya jadi tindakan, bukan barang.", jp: "田中さんは わたしに 日本語を 教えてくれます。", romaji: "tanaka-san wa watashi ni nihongo o oshiete kuremasu.", arti: "Tanaka mengajari saya bahasa Jepang." },
  { id: "jr5", title: "Tiga tingkat hormat, tiga kata kerja berbeda", body: "あげる jadi 差し上げる kalau penerimanya atasan. くれる jadi くださる kalau pemberinya atasan. もらう jadi いただく kalau pemberinya atasan. Yang menentukan tetap arah dan posisi orangnya.", jp: "先生は わたしに 日本語を 教えてくださいます。", romaji: "sensei wa watashi ni nihongo o oshiete kudasaimasu.", arti: "Guru mengajari saya bahasa Jepang." },
  { id: "jr6", title: "てくれる adalah dasar ucapan terima kasih", body: "Kalau lu ingin berterima kasih atas tindakan seseorang, pakai bentuk て + くれる dalam lampau. Ini pola yang paling sering dipakai di tempat kerja.", jp: "手伝ってくれて、ありがとうございます。", romaji: "tetsudatte kurete, arigatou gozaimasu.", arti: "Terima kasih sudah membantu." }
];
export interface JExample { id: string; jp: string; romaji: string; arti: string; note: string }
export const J_EXAMPLES: JExample[] = [
  { id: "jx1", jp: "わたしは 田中さんに 本を あげます。", romaji: "watashi wa tanaka-san ni hon o agemasu.", arti: "Saya memberi buku ke Tanaka.", note: "Saya pemberi, penerima bukan saya. Pakai あげる." },
  { id: "jx2", jp: "田中さんは わたしに 本を くれます。", romaji: "tanaka-san wa watashi ni hon o kuremasu.", arti: "Tanaka memberi buku ke saya.", note: "Penerima saya, jadi くれる walau subjeknya Tanaka." },
  { id: "jx3", jp: "わたしは 田中さんに 本を もらいます。", romaji: "watashi wa tanaka-san ni hon o moraimasu.", arti: "Saya menerima buku dari Tanaka.", note: "Sudut pandang penerima. Tanaka jadi sumber, ditandai に." },
  { id: "jx4", jp: "わたしは 先生に 本を 差し上げます。", romaji: "watashi wa sensei ni hon o sashiagemasu.", arti: "Saya memberi buku ke guru.", note: "Penerima atasan, jadi あげる naik jadi 差し上げる." },
  { id: "jx5", jp: "先生は わたしに 本を くださいます。", romaji: "sensei wa watashi ni hon o kudasaimasu.", arti: "Guru memberi buku ke saya.", note: "Pemberi atasan, penerima saya. くれる naik jadi くださる." },
  { id: "jx6", jp: "わたしは 先生から 本を いただきます。", romaji: "watashi wa sensei kara hon o itadakimasu.", arti: "Saya menerima buku dari guru.", note: "もらう naik jadi いただく. から lebih hormat untuk atasan." },
  { id: "jx7", jp: "わたしは あなたに 日本語を 教えてあげます。", romaji: "watashi wa anata ni nihongo o oshiete agemasu.", arti: "Saya mengajari kamu bahasa Jepang.", note: "てあげる: bantuan yang saya berikan ke luar." },
  { id: "jx8", jp: "田中さんは わたしに 日本語を 教えてくれます。", romaji: "tanaka-san wa watashi ni nihongo o oshiete kuremasu.", arti: "Tanaka mengajari saya bahasa Jepang.", note: "てくれる: bantuan yang masuk ke saya." },
  { id: "jx9", jp: "わたしは 田中さんに 日本語を 教えてもらいます。", romaji: "watashi wa tanaka-san ni nihongo o oshiete moraimasu.", arti: "Saya diajari bahasa Jepang oleh Tanaka.", note: "てもらう: saya menerima tindakan orang lain." },
  { id: "jx10", jp: "先生は わたしに 日本語を 教えてくださいます。", romaji: "sensei wa watashi ni nihongo o oshiete kudasaimasu.", arti: "Guru mengajari saya bahasa Jepang.", note: "てくださる: versi hormat dari てくれる." },
  { id: "jx11", jp: "わたしは 先生に 日本語を 教えていただきます。", romaji: "watashi wa sensei ni nihongo o oshiete itadakimasu.", arti: "Saya diajari bahasa Jepang oleh guru.", note: "ていただく: versi merendah dari てもらう." },
  { id: "jx12", jp: "手伝ってくれて、ありがとうございます。", romaji: "tetsudatte kurete, arigatou gozaimasu.", arti: "Terima kasih sudah membantu.", note: "Pola terima kasih paling umum. てくれる bentuk て lampau." },
  { id: "jx13", jp: "教えていただいて、ありがとうございました。", romaji: "oshiete itadaite, arigatou gozaimashita.", arti: "Terima kasih sudah mengajari saya.", note: "Versi hormat. Standar ke atasan atau pelanggan." },
  { id: "jx14", jp: "荷物を持ってあげましょうか。", romaji: "nimotsu o motte agemashou ka.", arti: "Mau saya bawakan barangnya?", note: "てあげる + ましょうか untuk menawarkan bantuan." },
  { id: "jx15", jp: "先生に 教えてもらえますか。", romaji: "sensei ni oshiete moraemasu ka.", arti: "Boleh saya diajari oleh guru?", note: "てもらえる bentuk potensial untuk meminta dengan halus." },
  { id: "jx16", jp: "部長が 資料を くださいました。", romaji: "buchou ga shiryou o kudasaimashita.", arti: "Kepala divisi memberikan dokumennya.", note: "くださる bentuk lampau くださいました, bukan くださりました." }
];
export interface JDrill { id: string; prompt: string; answer: string; kana: string; arti: string; hint: string }
export const J_DRILLS: JDrill[] = [
  { id: "jd01", prompt: "Saya memberi ke Tanaka", answer: "あげます", kana: "あげます", arti: "memberi", hint: "Penerima bukan saya, jadi あげる." },
  { id: "jd02", prompt: "Tanaka memberi ke saya", answer: "くれます", kana: "くれます", arti: "memberi ke saya", hint: "Penerima saya, wajib くれる." },
  { id: "jd03", prompt: "Saya menerima dari Tanaka", answer: "もらいます", kana: "もらいます", arti: "menerima", hint: "Subjeknya penerima." },
  { id: "jd04", prompt: "Saya memberi ke guru · hormat", answer: "差し上げます", kana: "さしあげます", arti: "memberi ke atasan", hint: "あげる naik jadi 差し上げる." },
  { id: "jd05", prompt: "Guru memberi ke saya · hormat", answer: "くださいます", kana: "くださいます", arti: "atasan memberi ke saya", hint: "くれる naik jadi くださる." },
  { id: "jd06", prompt: "Saya menerima dari guru · hormat", answer: "いただきます", kana: "いただきます", arti: "menerima dari atasan", hint: "もらう naik jadi いただく." },
  { id: "jd07", prompt: "Saya mengajari kamu", answer: "教えてあげます", kana: "おしえてあげます", arti: "mengajari untuk kamu", hint: "てあげる: bantuan ke luar." },
  { id: "jd08", prompt: "Tanaka mengajari saya", answer: "教えてくれます", kana: "おしえてくれます", arti: "mengajari saya", hint: "てくれる: bantuan masuk ke saya." },
  { id: "jd09", prompt: "Saya diajari Tanaka", answer: "教えてもらいます", kana: "おしえてもらいます", arti: "menerima ajaran", hint: "てもらう: saya menerima tindakan." },
  { id: "jd10", prompt: "Guru mengajari saya · hormat", answer: "教えてくださいます", kana: "おしえてくださいます", arti: "guru mengajari saya", hint: "てくださる versi hormat." },
  { id: "jd11", prompt: "Saya diajari guru · hormat", answer: "教えていただきます", kana: "おしえていただきます", arti: "menerima ajaran guru", hint: "ていただく versi merendah." },
  { id: "jd12", prompt: "Partikel untuk pemberi atasan, lebih hormat", answer: "から", kana: "から", arti: "dari", hint: "から menegaskan sumber, lebih sopan daripada に." },
  { id: "jd13", prompt: "くださる · bentuk lampau", answer: "くださいました", kana: "くださいました", arti: "sudah memberikan", hint: "Tidak beraturan, bukan くださりました." },
  { id: "jd14", prompt: "Terima kasih sudah membantu", answer: "手伝ってくれて", kana: "てつだってくれて", arti: "sudah membantu saya", hint: "てくれる bentuk て untuk ucapan terima kasih." },
  { id: "jd15", prompt: "Terima kasih sudah mengajari · hormat", answer: "教えていただいて", kana: "おしえていただいて", arti: "sudah mengajari saya", hint: "ていただく bentuk て." },
  { id: "jd16", prompt: "Menawarkan bantuan membawakan barang", answer: "持ってあげましょうか", kana: "もってあげましょうか", arti: "mau saya bawakan?", hint: "てあげる + ましょうか." },
  { id: "jd17", prompt: "Meminta diajari dengan halus", answer: "教えてもらえますか", kana: "おしえてもらえますか", arti: "boleh saya diajari?", hint: "てもらえる bentuk potensial." },
  { id: "jd18", prompt: "くれる dipakai kalau penerimanya…", answer: "わたし", kana: "わたし", arti: "saya atau kelompok saya", hint: "Ini aturan yang tidak bisa ditawar." },
  { id: "jd19", prompt: "もらう dipakai kalau subjeknya…", answer: "受け取る人", kana: "うけとるひと", arti: "penerima", hint: "Sudut pandang penerima, pemberi ditandai に/から." },
  { id: "jd20", prompt: "田中さんは わたしに 本を ＿＿＿＿。", answer: "くれます", kana: "くれます", arti: "memberi ke saya", hint: "Penerima わたし, jadi くれる." },
  { id: "jd21", prompt: "わたしは 田中さんに 本を ＿＿＿＿。· saya memberi", answer: "あげます", kana: "あげます", arti: "memberi", hint: "Penerima bukan saya." },
  { id: "jd22", prompt: "わたしは 先生に 本を ＿＿＿＿。· hormat, saya memberi", answer: "差し上げます", kana: "さしあげます", arti: "memberi ke guru", hint: "Penerima atasan." },
  { id: "jd23", prompt: "先生は わたしに 本を ＿＿＿＿。· hormat", answer: "くださいます", kana: "くださいます", arti: "guru memberi", hint: "Pemberi atasan, penerima saya." },
  { id: "jd24", prompt: "わたしは 先生から 本を ＿＿＿＿。· hormat", answer: "いただきます", kana: "いただきます", arti: "menerima dari guru", hint: "Sudut pandang penerima, pemberi atasan." }
];