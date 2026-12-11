import MinnaQuiz from "@/components/MinnaQuiz";
export default function LatihanLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <MinnaQuiz />
    </>
  );
}