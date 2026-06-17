/*
  Stranica: /usluge — GRBIĆ d.o.o.
  Server Component — metadata export + CSS hover (nema JS event handlera)
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Page Template s alternativnim sekcijama (--bg / --surface)
  - Svaka sekcija: 2 kol layout (mob: 1), padding 80px 0
  - Naizmjenično: tekst lijevo/slika desno (parne sekcije invertirane)
  ──────────────────────────────────────────────────────────────
*/

import type { Metadata } from "next";
// import Image from "next/image"; /* TODO: aktivirati kad stignu fotografije */
import {
  Truck,
  Anchor,
  Package,
  Building2,
  ArrowUp,
  Shield,
  CheckCircle,
  Phone,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Usluge — Najam Dizalice, Prijevoz Tereta, Dizanje Plovila",
  description:
    "Sve usluge Grbić d.o.o. — najam autodizalice do 100t, dizanje brodova i jedrilica, prijevoz teškog tereta, montaža konstrukcija. Dubrovnik i okolica.",
  alternates: { canonical: "https://dubrovnikdizalica.com/usluge" },
};

const WHATSAPP_URL = "https://wa.me/38598953005";
const PHONE_NUMBER = "tel:+38598953005";

/* ── Usluge podaci ───────────────────────────────────────── */
const USLUGE_SEKCIJE: {
  id: string;
  bg: string;
  icon: LucideIcon;
  h2: string;
  tekst: string;
  lista: string[];
  invertiran: boolean;
}[] = [
  {
    id: "najam-autodizalice",
    bg: "var(--bg)",
    icon: Truck,
    h2: "Najam autodizalice s operaterom",
    tekst:
      "Naša autodizalica Liebherr LTM nosivosti do 100 tona dostupna je za sve vrste projekata — od gradilišta do marina. Svaki zahvat izvodi iskusni certificirani operater.",
    lista: [
      "Nosivost do 100 tona",
      "Visina do 60 metara",
      "Doseg do 52 metra",
      "Rad na uskim i teškim lokacijama",
    ],
    invertiran: false,
  },
  {
    id: "dizanje-plovila",
    bg: "var(--surface)",
    icon: Anchor,
    h2: "Dizanje i prijevoz plovila",
    tekst:
      "Brodovi, jedrilice, jarboli — dizanje na i iz vode, transport do servisa ili marine. Precizno i sigurno, s punom pažnjom prema skupoj imovini.",
    lista: [
      "Jedrilice i motorni brodovi",
      "Jarboli i dijelovi opreme",
      "Transport do 26 tona",
      "Suradnja s marinama ACI i DR",
    ],
    invertiran: true,
  },
  {
    id: "prijevoz-teskog-tereta",
    bg: "var(--bg)",
    icon: Package,
    h2: "Prijevoz teškog i izvanrednog tereta",
    tekst:
      "Labudica, tegljač i kamion s kranom za transport strojeva, kontejnera i nestandardnih tereta na svim rutama, uz svu potrebnu dokumentaciju.",
    lista: [
      "Labudica do 60 tona",
      "Kamion s kranom do 26 tona",
      "Izvanredni prijevoz",
      "Cijela Hrvatska i regija",
    ],
    invertiran: false,
  },
  {
    id: "montaza",
    bg: "var(--surface)",
    icon: Building2,
    h2: "Montaža i demontaža konstrukcija",
    tekst:
      "Čelične i betonske hale, krovni elementi, stolarija, klima jedinice — montiramo brzo i precizno uz minimalan zastoj na gradilištu.",
    lista: [
      "Čelične i betonske hale",
      "Krovni elementi i konstrukcije",
      "Klima jedinice i oprema",
      "Stolarija i fasadni elementi",
    ],
    invertiran: true,
  },
  {
    id: "specijalni",
    bg: "var(--bg)",
    icon: ArrowUp,
    h2: "Specijalni zahvati i logistika",
    tekst:
      "Podizanje materijala na katove, uski dubrovački prolazi, košara za rad na visini, grajfer za rasuti teret — rješavamo nestandardne situacije.",
    lista: [
      "Košara za rad na visini",
      "Grajfer za rasuti teret",
      "Podizanje materijala na katove",
      "Uski prilazi i Stari grad",
    ],
    invertiran: false,
  },
  {
    id: "osiguranje",
    bg: "var(--surface)",
    icon: Shield,
    h2: "Potpuno osiguranje tereta",
    tekst:
      "Svaki teret koji podignemo ili prevezemo u potpunosti je osiguran. Radimo odgovorno — vaša imovina je zaštićena od prvog do posljednjeg trenutka.",
    lista: [
      "Potpuno pokriće od štete",
      "Certificirani operateri",
      "Bonitet A+ tvrtke",
      "18 godina bez incidenta",
    ],
    invertiran: true,
  },
];

