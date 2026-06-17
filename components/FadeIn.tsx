"use client";

/*
  FadeIn — wrapper komponenta za scroll animacije
  ──────────────────────────────────────────────────────────────
  Koristi useInView hook + CSS klase iz globals.css
  Animacija: opacity 0→1, translateY 16px→0, 400ms ease-out
  delay: za staggered efekt (ako treba)
  ──────────────────────────────────────────────────────────────
*/

import { useInView } from "@/hooks/useInView";

export default function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`fade-in${inView ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
