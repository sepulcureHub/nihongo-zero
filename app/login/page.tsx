"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/AuthCard";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase/client";
import { useAuth } from "@/components/AuthProvider";
import { scopeToUser } from "@/lib/userScope";

type ErrMsg = { title: string; body: string; action?: string; raw?: string };
const ERRORS: Record<string, Omit<ErrMsg, "raw">> = {
  link: {
    title: "Tautan verifikasi tidak bisa dipakai",
    body: "Tautan dari email Supabase sudah kedaluwarsa atau sudah pernah dipakai.",
    action: "Coba masuk dulu. Kalau masih tertahan, minta tautan baru dari halaman daftar."
  },
  config: {
    title: "Supabase belum dikonfigurasi",
    body: "File .env.local belum ada atau isinya belum valid. Masuk, daftar, dan proteksi halaman belum bisa jalan.",
    action: "Buat .env.local di root project, isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY dari Supabase → Settings → API Keys, lalu jalankan ulang npm run dev."
  }
};

export default function LoginPage() {
  const router = useRouter();
  const { user, ready, enterDemo } = useAuth();
  const [mode, setMode] = useState<"masuk" | "lupa">("masuk");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [demoBusy, setDemoBusy] = useState(false);
  const [err, setErr] = useState<ErrMsg | null>(null);
  const [ok, setOk] = useState("");
  const [next, setNext] = useState("/progres");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = q.get("next");
    if (n && n.startsWith("/")) setNext(n);
    const e = q.get("err");
    const mapped = e ? ERRORS[e] : undefined;
    if (mapped) setErr(mapped);
  }, []);
  useEffect(() => { if (ready && user) router.replace(next); }, [ready, user, next, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null); setOk("");
    if (!isSupabaseConfigured()) { setErr(ERRORS.config); return; }
    const sb = getSupabase();
    if (!sb) { setErr(ERRORS.config); return; }
    if (!email.trim()) { setErr({ title: "Email belum diisi", body: "Masukkan email yang lu pakai saat mendaftar." }); return; }
    setBusy(true);
    if (mode === "lupa") {
      const { error } = await sb.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset`
      });
      setBusy(false);
      if (error) {
        setErr({ title: "Tautan reset gagal dikirim", body: error.message ?? "Periksa koneksi lu, lalu coba lagi sebentar.", raw: error.message });
        return;
      }
      setOk("Tautan ganti password sudah dikirim. Buka email lu, klik tautannya, lalu buat password baru.");
      return;
    }
    if (!password) {
      setErr({ title: "Password belum diisi", body: "Masukkan password akun lu." });
      setBusy(false);
      return;
    }
    const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setBusy(false);
      const m = (error.message ?? "").toLowerCase();
      setErr({
        title: "Email atau password belum cocok",
        body: m.includes("confirm")
          ? "Email lu belum diverifikasi. Buka email dari Supabase, klik tautannya, lalu masuk lagi."
          : error.message ?? "Periksa lagi email dan password lu, atau pakai opsi lupa password.",
        raw: error.message
      });
      return;
    }
    await scopeToUser(data.user?.id ?? null);
    router.replace(next);
    router.refresh();
  };

  const handleDemo = async () => {
    setDemoBusy(true);
    await enterDemo();
  };

  return (
    <AuthCard
      kanji="入"
      title={mode === "masuk" ? "Masuk ke ruang belajar" : "Ganti password"}
      subtitle={mode === "masuk" ? "Lanjutkan progres yang sudah lu bangun." : "Kami kirim tautan ganti password ke email lu."}
      footer={mode === "masuk"
        ? <>Belum punya akun? <Link href="/register">Daftar dulu →</Link></>
        : <><button className="auth-link" onClick={() => { setMode("masuk"); setErr(null); setOk(""); }}>← Kembali ke halaman masuk</button></>}
    >
      <form className="auth-form" onSubmit={submit} noValidate>
        <label className="f">Email</label>
        <input className="inp" type="email" value={email} autoComplete="email" inputMode="email"
          onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" autoFocus />

        {mode === "masuk" && (
          <>
            <label className="f">Password</label>
            <div className="pw-wrap">
              <input className="inp" type={show ? "text" : "password"} value={password} autoComplete="current-password"
                onChange={e => setPassword(e.target.value)} placeholder="minimal 6 karakter" />
              <button type="button" className="pw-eye" onClick={() => setShow(v => !v)}
                aria-label={show ? "Sembunyikan password" : "Lihat password"}>{show ? "🙈" : "👁"}</button>
            </div>
          </>
        )}

        {err && (
          <div className="auth-err" role="alert">
            <p className="auth-err-t">{err.title}</p>
            <p>{err.body}</p>
            {err.action && <p className="auth-err-action">→ {err.action}</p>}
          </div>
        )}
        {ok && <p className="auth-ok" role="status">{ok}</p>}

        <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
          {busy ? "Sebentar…" : mode === "masuk" ? "Masuk →" : "Kirim tautan reset →"}
        </button>

        {mode === "masuk" && (
          <button type="button" className="auth-link" onClick={() => { setMode("lupa"); setErr(null); setOk(""); }}>
            Lupa password?
          </button>
        )}
      </form>

      <div className="auth-divider"><span>atau</span></div>

      <button className="btn btn-demo btn-block" onClick={() => void handleDemo()} disabled={demoBusy}>
        {demoBusy ? "Menyiapkan demo…" : "🎮 Coba dulu sebagai demo"}
      </button>
      <p className="auth-note" style={{ textAlign: "center", marginTop: 10 }}>
        Demo membuka <b>semua fitur</b> tanpa perlu mendaftar. Progresnya <b>tidak disimpan</b> — hilang begitu tab ditutup.
      </p>
    </AuthCard>
  );
}