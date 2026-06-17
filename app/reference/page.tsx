"use client";

/*
  Stranica: /reference — GRBIĆ d.o.o.
  Client Component — filter stanje, lightbox, ESC tipka
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Page Hero: Section, bg #263344 (--brand-dark), min-height 40vh
  - Filter traka: Sticky bar, bg #FFFFFF, border-bottom, z-index 40
  - Galerija: Grid 2→3→4 kol, gap 12px, placeholder kartice
  - Lightbox: Fixed overlay, max-width 800px, navigacija + ESC
  - Stats: Section, bg #2B6DB2, 4 broja u redu
  - CTA: Section, bg #263344, 2 gumba
  ──────────────────────────────────────────────────────────────
*/

import { useState, useEffect, useCallback } from "react";
import { ZoomIn, X, ChevronLeft, ChevronRight, MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/38598953005";
const PHONE_NUMBER  = "tel:+38598953005";

/* ── Kategorije ──────────────────────────────────────────── */
type Kategorija = "Sve" | "Dizalice" | "Plovila" | "Prijevoz" | "Montaža";

const KATEGORIJE: Kategorija[] = ["Sve", "Dizalice", "Plovila", "Prijevoz", "Montaža"];

/* ── Projekti ────────────────────────────────────────────── */
type Projekt = {
  id: number;
  naziv: string;
  kategorija: Exclude<Kategorija, "Sve">;
  /* opacity varijacija placeholder pozadine */
  opacity: number;
};

const PROJEKTI: Projekt[] = [
  { id:  1, naziv: "Dizanje jedrilice 18m",               kategorija: "Plovila",   opacity: 0.12 },
  { id:  2, naziv: "Montaža čelične hale",                kategorija: "Montaža",   opacity: 0.16 },
  { id:  3, naziv: "Prijevoz transformatora 40t",         kategorija: "Prijevoz",  opacity: 0.10 },
  { id:  4, naziv: "Ugradnja klima — Hotel Importanne",   kategorija: "Montaža",   opacity: 0.18 },
  { id:  5, naziv: "Dizanje brodice — Cavtat marina",     kategorija: "Plovila",   opacity: 0.14 },
  { id:  6, naziv: "Montaža krovne konstrukcije",         kategorija: "Montaža",   opacity: 0.11 },
  { id:  7, naziv: "Transport teškog stroja",             kategorija: "Prijevoz",  opacity: 0.17 },
  { id:  8, naziv: "Podizanje materijala — Stari grad",   kategorija: "Dizalice",  opacity: 0.13 },
  { id:  9, naziv: "Dizanje jarbola jedrilice",           kategorija: "Plovila",   opacity: 0.19 },
  { id: 10, naziv: "Izgradnja skladišnog objekta",        kategorija: "Montaža",   opacity: 0.10 },
  { id: 11, naziv: "Prijevoz specijalnog tereta",         kategorija: "Prijevoz",  opacity: 0.15 },
  { id: 12, naziv: "Montaža fasadnih elemenata",          kategorija: "Montaža",   opacity: 0.12 },
  { id: 13, naziv: "Dizanje bazena — vila Župa",          kategorija: "Dizalice",  opacity: 0.18 },
  { id: 14, naziv: "Transport plovila — ACI Marina",      kategorija: "Plovila",   opacity: 0.14 },
  { id: 15, naziv: "Podizanje HVAC sustava — hotel",      kategorija: "Montaža",   opacity: 0.11 },
  { id: 16, naziv: "Prijevoz građevinskih strojeva",      kategorija: "Prijevoz",  opacity: 0.16 },
  { id: 17, naziv: "Dizanje terase — Lapad",              kategorija: "Dizalice",  opacity: 0.20 },
  { id: 18, naziv: "Montaža čeličnih stupova",            kategorija: "Montaža",   opacity: 0.13 },
  { id: 19, naziv: "Transport jedrilice — Korčula",       kategorija: "Plovila",   opacity: 0.17 },
  { id: 20, naziv: "Dizanje opreme — gradilište",         kategorija: "Dizalice",  opacity: 0.15 },
];

/* ── Stats podaci ────────────────────────────────────────── */
const STATS = [
  { broj: "500+", label: "Projekata"    },
  { broj: "18",   label: "Godina"       },
  { broj: "100t", label: "Max. nosivost"},
  { broj: "A+",   label: "Bonitet"      },
];

/* ══════════════════════════════════════════════════════════
   KOMPONENTA — Kartica projekta
   ══════════════════════════════════════════════════════════ */
/*
  Breakdance: Card widget
  aspect-ratio 4/3, border-radius 10px (--r-base), overflow hidden
  Hover overlay: position absolute, inset 0, rgba(38,51,68,.8)
  transition: opacity 250ms ease
*/
function ProjektKartica({
  projekt,
  onKlik,
}: {
  projekt: Projekt;
  onKlik: () => void;
}) {
  return (
    <article
      onClick={onKlik}
      role="button"
      tabIndex={0}
      aria-label={`Otvori galeriju: ${projekt.naziv}`}
      onKeyDown={e => e.key === "Enter" && onKlik()}
      className="projekt-kartica"
      style={{
        position: "relative",
        aspectRatio: "4 / 3",
        borderRadius: "var(--r-base)",
        overflow: "hidden",
        cursor: "pointer",
        backgroundColor: `rgba(38,51,68,${projekt.opacity})`,
        /* suptilna tekstura */
        backgroundImage:
          "linear-gradient(135deg, rgba(255,255,255,.04) 25%, transparent 25%)," +
          "linear-gradient(225deg, rgba(255,255,255,.04) 25%, transparent 25%)," +
          "linear-gradient(315deg, rgba(255,255,255,.04) 25%, transparent 25%)," +
          "linear-gradient(45deg,  rgba(255,255,255,.04) 25%, transparent 25%)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* ── Hover overlay ──────────────────────────────────────
          Breakdance: Overlay widget, opacity 0 → 1 on hover
          rgba(38,51,68,.8), flex column, align center, justify center
      ─────────────────────────────────────────────────────── */}
      <div
        className="projekt-overlay"
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(38,51,68,.8)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          padding: "16px",
          opacity: 0,
          transition: "opacity 250ms ease",
        }}
      >
        {/* Ikona ZoomIn
            Breakdance: Icon, color #FFFFFF, size 20px */}
        <ZoomIn size={20} strokeWidth={2} color="#ffffff" aria-hidden="true" />

        {/* Naziv projekta
            Breakdance: Text, Inter 600, color #FFFFFF, 14px, text-align center */}
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: "0.875rem",
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          {projekt.naziv}
        </span>

        {/* Kategorija chip
            Breakdance: Badge, bg #F08B1C (--brand-orange), pill, 11px */}
        <span
          style={{
            backgroundColor: "var(--brand-orange)",
            color: "#ffffff",
            fontFamily: "var(--font-body)",
            fontWeight: 700,
            fontSize: "0.6875rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            padding: "3px 10px",
            borderRadius: "var(--r-pill)",
          }}
        >
          {projekt.kategorija}
        </span>
      </div>
    </article>
  );
}

