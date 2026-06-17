"use client";

/*
  Reference — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Section, background: #F0F2F5 (--bg), padding: 96px 0
  - Grid: 2 kol (mob) → 3 kol (md ≥768px) → 4 kol (lg ≥1024px), gap 12px
  - Hover overlay: position absolute, inset 0, rgba(38,51,68,.75)
    transition opacity 250ms ease
  - Lightbox: u Breakdanceu koristiti Popup/Lightbox widget
  ──────────────────────────────────────────────────────────────
*/

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { X, ZoomIn } from "lucide-react";

/* ── Podaci o projektima ─────────────────────────────────── */
const PROJEKTI = [
  {
    id: 1,
    naziv: "Dizanje jedrilice — ACI Marina",
    kategorija: "Plovila",
    /* src: "/reference/jedrilica-aci-marina.jpg" — dodati kada stignu fotografije */
  },
  {
    id: 2,
    naziv: "Montaža čelične hale — Župa",
    kategorija: "Montaža",
  },
  {
    id: 3,
    naziv: "Prijevoz transformatora",
    kategorija: "Teški teret",
  },
  {
    id: 4,
    naziv: "Ugradnja klima sustava — hotel",
    kategorija: "Specijalni zahvat",
  },
  {
    id: 5,
    naziv: "Dizanje brodice — Cavtat",
    kategorija: "Plovila",
  },
  {
    id: 6,
    naziv: "Montaža krovne konstrukcije",
    kategorija: "Montaža",
  },
  {
    id: 7,
    naziv: "Transport teškog stroja",
    kategorija: "Teški teret",
  },
  {
    id: 8,
    naziv: "Podizanje materijala — Stari grad",
    kategorija: "Specijalni zahvat",
  },
];

/* Boja placeholder pozadine po kategoriji
   Breakdance: kad stignu slike, ovo briši — koristi Image widget */
const PLACEHOLDER_COLORS: Record<string, string> = {
  "Plovila":          "rgba(43,109,178,.13)",
  "Montaža":          "rgba(38,51,68,.15)",
  "Teški teret":      "rgba(26,37,48,.18)",
  "Specijalni zahvat":"rgba(43,109,178,.09)",
};

/* ── Kartica projekta ────────────────────────────────────── */
/*
  Breakdance: Image widget u kartici
  aspect-ratio: 4/3, border-radius: 10px, overflow: hidden
  Hover: overlay div opacity 0 → 1 (transition 250ms)
  Cursor: pointer (zoom-in)
*/
function ProjekatKartica({
  projekt,
  onClick,
}: {
  projekt: (typeof PROJEKTI)[0];
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`Pogledaj projekt: ${projekt.naziv}`}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "4 / 3",
        borderRadius: "var(--r-base)",
        overflow: "hidden",
        cursor: "zoom-in",
        border: "none",
        padding: 0,
        display: "block",
        /* Lagani hover lift */
        transform: hovered ? "scale(1.02)" : "scale(1)",
        transition: "transform 300ms ease",
      }}
    >
      {/* ── Placeholder / slika ───────────────────────────────
          Breakdance: Image widget, object-fit cover, 100% width & height
          Zamijeni <div> s:
            <img src={projekt.src} alt={projekt.naziv}
                 style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
      ─────────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor:
            PLACEHOLDER_COLORS[projekt.kategorija] ?? "rgba(38,51,68,.15)",
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,.04) 25%, transparent 25%)," +
            "linear-gradient(225deg, rgba(255,255,255,.04) 25%, transparent 25%)," +
            "linear-gradient(315deg, rgba(255,255,255,.04) 25%, transparent 25%)," +
            "linear-gradient(45deg,  rgba(255,255,255,.04) 25%, transparent 25%)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* ── Hover overlay s naslovom ──────────────────────────
          Breakdance: Overlay div, position absolute, inset 0
          bg: rgba(38,51,68,.75), opacity: 0 → 1 na hover
          display flex, align-center, justify-center, flex-direction column
          transition: opacity 250ms ease
      ─────────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(38,51,68,.75)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          padding: "16px",
          opacity: hovered ? 1 : 0,
          transition: "opacity 250ms ease",
        }}
      >
        {/* Zoom ikona */}
        <ZoomIn
          size={22}
          color="rgba(255,255,255,.7)"
          strokeWidth={1.75}
          aria-hidden="true"
        />

        {/* Naziv projekta
            Breakdance: Text, Inter 600, 14px, color #FFFFFF, text-align center */}
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: "0.875rem",
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          {projekt.naziv}
        </span>

        {/* Kategorija chip
            Breakdance: Badge, Inter 600, 11px, rgba(255,255,255,.6), border rgba(255,255,255,.3) */}
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: "0.6875rem",
            color: "rgba(255,255,255,.7)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            padding: "3px 10px",
            border: "1px solid rgba(255,255,255,.25)",
            borderRadius: "var(--r-pill)",
          }}
        >
          {projekt.kategorija}
        </span>
      </div>

      {/* Vidljivi naziv na dnu (bez hovera) — uvijek čitljiv */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "28px 12px 10px",
          background: "linear-gradient(to top, rgba(26,37,48,.65) 0%, transparent 100%)",
          opacity: hovered ? 0 : 1,
          transition: "opacity 200ms ease",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: "0.75rem",
            color: "rgba(255,255,255,.9)",
            display: "block",
            lineHeight: 1.3,
          }}
        >
          {projekt.naziv}
        </span>
      </div>
    </button>
  );
}

