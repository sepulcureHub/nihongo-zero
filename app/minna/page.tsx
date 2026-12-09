import { Suspense } from "react";
import MinnaClient from "./MinnaClient";
export default function MinnaPage() { return <Suspense fallback={null}><MinnaClient /></Suspense>; }