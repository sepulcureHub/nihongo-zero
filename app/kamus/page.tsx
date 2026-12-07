import { Suspense } from "react";
import KamusClient from "./KamusClient";
export default function Page() {
  return (
    <Suspense fallback={<div className="card" style={{ padding: 40, textAlign: "center" }}>読み込み中…</div>}>
      <KamusClient />
    </Suspense>
  );
}