"use client";

/*
  Footer — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Section, background: #1A2530 (--brand-dark-deeper), padding: 64px 0 32px
  - Grid: 2 kol (mob) → 4 kol (lg ≥1024px), gap 40px
  - Donji strip: flex row, space-between, wrap
  ──────────────────────────────────────────────────────────────
*/

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

/* ── Linkovi ─────────────────────────────────────────────── */
const USLUGE_LINKS = [
  { href: "/usluge/najam-autodizalice", label: "Najam autodizalice" },
  { href: "/usluge/dizanje-plovila",    label: "Dizanje plovila"    },
  { href: "/usluge/prijevoz-teskog-tereta", label: "Prijevoz teškog tereta" },
  { href: "/usluge#montaza",            label: "Montaža i demontaža" },
  { href: "/usluge#specijalni",         label: "Specijalni zahvati" },
];

const STRANICE_LINKS = [
  { href: "/",         label: "Početna"  },
  { href: "/o-nama",   label: "O nama"   },
  { href: "/oprema",   label: "Oprema"   },
  { href: "/reference", label: "Reference" },
  { href: "/kontakt",  label: "Kontakt"  },
];

/* ── Helper: footer link ─────────────────────────────────── */
/*
  Breakdance: Text/Link widget
  Inter 400, 0.9rem, color --text-muted, hover #FFFFFF
  transition: color 200ms ease
*/
function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 400,
          fontSize: "0.9rem",
          color: "var(--text-muted)",
          textDecoration: "none",
          transition: "color 200ms ease",
          lineHeight: 1.5,
        }}
        onMouseEnter={e => (e.currentTarget.style.color = "#ffffff")}
        onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
      >
        {label}
      </Link>
    </li>
  );
}

/* ── Footer kolona naslov ────────────────────────────────── */
/*
  Breakdance: Text, Inter 600, 0.75rem, --text-muted, uppercase, ls 0.08em
*/
function KolonaNaslov({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        fontSize: "0.75rem",
        color: "var(--text-muted)",
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        margin: "0 0 16px",
      }}
    >
      {children}
    </p>
  );
}

