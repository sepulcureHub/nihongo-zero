"use client";
import { useEffect, useState } from "react";
const WIB_FMT = new Intl.DateTimeFormat("ja-JP", { timeZone: "Etc/GMT-7", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, weekday: "short" });
const TOKYO_HM = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit", hour12: false });
const WIB_LONG = new Intl.DateTimeFormat("id-ID", { timeZone: "Etc/GMT-7", weekday: "long", day: "numeric", month: "long", year: "numeric" });
export default function TopbarClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  const parts = WIB_FMT.formatToParts(now);
  const get = (type: string) => parts.find(p => p.type === type)?.value ?? "";
  const rawH = get("hour");
  const hh = rawH === "24" ? "00" : rawH;
  const mm = get("minute");
  const ss = get("second");
  const yy = Number(get("year") || 2026);
  const mo = Number(get("month") || 1);
  const dd = Number(get("day") || 1);
  const wd = get("weekday");
  const reiwa = yy - 2018;
  const tokyo = TOKYO_HM.format(now);
  const longDate = WIB_LONG.format(now);
  return (
    <span className="tb-clock" title={`${longDate} · WIB (UTC+7) · 令和${reiwa}年${mo}月${dd}日（${wd}） · Tokyo ${tokyo}`} aria-label={`Jam WIB ${hh}:${mm}`}>
      <span className="tb-clock-torii" aria-hidden>⛩</span>
      <span className="tb-clock-time"><b>{hh}</b><i className="tb-clock-colon" aria-hidden>:</i><b>{mm}</b><small className="tb-clock-sec">{ss}</small><small className="tb-clock-zone">WIB</small></span>
      <span className="tb-clock-wd" aria-hidden>{wd}</span>
    </span>
  );
}