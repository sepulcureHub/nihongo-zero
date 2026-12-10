import { Suspense } from "react";
import BabSatuClient from "./BabSatuClient";
export default function MinnaBabSatuPage() { return <Suspense fallback={null}><BabSatuClient /></Suspense>; }