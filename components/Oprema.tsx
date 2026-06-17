"use client";

/*
  Oprema — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Section, background: #FFFFFF (--surface), padding: 96px 0
  - Grid: 1 kol (mob) → 2 kol (lg ≥1024px), gap 32px
  - Kartice: bg #F0F2F5 (--bg), border 1px solid #D8DCE3, border-radius 16px
  - Slika placeholder: zamijeni <div> s Image widgetom kada stignu fotografije
  ──────────────────────────────────────────────────────────────
*/

import Link from "next/link";
// import Image from "next/image"; /* TODO: aktivirati kad stignu fotografije */

/* ── Tipovi ──────────────────────────────────────────────── */
type SpecRow = { label: string; value: string };

type OpremaItem = {
  chipLabel: string;
  chipBg: string;
  imageBg: string;
  imageLabel: string;
  naziv: string;
  opis: string;
  specs: SpecRow[];
};

/* ── Podaci o floti ──────────────────────────────────────── */
const FLOTA: OpremaItem[] = [
  {
    chipLabel: "do 100 t",
    chipBg: "var(--brand-orange)",
    imageBg: "rgba(43,109,178,.18)",   /* --brand-blue opacity 18% */
    imageLabel: "Autodizalica Liebherr LTM — placeholder",
    naziv: "Autodizalica — Liebherr LTM",
    opis: "Teleskopska autodizalica s punom opremom: košara za rad na visini, grajfer za rasuti teret. Svi tereti osigurani.",
    specs: [
      { label: "Nosivost",   value: "do 100 t" },
      { label: "Max. visina", value: "60 m"     },
      { label: "Doseg",      value: "do 52 m"  },
      { label: "Pogon",      value: "4×4×4"    },
    ],
  },
  {
    chipLabel: "do 26 t",
    chipBg: "var(--brand-blue)",
    imageBg: "rgba(38,51,68,.18)",     /* --brand-dark opacity 18% */
    imageLabel: "Kamion s kranom Palfinger — placeholder",
    naziv: "Kamion s kranom — Palfinger",
    opis: "Svestrani kamion s hidrauličnim kranom i labudicom za prijevoz i istovar teškog tereta na svim terenima.",
    specs: [
      { label: "Nosivost",    value: "do 26 t" },
      { label: "Kran doseg",  value: "do 19 m" },
      { label: "Posebno",     value: "labudica" },
      { label: "Pogon",       value: "6×4"     },
    ],
  },
];

/* ── Kartica opreme ──────────────────────────────────────── */
/*
  Breakdance: Card widget
  bg: #F0F2F5 (--bg), border: 1px solid #D8DCE3, border-radius: 16px
  overflow: hidden, display: flex, flex-direction: column
  box-shadow: 0 1px 2px rgba(26,37,48,.06) (--shadow-sm)
*/
function OpremaKartica({ item }: { item: OpremaItem }) {
  return (
    <article
      style={{
        backgroundColor: "var(--bg)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r-lg)",
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Slika / placeholder ───────────────────────────────
          Breakdance: Image widget, object-fit cover, height 240px
          Zamijeni <div> s <img> ili Image widgetom kada stignu fotografije:
            <img src="/oprema/liebherr.jpg" alt="Autodizalica Liebherr LTM"
                 style={{ width:"100%", height:"240px", objectFit:"cover" }} />
          Na sliku: overlay chip (position absolute, top 16px, left 16px)
      ─────────────────────────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 9",
          backgroundColor: item.imageBg,
          overflow: "hidden",
          flexShrink: 0,
          /* Suptilna tekstura za placeholder */
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,.06) 25%, transparent 25%)," +
            "linear-gradient(225deg, rgba(255,255,255,.06) 25%, transparent 25%)," +
            "linear-gradient(315deg, rgba(255,255,255,.06) 25%, transparent 25%)," +
            "linear-gradient(45deg, rgba(255,255,255,.06) 25%, transparent 25%)",
          backgroundSize: "20px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-label={item.imageLabel}
        role="img"
      >
        {/* TODO: zamijeniti s pravom fotografijom */}
        {/* <Image src={`/images/oprema/${item.imageLabel.toLowerCase().replace(/\s/g,'-')}.jpg`}
              fill alt={item.imageLabel} style={{ objectFit: "cover" }} /> */}
        {/* Placeholder tekst */}
        <span
          aria-hidden="true"
          style={{
            color: "rgba(38,51,68,.35)",
            fontSize: "0.75rem",
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          fotografija dolazi
        </span>

        {/* ── Chip s nosivosti ───────────────────────────────
            Breakdance: Badge widget, position absolute, top 16px, left 16px
            bg --brand-orange (ili --brand-blue), color #FFFFFF
            border-radius 999px (pill), padding 5px 14px
            font: Inter 700, 12px, letter-spacing 0.05em
        ─────────────────────────────────────────────────── */}
        <span
          style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            backgroundColor: item.chipBg,
            color: "#ffffff",
            fontFamily: "var(--font-body)",
            fontWeight: 700,
            fontSize: "0.75rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            padding: "5px 14px",
            borderRadius: "var(--r-pill)",
          }}
        >
          {item.chipLabel}
        </span>
      </div>

      {/* ── Sadržaj kartice ──────────────────────────────────
          Breakdance: Inner div, padding 28px 32px, flex column, gap 16px
      ─────────────────────────────────────────────────────── */}
      <div
        style={{
          padding: "28px var(--sp-6)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--sp-4)",
          flex: 1,
        }}
      >
        {/* Naziv
            Breakdance: Heading H3, Archivo 700, color #1A2530, size 1.375rem */}
        <h3
          className="text-h3"
          style={{ color: "var(--text-primary)", margin: 0 }}
        >
          {item.naziv}
        </h3>

        {/* Kratki opis
            Breakdance: Text, Inter 400, color #5A6878, size 0.9375rem, line-height 1.6 */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 400,
            fontSize: "0.9375rem",
            lineHeight: 1.6,
            color: "var(--text-secondary)",
            margin: 0,
          }}
        >
          {item.opis}
        </p>

        {/* ── Tablica specifikacija ─────────────────────────────
            Breakdance: Table widget ili manualnih row divova
            Svaki red: flex row, justify-between, padding 10px 0
            border-bottom: 1px solid #D8DCE3, zadnji red bez bordera
            Label: Inter 400, color #5A6878, size 0.875rem
            Vrijednost: Inter 600, color #1A2530, size 0.875rem
        ─────────────────────────────────────────────────── */}
        <dl
          aria-label={`Specifikacije: ${item.naziv}`}
          style={{
            margin: 0,
            padding: 0,
            borderTop: "1px solid var(--border)",
            paddingTop: "var(--sp-4)",
          }}
        >
          {item.specs.map(({ label, value }, i) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 0",
                borderBottom:
                  i < item.specs.length - 1
                    ? "1px solid var(--border)"
                    : "none",
              }}
            >
              <dt
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 400,
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                }}
              >
                {label}
              </dt>
              <dd
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  color: "var(--text-primary)",
                  margin: 0,
                }}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

