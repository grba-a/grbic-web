"use client";

/*
  Stats — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Section, background: #2B6DB2 (--brand-blue), padding: 80px 0
  - Grid: 2 kol (mob) → 4 kol (lg ≥1024px), gap 0
  - Divider između kolona: 1px solid rgba(255,255,255,.2) (vertikalno)
  - CountUp: koristiti Counter widget u Breakdanceu (trigger: in-viewport)
  - Trust pojas: border-top rgba(255,255,255,.15), padding-top 32px
  ──────────────────────────────────────────────────────────────
*/

import { useEffect, useRef, useState } from "react";
import { CheckCircle, Clock, MapPin } from "lucide-react";

/* ── Stat podaci ─────────────────────────────────────────── */
/*
  numericValue: vrijednost za countUp (null = nije broj, prikaži staticText)
  staticText: prikazuje se kad je numericValue null (npr. "A+")
  suffix: dodaje se iza broja ("+" ili "t")
*/
const STATS: {
  numericValue: number | null;
  staticText?: string;
  suffix: string;
  label: string;
}[] = [
  { numericValue: 18,  suffix: "+", label: "Godina iskustva"     },
  { numericValue: 500, suffix: "+", label: "Uspješnih projekata" },
  { numericValue: 100, suffix: "t", label: "Maksimalna nosivost" },
  { numericValue: null, staticText: "A+", suffix: "", label: "Bonitet 2025." },
];

/* ── Trust stavke ────────────────────────────────────────── */
const TRUST_ITEMS = [
  { icon: CheckCircle, text: "Svi tereti osigurani" },
  { icon: Clock,       text: "Brz odziv na upit"    },
  { icon: MapPin,      text: "Dubrovnik i okolica"  },
];

/* ── CountUp hook ────────────────────────────────────────── */
function useCountUp(target: number, duration: number, active: boolean): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active || target === 0) return;

    let startTime: number | null = null;
    let raf: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed  = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3); /* cubic ease-out */
      setCount(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return count;
}

