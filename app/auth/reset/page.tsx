"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/AuthCard";
import { getSupabase } from "@/lib/supabase/client";
import { useAuth } from "@/components/AuthProvider";

export default function ResetPage() {
  const router = useRouter();
  const { user, ready, enabled } = useAuth();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    const sb = getSupabase();
    if (!sb) { setErr("Supabase belum diset."); return; }
    if (password.length < 6) { setErr("Password minimal 6 karakter."); return; }
    if (password !== confirm) { setErr("Konfirmasi password belum sama."); return; }
    setBusy(true);
    const { error } = await sb.auth.updateUser({ password });
    setBusy(false);
    if (error) { setErr("Password gagal diganti. Tautannya mungkin sudah kedaluwarsa — minta tautan baru dari halaman masuk."); return; }
    setOk(true);
    window.setTimeout(() => { router.replace("/progres"); router.refresh(); }, 1200);
  };

  if (enabled && !ready) {
    return (
      <AuthCard kanji="鍵" title="Menyiapkan sesi" subtitle="Sebentar." footer={<Link href="/login">← Ke halaman masuk</Link>}>
        <p className="auth-note">Memeriksa tautan reset lu…</p>
      </AuthCard>
    );
  }
  if (enabled && !user) {
    return (
      <AuthCard kanji="失" title="Tautan reset tidak berlaku" subtitle="Sesi reset tidak ditemukan."
        footer={<Link href="/login">← Minta tautan baru</Link>}>
        <p className="auth-err">
          Tautan ganti password sudah kedaluwarsa, sudah dipakai, atau dibuka di browser berbeda. Minta tautan baru dari halaman masuk, lalu buka di browser yang sama.
        </p>
        <Link href="/login" className="btn btn-primary btn-block">Ke halaman masuk →</Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard kanji="鍵" title="Buat password baru" subtitle="Setelah ini lu langsung masuk ke dashboard."
      footer={<Link href="/login">← Batal</Link>}>
      <form className="auth-form" onSubmit={submit} noValidate>
        <label className="f">Password baru</label>
        <div className="pw-wrap">
          <input className="inp" type={show ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="minimal 6 karakter" autoComplete="new-password" autoFocus />
          <button type="button" className="pw-eye" onClick={() => setShow(v => !v)} aria-label={show ? "Sembunyikan password" : "Lihat password"}>{show ? "🙈" : "👁"}</button>
        </div>
        <label className="f">Ulangi password baru</label>
        <input className="inp" type={show ? "text" : "password"} value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="sama seperti di atas" autoComplete="new-password" />
        {err && <p className="auth-err" role="alert">{err}</p>}
        {ok && <p className="auth-ok" role="status">Password sudah diganti ✓ Mengarahkan ke dashboard…</p>}
        <button className="btn btn-primary btn-block" type="submit" disabled={busy || ok}>
          {busy ? "Menyimpan…" : "Simpan password baru →"}
        </button>
      </form>
    </AuthCard>
  );
}