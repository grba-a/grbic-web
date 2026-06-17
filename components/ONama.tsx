"use client";

/*
  O nama — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Section, background: #FFFFFF (--surface), padding: 96px 0
  - Layout: 2 kolone (lg ≥1024px), gap 64px, align-items center
  - Mob: 1 kolona, desna kolona ispod lijeve
  ──────────────────────────────────────────────────────────────
*/

import Link from "next/link";
import { Award, Users, MapPin, ImageIcon } from "lucide-react";

/* ── Istaknute stavke ────────────────────────────────────── */
const STAVKE = [
  {
    icon: Award,
    tekst: "Bonitet A+ (2025.) — potvrda izvrsnosti",
  },
  {
    icon: Users,
    tekst: "Tim iskusnih certificiranih operatera",
  },
  {
    icon: MapPin,
    tekst: "Lokalno znanje — Dubrovnik, otoci, marine",
  },
];

/* ── Mini stat grid (desna kolona) ──────────────────────── */
const MINI_STATS = [
  { value: "18+",  label: "Godina"    },
  { value: "100t", label: "Nosivost"  },
  { value: "500+", label: "Projekata" },
  { value: "A+",   label: "Bonitet"   },
];

/* ── O nama sekcija ──────────────────────────────────────── */
export default function ONama() {
  return (
    /*
      Breakdance: Section widget
      background: #FFFFFF (--surface), padding: 96px 0
    */
    <section
      aria-labelledby="onama-naslov"
      style={{
        backgroundColor: "var(--surface)",
        paddingTop: "var(--sp-12)",
        paddingBottom: "var(--sp-12)",
      }}
    >
      <div className="container-site">

        {/*
          Breakdance: Row widget, 2 kolone (lg), gap 64px, align-items center
          Mob: 1 kolona (stacked), desna kolona order 2 → order 1 na lg
        */}
        <div className="onama-grid">

          {/* ══════════════════════════════════════════════════
              LIJEVA KOLONA — tekst
              ════════════════════════════════════════════════ */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--sp-5)",
            }}
          >
            {/* ── Chip iznad naslova ─────────────────────────
                Breakdance: Badge widget
                bg: #EBF3FF (--brand-blue-tint), color: #2B6DB2 (--brand-blue)
                border-radius: 999px, padding: 5px 14px
                Inter 600, 12px, uppercase, letter-spacing 0.06em
            ─────────────────────────────────────────────────── */}
            <span
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                padding: "5px 14px",
                backgroundColor: "var(--brand-blue-tint)",
                color: "var(--brand-blue)",
                borderRadius: "var(--r-pill)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              O nama
            </span>

            {/* ── Naslov H2 ──────────────────────────────────
                Breakdance: Heading H2, Archivo 700, color #1A2530
                font-size clamp(1.5rem,3vw,2.25rem)
            ─────────────────────────────────────────────────── */}
            <h2
              id="onama-naslov"
              className="text-h2"
              style={{
                color: "var(--text-primary)",
                margin: 0,
              }}
            >
              18 godina dizanja teških tereta u Dubrovniku
            </h2>

            {/* ── Paragrafi ──────────────────────────────────
                Breakdance: Text widget, Inter 400, color #5A6878
                font-size 1rem, line-height 1.7
            ─────────────────────────────────────────────────── */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--sp-4)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 400,
                  fontSize: "1rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                  margin: 0,
                }}
              >
                Grbić d.o.o. osnovan je 2007. godine s jednom misijom —
                pružiti najpouzdanije usluge dizanja i prijevoza teškog
                tereta u dubrovačkoj regiji. Danas, s flotom modernih
                dizalica nosivosti do 100 tona i iskusnim timom operatera,
                svaki projekt realiziramo sigurno i na vrijeme.
              </p>

              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 400,
                  fontSize: "1rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                  margin: 0,
                }}
              >
                Radimo s građevinskim firmama, vlasnicima plovila,
                hotelima i privatnim investitorima. Svi tereti su osigurani,
                a bonitet A+ potvrđuje našu financijsku stabilnost i
                pouzdanost kroz godine.
              </p>
            </div>

            {/* ── Istaknute stavke ───────────────────────────
                Breakdance: List widget, flex column, gap 16px
                Svaka stavka: flex row, gap 14px, border-left 3px solid #F08B1C
                padding-left: 16px, align-items flex-start
            ─────────────────────────────────────────────────── */}
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "var(--sp-4)",
              }}
            >
              {STAVKE.map(({ icon: Icon, tekst }) => (
                <li
                  key={tekst}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    borderLeft: "3px solid var(--brand-orange)",
                    paddingLeft: "16px",
                  }}
                >
                  {/* Ikona
                      Breakdance: Icon, Lucide 20px, color #2B6DB2, flex-shrink 0 */}
                  <Icon
                    size={20}
                    strokeWidth={2}
                    color="var(--brand-blue)"
                    aria-hidden="true"
                    style={{ flexShrink: 0, marginTop: "2px" }}
                  />

                  {/* Tekst
                      Breakdance: Text, Inter 500, color #1A2530, 0.9375rem */}
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 500,
                      fontSize: "0.9375rem",
                      color: "var(--text-primary)",
                      lineHeight: 1.5,
                    }}
                  >
                    {tekst}
                  </span>
                </li>
              ))}
            </ul>

            {/* ── Gumb ───────────────────────────────────────
                Breakdance: Button, bg #F08B1C, hover #D4770F, color #FFFFFF
                padding 14px 28px, border-radius 10px, Archivo 700, 1rem
                margin-top: 32px (var(--sp-6))
            ─────────────────────────────────────────────────── */}
            <div style={{ marginTop: "var(--sp-2)" }}>
              <Link
                href="/kontakt"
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
                Kontaktirajte nas
              </Link>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              DESNA KOLONA — placeholder vizual + stat grid
              ════════════════════════════════════════════════ */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--sp-5)",
            }}
          >
            {/* ── Placeholder vizual / slika ─────────────────
                Breakdance: Image widget, object-fit cover, border-radius 16px
                Zamijeni <div> s:
                  <img src="/o-nama/tim-dizalica.jpg" alt="GRBIĆ d.o.o. tim"
                       style={{ width:"100%", minHeight:"400px", objectFit:"cover",
                                borderRadius:"var(--r-lg)" }} />
            ─────────────────────────────────────────────────── */}
            <div
              role="img"
              aria-label="Fotografija tima i opreme — dolazi"
              style={{
                width: "100%",
                minHeight: "400px",
                backgroundColor: "rgba(38,51,68,.08)",
                borderRadius: "var(--r-lg)",
                border: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "var(--sp-3)",
                /* Suptilna tekstura */
                backgroundImage:
                  "radial-gradient(circle at 30% 70%, rgba(43,109,178,.06) 0%, transparent 60%)," +
                  "radial-gradient(circle at 70% 30%, rgba(240,139,28,.05) 0%, transparent 60%)",
              }}
            >
              {/* Placeholder ikona */}
              <ImageIcon
                size={48}
                strokeWidth={1.25}
                aria-hidden="true"
                style={{ color: "rgba(43,109,178,.35)" }}
              />
              <span
                aria-hidden="true"
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  color: "rgba(38,51,68,.3)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                fotografija dolazi
              </span>
            </div>

            {/* ── Mini stat grid (2×2) ──────────────────────
                Breakdance: Grid widget 2×2, bg #263344 (--brand-dark)
                border-radius 16px, padding 24px, gap 2px (border-between)
                Broj: Archivo 800, bijeli, 1.75rem
                Label: Inter 500, rgba(255,255,255,.6), 0.75rem, uppercase
            ─────────────────────────────────────────────────── */}
            <div
              style={{
                backgroundColor: "var(--brand-dark)",
                borderRadius: "var(--r-lg)",
                overflow: "hidden",
              }}
            >
              <dl
                aria-label="Ključne brojke"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  margin: 0,
                  padding: 0,
                }}
              >
                {MINI_STATS.map(({ value, label }, i) => {
                  /* Borderi između ćelija */
                  const borderRight  = i % 2 === 0; /* lijeva kolona */
                  const borderBottom = i < 2;        /* gornji red */

                  return (
                    <div
                      key={label}
                      style={{
                        padding: "var(--sp-6) var(--sp-5)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "6px",
                        borderRight:  borderRight  ? "1px solid rgba(255,255,255,.1)" : "none",
                        borderBottom: borderBottom ? "1px solid rgba(255,255,255,.1)" : "none",
                      }}
                    >
                      {/* Broj
                          Breakdance: Text/Counter, Archivo 800, #FFFFFF, 1.75rem */}
                      <dt
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontWeight: 800,
                          fontSize: "1.75rem",
                          lineHeight: 1,
                          color: "#ffffff",
                          letterSpacing: "-0.02em",
                          order: 1,
                        }}
                      >
                        {value}
                      </dt>

                      {/* Label
                          Breakdance: Text, Inter 500, rgba(255,255,255,.6)
                          0.75rem, uppercase, letter-spacing 0.06em */}
                      <dd
                        style={{
                          fontFamily: "var(--font-body)",
                          fontWeight: 500,
                          fontSize: "0.75rem",
                          color: "rgba(255,255,255,.55)",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          margin: 0,
                          order: 2,
                        }}
                      >
                        {label}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

        </div>
      </div>

      {/* ── Responsive CSS ─────────────────────────────────────
          Breakdance: Row responsive — 2 kolone od lg (1024px), gap 64px
      ─────────────────────────────────────────────────────── */}
      <style>{`
        .onama-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--sp-10);
        }
        @media (min-width: 1024px) {
          .onama-grid {
            grid-template-columns: 1fr 1fr;
            gap: 64px;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}
