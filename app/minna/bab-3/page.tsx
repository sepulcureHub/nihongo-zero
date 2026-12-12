import { Suspense } from "react";
import BabTigaClient from "./BabTigaClient";
export default function Page() {
  return (
    <Suspense fallback={<div className="card">Memuat Pelajaran 3…</div>}>
      <BabTigaClient />
    </Suspense>
  );
}