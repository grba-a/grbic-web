/*
  Stranica: /o-nama — GRBIĆ d.o.o.
  Server Component — metadata export + CSS hover klase (nema JS event handlera)
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Page Hero: Section, bg #263344 (--brand-dark), min-height 40vh
  - Priča: 2-kol layout (tekst + placeholder slika), timeline
  - Vrijednosti: 2×2 grid, kartice s ikonama
  - Tim: 3-kol grid, avatar placeholder + bio
  - Certifikati: bg --brand-dark, 2×2 → 4 kol
  - CTA: bg --brand-blue, 2 gumba
  ──────────────────────────────────────────────────────────────
*/

import type { Metadata } from "next";
// import Image from "next/image"; /* TODO: aktivirati kad stignu fotografije */
import {
  ShieldCheck,
  Clock,
  MapPin,
  Award,
  FileCheck,
  Shield,
  Wrench,
  Users,
  User,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "O nama — 18 Godina Iskustva, Bonitet A+",
  description:
    "Grbić d.o.o. — obiteljska tvrtka iz Mlini, Dubrovnik. 18 godina iskustva, bonitet A+ 2025., flota modernih dizalica do 100 tona.",
  alternates: { canonical: "https://dubrovnikdizalica.com/o-nama" },
};

const WHATSAPP_URL = "https://wa.me/38598953005";
const PHONE_NUMBER  = "tel:+38598953005";

/* ── Timeline stavke ─────────────────────────────────────── */
const TIMELINE = [
  { godina: "2007.", tekst: "Osnivanje tvrtke u Mlinima"         },
  { godina: "2010.", tekst: "Prva velika dizalica — Liebherr LTM" },
  { godina: "2015.", tekst: "Proširenje flote — kamion s kranom"  },
  { godina: "2020.", tekst: "500+ realiziranih projekata"         },
  { godina: "2025.", tekst: "Bonitet A+ — potvrda izvrsnosti"     },
];

/* ── Vrijednosti ─────────────────────────────────────────── */
const VRIJEDNOSTI: {
  icon: LucideIcon;
  naslov: string;
  tekst: string;
}[] = [
  {
    icon: ShieldCheck,
    naslov: "Sigurnost na prvom mjestu",
    tekst:
      "Svi tereti osigurani, certificirani operateri, redoviti servisi opreme. Nulta tolerancija na rizik.",
  },
  {
    icon: Clock,
    naslov: "Pouzdanost i točnost",
    tekst:
      "Dolazimo kada kažemo. Završavamo kada obećamo. 18 godina bez značajnih kašnjenja.",
  },
  {
    icon: MapPin,
    naslov: "Lokalno znanje",
    tekst:
      "Poznajemo Dubrovnik kao nitko drugi — od Starog grada do otoka i marina na rivijeri.",
  },
  {
    icon: Award,
    naslov: "Bonitet A+",
    tekst:
      "Financijska stabilnost i transparentnost poslovanja potvrđena neovisnom ocjenom A+ za 2025.",
  },
];

/* ── Tim ─────────────────────────────────────────────────── */
const TIM = [
  {
    ime: "Adolfo Grbić",
    pozicija: "Osnivač i direktor",
    opis: "18 godina u industriji. Svaki projekt osobno nadgleda.",
  },
  {
    ime: "Ivana Grbić",
    pozicija: "Član uprave",
    opis: "Koordinacija projekata i komunikacija s klijentima.",
  },
  {
    ime: "Operativni tim",
    pozicija: "Certificirani operateri",
    opis: "5 iskusnih stručnjaka s licencama za rad na visini.",
  },
];

/* ── Certifikati ─────────────────────────────────────────── */
const CERTIFIKATI: {
  icon: LucideIcon;
  naslov: string;
  opis: string;
}[] = [
  { icon: FileCheck, naslov: "Bonitet A+",          opis: "Fina, 2025."       },
  { icon: Shield,    naslov: "Osiguranje",           opis: "Svi tereti"        },
  { icon: Wrench,    naslov: "Servisirana flota",    opis: "Godišnji pregled"  },
  { icon: Users,     naslov: "Licencirani operateri",opis: "Sve kategorije"    },
];

