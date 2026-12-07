import type { Metadata, Viewport } from "next";
import "./globals.css";
import Shell, { SiteFooter } from "@/components/Shell";
import CommandPalette from "@/components/CommandPalette";
import KanaModal from "@/components/KanaModal";
import Toasts from "@/components/Toasts";

export const metadata: Metadata = {
  title: "NIHONGO ZERO — Belajar Bahasa Jepang dari Nol",
  description: "Dari nol banget sampai siap kerja ke Jepang. Fase 1: 208 kana lewat dengar, tulis, flashcard, dan kuis. Fase 2: 9 partikel inti + 6 pola kalimat. Dilengkapi SRS Leitner, streak harian, dan achievement."
};
export const viewport: Viewport = { themeColor: "#f4efe4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("nihongo-zero-theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}`
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&family=Shippori+Mincho+B1:wght@700;800&display=swap"
        />
      </head>
      <body>
        <div className="bg-aurora" aria-hidden><i /><i /><i /></div>
        <div className="bg-grain" aria-hidden />
        <Shell />
        <main className="main"><div className="wrap">{children}</div></main>
        <SiteFooter />
        <CommandPalette />
        <KanaModal />
        <Toasts />
      </body>
    </html>
  );
}