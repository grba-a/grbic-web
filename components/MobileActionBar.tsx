"use client";

/*
  MobileActionBar — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Fixed Bar widget, position: fixed, bottom: 0, z-index: 50
  - Vidljivo SAMO na mobitelu (display: none od lg ≥1024px)
  - 2 polovice: Pozovi (--brand-blue) + WhatsApp (--whatsapp)
  - Visina: 56px, tap-targeti pune visine (min-height 56px)
  ──────────────────────────────────────────────────────────────
*/

import { Phone, MessageCircle } from "lucide-react";

const PHONE_NUMBER  = "tel:+38598953005";
const WHATSAPP_URL  = "https://wa.me/38598953005";

export default function MobileActionBar() {
  return (
    <>
      {/*
        Breakdance: Fixed Bar widget
        position: fixed, bottom: 0, left: 0, right: 0
        z-index: 50, display: none od lg (1024px)
        height: 56px
      */}
      <div
        className="mobile-action-bar"
        role="navigation"
        aria-label="Brze akcije"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: "56px",
          display: "flex",
          /* Sakriveno na desktopu — CSS klasa to kontrolira */
        }}
      >
        {/* ── Pozovi — lijevo (50%) ─────────────────────────────
            Breakdance: Button widget (lijeva polovina)
            bg: #2B6DB2 (--brand-blue), color: #FFFFFF
            display: flex, align-center, justify-center, gap: 8px
            font: Archivo 600, 0.9375rem
            min-height: 56px (tap target)
        ─────────────────────────────────────────────────────── */}
        <a
          href={PHONE_NUMBER}
          aria-label="Pozovite nas: +385 98 953 0050"
          style={{
            flex: "1 1 50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            backgroundColor: "var(--brand-blue)",
            color: "#ffffff",
            textDecoration: "none",
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "0.9375rem",
            minHeight: "56px",
            transition: "background 150ms ease",
            borderRight: "1px solid rgba(255,255,255,.15)",
          }}
          onMouseEnter={e =>
            ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
              "var(--brand-blue-dark)")
          }
          onMouseLeave={e =>
            ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
              "var(--brand-blue)")
          }
        >
          <Phone size={18} strokeWidth={2} aria-hidden="true" />
          Pozovi
        </a>

        {/* ── WhatsApp — desno (50%) ────────────────────────────
            Breakdance: Button widget (desna polovina)
            bg: #25D366 (--whatsapp), color: #FFFFFF
            display: flex, align-center, justify-center, gap: 8px
            font: Archivo 600, 0.9375rem
            min-height: 56px (tap target)
        ─────────────────────────────────────────────────────── */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Kontaktirajte nas putem WhatsApp-a"
          style={{
            flex: "1 1 50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            backgroundColor: "var(--whatsapp)",
            color: "#ffffff",
            textDecoration: "none",
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "0.9375rem",
            minHeight: "56px",
            transition: "background 150ms ease",
          }}
          onMouseEnter={e =>
            ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
              "#1EB85A")
          }
          onMouseLeave={e =>
            ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
              "var(--whatsapp)")
          }
        >
          <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
          WhatsApp
        </a>
      </div>

      {/* ── Responsive CSS ─────────────────────────────────────
          Breakdance: Fixed Bar → vidljivo samo na mobitelu
          Sakrij od lg (1024px) nadalje
      ─────────────────────────────────────────────────────── */}
      <style>{`
        .mobile-action-bar {
          display: flex;
        }
        @media (min-width: 1024px) {
          .mobile-action-bar {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
