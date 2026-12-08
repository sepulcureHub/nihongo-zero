"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/AuthCard";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase/client";
import { supabaseStatus, STATUS_MESSAGE } from "@/lib/supabase/env";
import { useAuth } from "@/components/AuthProvider";
import { scopeToUser } from "@/lib/userScope";
import { useStore } from "@/lib/store";

const strength = (p: string) => {
  let s = 0;
  if (p.length >= 6) s++;
  if (p.length >= 10) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return Math.min(4, s);
};
const LABEL = ["Terlalu pendek", "Lemah", "Cukup", "Kuat", "Sangat kuat"];
const COLOR = ["var(--danger)", "var(--danger)", "var(--gold)", "var(--green)", "var(--green)"];

export default function RegisterPage() {
  const router = useRouter();
  const { user, ready } = useAuth();
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<null | { title: string; body: string; action?: string }>(null);
  const [sent, setSent] = useState(false);

  const sc = useMemo(() => strength(password), [password]);
  useEffect(() => { if (ready && user) router.replace("/progres"); }, [ready, user, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!isSupabaseConfigured()) {
      setErr({
        title: !supabaseStatus.ok ? STATUS_MESSAGE[supabaseStatus.reason].title : "Supabase belum diset",
        body: !supabaseStatus.ok ? STATUS_MESSAGE[supabaseStatus.reason].body : "Isi .env.local dulu, lalu jalankan ulang dev server.",
        action: "Hentikan dev server, periksa .env.local, lalu jalankan npm run dev lagi."
      });
      return;
    }
    const sb = getSupabase();
    if (!sb) { setErr({ title: "Supabase belum diset", body: "Isi .env.local dulu." }); return; }
    if (!nama.trim()) { setErr({ title: "Nama panggilan belum diisi", body: "Dipakai untuk menyapa lu di halaman progres." }); return; }
    if (!email.trim()) { setErr({ title: "Email belum diisi", body: "Pakai email aktif — tautan verifikasi dikirim ke sini." }); return; }
    if (password.length < 6) { setErr({ title: "Password minimal 6 karakter", body: "Campur huruf dan angka supaya lebih kuat." }); return; }
    if (password !== confirm) { setErr({ title: "Konfirmasi password belum sama", body: "Ketik ulang password yang sama persis." }); return; }
    setBusy(true);
    const { data, error } = await sb.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { display_name: nama.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/progres`
      }
    });
    if (error) {
      setBusy(false);
      const m = error.message.toLowerCase();
      setErr({
        title: "Pendaftaran belum berhasil",
        body: m.includes("registered") || m.includes("exists")
          ? "Email ini sudah terdaftar. Coba masuk, atau pakai opsi lupa password."
          : m.includes("password")
            ? "Password ditolak Supabase. Pakai minimal 6 karakter dengan campuran huruf dan angka."
            : error.message ?? "Periksa koneksi dan format email, lalu coba lagi."
      });
      return;
    }
    if (data.session) {
      await scopeToUser(data.user?.id ?? null);
      useStore.getState().setName(nama.trim());
      router.replace("/progres");
      router.refresh();
      return;
    }
    setBusy(false);
    setSent(true);
  };

  if (sent) {
    return (
      <AuthCard kanji="信" title="Cek email lu" subtitle="Tinggal satu langkah lagi."
        footer={<><Link href="/login">← Ke halaman masuk</Link></>}>
        <div className="auth-form">
          <p className="auth-ok">
            Akun <b>{email}</b> sudah dibuat. Kami mengirim tautan verifikasi — buka email lu, cek folder Spam juga, lalu klik tautannya. Setelah itu lu langsung masuk ke dashboard.
          </p>
          <p className="auth-note">
            Kalau dalam dua menit emailnya belum masuk, daftar ulang dengan email yang sama. Supabase akan mengirim tautan baru.
          </p>
          <Link href="/login" className="btn btn-primary btn-block">Ke halaman masuk →</Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard kanji="登録" title="Buat akun baru" subtitle="Gratis. Progres lu langsung terpisah dari akun lain."
      footer={<>Sudah punya akun? <Link href="/login">Masuk →</Link></>}>
      <form className="auth-form" onSubmit={submit} noValidate>
        <label className="f">Nama panggilan</label>
        <input className="inp" value={nama} onChange={e => setNama(e.target.value)} placeholder="mis. Rani" autoComplete="nickname" autoFocus />

        <label className="f">Email</label>
        <input className="inp" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" autoComplete="email" inputMode="email" />

        <label className="f">Password</label>
        <div className="pw-wrap">
          <input className="inp" type={show ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="minimal 6 karakter" autoComplete="new-password" />
          <button type="button" className="pw-eye" onClick={() => setShow(v => !v)} aria-label={show ? "Sembunyikan password" : "Lihat password"}>{show ? "🙈" : "👁"}</button>
        </div>
        {password && (
          <div className="auth-strength">
            <span className="track">
              <span className="fill" style={{ width: `${(sc + 1) * 20}%`, background: COLOR[sc] }} />
            </span>
            <b style={{ color: COLOR[sc] }}>{LABEL[sc]}</b>
          </div>
        )}

        <label className="f">Ulangi password</label>
        <input className="inp" type={show ? "text" : "password"} value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="sama seperti di atas" autoComplete="new-password" />
        {confirm && password !== confirm && <p className="auth-err" role="alert">Belum sama.</p>}

        {err && (
          <div className="auth-err" role="alert">
            <p className="auth-err-t">{err.title}</p>
            <p>{err.body}</p>
            {err.action && <p className="auth-err-action">→ {err.action}</p>}
          </div>
        )}

        <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
          {busy ? "Mendaftarkan…" : "Daftar dan mulai belajar →"}
        </button>
        <p className="auth-note">
          Yang tersimpan di <b>Supabase</b> hanya email, password terenkripsi, dan nama panggilan. Progres belajar tersimpan per akun.
        </p>
      </form>
    </AuthCard>
  );
}