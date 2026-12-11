import RevealWatchdog from "@/components/RevealWatchdog";
export default function KamusLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RevealWatchdog />
      {children}
    </>
  );
}