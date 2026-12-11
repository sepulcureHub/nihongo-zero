import { Suspense } from "react";
import MinnaClient from "./MinnaClient";
export default function Page() {
  return (
    <Suspense fallback={<div className="card">Memuat peta Minna no Nihongo…</div>}>
      <MinnaClient />
    </Suspense>
  );
}