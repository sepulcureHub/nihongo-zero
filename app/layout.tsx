import type { Metadata, Viewport } from "next";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import AppFrame from "@/components/AppFrame";
import Toasts from "@/components/Toasts";
import RevealWatchdog from "@/components/RevealWatchdog";
export const metadata: Metadata = {
  title: "NIHONGO ZERO — Belajar Bahasa Jepang dari Nol",
  description: "Belajar bahasa Jepang dari nol sampai siap kerja di Jepang. Mulai dari 208 kana, lanjut ke partikel dan kalimat percakapan. Ada jadwal tinjauan biar nggak lupa, plus catatan progres yang jujur."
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
        <AuthProvider>
          <AppFrame>{children}</AppFrame>
        </AuthProvider>
        <Toasts />
        <RevealWatchdog />
      </body>
    </html>
  );
}