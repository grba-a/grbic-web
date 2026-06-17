/*
  Stranica: /oprema — GRBIĆ d.o.o.
  Server Component — metadata export + CSS hover klase (nema JS event handlera)
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Page Template s naizmjeničnim sekcijama (--surface / --bg / --brand-dark / --brand-blue)
  - Dizalice: 2-kol grid (mob: 1 kol), kartice s tablicama specifikacija
  - Kamioni: 1 → 2 → 3-kol grid, kompaktne kartice s linkovima
  - Certifikati: 2x2 → 4-kol grid, ikone + naslovi + opisi
  ──────────────────────────────────────────────────────────────
*/

import type { Metadata } from "next";
import Link from "next/link";
// import Image from "next/image"; /* TODO: aktivirati kad stignu fotografije */
import {
  ShieldCheck,
  Wrench,
  FileCheck,
  Award,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Oprema i Flota — Liebherr LTM do 100t",
  description:
    "Moderni vozni park — autodizalice Liebherr LTM do 100 tona, kamion s kranom Palfinger, tegljač s labudicom. Specifikacije i dostupnost.",
  alternates: { canonical: "https://dubrovnikdizalica.com/oprema" },
};

const WHATSAPP_URL = "https://wa.me/38598953005";
const PHONE_NUMBER = "tel:+38598953005";

/* ── Tipovi ──────────────────────────────────────────────── */
type SpecRow = { label: string; value: string };

type DizalicaItem = {
  chipLabel: string;
  chipBg: string;
  imageBg: string;
  naziv: string;
  opis: string;
  specs: SpecRow[];
};

type KamionItem = {
  chipLabel: string;
  imageBg: string;
  naziv: string;
  specs: SpecRow[];
};

type CertifikatItem = {
  icon: LucideIcon;
  naslov: string;
  opis: string;
};

/* ── Podaci — autodizalice ───────────────────────────────── */
const DIZALICE: DizalicaItem[] = [
  {
    chipLabel: "do 100 t",
    chipBg: "var(--brand-orange)",
    imageBg: "rgba(43,109,178,.15)",        /* --brand-blue opacity 15% */
    naziv: "Liebherr LTM 1100",
    opis: "Najmoćnija dizalica u floti — za velike građevinske projekte i zahtjevne logističke operacije.",
    specs: [
      { label: "Nosivost",      value: "do 100 t" },
      { label: "Max. visina",   value: "60 m"     },
      { label: "Doseg",         value: "do 52 m"  },
      { label: "Pogon",         value: "4×4×4"    },
      { label: "Protuuteg",     value: "13,5 t"   },
      { label: "Težina stroja", value: "48 t"     },
    ],
  },
  {
    chipLabel: "do 50 t",
    chipBg: "var(--brand-blue)",
    imageBg: "rgba(43,109,178,.10)",        /* --brand-blue opacity 10% */
    naziv: "Liebherr LTM 1050",
    opis: "Idealna za srednje projekte, montaže i rad u urbanim sredinama s ograničenim prostorom.",
    specs: [
      { label: "Nosivost",      value: "do 50 t" },
      { label: "Max. visina",   value: "44 m"    },
      { label: "Doseg",         value: "do 38 m" },
      { label: "Pogon",         value: "4×4×4"   },
      { label: "Protuuteg",     value: "7,5 t"   },
      { label: "Težina stroja", value: "36 t"    },
    ],
  },
];

