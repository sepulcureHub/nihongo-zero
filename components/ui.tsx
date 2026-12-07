"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function useLockBody(open: boolean) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);
}
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
export function Ring({ pct, size = 64, stroke = 7, color = "var(--red)" }: { pct: number; size?: number; stroke?: number; color?: string }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="ring" role="img" aria-label={`${pct}%`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={`${c * pct / 100} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dasharray .7s ease" }} />
      <text x="50%" y="53%" dominantBaseline="middle" textAnchor="middle" fill="var(--text)" fontSize={size / 4.2} fontWeight={700}>{pct}%</text>
    </svg>
  );
}
export function BarRow({ label, value, max, color, onClick }: { label: ReactNode; value: number; max: number; color: string; onClick?: () => void }) {
  const pct = max ? Math.round(value / max * 100) : 0;
  const inner = (
    <>
      <span className="bar-label">{label}</span>
      <span className="track"><span className="fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, color-mix(in srgb, ${color} 55%, white))` }} /></span>
      <span className="bar-val">{value}/{max}</span>
    </>
  );
  return onClick
    ? <button className="barrow click" onClick={onClick} title="Buka tabel baris ini di Materi">{inner}</button>
    : <div className="barrow">{inner}</div>;
}