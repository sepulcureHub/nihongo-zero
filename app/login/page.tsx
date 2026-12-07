"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/AuthCard";
import { getSupabase } from "@/lib/supabase/client";
import { supabaseEnabled } from "@/lib/supabase/env";
import { useAuth } from "@/components/AuthProvider";
import { scopeToUser } from "@/lib/userScope";

const ERRORS: Record<string, string> = {
  link: "Link verifikasi sudah kedaluwarsa atau sudah dipakai. Coba masuk, atau daftar ulang / kirim ulang link.",
  config: "Supabase belum diset di server. Cek environment variable."
};
export default function LoginPage() {
  const router = useRouter();
  const { user, ready } = useAuth();
  const [mode, setMode] = useState<"masuk" | "lupa">("masuk");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [next, setNext] = useState("/progres");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = q.get("next");
    if (n && n.startsWith("/")) setNext(n);
    const e = q.get("err");
    if (e && ERRORS[e]) setErr(ERRORS[e]);
  }, []);
  useEffect(() => { if (ready && user) router.replace(next); }, [ready, user, next, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(""); setOk("");
    const sb = getSupabase();
    if (!sb) { setErr("Supabase belum diset. Isi .env.local dulu."); return; }
    if (!email.trim()) { setErr("Email wajib diisi."); return; }
    setBusy(true);
    if (mode === "lupa") {
      const { error } = await sb.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset`
      });
      setBusy(false);
      if (error) { setErr("Gagal kirim link reset. Cek emailnya, atau coba lagi sebentar."); return; }
      setOk("Link ganti password sudah dikirim. Buka email lu, klik linknya, terus bikin password baru.");
      return;
    }
    if (!password) { setErr("Password wajib diisi."); setBusy(false); return; }
    const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setBusy(false);
      setErr(error.message.toLowerCase().includes("confirm")
        ? "Email lu belum diverifikasi. Buka email dari Supabase dan klik linknya dulu."
        : "Email atau password salah. Cek lagi, atau pakai 'Lupa password'.");
      return;
    }
    await scopeToUser(data.user?.id ?? null);
    router.replace(next);
    router.refresh();
  };

  return (
    <AuthCard
      kanji="入"
      title={mode === "masuk" ? "Masuk ke ruang belajar" : "Ganti password"}
      subtitle={mode === "masuk" ? "Lanjutin progres yang udah lu bangun." : "Kirim link ganti password ke email lu."}
      footer={mode === "masuk"
        ? <>Belum punya akun? <Link href="/register">Daftar dulu →</Link></>
        : <><button className="auth-link" onClick={() => { setMode("masuk"); setErr(""); setOk(""); }}>← Balik ke masuk</button></>}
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

        {err && <p className="auth-err" role="alert">{err}</p>}
        {ok && <p className="auth-ok" role="status">{ok}</p>}

        <button className="btn btn-primary btn-block" type="submit" disabled={busy || !supabaseEnabled}>
          {busy ? "Sebentar…" : mode === "masuk" ? "Masuk →" : "Kirim link reset →"}
        </button>

        {mode === "masuk" && (
          <button type="button" className="auth-link" onClick={() => { setMode("lupa"); setErr(""); setOk(""); }}>
            Lupa password?
          </button>
        )}
        <p className="auth-note">
          Progres belajar disimpan di browser ini dan <b>dipisah per akun</b>. Mau pindah device? Pakai
          <b> Progres → Unduh cadangan</b> lalu <b>Pulihkan</b> di device baru.
        </p>
      </form>
    </AuthCard>
  );
}