/* ── Podaci — kamioni ────────────────────────────────────── */
const KAMIONI: KamionItem[] = [
  {
    chipLabel: "do 26 t",
    imageBg: "rgba(38,51,68,.12)",          /* --brand-dark opacity 12% */
    naziv: "Kamion s kranom — Palfinger",
    specs: [
      { label: "Nosivost",   value: "do 26 t"  },
      { label: "Kran doseg", value: "do 19 m"  },
      { label: "Pogon",      value: "6×4"      },
      { label: "Posebno",    value: "labudica" },
    ],
  },
  {
    chipLabel: "do 60 t",
    imageBg: "rgba(38,51,68,.12)",
    naziv: "Tegljač s labudicom",
    specs: [
      { label: "Nosivost",  value: "do 60 t"          },
      { label: "Duljina",   value: "do 20 m"           },
      { label: "Pogon",     value: "6×4"               },
      { label: "Posebno",   value: "izvanredni prijevoz" },
    ],
  },
  {
    chipLabel: "do 24 t",
    imageBg: "rgba(38,51,68,.12)",
    naziv: "Kamion za teretni prijevoz",
    specs: [
      { label: "Nosivost", value: "do 24 t"           },
      { label: "Sanduk",   value: "zatvoreni/otvoreni" },
      { label: "Pogon",    value: "4×2"               },
      { label: "Posebno",  value: "paletirana roba"   },
    ],
  },
];

/* ── Podaci — certifikati ────────────────────────────────── */
const CERTIFIKATI: CertifikatItem[] = [
  {
    icon: ShieldCheck,
    naslov: "Certificirani operateri",
    opis: "Svi operateri licencirani",
  },
  {
    icon: Wrench,
    naslov: "Redoviti servisi",
    opis: "Strojevi u top stanju",
  },
  {
    icon: FileCheck,
    naslov: "Osigurani tereti",
    opis: "Potpuno pokriće štete",
  },
  {
    icon: Award,
    naslov: "Bonitet A+",
    opis: "Financijska stabilnost",
  },
];