/* ── Footer sekcija ──────────────────────────────────────── */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    /*
      Breakdance: Section widget
      background: #1A2530 (--brand-dark-deeper), padding: 64px 0 32px
    */
    <footer
      aria-label="Footer — GRBIĆ d.o.o."
      style={{
        backgroundColor: "var(--brand-dark-deeper)",
        paddingTop: "64px",
        paddingBottom: "var(--sp-8)",
      }}
    >
      <div className="container-site">

        {/* ── Gornji grid ──────────────────────────────────────
            Breakdance: Grid widget
            2 kol (mob) → 4 kol (lg ≥1024px), gap 40px
        ─────────────────────────────────────────────────── */}
        <div className="footer-grid">

          {/* ── Kolona 1 — Brand ─────────────────────────────
              Breakdance: Column, grid-column span 2 (mob), span 1 (lg)
          ─────────────────────────────────────────────────── */}
          <div
            className="footer-brand-col"
            style={{ display: "flex", flexDirection: "column", gap: "var(--sp-4)" }}
          >
            {/* Logo placeholder
                Breakdance: Image widget, height 40px
                Zamijeni s: <img src="/logo.png" alt="Grbić d.o.o." style={{ height:"40px" }} /> */}
            <div
              aria-label="Grbić d.o.o. logo — placeholder"
              style={{
                width: "120px",
                height: "40px",
                backgroundColor: "var(--brand-dark)",
                border: "1px solid rgba(255,255,255,.1)",
                borderRadius: "var(--r-base)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  color: "var(--text-muted)",
                  fontSize: "10px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                logo.png
              </span>
            </div>

            {/* Naziv tvrtke
                Breakdance: Heading, Archivo 700, #FFFFFF, 1.125rem */}
            <p
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "1.125rem",
                color: "#ffffff",
                margin: 0,
                letterSpacing: "-0.01em",
              }}
            >
              GRBIĆ d.o.o.
            </p>

            {/* Opis
                Breakdance: Text, Inter 400, --text-muted, 0.875rem, line-height 1.6 */}
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                fontSize: "0.875rem",
                lineHeight: 1.6,
                color: "var(--text-muted)",
                margin: 0,
                maxWidth: "220px",
              }}
            >
              Najam autodizalice i prijevoz teškog tereta.
              Dubrovnik i okolica od 2007. godine.
            </p>

            {/* Social row
                Breakdance: Row, gap 12px, align-center */}
            <div style={{ display: "flex", gap: "12px", marginTop: "var(--sp-2)" }}>
              <a
                href="tel:+38598953005"
                aria-label="Telefon: +385 98 953 0050"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "36px",
                  height: "36px",
                  borderRadius: "var(--r-sm)",
                  backgroundColor: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.1)",
                  color: "var(--text-muted)",
                  transition: "color 200ms ease, background 200ms ease",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.color = "#ffffff";
                  el.style.backgroundColor = "rgba(255,255,255,.12)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.color = "var(--text-muted)";
                  el.style.backgroundColor = "rgba(255,255,255,.06)";
                }}
              >
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href="mailto:grbicdizalica@gmail.com"
                aria-label="E-mail: grbicdizalica@gmail.com"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "36px",
                  height: "36px",
                  borderRadius: "var(--r-sm)",
                  backgroundColor: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.1)",
                  color: "var(--text-muted)",
                  transition: "color 200ms ease, background 200ms ease",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.color = "#ffffff";
                  el.style.backgroundColor = "rgba(255,255,255,.12)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.color = "var(--text-muted)";
                  el.style.backgroundColor = "rgba(255,255,255,.06)";
                }}
              >
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ── Kolona 2 — Usluge ────────────────────────────── */}
          <nav aria-label="Usluge">
            <KolonaNaslov>Usluge</KolonaNaslov>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {USLUGE_LINKS.map(l => (
                <FooterLink key={l.href} {...l} />
              ))}
            </ul>
          </nav>

          {/* ── Kolona 3 — Stranice ──────────────────────────── */}
          <nav aria-label="Stranice">
            <KolonaNaslov>Stranice</KolonaNaslov>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {STRANICE_LINKS.map(l => (
                <FooterLink key={l.href} {...l} />
              ))}
            </ul>
          </nav>

          {/* ── Kolona 4 — Kontakt ───────────────────────────── */}
          <div>
            <KolonaNaslov>Kontakt</KolonaNaslov>

            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {/* Adresa */}
              <li style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <MapPin
                  size={15}
                  strokeWidth={1.75}
                  color="var(--text-muted)"
                  aria-hidden="true"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "0.875rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.5,
                  }}
                >
                  Međine 28, 20207 Mlini
                </span>
              </li>

              {/* Telefon */}
              <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Phone
                  size={15}
                  strokeWidth={1.75}
                  color="var(--text-muted)"
                  aria-hidden="true"
                  style={{ flexShrink: 0 }}
                />
                <a
                  href="tel:+38598953005"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "0.875rem",
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    transition: "color 200ms ease",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#ffffff")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  +385 98 953 0050
                </a>
              </li>

              {/* Email */}
              <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Mail
                  size={15}
                  strokeWidth={1.75}
                  color="var(--text-muted)"
                  aria-hidden="true"
                  style={{ flexShrink: 0 }}
                />
                <a
                  href="mailto:grbicdizalica@gmail.com"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "0.875rem",
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    transition: "color 200ms ease",
                    wordBreak: "break-word",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#ffffff")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  grbicdizalica@gmail.com
                </a>
              </li>
            </ul>

            {/* Bonitet chip
                Breakdance: Badge, bg rgba(31,169,113,.15), color --success (#1FA971)
                border: 1px solid rgba(31,169,113,.25), pill, 0.75rem, Inter 600 */}
            <div style={{ marginTop: "var(--sp-5)" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "5px 14px",
                  backgroundColor: "rgba(31,169,113,.15)",
                  border: "1px solid rgba(31,169,113,.25)",
                  borderRadius: "var(--r-pill)",
                  color: "var(--success)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  letterSpacing: "0.03em",
                }}
              >
                ✓ Bonitet A+ 2025.
              </span>
            </div>
          </div>

        </div>

        {/* ── Divider ──────────────────────────────────────────
            Breakdance: Divider widget, border-top rgba(255,255,255,.08), margin 32px 0
        ─────────────────────────────────────────────────── */}
        <div
          aria-hidden="true"
          style={{
            borderTop: "1px solid rgba(255,255,255,.08)",
            margin: "var(--sp-6) 0",
          }}
        />

        {/* ── Donji strip ──────────────────────────────────────
            Breakdance: Row widget, justify-between, flex-wrap, gap 8px
            Inter 400, 0.8rem, --text-muted
        ─────────────────────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "0.875rem",
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            © {year} Grbić d.o.o. · OIB: 80625347300
          </p>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "0.875rem",
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            Izrada web stranice —{" "}
            <a
              href="/"
              style={{
                color: "var(--text-muted)",
                textDecoration: "none",
                transition: "color 200ms ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#ffffff")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              dubrovnikdizalica.com
            </a>
          </p>
        </div>

        {/* Spacer za sticky mobilnu traku (56px visina) */}
        <div className="mobile-footer-spacer" aria-hidden="true" />

      </div>

      {/* ── Responsive CSS ──────────────────────────────────────
          Breakdance: Grid responsive — 4 kol od lg (1024px)
          Brand kolona: span 2 na mobu (puna širina u 2-kol gridu)
      ─────────────────────────────────────────────────────── */}
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
          margin-bottom: var(--sp-6);
        }
        .footer-brand-col {
          grid-column: span 2;
        }
        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(4, 1fr);
          }
          .footer-brand-col {
            grid-column: span 1;
          }
        }
        /* Spacer samo na mobitelu (kompenzira sticky traku) */
        .mobile-footer-spacer {
          display: block;
          height: 56px;
        }
        @media (min-width: 1024px) {
          .mobile-footer-spacer {
            display: none;
          }
        }
      `}</style>
    </footer>
  );
}
