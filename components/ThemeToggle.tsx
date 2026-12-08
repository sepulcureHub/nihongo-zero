"use client";
import { useEffect, useState } from "react";

const KEY = "nihongo-zero-theme";
export default function ThemeToggle({ compact }: { compact?: boolean }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    const obs = new MutationObserver(() => setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);
  const toggle = () => setTheme(t => {
    const n = t === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = n;
    try { localStorage.setItem(KEY, n); } catch { /* mode privat */ }
    return n;
  });
  return (
    <button className="pillbtn" onClick={toggle} title="Ganti tema" aria-label="Ganti tema">
      {theme === "light" ? <>☀️{!compact && <span>Terang</span>}</> : <>🌙{!compact && <span>Gelap</span>}</>}
    </button>
  );
}