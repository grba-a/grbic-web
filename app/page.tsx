/*
  Naslovnica — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Hero: statički import (iznad folda, LCP element — ne lazy)
  Ostale komponente: dynamic import (lazy load ispod folda)
  FadeIn: scroll animacija za sekcije ispod Hero-a
  ──────────────────────────────────────────────────────────────
*/

import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import FadeIn from "@/components/FadeIn";

/* Lazy load — komponente ispod folda
   Header i Footer su u layout.tsx, ostaju statični */
const Usluge    = dynamic(() => import("@/components/Usluge"));
const Oprema    = dynamic(() => import("@/components/Oprema"));
const Stats     = dynamic(() => import("@/components/Stats"));
const Reference = dynamic(() => import("@/components/Reference"));
const ONama     = dynamic(() => import("@/components/ONama"));
const FAQ       = dynamic(() => import("@/components/FAQ"));
const Kontakt   = dynamic(() => import("@/components/Kontakt"));

export default function Home() {
  return (
    <main>
      {/* Hero — statički, iznad folda (LCP element) */}
      <Hero />

      {/* Sekcije ispod folda — lazy load + fade-in animacija */}
      <FadeIn><Usluge /></FadeIn>
      <FadeIn><Oprema /></FadeIn>
      <FadeIn><Stats /></FadeIn>
      <FadeIn><Reference /></FadeIn>
      <FadeIn><ONama /></FadeIn>
      <FadeIn><FAQ /></FadeIn>
      <FadeIn><Kontakt /></FadeIn>
    </main>
  );
}