/* ── StatBlok komponenta ─────────────────────────────────── */
/*
  Breakdance: Stat blok unutar grida
  text-align: center, padding: 32px 24px
  Broj: Archivo 800, clamp(2.5rem,5vw,3.5rem), color #FFFFFF
  Label: Inter 500, 0.875rem, rgba(255,255,255,.75), uppercase, letter-spacing 0.08em
*/
function StatBlok({
  numericValue,
  staticText,
  suffix,
  label,
  active,
  isLast,
}: {
  numericValue: number | null;
  staticText?: string;
  suffix: string;
  label: string;
  active: boolean;
  isLast: boolean;
}) {
  const count = useCountUp(numericValue ?? 0, 1600, active);

  /* Prikaz: countUp broj ili statički string */
  const display =
    numericValue !== null
      ? `${count}${suffix}`
      : `${staticText ?? ""}${suffix}`;

  return (
    /*
      Breakdance: Column widget unutar Row grida
      position: relative (za vertikalni separator)
      padding: 32px 24px, text-align: center
    */
    <div
      style={{
        position: "relative",
        padding: "var(--sp-6) var(--sp-5)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {/* Vertikalni separator desno (ne na zadnjoj koloni)
          Breakdance: Divider widget, position absolute, right 0, height 60%
          border-right: 1px solid rgba(255,255,255,.2) */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="stat-divider"
          style={{
            position: "absolute",
            right: 0,
            top: "20%",
            height: "60%",
            width: "1px",
            backgroundColor: "rgba(255,255,255,.2)",
          }}
        />
      )}

      {/* Broj / vrijednost
          Breakdance: Counter widget (ili Text), Archivo 800
          font-size: clamp(2.5rem,5vw,3.5rem), color: #FFFFFF, line-height: 1 */}
      <span
        aria-label={`${numericValue ?? staticText}${suffix} — ${label}`}
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 800,
          fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
          lineHeight: 1,
          color: "#ffffff",
          letterSpacing: "-0.02em",
        }}
      >
        {display}
      </span>

      {/* Label
          Breakdance: Text widget, Inter 500, rgba(255,255,255,.75)
          font-size: 0.875rem, uppercase, letter-spacing: 0.08em */}
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 500,
          fontSize: "0.875rem",
          color: "rgba(255,255,255,.75)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          textAlign: "center",
          lineHeight: 1.4,
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* ── Stats sekcija ───────────────────────────────────────── */
export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive]   = useState(false);

  /* Pokreće countUp kad sekcija uđe u viewport */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    /*
      Breakdance: Section widget
      background: #2B6DB2 (--brand-blue), padding: 80px 0
    */
    <section
      ref={sectionRef}
      aria-label="Ključne brojke — GRBIĆ d.o.o."
      style={{
        backgroundColor: "var(--brand-blue)",
        paddingTop: "var(--sp-10)",
        paddingBottom: "var(--sp-10)",
      }}
    >
      <div className="container-site">

        {/* ── Grid stat blokova ────────────────────────────────
            Breakdance: Row widget, 4 kolone (desk) / 2 kolone (mob)
            gap: 0 (separatori su ručni divider elementi)
            border: 1px solid rgba(255,255,255,.2) oko cijelog grida
        ─────────────────────────────────────────────────── */}
        <div
          className="stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            border: "1px solid rgba(255,255,255,.2)",
            borderRadius: "var(--r-lg)",
            overflow: "hidden",
          }}
        >
          {STATS.map((stat, i) => (
            <StatBlok
              key={stat.label}
              numericValue={stat.numericValue}
              staticText={stat.staticText}
              suffix={stat.suffix}
              label={stat.label}
              active={active}
              isLast={i === STATS.length - 1}
            />
          ))}
        </div>

        {/* ── Trust pojas ──────────────────────────────────────
            Breakdance: Row widget, 3 kolone, border-top 1px solid rgba(255,255,255,.15)
            padding-top: 32px, margin-top: 48px
            Svaka stavka: flex row, gap 10px, align-center
            Ikona: Lucide 20px, color #FFFFFF
            Tekst: Inter 400, 0.9375rem, color #FFFFFF
        ─────────────────────────────────────────────────── */}
        <div
          style={{
            marginTop: "var(--sp-8)",
            paddingTop: "var(--sp-6)",
            borderTop: "1px solid rgba(255,255,255,.15)",
          }}
        >
          <ul
            className="trust-strip"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "var(--sp-5) var(--sp-10)",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {TRUST_ITEMS.map(({ icon: Icon, text }) => (
              <li
                key={text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {/* Ikona
                    Breakdance: Icon widget, 20px, color #FFFFFF */}
                <Icon
                  size={20}
                  strokeWidth={2}
                  color="#ffffff"
                  aria-hidden="true"
                  style={{ flexShrink: 0 }}
                />
                {/* Tekst
                    Breakdance: Text, Inter 400, 0.9375rem, color #FFFFFF */}
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "0.9375rem",
                    color: "#ffffff",
                  }}
                >
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* ── Responsive CSS ─────────────────────────────────────
          Breakdance: Grid responsive — 4 kol od lg (1024px)
          Na mobitelu: horizontalni separator umjesto vertikalnog između 1. i 2. reda
      ─────────────────────────────────────────────────────── */}
      <style>{`
        @media (min-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(4, 1fr);
          }
          /* Na mobu 2x2: separator između 1. i 3. kolone ne treba hide */
        }

        /* Na mobu: 2. i 4. kolona (desna) — sakrij divider (nema desnog susjeda u redu) */
        @media (max-width: 1023px) {
          .stats-grid > div:nth-child(2) .stat-divider,
          .stats-grid > div:nth-child(4) .stat-divider {
            display: none;
          }
          /* Horizontalni separator između redova na mobu */
          .stats-grid > div:nth-child(3),
          .stats-grid > div:nth-child(4) {
            border-top: 1px solid rgba(255,255,255,.2);
          }
        }
      `}</style>
    </section>
  );
}
