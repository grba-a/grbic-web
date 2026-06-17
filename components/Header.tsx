"use client";

/*
  Header — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Sticky header, z-index 50
  - Background: #263344 (--brand-dark), uvijek tamno
  - Na scroll > 50px: dodaje box-shadow 0 4px 16px rgba(26,37,48,.18)
  - Desktop: flex row, justify-between, align-center, padding 0 32px, height 72px
  - Mobitel: hamburger ikona desno, drawer menu (full-width, slide-in)
  ──────────────────────────────────────────────────────────────
*/

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/usluge",   label: "Usluge"   },
  { href: "/oprema",   label: "Oprema"   },
  { href: "/reference", label: "Reference" },
  { href: "/o-nama",   label: "O nama"   },
  { href: "/kontakt",  label: "Kontakt"  },
];

const PHONE_NUMBER  = "+38598953005";   /* tel: link — bez razmaka */
const PHONE_DISPLAY = "+385 98 953 0050";
const WHATSAPP_URL  = "https://wa.me/38598953005";

export default function Header() {
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);

  /* Scroll detekcija ─────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Zaključaj scroll dok je drawer otvoren ──────────────── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/*
        Breakdance: Sticky Header widget
        background: #263344
        z-index: 50
        transition: box-shadow 300ms ease
      */}
      <header
        className="fixed inset-x-0 top-0 z-50 transition-shadow duration-300"
        style={{
          backgroundColor: "var(--brand-dark)",
          boxShadow: scrolled
            ? "0 4px 16px rgba(26,37,48,.28)"
            : "none",
        }}
      >
        {/* Breakdance: Inner container — max-width 1200px, padding 0 32px, height 72px */}
        <div
          className="container-site flex items-center justify-between"
          style={{ height: "72px" }}
        >

          {/* ── LOGO ─────────────────────────────────────────
              Breakdance: Image widget (height 40px) + Text widget Archivo 700
              Placeholder: div 40×120px bg #1A2530, border 1px solid rgba(255,255,255,.15)
          ────────────────────────────────────────────────── */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group"
            aria-label="GRBIĆ d.o.o. — Početna"
            onClick={() => setMobileOpen(false)}
          >
            {/* Logo placeholder — zamijeni s <img> kad stignu materijali */}
            {/* Breakdance: Image widget, src="/logo.png", height 40px */}
            <div
              aria-hidden="true"
              style={{
                width: "120px",
                height: "40px",
                backgroundColor: "var(--brand-dark-deeper)",
                border: "1px solid rgba(255,255,255,.15)",
                borderRadius: "var(--r-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span style={{ color: "var(--text-muted)", fontSize: "10px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                logo.png
              </span>
            </div>

            {/* Naziv tvrtke */}
            {/* Breakdance: Text widget, font Archivo 700, color #FFFFFF, size 18px */}
            <span
              className="hidden sm:block"
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "1.125rem",
                color: "var(--text-on-dark)",
                letterSpacing: "-0.01em",
                lineHeight: 1,
              }}
            >
              GRBIĆ <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>d.o.o.</span>
            </span>
          </Link>

          {/* ── DESKTOP NAVIGACIJA ───────────────────────────
              Breakdance: Nav menu widget, horizontal, gap 32px
              Linkovi: color #FFFFFF, hover color #F08B1C, font Inter 500, size 15px
              Transition: color 200ms ease
          ────────────────────────────────────────────────── */}
          <nav
            className="hidden lg:flex items-center"
            style={{ gap: "var(--sp-6)" }}
            aria-label="Glavna navigacija"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="nav-link"
                style={{
                  color: "var(--text-on-dark)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  textDecoration: "none",
                  transition: "color 200ms ease",
                  position: "relative",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-orange)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--text-on-dark)")}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* ── DESKTOP CTA GUMBI ────────────────────────────
              Breakdance: Button widget × 2, flex row, gap 12px
          ────────────────────────────────────────────────── */}
          <div className="hidden lg:flex items-center" style={{ gap: "var(--sp-3)" }}>

            {/* Poziv — ghost gumb
                Breakdance: border 1px solid rgba(255,255,255,.35), color #FFFFFF,
                bg transparent, hover bg rgba(255,255,255,.08)
                padding 10px 20px, border-radius 10px, font Inter 500, size 14px */}
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="btn-ghost-dark"
              aria-label={`Pozovite nas: ${PHONE_DISPLAY}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 18px",
                border: "1px solid rgba(255,255,255,.3)",
                borderRadius: "var(--r-base)",
                color: "var(--text-on-dark)",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.875rem",
                textDecoration: "none",
                transition: "background 200ms ease, border-color 200ms ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "rgba(255,255,255,.08)";
                el.style.borderColor = "rgba(255,255,255,.6)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "transparent";
                el.style.borderColor = "rgba(255,255,255,.3)";
              }}
            >
              <Phone size={15} strokeWidth={2} aria-hidden="true" />
              Poziv
            </a>

            {/* WhatsApp — primary/orange gumb
                Breakdance: bg #F08B1C, hover bg #D4770F, color #FFFFFF,
                padding 10px 20px, border-radius 10px, font Inter 600, size 14px */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kontaktirajte nas putem WhatsApp-a"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 18px",
                backgroundColor: "var(--brand-orange)",
                borderRadius: "var(--r-base)",
                color: "var(--text-on-dark)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.875rem",
                textDecoration: "none",
                transition: "background 200ms ease",
                whiteSpace: "nowrap",
                border: "1px solid transparent",
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--brand-orange-hover)")}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--brand-orange)")}
            >
              <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
              WhatsApp
            </a>
          </div>

          {/* ── HAMBURGER (mobitel) ──────────────────────────
              Breakdance: Icon Button, color #FFFFFF, size 44×44px tap target
          ────────────────────────────────────────────────── */}
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-label={mobileOpen ? "Zatvori meni" : "Otvori meni"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "44px",
              height: "44px",
              color: "var(--text-on-dark)",
              background: "transparent",
              border: "none",
              borderRadius: "var(--r-base)",
              cursor: "pointer",
              transition: "background 200ms ease",
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,.08)")}
            onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = "transparent")}
          >
            {mobileOpen
              ? <X size={22} strokeWidth={2} aria-hidden="true" />
              : <Menu size={22} strokeWidth={2} aria-hidden="true" />
            }
          </button>

        </div>
      </header>

      {/* ── MOBILNI DRAWER ─────────────────────────────────────
          Breakdance: Popup / Overlay widget
          Background: #263344, full-width, slide-in from top (translateY)
          z-index: 49 (ispod headera)
          padding: 24px 24px 32px
      ─────────────────────────────────────────────────────── */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-label="Mobilni meni"
        aria-modal="true"
        style={{
          position: "fixed",
          inset: 0,
          top: "72px", /* visina headera */
          zIndex: 49,
          backgroundColor: "var(--brand-dark)",
          overflowY: "auto",
          /* Slide in/out animacija — Breakdance: transform translateY(-100%) → translateY(0) */
          transform: mobileOpen ? "translateY(0)" : "translateY(-100%)",
          opacity: mobileOpen ? 1 : 0,
          transition: "transform 300ms ease, opacity 250ms ease",
          pointerEvents: mobileOpen ? "auto" : "none",
        }}
      >
        {/* Breakdance: unutar popupa — flex column, gap 4px, padding 24px */}
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "var(--sp-5)",
            borderBottom: "1px solid var(--border-dark)",
          }}
          aria-label="Mobilna navigacija"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              style={{
                padding: "14px 8px",
                color: "var(--text-on-dark)",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "1.0625rem",
                textDecoration: "none",
                borderBottom: "1px solid var(--border-dark)",
                transition: "color 200ms ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-orange)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-on-dark)")}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Mobilni CTA gumbi
            Breakdance: 2 × Button widget, stacked, full-width, padding 24px */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--sp-3)",
            padding: "var(--sp-5)",
          }}
        >
          <a
            href={`tel:${PHONE_NUMBER}`}
            onClick={() => setMobileOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "14px 24px",
              border: "1px solid rgba(255,255,255,.3)",
              borderRadius: "var(--r-base)",
              color: "var(--text-on-dark)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "1rem",
              textDecoration: "none",
              minHeight: "48px",
            }}
          >
            <Phone size={18} strokeWidth={2} aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "14px 24px",
              backgroundColor: "var(--brand-orange)",
              borderRadius: "var(--r-base)",
              color: "var(--text-on-dark)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "1rem",
              textDecoration: "none",
              minHeight: "48px",
              border: "1px solid transparent",
            }}
          >
            <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
            Pišite na WhatsApp
          </a>
        </div>
      </div>

      {/* Overlay pozadina iza drawera (tap za zatvaranje)
          Breakdance: Overlay div, bg rgba(0,0,0,.5), z-index 48 */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            top: "72px",
            zIndex: 48,
            backgroundColor: "rgba(0,0,0,.5)",
          }}
        />
      )}

      {/* ── HEADER SPACER ──────────────────────────────────────
          Rezervira prostor koji sticky header zauzima
          Breakdance: Section top-padding 72px
      ─────────────────────────────────────────────────────── */}
      <div style={{ height: "72px" }} aria-hidden="true" />
    </>
  );
}
