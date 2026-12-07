import type { Metadata, Viewport } from "next";
import { Shippori_Mincho_B1, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Shell, { SiteFooter } from "@/components/Shell";
import CommandPalette from "@/components/CommandPalette";
import KanaModal from "@/components/KanaModal";
import Toasts from "@/components/Toasts";

const shippori = Shippori_Mincho_B1({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-d",
  display: "swap",
});
const noto = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-b",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NIHONGO ZERO — Belajar Bahasa Jepang dari Nol",
  description: "Dari nol banget sampai siap kerja ke Jepang. Fase 1: kuasai 92 kana — hiragana, katakana, dakuten, yōon — lewat dengar, tulis, flashcard, dan kuis."
};
export const viewport: Viewport = { themeColor: "#f4efe4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={`${shippori.variable} ${noto.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("nihongo-zero-theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}`
          }}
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