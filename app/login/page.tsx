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
    title: "Link verifikasi gagal diproses",
    body: "Link dari email Supabase sudah kedaluwarsa atau sudah dipakai. Coba masuk dulu, atau minta link baru.",
    action: "Masuk · minta link verifikasi baru dari halaman register."
  },
  config: {
    title: "Supabase belum dikonfigurasi",
    body: "File .env.local belum ada atau isinya belum valid. Login, register, dan proteksi halaman tidak akan jalan sebelum env diset dengan benar.",
    action: "Buat .env.local di root project, isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY dari dashboard Supabase → Settings → API Keys, lalu restart npm run dev."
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
    if (!email.trim()) { setErr({ title: "Email wajib diisi", body: "Masukin email yang lu pakai buat daftar." }); return; }
    setBusy(true);
    if (mode === "lupa") {
      const { error } = await sb.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset`
      });
      setBusy(false);
      if (error) {
        setErr({ title: "Gagal kirim link reset", body: error.message ?? "Cek koneksi lu atau coba lagi sebentar.", raw: error.message });
        return;
      }
      setOk("Link ganti password sudah dikirim. Buka email lu, klik linknya, terus bikin password baru.");
      return;
    }
    if (!password) {
      setErr({ title: "Password wajib diisi", body: "Masukin password akun lu." });
      setBusy(false);
      return;
    }
    const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setBusy(false);
      const m = (error.message ?? "").toLowerCase();
      setErr({
        title: "Email atau password salah",
        body: m.includes("confirm")
          ? "Email lu belum diverifikasi. Buka email dari Supabase dan klik linknya dulu, baru masuk lagi."
          : error.message ?? "Cek lagi email atau password lu, atau pakai 'Lupa password'.",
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
      subtitle={mode === "masuk" ? "Lanjutin progres yang udah lu bangun." : "Kirim link ganti password ke email lu."}
      footer={mode === "masuk"
        ? <>Belum punya akun? <Link href="/register">Daftar dulu →</Link></>
        : <><button className="auth-link" onClick={() => { setMode("masuk"); setErr(null); setOk(""); }}>← Balik ke masuk</button></>}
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
          {busy ? "Sebentar…" : mode === "masuk" ? "Masuk →" : "Kirim link reset →"}
        </button>

        {mode === "masuk" && (
          <button type="button" className="auth-link" onClick={() => { setMode("lupa"); setErr(null); setOk(""); }}>
            Lupa password?
          </button>
        )}
      </form>

      <div className="auth-divider"><span>atau</span></div>

      <button className="btn btn-demo btn-block" onClick={() => void handleDemo()} disabled={demoBusy}>
        {demoBusy ? "Masuk demo…" : "🎮 Coba sebagai Demo — tanpa daftar"}
      </button>
      <p className="auth-note" style={{ textAlign: "center", marginTop: 10 }}>
        Mode demo bisa mencoba <b>semua fitur</b>, tapi progres <b>tidak disimpan</b> — hilang begitu tab ditutup.
      </p>
    </AuthCard>
  );
}