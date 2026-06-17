"use client";

/*
  Usluge — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Section, background: #F0F2F5 (--bg), padding: 96px 0
  - Grid: 1 kol (mob) → 2 kol (md 768px) → 3 kol (lg 1024px), gap 24px
  - Kartice: bg #FFFFFF, border 1px solid #D8DCE3, border-radius 16px
    hover: translateY -4px, box-shadow 0 4px 16px rgba(26,37,48,.08)
  ──────────────────────────────────────────────────────────────
*/

import Link from "next/link";
import {
  Truck,
  Ship,
  Package,
  Building2,
  ArrowUp,
  Shield,
  type LucideIcon,
} from "lucide-react";

/* ── Podaci o uslugama ───────────────────────────────────── */
const USLUGE: {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}[] = [
  {
    icon: Truck,
    title: "Najam autodizalice",
    description: "Nosivost do 100 t s iskusnim operaterom. Dolazak na lokaciju u roku 24 sata.",
    href: "/usluge/najam-autodizalice",
  },
  {
    icon: Ship,
    title: "Dizanje plovila",
    description: "Brodovi, jedrilice i jarboli — precizno dizanje i spuštanje s pažnjom prema skupoj imovini.",
    href: "/usluge/dizanje-plovila",
  },
  {
    icon: Package,
    title: "Prijevoz teškog tereta",
    description: "Labudica, tegljač i kamion s kranom za izvanredne i teške terete na svim rutama.",
    href: "/usluge/prijevoz-teskog-tereta",
  },
  {
    icon: Building2,
    title: "Montaža i demontaža",
    description: "Čelične i betonske hale, krovni elementi, stolarija i klima jedinice — od temelja do vrha.",
    href: "/usluge#montaza",
  },
  {
    icon: ArrowUp,
    title: "Specijalni zahvati",
    description: "Uski prilazi, podizanje na katove, kontejneri, strojevi i paletirana roba — rješavamo nestandardne situacije.",
    href: "/usluge#specijalni",
  },
  {
    icon: Shield,
    title: "Svi tereti osigurani",
    description: "Potpuno pokriće za svaki teret. Radimo sigurno, odgovorno i s jasnom dokumentacijom.",
    href: "/usluge#osiguranje",
  },
];

/* ── Kartica usluge ──────────────────────────────────────── */
/*
  Breakdance: Card widget
  bg: #FFFFFF, border: 1px solid #D8DCE3, border-radius: 16px
  padding: 32px, display: flex, flex-direction: column, gap: 20px
  hover: translateY -4px, box-shadow 0 4px 16px rgba(26,37,48,.08)
  transition: transform 250ms ease, box-shadow 250ms ease
*/
function UslugaKartica({
  icon: Icon,
  title,
  description,
  href,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <article
      className="usluga-kartica"
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r-lg)",
        padding: "var(--sp-6)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--sp-4)",
        transition: "transform 250ms ease, box-shadow 250ms ease",
        cursor: "default",
      }}
    >
      {/* ── Ikona ─────────────────────────────────────────────
          Breakdance: Icon widget, 28px, color #2B6DB2
          wrapper div: bg #EBF3FF, border-radius 10px, width 56px, height 56px
      ─────────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          width: "56px",
          height: "56px",
          backgroundColor: "var(--brand-blue-tint)",
          borderRadius: "var(--r-base)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon
          size={28}
          strokeWidth={1.75}
          color="var(--brand-blue)"
          aria-hidden="true"
        />
      </div>

      {/* ── Tekst ──────────────────────────────────────────── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
        {/* Naslov H4
            Breakdance: Heading H4, Archivo 600, color #1A2530, size 1.125rem */}
        <h3
          className="text-h4"
          style={{
            color: "var(--text-primary)",
            margin: 0,
          }}
        >
          {title}
        </h3>

        {/* Opis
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
          {description}
        </p>
      </div>

      {/* ── Link ───────────────────────────────────────────────
          Breakdance: Text/Button widget (ghost), color #2B6DB2
          hover: color #1E5091, text-decoration underline
          font Inter 500, size 0.875rem
      ─────────────────────────────────────────────────────── */}
      <Link
        href={href}
        aria-label={`Saznaj više o usluzi: ${title}`}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "4px",
          color: "var(--brand-blue)",
          fontFamily: "var(--font-body)",
          fontWeight: 500,
          fontSize: "0.875rem",
          textDecoration: "none",
          transition: "color 200ms ease",
          marginTop: "auto",
        }}
        onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-blue-dark)")}
        onMouseLeave={e => (e.currentTarget.style.color = "var(--brand-blue)")}
      >
        Saznaj više
        <span aria-hidden="true" style={{ transition: "transform 200ms ease" }}>→</span>
      </Link>
    </article>
  );
}

/* ── Usluge sekcija ──────────────────────────────────────── */
export default function Usluge() {
  return (
    /*
      Breakdance: Section widget
      background: #F0F2F5 (--bg), padding: 96px 0
    */
    <section
      aria-labelledby="usluge-naslov"
      style={{
        backgroundColor: "var(--bg)",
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
          {/* Oznaka sekcije
              Breakdance: Text, Inter 600, color #2B6DB2, 12px, uppercase, letter-spacing 0.06em */}
          <p
            className="text-caption"
            style={{
              color: "var(--brand-blue)",
              marginBottom: "var(--sp-3)",
            }}
          >
            Što radimo
          </p>

          {/* H2 naslov
              Breakdance: Heading H2, Archivo 700, color #1A2530
              size clamp(1.5rem,3vw,2.25rem) */}
          <h2
            id="usluge-naslov"
            className="text-h2"
            style={{
              color: "var(--text-primary)",
              marginBottom: "var(--sp-4)",
            }}
          >
            Naše usluge
          </h2>

          {/* Podnaslov
              Breakdance: Text, Inter 400, color #5A6878, size 1.125rem, line-height 1.6 */}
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
            Od gradilišta do marine — jedan partner za sve
          </p>
        </div>

        {/* ── Grid kartica ───────────────────────────────────
            Breakdance: Grid widget
            1 kol (mob) → 2 kol (md ≥768px) → 3 kol (lg ≥1024px), gap 24px
        ─────────────────────────────────────────────────── */}
        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(1, 1fr)",
            gap: "24px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="usluge-grid"
        >
          {USLUGE.map(usluga => (
            <li key={usluga.title}>
              <UslugaKartica {...usluga} />
            </li>
          ))}
        </ul>

        {/* ── CTA ispod grida ────────────────────────────────
            Breakdance: Button widget, centered, margin-top 48px
            bg #F08B1C, color #FFFFFF, padding 14px 32px, border-radius 10px
        ─────────────────────────────────────────────────── */}
        <div style={{ textAlign: "center", marginTop: "var(--sp-10)" }}>
          <Link
            href="/usluge"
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
            Sve usluge
            <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>

      {/* ── Responsive grid CSS ────────────────────────────────
          Breakdance: Grid responsive postavke — 2 kol od 768px, 3 kol od 1024px
      ─────────────────────────────────────────────────────── */}
      <style>{`
        @media (min-width: 768px) {
          .usluge-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .usluge-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        /* Hover samo na uređajima koji podržavaju hover (ne touch)
           Breakdance: Card hover — translateY -4px, shadow-md */
        @media (hover: hover) {
          .usluga-kartica:hover {
            transform: translateY(-4px);
            box-shadow: 0 4px 16px rgba(26,37,48,.08);
          }
        }
      `}</style>
    </section>
  );
}