/* ── Stranica ────────────────────────────────────────────── */
export default function ONamaPage() {
  return (
    <main>

      {/* ════════════════════════════════════════════════
          PAGE HERO — min-height 40vh
          Breakdance: Section, bg #263344 (--brand-dark)
          min-height 40vh, padding 64px 0
          ════════════════════════════════════════════════ */}
      <section
        aria-label="O nama — hero"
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
            O nama
          </span>

          {/* H1
              Breakdance: Heading H1, Archivo 700, color #FFFFFF */}
          <h1
            className="text-h1"
            style={{
              color: "var(--text-on-dark)",
              marginBottom: "var(--sp-4)",
              maxWidth: "700px",
            }}
          >
            18 godina pouzdanosti u srcu Dubrovnika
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
            Obiteljska tvrtka s bonitetom A+ i flotom modernih dizalica do 100 tona
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          PRIČA SEKCIJA — 2 kolone
          Breakdance: Section, bg #FFFFFF (--surface), padding 80px 0
          Grid: 1 kol (mob) → 2 kol (lg 1024px), gap 64px
          ════════════════════════════════════════════════ */}
      <section
        aria-labelledby="prica-naslov"
        style={{
          backgroundColor: "var(--surface)",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        <div className="container-site">
          <div className="prica-grid">

            {/* ── Lijeva kolona — tekst ──────────────────────
                Breakdance: Column, flex column, gap 24px
            ─────────────────────────────────────────────── */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--sp-5)",
              }}
            >
              {/* Chip
                  Breakdance: Text caption, color #2B6DB2, uppercase */}
              <p
                className="text-caption"
                style={{ color: "var(--brand-blue)", margin: 0 }}
              >
                Naša priča
              </p>

              {/* H2
                  Breakdance: Heading H2, Archivo 700, color #1A2530 */}
              <h2
                id="prica-naslov"
                className="text-h2"
                style={{ color: "var(--text-primary)", margin: 0 }}
              >
                Počeli smo s jednom dizalicom. Danas smo prvi izbor u Dubrovniku.
              </h2>

              {/* 3 paragrafa
                  Breakdance: Text, Inter 400, color #5A6878, 1rem, line-height 1.7 */}
              {[
                "Grbić d.o.o. osnovan je 2007. godine u Mlinima, Župa dubrovačka. Ono što je počelo kao mala obiteljska operacija s jednim vozilom, danas je preraslo u pouzdanog partnera za gradilišta, marine i privatne investitore diljem dubrovačke rivijere.",
                "Kroz 18 godina izgradili smo reputaciju na konkretnim rezultatima — svakim projektom koji smo izveli na vrijeme, sigurno i profesionalno. Naši klijenti nas preporučuju jer znaju da s nama nema iznenađenja.",
                "Dubrovnik je specifičan grad — uski prolazi, povijesna jezgra, otoci, marine. Poznajemo svaki kutak i znamo kako pristupiti zahtjevnim lokacijama koje drugi odbijaju. To je naša konkurentska prednost.",
              ].map((paragraf, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "1rem",
                    lineHeight: 1.7,
                    color: "var(--text-secondary)",
                    margin: 0,
                  }}
                >
                  {paragraf}
                </p>
              ))}

              {/* ── Timeline ────────────────────────────────
                  Breakdance: Custom list, border-left 2px #2B6DB2
                  padding-left 24px, gap 24px između stavki
                  Godina: Archivo 700, color #F08B1C
                  Tekst: Inter 400, color #5A6878
              ─────────────────────────────────────────── */}
              <ol
                aria-label="Kronologija tvrtke"
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  borderLeft: "2px solid var(--brand-blue)",
                  paddingLeft: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                  marginTop: "var(--sp-3)",
                }}
              >
                {TIMELINE.map(({ godina, tekst }) => (
                  <li
                    key={godina}
                    style={{ position: "relative" }}
                  >
                    {/* Točka na liniji
                        Breakdance: Circular dot, 8px, bg --brand-blue
                        position absolute, left -29px, top 5px */}
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: "-29px",
                        top: "5px",
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        backgroundColor: "var(--brand-blue)",
                        flexShrink: 0,
                      }}
                    />

                    <time
                      dateTime={godina.replace(".", "")}
                      style={{
                        display: "block",
                        fontFamily: "var(--font-heading)",
                        fontWeight: 700,
                        fontSize: "0.875rem",
                        color: "var(--brand-orange)",
                        marginBottom: "2px",
                      }}
                    >
                      {godina}
                    </time>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontWeight: 400,
                        fontSize: "0.9375rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.5,
                      }}
                    >
                      {tekst}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* ── Desna kolona — placeholder slika ──────────
                Breakdance: Image widget (zamijeni div kad stignu fotografije)
                aspect 3/4, border-radius 16px, bg rgba(38,51,68,.10)
                full height unutar grida
            ─────────────────────────────────────────────── */}
            <div
              role="img"
              aria-label="Tim GRBIĆ d.o.o. — fotografija dolazi"
              style={{
                position: "relative",
                aspectRatio: "3 / 4",
                backgroundColor: "rgba(38,51,68,.10)",
                borderRadius: "var(--r-lg)",
                border: "1px solid var(--border)",
                overflow: "hidden",
                backgroundImage:
                  "linear-gradient(135deg, rgba(43,109,178,.05) 0%, transparent 60%)," +
                  "linear-gradient(315deg, rgba(240,139,28,.04) 0%, transparent 60%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "var(--sp-3)",
                flexDirection: "column",
              }}
            >
              {/* TODO: zamijeniti s pravom fotografijom */}
              {/* <Image src="/images/o-nama/tim.jpg" fill
                    alt="Tim GRBIĆ d.o.o." style={{ objectFit: "cover" }} /> */}
              <span
                aria-hidden="true"
                style={{
                  color: "rgba(38,51,68,.22)",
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

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          VRIJEDNOSTI — "Zašto nas biraju"
          Breakdance: Section, bg #F0F2F5 (--bg), padding 80px 0
          H2 centrirano, grid 1 → 2 kol (md), gap 24px
          ════════════════════════════════════════════════ */}
      <section
        aria-labelledby="vrijednosti-naslov"
        style={{
          backgroundColor: "var(--bg)",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        <div className="container-site">
          {/* H2
              Breakdance: Heading H2, Archivo 700, color #1A2530, text-align center */}
          <h2
            id="vrijednosti-naslov"
            className="text-h2"
            style={{
              color: "var(--text-primary)",
              textAlign: "center",
              marginBottom: "var(--sp-8)",
            }}
          >
            Zašto nas biraju
          </h2>

          {/* Grid 2×2 — 1 kol (mob) → 2 kol (md 768px)
              Breakdance: Grid, gap 24px */}
          <ul
            className="vrijednosti-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {VRIJEDNOSTI.map(({ icon: Icon, naslov, tekst }) => (
              <li
                key={naslov}
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--r-lg)",
                  padding: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--sp-4)",
                }}
              >
                {/* Ikona
                    Breakdance: Icon widget, size 32px, color #2B6DB2 (--brand-blue) */}
                <Icon
                  size={32}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  style={{ color: "var(--brand-blue)", flexShrink: 0 }}
                />

                {/* H3
                    Breakdance: Heading H3, Archivo 600, color #1A2530 */}
                <h3 className="text-h3" style={{ color: "var(--text-primary)", margin: 0 }}>
                  {naslov}
                </h3>

                {/* Tekst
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
                  {tekst}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          TIM SEKCIJA
          Breakdance: Section, bg #FFFFFF (--surface), padding 80px 0
          H2 + podnaslov centrirano, grid 1 → 3 kol (md), gap 32px
          ════════════════════════════════════════════════ */}
      <section
        aria-labelledby="tim-naslov"
        style={{
          backgroundColor: "var(--surface)",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        <div className="container-site">
          {/* Zaglavlje — centrirano
              Breakdance: Text blok, text-align center, max-width 560px, margin auto */}
          <div
            style={{
              textAlign: "center",
              maxWidth: "560px",
              marginInline: "auto",
              marginBottom: "var(--sp-10)",
            }}
          >
            <h2
              id="tim-naslov"
              className="text-h2"
              style={{ color: "var(--text-primary)", marginBottom: "var(--sp-4)" }}
            >
              Naš tim
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                fontSize: "1.0625rem",
                lineHeight: 1.6,
                color: "var(--text-secondary)",
                margin: 0,
              }}
            >
              Iskusni profesionalci koji stoje iza svakog projekta
            </p>
          </div>

          {/* Grid — 1 kol (mob) → 3 kol (md 768px)
              Breakdance: Grid, gap 32px */}
          <ul
            className="tim-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "32px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {TIM.map(({ ime, pozicija, opis }) => (
              <li
                key={ime}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "var(--sp-4)",
                }}
              >
                {/* Placeholder avatar — krug 80px
                    Breakdance: Circle image widget, 80×80px, bg rgba(43,109,178,.20)
                    Zamijeni s <img src="/tim/ime.jpg" ... /> kad stignu fotografije */}
                <div
                  role="img"
                  aria-label={`Fotografija: ${ime} — dolazi`}
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(43,109,178,.20)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <User
                    size={36}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    style={{ color: "var(--brand-blue)" }}
                  />
                </div>

                {/* Ime
                    Breakdance: Heading H3, Archivo 600, color #1A2530 */}
                <h3 className="text-h3" style={{ color: "var(--text-primary)", margin: 0 }}>
                  {ime}
                </h3>

                {/* Pozicija
                    Breakdance: Text, Inter 500, color #F08B1C (--brand-orange), 0.875rem */}
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "var(--brand-orange)",
                    margin: "-8px 0 0",
                  }}
                >
                  {pozicija}
                </p>

                {/* Opis
                    Breakdance: Text, Inter 400, color #5A6878, 0.875rem, line-height 1.6 */}
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "0.875rem",
                    lineHeight: 1.6,
                    color: "var(--text-secondary)",
                    margin: 0,
                    maxWidth: "240px",
                  }}
                >
                  {opis}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          CERTIFIKATI POJAS
          Breakdance: Section, bg #263344 (--brand-dark), padding 64px 0
          H2 bijeli centrirano, grid 2×2 → 4 kol (lg)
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
              Breakdance: Heading H2, Archivo 700, color #FFFFFF, text-align center */}
          <h2
            id="certifikati-naslov"
            className="text-h2"
            style={{
              color: "#ffffff",
              textAlign: "center",
              marginBottom: "var(--sp-8)",
            }}
          >
            Certifikati i bonitet
          </h2>

          {/* Grid 2×2 → 4 kol
              Breakdance: Grid, 2 kol (mob) → 4 kol (lg 1024px), gap 32px */}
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
                  style={{ color: "var(--brand-orange)" }}
                />

                {/* Naslov
                    Breakdance: Heading, Archivo 600, color #FFFFFF, 1rem */}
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

      {/* ════════════════════════════════════════════════
          CTA SEKCIJA
          Breakdance: Section, bg #2B6DB2 (--brand-blue), padding 64px 0
          Sve centrirano
          ════════════════════════════════════════════════ */}
      <section
        aria-label="Kontakt CTA"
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
            Radimo zajedno?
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
            Kontaktirajte nas za besplatnu procjenu vašeg projekta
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

      {/* ── Globalni CSS za ovu stranicu ──────────────────────
          Breakdance: koristiti CSS vrijednosti iz komentara
      ─────────────────────────────────────────────────────── */}
      <style>{`
        /* Priča — 1 kol (mob) → 2 kol (lg 1024px), gap 64px
           Breakdance: Grid, 2 kol od lg (1024px) */
        .prica-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
          align-items: start;
        }
        @media (min-width: 1024px) {
          .prica-grid {
            grid-template-columns: 1fr 1fr;
            gap: 64px;
            align-items: start;
          }
        }

        /* Vrijednosti — 1 → 2 kol (md 768px)
           Breakdance: Grid, 2 kol od md (768px) */
        @media (min-width: 768px) {
          .vrijednosti-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Tim — 1 → 3 kol (md 768px)
           Breakdance: Grid, 3 kol od md (768px) */
        @media (min-width: 768px) {
          .tim-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        /* Certifikati — 2×2 → 4 kol (lg 1024px)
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
    </main>
  );
}