/* ══════════════════════════════════════════════════════════
   KOMPONENTA — Lightbox
   ══════════════════════════════════════════════════════════ */
/*
  Breakdance: Fixed overlay, z-index 100
  bg rgba(0,0,0,.92), flex center
  Navigacija: strelice lijevo/desno, hover bg rgba(255,255,255,.1)
  X gumb: gore desno, hover bg rgba(255,255,255,.1)
*/
function Lightbox({
  projekti,
  aktivan,
  onZatvori,
  onPrethodan,
  onSljedeci,
}: {
  projekti: Projekt[];
  aktivan: number | null;
  onZatvori: () => void;
  onPrethodan: () => void;
  onSljedeci: () => void;
}) {
  if (aktivan === null) return null;

  const projekt = projekti[aktivan];

  return (
    /* Overlay
       Breakdance: Fixed element, z-index 100, bg rgba(0,0,0,.92) */
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Galerija: ${projekt.naziv}`}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,.92)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
      onClick={onZatvori}
    >
      {/* X gumb — gore desno
          Breakdance: Icon button, position fixed, top 20px, right 20px
          size 44px, border-radius 50%, hover bg rgba(255,255,255,.12) */}
      <button
        onClick={onZatvori}
        aria-label="Zatvori galeriju"
        className="lb-btn-round"
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          border: "none",
          background: "rgba(255,255,255,.12)",
          color: "#ffffff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 101,
          flexShrink: 0,
        }}
      >
        <X size={20} strokeWidth={2} aria-hidden="true" />
      </button>

      {/* Strelica — prethodna
          Breakdance: Icon button, position fixed, left 16px, middle */}
      <button
        onClick={e => { e.stopPropagation(); onPrethodan(); }}
        aria-label="Prethodni projekt"
        className="lb-btn-round lb-arrow"
        style={{
          position: "fixed",
          left: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          border: "none",
          background: "rgba(255,255,255,.12)",
          color: "#ffffff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 101,
          flexShrink: 0,
        }}
      >
        <ChevronLeft size={22} strokeWidth={2} aria-hidden="true" />
      </button>

      {/* Strelica — sljedeća */}
      <button
        onClick={e => { e.stopPropagation(); onSljedeci(); }}
        aria-label="Sljedeći projekt"
        className="lb-btn-round lb-arrow"
        style={{
          position: "fixed",
          right: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          border: "none",
          background: "rgba(255,255,255,.12)",
          color: "#ffffff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 101,
          flexShrink: 0,
        }}
      >
        <ChevronRight size={22} strokeWidth={2} aria-hidden="true" />
      </button>

      {/* Sadržaj — sprječava propagaciju klika na overlay
          Breakdance: Inner container, max-width 800px, flex column, gap 20px */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          width: "100%",
          maxWidth: "800px",
        }}
      >
        {/* Placeholder slika
            Breakdance: Image widget (zamijeni kad stignu fotografije)
            aspect 4/3, border-radius 12px, max-width 800px */}
        <div
          role="img"
          aria-label={`${projekt.naziv} — fotografija dolazi`}
          style={{
            width: "100%",
            aspectRatio: "4 / 3",
            backgroundColor: `rgba(38,51,68,${projekt.opacity})`,
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,.08)",
            backgroundImage:
              "linear-gradient(135deg, rgba(255,255,255,.04) 25%, transparent 25%)," +
              "linear-gradient(225deg, rgba(255,255,255,.04) 25%, transparent 25%)," +
              "linear-gradient(315deg, rgba(255,255,255,.04) 25%, transparent 25%)," +
              "linear-gradient(45deg,  rgba(255,255,255,.04) 25%, transparent 25%)",
            backgroundSize: "20px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              color: "rgba(255,255,255,.2)",
              fontSize: "0.7rem",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
            }}
          >
            fotografija dolazi
          </span>
        </div>

        {/* Meta ispod slike
            Breakdance: Flex row, align center, gap 12px */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {/* Naziv projekta
              Breakdance: Text, Archivo 600, color #FFFFFF, 1.0625rem */}
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 600,
              fontSize: "1.0625rem",
              color: "#ffffff",
            }}
          >
            {projekt.naziv}
          </span>

          {/* Kategorija chip
              Breakdance: Badge, bg #F08B1C, pill, 0.72rem */}
          <span
            style={{
              backgroundColor: "var(--brand-orange)",
              color: "#ffffff",
              fontFamily: "var(--font-body)",
              fontWeight: 700,
              fontSize: "0.72rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: "var(--r-pill)",
            }}
          >
            {projekt.kategorija}
          </span>
        </div>

        {/* Brojač — "3 / 20"
            Breakdance: Text, Inter 400, rgba(255,255,255,.45), 0.8125rem */}
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 400,
            fontSize: "0.8125rem",
            color: "rgba(255,255,255,.45)",
          }}
        >
          {aktivan + 1} / {projekti.length}
        </span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   STRANICA
   ══════════════════════════════════════════════════════════ */
export default function ReferencePage() {
  const [aktivnaKat, setAktivnaKat] = useState<Kategorija>("Sve");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  /* Filtrirani projekti */
  const filtrirani =
    aktivnaKat === "Sve"
      ? PROJEKTI
      : PROJEKTI.filter(p => p.kategorija === aktivnaKat);

  /* Lightbox helpers */
  const otvoriLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  }, []);

  const zatvoriLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = "";
  }, []);

  const prethodan = useCallback(() => {
    setLightboxIndex(i =>
      i === null ? null : (i - 1 + filtrirani.length) % filtrirani.length
    );
  }, [filtrirani.length]);

  const sljedeci = useCallback(() => {
    setLightboxIndex(i =>
      i === null ? null : (i + 1) % filtrirani.length
    );
  }, [filtrirani.length]);

  /* ESC tipka zatvara lightbox */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (lightboxIndex === null) return;
      if (e.key === "Escape")      zatvoriLightbox();
      if (e.key === "ArrowLeft")   prethodan();
      if (e.key === "ArrowRight")  sljedeci();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, zatvoriLightbox, prethodan, sljedeci]);

  /* Zatvori lightbox ako filter promijeni indeks van raspona */
  useEffect(() => {
    if (lightboxIndex !== null && lightboxIndex >= filtrirani.length) {
      zatvoriLightbox();
    }
  }, [filtrirani.length, lightboxIndex, zatvoriLightbox]);

  return (
    <>
      <main>

        {/* ════════════════════════════════════════════════
            PAGE HERO — min-height 40vh
            Breakdance: Section, bg #263344, min-height 40vh
            padding 64px 0
            ════════════════════════════════════════════════ */}
        <section
          aria-label="Reference — hero"
          style={{
            backgroundColor: "var(--brand-dark)",
            minHeight: "40vh",
            display: "flex",
            alignItems: "center",
            paddingTop: "var(--sp-10)",
            paddingBottom: "var(--sp-10)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "radial-gradient(ellipse at 70% 50%, rgba(43,109,178,.15) 0%, transparent 60%)",
              pointerEvents: "none",
            }}
          />
          <div className="container-site" style={{ position: "relative", zIndex: 1 }}>
            {/* Chip
                Breakdance: Badge, rgba(255,255,255,.1) bg, border rgba(255,255,255,.2)
                pill, Inter 600, 0.75rem, uppercase */}
            <span
              style={{
                display: "inline-flex",
                padding: "5px 14px",
                backgroundColor: "rgba(255,255,255,.1)",
                border: "1px solid rgba(255,255,255,.2)",
                borderRadius: "var(--r-pill)",
                color: "rgba(255,255,255,.9)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "var(--sp-5)",
              }}
            >
              Reference
            </span>

            {/* H1
                Breakdance: Heading H1, Archivo 700, color #FFFFFF */}
            <h1
              className="text-h1"
              style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-4)", maxWidth: "700px" }}
            >
              Naši projekti
            </h1>

            {/* Podnaslov
                Breakdance: Text, Inter 400, color #93AECC (--text-muted), 1.125rem */}
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                fontSize: "1.125rem",
                lineHeight: 1.6,
                color: "var(--text-muted)",
                maxWidth: "560px",
                margin: 0,
              }}
            >
              Više od 500 realiziranih projekata u Dubrovniku i okolici od 2007. godine
            </p>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            FILTER TRAKA — sticky
            Breakdance: Sticky Section, bg #FFFFFF, border-bottom
            padding 20px 0, z-index 40, top 64px (visina headera)
            ════════════════════════════════════════════════ */}
        <div
          role="navigation"
          aria-label="Filter projekata"
          style={{
            position: "sticky",
            top: "64px",
            zIndex: 40,
            backgroundColor: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            paddingTop: "20px",
            paddingBottom: "20px",
          }}
        >
          <div
            className="container-site"
            style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
          >
            {KATEGORIJE.map(kat => (
              /* Breakdance: Button, pill, border #D8DCE3, Inter 500 0.875rem
                 Aktivan: bg #2B6DB2, color #FFFFFF, border transparent */
              <button
                key={kat}
                onClick={() => setAktivnaKat(kat)}
                aria-pressed={aktivnaKat === kat}
                aria-label={`Filter: ${kat}`}
                className={`filter-btn${aktivnaKat === kat ? " filter-btn--active" : ""}`}
                style={{
                  padding: "7px 18px",
                  borderRadius: "var(--r-pill)",
                  border: `1px solid ${aktivnaKat === kat ? "transparent" : "var(--border)"}`,
                  backgroundColor: aktivnaKat === kat ? "var(--brand-blue)" : "transparent",
                  color: aktivnaKat === kat ? "#ffffff" : "var(--text-secondary)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 500,
                  fontSize: "0.875rem",
                  cursor: "pointer",
                  transition: "background 200ms ease, color 200ms ease, border-color 200ms ease",
                  whiteSpace: "nowrap",
                }}
              >
                {kat}
              </button>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════
            GALERIJA GRID
            Breakdance: Section, bg #F0F2F5 (--bg), padding 64px 0
            Grid: 2 kol (mob) → 3 kol (md 768px) → 4 kol (lg 1024px)
            gap 12px
            ════════════════════════════════════════════════ */}
        <section
          aria-label="Galerija projekata"
          style={{
            backgroundColor: "var(--bg)",
            paddingTop: "64px",
            paddingBottom: "64px",
          }}
        >
          <div className="container-site">
            {filtrirani.length > 0 ? (
              <ul
                className="ref-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "12px",
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                }}
              >
                {filtrirani.map((projekt, i) => (
                  <li key={projekt.id}>
                    <ProjektKartica
                      projekt={projekt}
                      onKlik={() => otvoriLightbox(i)}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              /* Prazno stanje */
              <p
                style={{
                  textAlign: "center",
                  fontFamily: "var(--font-body)",
                  color: "var(--text-secondary)",
                  fontSize: "1rem",
                  padding: "48px 0",
                }}
              >
                Nema projekata u odabranoj kategoriji.
              </p>
            )}
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            STATS POJAS
            Breakdance: Section, bg #2B6DB2 (--brand-blue), padding 48px 0
            4 broja u redu — grid 2×2 (mob) → 4 kol (sm)
            ════════════════════════════════════════════════ */}
        <section
          aria-label="Statistike"
          style={{
            backgroundColor: "var(--brand-blue)",
            paddingTop: "48px",
            paddingBottom: "48px",
          }}
        >
          <div className="container-site">
            <ul
              className="stats-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "32px 16px",
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              {STATS.map(({ broj, label }) => (
                <li
                  key={label}
                  style={{ textAlign: "center" }}
                >
                  {/* Broj
                      Breakdance: Heading, Archivo 800, color #FFFFFF, 2.25rem */}
                  <p
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 800,
                      fontSize: "clamp(2rem, 5vw, 2.75rem)",
                      color: "#ffffff",
                      margin: "0 0 4px",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {broj}
                  </p>
                  {/* Label
                      Breakdance: Text, Inter 400, color #93AECC (--text-muted), 0.875rem */}
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 400,
                      fontSize: "0.875rem",
                      color: "var(--text-muted)",
                      margin: 0,
                      letterSpacing: "0.03em",
                      textTransform: "uppercase",
                    }}
                  >
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            CTA SEKCIJA
            Breakdance: Section, bg #263344 (--brand-dark), padding 64px 0
            Sve centrirano
            ════════════════════════════════════════════════ */}
        <section
          aria-label="Kontakt CTA"
          style={{
            backgroundColor: "var(--brand-dark)",
            paddingTop: "64px",
            paddingBottom: "64px",
          }}
        >
          <div
            className="container-site"
            style={{ textAlign: "center", maxWidth: "560px", marginInline: "auto" }}
          >
            {/* H2
                Breakdance: Heading H2, Archivo 700, color #FFFFFF */}
            <h2
              className="text-h2"
              style={{ color: "#ffffff", marginBottom: "var(--sp-4)" }}
            >
              Vaš projekt može biti sljedeći
            </h2>

            {/* Podnaslov
                Breakdance: Text, Inter 400, color #93AECC (--text-muted), 1.0625rem */}
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                fontSize: "1.0625rem",
                lineHeight: 1.6,
                color: "var(--text-muted)",
                marginBottom: "var(--sp-8)",
              }}
            >
              Javite nam se za besplatnu procjenu i ponudu
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              {/* Pošalji upit — orange
                  Breakdance: Button, bg #F08B1C, hover #D4770F */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-orange"
                style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                Pošalji upit
              </a>

              {/* Pozovite nas — ghost bijeli
                  Breakdance: Button, border 2px solid rgba(255,255,255,.4) */}
              <a
                href={PHONE_NUMBER}
                className="btn-ghost-white"
                style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                <Phone size={18} strokeWidth={2} aria-hidden="true" />
                Pozovite nas
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* ── Lightbox — izvan <main> da ne utječe na layout ────── */}
      <Lightbox
        projekti={filtrirani}
        aktivan={lightboxIndex}
        onZatvori={zatvoriLightbox}
        onPrethodan={prethodan}
        onSljedeci={sljedeci}
      />

      {/* ── Globalni CSS za ovu stranicu ──────────────────────
          Breakdance: koristiti CSS vrijednosti iz komentara
      ─────────────────────────────────────────────────────── */}
      <style>{`
        /* Galerija grid — 2 → 3 → 4 kol
           Breakdance: Grid, 3 kol od md (768px), 4 kol od lg (1024px) */
        @media (min-width: 768px) {
          .ref-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (min-width: 1024px) {
          .ref-grid { grid-template-columns: repeat(4, 1fr); }
        }

        /* Stats grid — 2×2 → 4 kol
           Breakdance: Grid, 4 kol od sm (480px) */
        @media (min-width: 480px) {
          .stats-grid { grid-template-columns: repeat(4, 1fr); }
        }

        /* Hover overlay na kartici
           Breakdance: Hover overlay opacity 0 → 1 */
        .projekt-kartica:hover .projekt-overlay,
        .projekt-kartica:focus-visible .projekt-overlay {
          opacity: 1;
        }
        .projekt-kartica:focus-visible {
          outline: 2px solid var(--brand-blue);
          outline-offset: 2px;
        }

        /* Filter gumbi hover (neaktivni)
           Breakdance: Button hover → bg #EBF3FF (--brand-blue-tint), color #2B6DB2 */
        .filter-btn:not(.filter-btn--active):hover {
          background-color: var(--brand-blue-tint);
          color: var(--brand-blue);
          border-color: var(--brand-blue-tint);
        }

        /* Lightbox round gumbi hover
           Breakdance: Icon button hover → bg rgba(255,255,255,.22) */
        .lb-btn-round:hover {
          background: rgba(255,255,255,.22) !important;
        }

        /* Orange gumb
           Breakdance: Button, bg #F08B1C, hover #D4770F, color #FFFFFF
           padding 13px 26px, border-radius 10px, Archivo 700, 0.9375rem */
        .btn-orange {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 26px;
          background-color: var(--brand-orange);
          border-radius: var(--r-base);
          color: #ffffff;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.9375rem;
          text-decoration: none;
          border: 2px solid transparent;
          transition: background 200ms ease, transform 150ms ease;
          cursor: pointer;
        }
        .btn-orange:hover {
          background-color: var(--brand-orange-hover);
          transform: translateY(-2px);
        }

        /* Ghost bijeli gumb
           Breakdance: Button, border 2px solid rgba(255,255,255,.4)
           hover border rgba(255,255,255,.8), bg rgba(255,255,255,.08) */
        .btn-ghost-white {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 26px;
          background-color: transparent;
          border-radius: var(--r-base);
          color: #ffffff;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.9375rem;
          text-decoration: none;
          border: 2px solid rgba(255,255,255,.4);
          transition: border-color 200ms ease, background 200ms ease, transform 150ms ease;
        }
        .btn-ghost-white:hover {
          border-color: rgba(255,255,255,.8);
          background-color: rgba(255,255,255,.08);
          transform: translateY(-2px);
        }
      `}</style>
    </>
  );
}