/* ── Placeholder slika — helper ─────────────────────────────
   Breakdance: zamijeni <div> s Image widgetom kad stignu fotografije
─────────────────────────────────────────────────────────── */
function PlaceholderSlika({
  bg,
  aspectRatio = "16 / 9",
  label,
}: {
  bg: string;
  aspectRatio?: string;
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} — fotografija dolazi`}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio,
        backgroundColor: bg,
        overflow: "hidden",
        backgroundImage:
          "linear-gradient(135deg, rgba(255,255,255,.05) 25%, transparent 25%)," +
          "linear-gradient(225deg, rgba(255,255,255,.05) 25%, transparent 25%)," +
          "linear-gradient(315deg, rgba(255,255,255,.05) 25%, transparent 25%)," +
          "linear-gradient(45deg,  rgba(255,255,255,.05) 25%, transparent 25%)",
        backgroundSize: "20px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {/* TODO: zamijeniti s pravom fotografijom */}
      {/* <Image src={`/images/oprema/${label.toLowerCase().replace(/\s+/g,'-')}.jpg`}
            fill alt={label} style={{ objectFit: "cover" }} /> */}
      <span
        aria-hidden="true"
        style={{
          color: "rgba(38,51,68,.28)",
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
  );
}

/* ── Chip — helper ───────────────────────────────────────── */
/*
  Breakdance: Badge widget, position absolute, top 14px, left 14px
  border-radius 999px (pill), padding 5px 14px
  font: Inter 700, 0.72rem, letter-spacing 0.05em
*/
function Chip({ label, bg }: { label: string; bg: string }) {
  return (
    <span
      style={{
        position: "absolute",
        top: "14px",
        left: "14px",
        backgroundColor: bg,
        color: "#ffffff",
        fontFamily: "var(--font-body)",
        fontWeight: 700,
        fontSize: "0.72rem",
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        padding: "5px 14px",
        borderRadius: "var(--r-pill)",
        zIndex: 1,
      }}
    >
      {label}
    </span>
  );
}

/* ── Kartica dizalice ────────────────────────────────────── */
/*
  Breakdance: Card widget
  bg: #F0F2F5 (--bg), border 1px solid #D8DCE3, border-radius 16px
  overflow hidden, display flex, flex-direction column
  box-shadow: 0 1px 2px rgba(26,37,48,.06) (--shadow-sm)
*/
function DizalicaKartica({ item }: { item: DizalicaItem }) {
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
      {/* Slika s chipom
          Breakdance: Image widget (zamijeni div), chip overlay */}
      <div style={{ position: "relative" }}>
        <PlaceholderSlika bg={item.imageBg} aspectRatio="16 / 9" label={item.naziv} />
        <Chip label={item.chipLabel} bg={item.chipBg} />
      </div>

      {/* Sadržaj
          Breakdance: Inner div, padding 28px 32px, flex column, gap 16px */}
      <div
        style={{
          padding: "28px var(--sp-6)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--sp-4)",
          flex: 1,
        }}
      >
        {/* H3
            Breakdance: Heading H3, Archivo 700, color #1A2530 */}
        <h3 className="text-h3" style={{ color: "var(--text-primary)", margin: 0 }}>
          {item.naziv}
        </h3>

        {/* Opis
            Breakdance: Text, Inter 400, color #5A6878, 0.9375rem, line-height 1.6 */}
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

        {/* Tablica specifikacija
            Breakdance: dl widget ili ručni row divovi
            Svaki red: flex row, justify-between, padding 10px 0
            border-bottom: 1px solid #D8DCE3, zadnji red bez bordera
            Label: Inter 400, color #5A6878, 0.875rem
            Vrijednost: Inter 600, color #1A2530, 0.875rem */}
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
                  i < item.specs.length - 1 ? "1px solid var(--border)" : "none",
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

        {/* Gumb — puna širina, CSS hover klasa
            Breakdance: Button, bg #F08B1C, hover #D4770F, color #FFFFFF
            width 100%, padding 13px, border-radius 10px, Archivo 700 */}
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
          className="btn-orange btn-orange--full"
          aria-label={`Provjeri dostupnost: ${item.naziv}`}
        >
          Provjeri dostupnost
        </a>
      </div>
    </article>
  );
}

/* ── Kartica kamiona ─────────────────────────────────────── */
/*
  Breakdance: Card widget
  bg: #F0F2F5, border 1px solid #D8DCE3, border-radius 16px
  overflow hidden, box-shadow --shadow-sm
*/
function KamionKartica({ item }: { item: KamionItem }) {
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
      {/* Slika s chipom — aspect 4/3 */}
      <div style={{ position: "relative" }}>
        <PlaceholderSlika bg={item.imageBg} aspectRatio="4 / 3" label={item.naziv} />
        <Chip label={item.chipLabel} bg="var(--brand-blue)" />
      </div>

      {/* Sadržaj
          Breakdance: Inner div, padding 24px 28px */}
      <div
        style={{
          padding: "24px 28px",
          display: "flex",
          flexDirection: "column",
          gap: "var(--sp-3)",
          flex: 1,
        }}
      >
        {/* H3 */}
        <h3 className="text-h3" style={{ color: "var(--text-primary)", margin: 0 }}>
          {item.naziv}
        </h3>

        {/* Kompaktna tablica specifikacija — 2 kolone
            Breakdance: Grid widget, 2 kol, gap 0, border-bottom po redu */}
        <dl
          aria-label={`Specifikacije: ${item.naziv}`}
          style={{
            margin: 0,
            padding: 0,
            borderTop: "1px solid var(--border)",
            paddingTop: "var(--sp-3)",
          }}
        >
          {item.specs.map(({ label, value }, i) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom:
                  i < item.specs.length - 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <dt
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 400,
                  fontSize: "0.8125rem",
                  color: "var(--text-secondary)",
                }}
              >
                {label}
              </dt>
              <dd
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  color: "var(--text-primary)",
                  margin: 0,
                }}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Link "Saznaj više →"
            Breakdance: Text link, color #2B6DB2, hover #1E5091
            Inter 500, 0.875rem */}
        <Link
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="link-blue"
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 500,
            fontSize: "0.875rem",
            marginTop: "var(--sp-2)",
          }}
        >
          Saznaj više →
        </Link>
      </div>
    </article>
  );
}

/* ── Stranica ────────────────────────────────────────────── */
export default function OpremaPage() {
  return (
    <main>

      {/* ══════════════════════════════════════════════════
          PAGE HERO — min-height 40vh
          Breakdance: Section, bg #263344 (--brand-dark)
          min-height 40vh, padding 64px 0
          ════════════════════════════════════════════════ */}
      <section
        aria-label="Oprema — hero"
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
        {/* Dekorativni gradijent
            Breakdance: Background overlay, radial-gradient */}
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
            Oprema
          </span>

          {/* H1
              Breakdance: Heading H1, Archivo 700, color #FFFFFF
              font-size clamp(2rem,4.5vw,3.25rem) */}
          <h1
            className="text-h1"
            style={{
              color: "var(--text-on-dark)",
              marginBottom: "var(--sp-4)",
              maxWidth: "700px",
            }}
          >
            Naša flota
          </h1>

          {/* Podnaslov
              Breakdance: Text, Inter 400, color #93AECC (--text-muted)
              1.125rem, line-height 1.6 */}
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
            Moderna oprema za svaki zahtjev — od 5 do 100 tona nosivosti
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          UVODNI TEKST
          Breakdance: Section, bg #F0F2F5 (--bg), padding 64px 0
          Text blok: max-width 760px, margin auto, text-align center
          ════════════════════════════════════════════════ */}
      <section
        aria-label="O floti"
        style={{
          backgroundColor: "var(--bg)",
          paddingTop: "64px",
          paddingBottom: "64px",
        }}
      >
        <div className="container-site">
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "1.0625rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              maxWidth: "760px",
              marginInline: "auto",
              textAlign: "center",
              margin: "0 auto",
            }}
          >
            Vozni park Grbić d.o.o. sastoji se od modernih strojeva redovito servisiranih i
            certificiranih za siguran rad. Svaka intervencija planira se prema zahtjevima lokacije
            i tereta — donosimo pravo vozilo za pravi posao.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SEKCIJA DIZALICE
          Breakdance: Section, bg #FFFFFF (--surface), padding 80px 0
          H2 naslov, grid 1 → 2 kol, kartice s tablicama
          ════════════════════════════════════════════════ */}
      <section
        aria-labelledby="dizalice-naslov"
        style={{
          backgroundColor: "var(--surface)",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        <div className="container-site">
          {/* H2
              Breakdance: Heading H2, Archivo 700, color #1A2530
              margin-bottom 48px */}
          <h2
            id="dizalice-naslov"
            className="text-h2"
            style={{
              color: "var(--text-primary)",
              marginBottom: "var(--sp-8)",
            }}
          >
            Autodizalice
          </h2>

          {/* Grid — 1 kol (mob) → 2 kol (lg)
              Breakdance: Grid, gap 32px */}
          <ul
            className="dizalice-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "32px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {DIZALICE.map(item => (
              <li key={item.naziv}>
                <DizalicaKartica item={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SEKCIJA KAMIONI
          Breakdance: Section, bg #F0F2F5 (--bg), padding 80px 0
          H2 naslov, grid 1 → 2 → 3 kol
          ════════════════════════════════════════════════ */}
      <section
        aria-labelledby="kamioni-naslov"
        style={{
          backgroundColor: "var(--bg)",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        <div className="container-site">
          {/* H2 */}
          <h2
            id="kamioni-naslov"
            className="text-h2"
            style={{
              color: "var(--text-primary)",
              marginBottom: "var(--sp-8)",
            }}
          >
            Kamioni i specijalna vozila
          </h2>

          {/* Grid — 1 → 2 → 3 kol
              Breakdance: Grid, gap 28px */}
          <ul
            className="kamioni-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "28px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {KAMIONI.map(item => (
              <li key={item.naziv}>
                <KamionKartica item={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CERTIFIKATI / SIGURNOST
          Breakdance: Section, bg #263344 (--brand-dark), padding 64px 0
          H2 bijeli, grid 2×2 → 4 kol
          ════════════════════════════════════════════════ */}
      <section
        aria-labelledby="certifikati-naslov"
        style={{
          backgroundColor: "var(--brand-dark)",
          paddingTop: "64px",
          paddingBottom: "64px",
        }}
      >
        <div className="container-site">
          {/* H2
              Breakdance: Heading H2, Archivo 700, color #FFFFFF
              text-align center, margin-bottom 48px */}
          <h2
            id="certifikati-naslov"
            className="text-h2"
            style={{
              color: "#ffffff",
              textAlign: "center",
              marginBottom: "var(--sp-8)",
            }}
          >
            Sigurnost i certifikati
          </h2>

          {/* Grid 2×2 → 4 kol
              Breakdance: Grid, 2 kol (mob) → 4 kol (lg), gap 32px */}
          <ul
            className="certifikati-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "32px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {CERTIFIKATI.map(({ icon: Icon, naslov, opis }) => (
              <li
                key={naslov}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "var(--sp-3)",
                }}
              >
                {/* Ikona
                    Breakdance: Icon widget, size 28px, color #F08B1C (--brand-orange) */}
                <Icon
                  size={28}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  style={{ color: "var(--brand-orange)", flexShrink: 0 }}
                />

                {/* Naslov
                    Breakdance: Heading H4, Archivo 600, color #FFFFFF */}
                <p
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 600,
                    fontSize: "1rem",
                    color: "#ffffff",
                    margin: 0,
                    lineHeight: 1.25,
                  }}
                >
                  {naslov}
                </p>

                {/* Opis
                    Breakdance: Text, Inter 400, color #93AECC (--text-muted), 0.875rem */}
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "0.875rem",
                    color: "var(--text-muted)",
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {opis}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CTA SEKCIJA
          Breakdance: Section, bg #2B6DB2 (--brand-blue), padding 64px 0
          Sve centrirano
          ════════════════════════════════════════════════ */}
      <section
        aria-label="Zatražite ponudu za opremu"
        style={{
          backgroundColor: "var(--brand-blue)",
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
            Trebate specifičnu opremu?
          </h2>

          {/* Podnaslov
              Breakdance: Text, Inter 400, rgba(255,255,255,.75), 1.0625rem */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "1.0625rem",
              lineHeight: 1.6,
              color: "rgba(255,255,255,.75)",
              marginBottom: "var(--sp-8)",
            }}
          >
            Kontaktirajte nas — procijeniti ćemo što je optimalno za vaš projekt
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "12px",
            }}
          >
            {/* Pošalji upit — orange CSS hover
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

      {/* ── Globalni CSS za ovu stranicu ──────────────────────
          Breakdance: koristiti CSS vrijednosti iz komentara
      ─────────────────────────────────────────────────────── */}
      <style>{`
        /* Dizalice grid — 1 → 2 kol
           Breakdance: Grid, 2 kol od lg (1024px) */
        @media (min-width: 1024px) {
          .dizalice-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Kamioni grid — 1 → 2 → 3 kol
           Breakdance: Grid, 2 kol od md (640px), 3 kol od lg (1024px) */
        @media (min-width: 640px) {
          .kamioni-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .kamioni-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        /* Certifikati grid — 2×2 → 4 kol
           Breakdance: Grid, 4 kol od lg (1024px) */
        @media (min-width: 1024px) {
          .certifikati-grid {
            grid-template-columns: repeat(4, 1fr);
          }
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
        /* Full-width varijanta za dizalice kartice */
        .btn-orange--full {
          justify-content: center;
          width: 100%;
          box-sizing: border-box;
          text-align: center;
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

        /* Blue link — "Saznaj više →"
           Breakdance: Text link, color #2B6DB2, hover #1E5091 */
        .link-blue {
          color: var(--brand-blue);
          text-decoration: none;
          transition: color 200ms ease;
        }
        .link-blue:hover {
          color: var(--brand-blue-dark);
        }
      `}</style>
    </main>
  );
}
