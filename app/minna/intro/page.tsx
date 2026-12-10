import { Suspense } from "react";
import IntroClient from "./IntroClient";
export default function MinnaIntroPage() { return <Suspense fallback={null}><IntroClient /></Suspense>; }