/* ── Oprema sekcija ──────────────────────────────────────── */
export default function Oprema() {
  return (
    /*
      Breakdance: Section widget
      background: #FFFFFF (--surface), padding: 96px 0
    */
    <section
      aria-labelledby="oprema-naslov"
      style={{
        backgroundColor: "var(--surface)",
        paddingTop: "var(--sp-12)",
        paddingBottom: "var(--sp-12)",
      }}
    >
      <div className="container-site">

        {/* ── Zaglavlje sekcije ──────────────────────────────
            Breakdance: Text blok, text-align center, max-width 640px, centered
        ─────────────────────────────────────────────────── */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "640px",
            marginInline: "auto",
            marginBottom: "var(--sp-10)",
          }}
        >
          {/* Oznaka
              Breakdance: Text, Inter 600, color #2B6DB2, 12px, uppercase */}
          <p
            className="text-caption"
            style={{ color: "var(--brand-blue)", marginBottom: "var(--sp-3)" }}
          >
            Flota
          </p>

          {/* H2
              Breakdance: Heading H2, Archivo 700, color #1A2530 */}
          <h2
            id="oprema-naslov"
            className="text-h2"
            style={{ color: "var(--text-primary)", marginBottom: "var(--sp-4)" }}
          >
            Naša flota
          </h2>

          {/* Podnaslov
              Breakdance: Text, Inter 400, color #5A6878, 1.125rem */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "1.125rem",
              lineHeight: 1.6,
              color: "var(--text-secondary)",
              margin: 0,
            }}
          >
            Moderna oprema za svaki zahtjev — od 5 do 100 tona
          </p>
        </div>

        {/* ── Grid kartica ───────────────────────────────────
            Breakdance: Grid widget
            1 kol (mob) → 2 kol (lg ≥1024px), gap 32px
        ─────────────────────────────────────────────────── */}
        <ul
          className="oprema-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(1, 1fr)",
            gap: "32px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {FLOTA.map(item => (
            <li key={item.naziv}>
              <OpremaKartica item={item} />
            </li>
          ))}
        </ul>

        {/* ── CTA ispod grida ────────────────────────────────
            Breakdance: Row widget, text-align center, margin-top 64px
            Text + Button u istom redu (mob: column)
        ─────────────────────────────────────────────────── */}
        <div
          style={{
            marginTop: "var(--sp-10)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--sp-5)",
            textAlign: "center",
          }}
        >
          {/* Tekst iznad CTA */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "1.125rem",
                color: "var(--text-primary)",
                margin: "0 0 6px",
              }}
            >
              Trebate specifikacije?
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                fontSize: "0.9375rem",
                color: "var(--text-secondary)",
                margin: 0,
              }}
            >
              Javite nam se — šaljemo tehničke listove i nosivostne dijagrame.
            </p>
          </div>

          {/* Gumb
              Breakdance: Button, bg #F08B1C, hover #D4770F, color #FFFFFF
              padding 14px 32px, border-radius 10px, Archivo 700, 1rem */}
          <Link
            href="/kontakt"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 32px",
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

          {/* Linija do full oprema stranice */}
          <Link
            href="/oprema"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 500,
              fontSize: "0.875rem",
              color: "var(--brand-blue)",
              textDecoration: "none",
              transition: "color 200ms ease",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-blue-dark)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--brand-blue)")}
          >
            Pogledaj kompletnu specifikaciju opreme →
          </Link>
        </div>

      </div>

      {/* ── Responsive grid CSS ────────────────────────────────
          Breakdance: Grid responsive — 2 kol od lg (1024px)
      ─────────────────────────────────────────────────────── */}
      <style>{`
        @media (min-width: 1024px) {
          .oprema-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