/* ── Lightbox ────────────────────────────────────────────── */
/*
  Breakdance: Popup/Lightbox widget
  background overlay: rgba(0,0,0,.9)
  z-index: 100, position fixed, inset 0
  Sadržaj: max-width 900px, centered
*/
function Lightbox({
  projekt,
  onClose,
}: {
  projekt: (typeof PROJEKTI)[0] | null;
  onClose: () => void;
}) {
  /* Zatvori na Escape */
  useEffect(() => {
    if (!projekt) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [projekt, onClose]);

  /* Zaključaj scroll dok je lightbox otvoren */
  useEffect(() => {
    document.body.style.overflow = projekt ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [projekt]);

  if (!projekt) return null;

  return (
    /*
      Breakdance: Popup overlay
      position: fixed, inset: 0, z-index: 100
      bg: rgba(0,0,0,.9), backdrop-filter blur(4px)
      display: flex, align-center, justify-center, padding: 24px
    */
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Projekt: ${projekt.naziv}`}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        backgroundColor: "rgba(0,0,0,.9)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        animation: "fadeIn 200ms ease",
      }}
    >
      {/* Sadržaj lightboxa — klik unutra ne zatvara */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "900px",
          borderRadius: "var(--r-lg)",
          overflow: "hidden",
          boxShadow: "0 24px 80px rgba(0,0,0,.6)",
        }}
      >
        {/* ── Placeholder slike u lightboxu ─────────────────────
            Breakdance: Image widget, object-fit contain/cover
            Zamijeni <div> s <img> ili Next Image kad stignu fotografije
        ─────────────────────────────────────────────────────── */}
        <div
          aria-label={`Fotografija projekta: ${projekt.naziv}`}
          style={{
            width: "100%",
            aspectRatio: "16 / 9",
            backgroundColor:
              PLACEHOLDER_COLORS[projekt.kategorija] ?? "rgba(38,51,68,.4)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              color: "rgba(255,255,255,.3)",
              fontSize: "0.75rem",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            fotografija dolazi
          </span>
          <span
            style={{
              color: "rgba(255,255,255,.6)",
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "clamp(1rem, 3vw, 1.5rem)",
              textAlign: "center",
              padding: "0 24px",
              lineHeight: 1.3,
            }}
          >
            {projekt.naziv}
          </span>
          <span
            style={{
              color: "rgba(255,255,255,.45)",
              fontFamily: "var(--font-body)",
              fontWeight: 500,
              fontSize: "0.8125rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {projekt.kategorija}
          </span>
        </div>

        {/* Info traka ispod slike
            Breakdance: Bottom bar, bg #263344, padding 16px 24px */}
        <div
          style={{
            backgroundColor: "var(--brand-dark)",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "1rem",
                color: "#ffffff",
                margin: "0 0 2px",
              }}
            >
              {projekt.naziv}
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.75rem",
                color: "var(--text-muted)",
                margin: 0,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {projekt.kategorija}
            </p>
          </div>

          <span
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "0.8125rem",
              color: "var(--text-muted)",
              whiteSpace: "nowrap",
            }}
          >
            Pritisnite Esc ili kliknite izvan za zatvaranje
          </span>
        </div>
      </div>

      {/* X gumb za zatvaranje
          Breakdance: Icon Button, position absolute, top 16px, right 16px
          bg rgba(255,255,255,.1), hover rgba(255,255,255,.2)
          border-radius 999px, width 44px, height 44px */}
      <button
        onClick={onClose}
        aria-label="Zatvori lightbox"
        style={{
          position: "absolute",
          top: "16px",
          right: "16px",
          width: "44px",
          height: "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(255,255,255,.12)",
          border: "1px solid rgba(255,255,255,.2)",
          borderRadius: "var(--r-pill)",
          color: "#ffffff",
          cursor: "pointer",
          transition: "background 200ms ease",
        }}
        onMouseEnter={e =>
          ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
            "rgba(255,255,255,.22)")
        }
        onMouseLeave={e =>
          ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
            "rgba(255,255,255,.12)")
        }
      >
        <X size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/* ── Reference sekcija ───────────────────────────────────── */
export default function Reference() {
  const [aktivniProjekt, setAktivniProjekt] = useState<
    (typeof PROJEKTI)[0] | null
  >(null);

  const zatvoriLightbox = useCallback(() => setAktivniProjekt(null), []);

  return (
    <>
      {/*
        Breakdance: Section widget
        background: #F0F2F5 (--bg), padding: 96px 0
      */}
      <section
        aria-labelledby="reference-naslov"
        style={{
          backgroundColor: "var(--bg)",
          paddingTop: "var(--sp-12)",
          paddingBottom: "var(--sp-12)",
        }}
      >
        <div className="container-site">

          {/* ── Zaglavlje sekcije ────────────────────────────────
              Breakdance: Text blok, text-align center, max-width 640px
          ─────────────────────────────────────────────────── */}
          <div
            style={{
              textAlign: "center",
              maxWidth: "640px",
              marginInline: "auto",
              marginBottom: "var(--sp-10)",
            }}
          >
            {/* Caption
                Breakdance: Text, Inter 600, color #2B6DB2, 12px, uppercase */}
            <p
              className="text-caption"
              style={{ color: "var(--brand-blue)", marginBottom: "var(--sp-3)" }}
            >
              Galerija projekata
            </p>

            {/* H2
                Breakdance: Heading H2, Archivo 700, color #1A2530 */}
            <h2
              id="reference-naslov"
              className="text-h2"
              style={{ color: "var(--text-primary)", marginBottom: "var(--sp-4)" }}
            >
              Naši projekti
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
              Više od 500 uspješno realiziranih projekata u Dubrovniku i okolici
            </p>
          </div>

          {/* ── Galerija grid ─────────────────────────────────────
              Breakdance: Gallery/Grid widget
              2 kol (mob) → 3 kol (md ≥768px) → 4 kol (lg ≥1024px), gap 12px
          ─────────────────────────────────────────────────── */}
          <ul
            className="reference-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "12px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {PROJEKTI.map(projekt => (
              <li key={projekt.id}>
                <ProjekatKartica
                  projekt={projekt}
                  onClick={() => setAktivniProjekt(projekt)}
                />
              </li>
            ))}
          </ul>

          {/* ── CTA ispod grida ────────────────────────────────────
              Breakdance: Button widget, centered, margin-top 48px
              bg --brand-dark (#263344), color #FFFFFF
              padding 14px 32px, border-radius 10px, Archivo 700
          ─────────────────────────────────────────────────── */}
          <div style={{ textAlign: "center", marginTop: "var(--sp-8)" }}>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                fontSize: "0.9375rem",
                color: "var(--text-secondary)",
                marginBottom: "var(--sp-5)",
              }}
            >
              Pogledajte sve projekte
            </p>

            <Link
              href="/reference"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 32px",
                backgroundColor: "var(--brand-dark)",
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
                el.style.backgroundColor = "var(--brand-dark-deeper)";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.backgroundColor = "var(--brand-dark)";
                el.style.transform = "translateY(0)";
              }}
            >
              Galerija referenci
              <span aria-hidden="true">→</span>
            </Link>
          </div>

        </div>
      </section>

      {/* Lightbox — van <section> da ne utječe na layout */}
      <Lightbox projekt={aktivniProjekt} onClose={zatvoriLightbox} />

      {/* ── Responsive grid CSS ──────────────────────────────────
          Breakdance: Grid responsive
          3 kol od md (768px), 4 kol od lg (1024px)
      ─────────────────────────────────────────────────────── */}
      <style>{`
        @media (min-width: 768px) {
          .reference-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .reference-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </>
  );
}
