"use client";

/*
  useInView — Intersection Observer hook
  ──────────────────────────────────────────────────────────────
  Vraća [ref, inView]:
  - ref     → prikačiti na element koji pratimo
  - inView  → true kad element uđe u viewport (samo jednom)

  Koristi se s CSS klasama:
    className={`fade-in${inView ? " is-visible" : ""}`}
  ──────────────────────────────────────────────────────────────
*/

import { useEffect, useRef, useState } from "react";

export function useInView<T extends Element>(
  options?: IntersectionObserverInit
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); /* okida samo jednom */
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px", /* malo ranije — bolje UX */
        ...options,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []); /* eslint-disable-line react-hooks/exhaustive-deps */

  return [ref, inView];
}
