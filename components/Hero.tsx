"use client";

/*
  Hero — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Section, min-height 100vh, position: relative, overflow hidden
  - Background: #263344 (--brand-dark)
  - Hero slika: Background Image widget, overlay gradient rgba(38,51,68,.72)
  - CountUp: koristiti Counter widget u Breakdanceu (trigger: in-viewport)
  ──────────────────────────────────────────────────────────────
*/

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone, ShieldCheck, Anchor, Clock } from "lucide-react";

/* ── Konstante ───────────────────────────────────────────── */
const PHONE_NUMBER  = "+38598953005";
const WHATSAPP_URL  = "https://wa.me/38598953005";

const TRUST_CHIPS = [
  { label: "do 100 t",         icon: null },
  { label: "od 2007.",         icon: null },
  { label: "bonitet A+",       icon: null },
  { label: "tereti osigurani", icon: null },
  { label: "dolazak 24h",      icon: null },
];

const STATS = [
  { value: 18,   suffix: "+",  label: "Godina iskustva",       unit: "" },
  { value: 500,  suffix: "+",  label: "Uspješnih projekata",   unit: "" },
  { value: 100,  suffix: "",   label: "Maksimalna nosivost",   unit: "t" },
];

/* ── CountUp hook ────────────────────────────────────────── */
function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let startTime: number | null = null;
    let raf: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      /* ease-out cubic */
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return count;
}