/* ── Sekcija usluge ──────────────────────────────────────── */
function UslugaSekcija({
  id,
  bg,
  icon: Icon,
  h2,
  tekst,
  lista,
  invertiran,
}: (typeof USLUGE_SEKCIJE)[0]) {
  return (
    <section
      id={id}
      aria-labelledby={`usluga-${id}`}
      style={{ backgroundColor: bg, paddingTop: "80px", paddingBottom: "80px" }}
    >
      <div className="container-site">
        <div className={`usluga-row${invertiran ? " usluga-row--inv" : ""}`}>

          {/* ── Tekst ──────────────────────────────────────── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--sp-5)",
            }}
          >
            {/* Ikona kontejner
                Breakdance: Icon wrapper, 80×80px, bg --brand-blue-tint, border-radius 16px */}
            <div
              aria-hidden="true"
              style={{
                width: "80px",
                height: "80px",
                backgroundColor: "var(--brand-blue-tint)",
                borderRadius: "var(--r-lg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icon size={40} strokeWidth={1.5} color="var(--brand-blue)" aria-hidden="true" />
            </div>

            {/* H2
                Breakdance: Heading H2, Archivo 700, color #1A2530 */}
            <h2
              id={`usluga-${id}`}
              className="text-h2"
              style={{ color: "var(--text-primary)", margin: 0 }}
            >
              {h2}
            </h2>

            {/* Tekst
                Breakdance: Text, Inter 400, color #5A6878, 1rem, line-height 1.7 */}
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
              {tekst}
            </p>

            {/* Lista s CheckCircle ikonama
                Breakdance: List widget, gap 12px */}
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
              {lista.map(stavka => (
                <li
                  key={stavka}
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <CheckCircle
                    size={18}
                    strokeWidth={2}
                    color="var(--brand-blue)"
                    aria-hidden="true"
                    style={{ flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 500,
                      fontSize: "0.9375rem",
                      color: "var(--text-primary)",
                    }}
                  >
                    {stavka}
                  </span>
                </li>
              ))}
            </ul>

            {/* Gumb — CSS hover klasa
                Breakdance: Button, bg #F08B1C, hover #D4770F */}
            <div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Zatražite ponudu za: ${h2}`}
                className="btn-orange"
              >
                Zatražite ponudu
              </a>
            </div>
          </div>

          {/* ── Placeholder slika ────────────────────────────
              Breakdance: Image widget, aspect 4/3, border-radius 16px
              Zamijeni s <img src={`/usluge/${id}.jpg`} ... /> kad stignu fotografije
          ─────────────────────────────────────────────────── */}
          <div
            className={invertiran ? "usluga-slika--inv" : ""}
            role="img"
            aria-label={`Fotografija: ${h2} — dolazi`}
            style={{
              position: "relative",
              aspectRatio: "4 / 3",
              backgroundColor: "rgba(38,51,68,.10)",
              borderRadius: "var(--r-lg)",
              border: "1px solid var(--border)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "var(--sp-3)",
              backgroundImage:
                "linear-gradient(135deg, rgba(43,109,178,.05) 0%, transparent 60%)," +
                "linear-gradient(315deg, rgba(240,139,28,.04) 0%, transparent 60%)",
            }}
          >
            {/* TODO: zamijeniti s pravom fotografijom */}
            {/* <Image src={`/images/usluge/${id}.jpg`} fill
                  alt={h2} style={{ objectFit: "cover" }} /> */}
            <Icon
              size={52}
              strokeWidth={1}
              aria-hidden="true"
              style={{ color: "rgba(43,109,178,.18)" }}
            />
            <span
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.75rem",
                color: "rgba(38,51,68,.22)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              fotografija dolazi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Stranica ────────────────────────────────────────────── */
export default function UslugePage() {
  return (
    <main>
      {/* ══════════════════════════════════════════════════
          PAGE HERO — manja verzija, min-height 40vh
          Breakdance: Section, bg #263344, min-height 40vh
          ════════════════════════════════════════════════ */}
      <section
        aria-label="Usluge — hero"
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
              Breakdance: Badge, rgba(255,255,255,.1) bg, border rgba(255,255,255,.2) */}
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
            Usluge
          </span>

          {/* H1
              Breakdance: Heading H1, Archivo 700, color #FFFFFF */}
          <h1
            className="text-h1"
            style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-4)", maxWidth: "700px" }}
          >
            Sve što možemo učiniti za vas
          </h1>

          {/* Podnaslov */}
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
            Najam dizalice, prijevoz tereta, dizanje plovila i još mnogo više
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          6 SEKCIJA USLUGA
          ════════════════════════════════════════════════ */}
      {USLUGE_SEKCIJE.map(usluga => (
        <UslugaSekcija key={usluga.id} {...usluga} />
      ))}

      {/* ══════════════════════════════════════════════════
          CTA SEKCIJA
          Breakdance: Section, bg #2B6DB2 (--brand-blue), padding 64px 0
          ════════════════════════════════════════════════ */}
      <section
        aria-label="Zatražite ponudu"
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
          <h2
            className="text-h2"
            style={{ color: "#ffffff", marginBottom: "var(--sp-4)" }}
          >
            Trebate ponudu?
          </h2>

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
            Javite nam se — odgovaramo brzo
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "12px",
            }}
          >
            {/* Pošalji upit — orange CSS hover */}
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

            {/* Pozovite nas — ghost bijeli CSS hover */}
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
          Breakdance: koristiti iste vrijednosti kao u komentarima
      ─────────────────────────────────────────────────────── */}
      <style>{`
        /* Sekcija grid layout */
        .usluga-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
          align-items: center;
        }
        @media (min-width: 1024px) {
          .usluga-row {
            grid-template-columns: 1fr 1fr;
            gap: 64px;
          }
          /* Invertiran: slika ide lijevo (order -1) */
          .usluga-row--inv .usluga-slika--inv {
            order: -1;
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

        /* Ghost bijeli gumb (na tamnoj podlozi)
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
    </main>
  );
}
