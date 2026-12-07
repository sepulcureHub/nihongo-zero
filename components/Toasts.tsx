"use client";
import { useUI } from "@/lib/store";
export default function Toasts() {
  const toasts = useUI(s => s.toasts);
  const dismiss = useUI(s => s.dismiss);
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map(t => (
        <div key={t.id} className="toast" role="status">
          <span>{t.msg}</span>
          {t.undo && <button className="undo-btn" onClick={() => { t.undo!(); dismiss(t.id); }}>Urungkan</button>}
          <button className="icon-btn" onClick={() => dismiss(t.id)} aria-label="Tutup notifikasi">✕</button>
        </div>
      ))}
    </div>
  );
}