/* ── StatCard komponenta ─────────────────────────────────── */
/*
  Breakdance: 3 kolone (1 mob, 3 desk), text-align center
  Broj: Archivo 800, color #F08B1C, font-size clamp(2.5rem,5vw,3.5rem)
  Label: Inter 500, color rgba(255,255,255,.7), font-size 0.9375rem, uppercase 0.06em
*/
function StatCard({
  value,
  suffix,
  unit,
  label,
  active,
}: {
  value: number;
  suffix: string;
  unit: string;
  label: string;
  active: boolean;
}) {
  const count = useCountUp(value, 1800, active);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "8px",
      }}
    >
      {/* Broj + sufiks + jedinica */}
      {/* Breakdance: Counter widget, color #F08B1C, Archivo 800, size clamp(2.5rem,5vw,3.5rem) */}
      <span
        aria-label={`${value}${suffix}${unit}`}
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 800,
          fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
          lineHeight: 1,
          color: "var(--brand-orange)",
          letterSpacing: "-0.02em",
        }}
      >
        {count}{suffix}{unit}
      </span>

      {/* Label */}
      {/* Breakdance: Text widget, Inter 500, rgba(255,255,255,.7), 0.9375rem, uppercase */}
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 500,
          fontSize: "0.875rem",
          color: "rgba(255,255,255,.65)",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          textAlign: "center",
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* ── Hero komponenta ─────────────────────────────────────── */
export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsActive, setStatsActive] = useState(false);

  /* Pokreće countUp kad stats uđu u viewport */
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    /*
      Breakdance: Section widget
      min-height: 100vh, position: relative, overflow: hidden
      background: #263344
      display: flex, flex-direction: column, justify-content: space-between
    */
    <section
      aria-label="Hero — Grbić d.o.o."
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: "var(--brand-dark)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >

      {/* ── HERO SLIKA + OVERLAY ──────────────────────────────
          Breakdance: Background Image, cover, center
          Overlay: rgba(38,51,68,.72) — dovoljno da tekst bude čitljiv
          Zamijeni bg-image klasu kad stignu slike:
            style={{ backgroundImage: "url('/hero-dizalica.jpg')" }}
      ─────────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="hero-bg-placeholder"
        style={{
          position: "absolute",
          inset: 0,
          /* Placeholder pattern — zamijeni s background-image kad stigne foto */
          background: `
            linear-gradient(
              135deg,
              rgba(26,37,48,.95) 0%,
              rgba(38,51,68,.80) 50%,
              rgba(30,80,145,.30) 100%
            )
          `,
          /* Suptilna mreža za placeholder dojam */
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Donji gradijent za čitljivost stats trake */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "40%",
          background: "linear-gradient(to top, rgba(26,37,48,.85) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── GLAVNI SADRŽAJ ───────────────────────────────────
          Breakdance: Inner section, max-width 1200px, centered, padding top 96–128px
      ─────────────────────────────────────────────────────── */}
      <div
        className="container-site"
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: "clamp(80px, 12vh, 128px)",
          paddingBottom: "clamp(48px, 8vh, 96px)",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Maks širina teksta za čitljivost */}
        <div style={{ maxWidth: "760px" }}>

          {/* ── TRUST CHIPOVI ──────────────────────────────────
              Breakdance: Chip/Badge widgeti, flex row, wrap, gap 8px
              border: 1px solid rgba(255,255,255,.2), border-radius 999px
              padding: 5px 14px, color #FFFFFF, font Inter 600, size 12px, uppercase
          ─────────────────────────────────────────────────── */}
          <div
            role="list"
            aria-label="Ključne prednosti"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "var(--sp-6)",
            }}
          >
            {TRUST_CHIPS.map(({ label }) => (
              <span
                key={label}
                role="listitem"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "5px 14px",
                  border: "1px solid rgba(255,255,255,.2)",
                  borderRadius: "var(--r-pill)",
                  color: "rgba(255,255,255,.9)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  backdropFilter: "blur(4px)",
                  backgroundColor: "rgba(255,255,255,.06)",
                }}
              >
                {label}
              </span>
            ))}
          </div>

          {/* ── DISPLAY NASLOV ─────────────────────────────────
              Breakdance: Heading H1, Archivo 800
              font-size: clamp(2.5rem,6vw,4.5rem), line-height 1.05
              color: #FFFFFF, letter-spacing -0.02em
          ─────────────────────────────────────────────────── */}
          <h1
            className="text-display"
            style={{
              color: "var(--text-on-dark)",
              marginBottom: "var(--sp-5)",
            }}
          >
            Podizanje teških tereta{" "}
            <span style={{ color: "var(--brand-orange)" }}>bez rizika</span>{" "}
            i kašnjenja
          </h1>

          {/* ── PODNASLOV ──────────────────────────────────────
              Breakdance: Text widget, Inter 400, color #93AECC (--text-muted)
              font-size 1.125rem (18px), line-height 1.6
          ─────────────────────────────────────────────────── */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "1.125rem",
              lineHeight: 1.6,
              color: "var(--text-muted)",
              marginBottom: "var(--sp-8)",
              maxWidth: "600px",
            }}
          >
            Najam autodizalice do 100 t · Dubrovnik i okolica
          </p>

          {/* ── CTA GUMBI ──────────────────────────────────────
              Breakdance: 2 × Button widget, flex col (mob) → flex row (sm+), gap 12px
          ─────────────────────────────────────────────────── */}
          <div
            className="hero-cta-row"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            {/* Pošalji upit — primary orange
                Breakdance: Button, bg #F08B1C, hover #D4770F, color #FFFFFF
                padding 14px 28px, border-radius 10px, Archivo 700, size 1rem */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pošaljite upit putem WhatsApp-a"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                backgroundColor: "var(--brand-orange)",
                borderRadius: "var(--r-base)",
                color: "#ffffff",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "1rem",
                textDecoration: "none",
                border: "2px solid transparent",
                transition: "background 200ms ease, transform 150ms ease",
                minHeight: "52px",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.backgroundColor = "var(--brand-orange-hover)";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.backgroundColor = "var(--brand-orange)";
                el.style.transform = "translateY(0)";
              }}
            >
              <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
              Pošalji upit
            </a>

            {/* Pozovi odmah — ghost bijeli
                Breakdance: Button, bg transparent, border 2px solid rgba(255,255,255,.4)
                hover border rgba(255,255,255,.8), color #FFFFFF
                padding 14px 28px, border-radius 10px, Archivo 700, size 1rem */}
            <a
              href={`tel:${PHONE_NUMBER}`}
              aria-label="Pozovite nas odmah"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                backgroundColor: "transparent",
                borderRadius: "var(--r-base)",
                color: "#ffffff",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "1rem",
                textDecoration: "none",
                border: "2px solid rgba(255,255,255,.35)",
                transition: "border-color 200ms ease, background 200ms ease, transform 150ms ease",
                minHeight: "52px",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "rgba(255,255,255,.75)";
                el.style.backgroundColor = "rgba(255,255,255,.07)";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "rgba(255,255,255,.35)";
                el.style.backgroundColor = "transparent";
                el.style.transform = "translateY(0)";
              }}
            >
              <Phone size={18} strokeWidth={2} aria-hidden="true" />
              Pozovi odmah
            </a>
          </div>

        </div>
      </div>

      {/* ── STATS TRAKA (countUp) ─────────────────────────────
          Breakdance: Row widget, 3 kolone, border-top 1px solid rgba(255,255,255,.1)
          background: rgba(26,37,48,.6), backdrop-filter blur(8px)
          padding: 40px 0, max-width 1200px centered
      ─────────────────────────────────────────────────── */}
      <div
        ref={statsRef}
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: "1px solid rgba(255,255,255,.1)",
          backgroundColor: "rgba(26,37,48,.55)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      >
        <div
          className="container-site"
          style={{
            paddingTop: "var(--sp-8)",
            paddingBottom: "var(--sp-8)",
          }}
        >
          {/* Grid: 2 kol mob → 3 kol desk
              Breakdance: Row 3 kolone, divider između, text-align center */}
          <div
            className="hero-stats-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "var(--sp-8) var(--sp-6)",
            }}
          >
            {STATS.map(({ value, suffix, unit, label }, i) => (
              <div key={label} style={{ position: "relative" }}>
                {/* Vertikalni separator između kolona (samo desktop) */}
                {i > 0 && (
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "15%",
                      height: "70%",
                      width: "1px",
                      backgroundColor: "rgba(255,255,255,.12)",
                    }}
                    className="hidden-on-mobile-separator"
                  />
                )}
                <StatCard
                  value={value}
                  suffix={suffix}
                  unit={unit}
                  label={label}
                  active={statsActive}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Responsive CSS ────────────────────────────────────── */}
      <style>{`
        /* Stats grid: 2 kol (mob) → 3 kol (lg)
           Breakdance: Row 3 kol od lg (1024px) */
        @media (min-width: 1024px) {
          .hero-stats-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        /* Separator između stat kolona — sakrij na mobitelu
           Breakdance: Divider vidljiv samo na lg */
        @media (max-width: 1023px) {
          .hidden-on-mobile-separator {
            display: none;
          }
        }

        /* CTA gumbi: column + full width na mobu → row na sm
           Breakdance: Button stack mob, row desk */
        @media (max-width: 479px) {
          .hero-cta-row {
            flex-direction: column;
          }
          .hero-cta-row > a {
            justify-content: center;
            width: 100%;
            box-sizing: border-box;
          }
        }
      `}</style>

    </section>
  );
}
