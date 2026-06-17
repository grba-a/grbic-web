"use client";

/*
  Stranica: /kontakt — GRBIĆ d.o.o.
  Client Component — forma stanje, FAQ accordion
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Page Hero: Section, bg #263344, min-height 35vh
  - Forma: bg #FFFFFF, border #D8DCE3, border-radius 16px, padding 40px
  - Info blokovi: bg #FFFFFF, border, --r-base, padding 20px
  - Placeholder mapa: zamijeni div s Google Maps embed
  - WhatsApp CTA: bg rgba(37,211,102,.10), border-top 3px #25D366
  - FAQ accordion: max-width 640px, centered
  ──────────────────────────────────────────────────────────────
*/

import { useState, useRef, useEffect } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Info,
  Plus,
  Minus,
} from "lucide-react";

const WHATSAPP_URL  = "https://wa.me/385989530050";
const PHONE_NUMBER  = "tel:+38598953005";
const FIXED_NUMBER  = "tel:020487236";
const EMAIL_ADDRESS = "mailto:grbicdizalica@gmail.com";

/* ── Radno vrijeme ───────────────────────────────────────── */
const RADNO_VRIJEME = [
  { dan: "Pon – Pet", sati: "07:00 – 18:00" },
  { dan: "Subota",    sati: "08:00 – 14:00" },
  { dan: "Nedjelja",  sati: "Po dogovoru"   },
];

/* ── Mini FAQ podaci ─────────────────────────────────────── */
const FAQ_MINI = [
  {
    id: 1,
    pitanje: "Kako poslati upit?",
    odgovor:
      "Ispunite formu na ovoj stranici ili pošaljite WhatsApp poruku s opisom i fotografijom lokacije. Odgovaramo u roku 24h, obično puno brže.",
  },
  {
    id: 2,
    pitanje: "Koliko košta dolazak na teren?",
    odgovor:
      "Dolazak na teren za procjenu je besplatan u dubrovačkom području. Kontaktirajte nas za preciznu ponudu prema vašim potrebama.",
  },
  {
    id: 3,
    pitanje: "Radite li vikendom?",
    odgovor:
      "Subotom radimo od 08:00 do 14:00. Nedjeljom po prethodnom dogovoru za hitne slučajeve.",
  },
];

/* ══════════════════════════════════════════════════════════
   Mini FAQ accordion stavka
   ══════════════════════════════════════════════════════════ */
/*
  Breakdance: Accordion Item
  Header: flex, justify-between, padding 20px 0, cursor pointer
  Tijelo: max-height 0 → sadržaj, transition 300ms ease
  Separator: border-bottom 1px solid #D8DCE3
*/
function FAQMiniStavka({
  stavka,
  otvoren,
  onToggle,
  isLast,
}: {
  stavka: (typeof FAQ_MINI)[0];
  otvoren: boolean;
  onToggle: () => void;
  isLast: boolean;
}) {
  const tijeloRef = useRef<HTMLDivElement>(null);
  const [visina, setVisina] = useState(0);

  useEffect(() => {
    if (tijeloRef.current) setVisina(tijeloRef.current.scrollHeight);
  }, []);

  return (
    <li
      style={{
        borderBottom: isLast ? "none" : "1px solid var(--border)",
      }}
    >
      <button
        onClick={onToggle}
        aria-expanded={otvoren}
        aria-controls={`faq-mini-${stavka.id}`}
        className="faq-mini-btn"
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          padding: "20px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "1rem",
            color: "var(--text-primary)",
            lineHeight: 1.3,
          }}
        >
          {stavka.pitanje}
        </span>
        {otvoren
          ? <Minus size={18} strokeWidth={2} aria-hidden="true" style={{ color: "var(--brand-blue)", flexShrink: 0 }} />
          : <Plus  size={18} strokeWidth={2} aria-hidden="true" style={{ color: "var(--brand-blue)", flexShrink: 0 }} />
        }
      </button>

      <div
        id={`faq-mini-${stavka.id}`}
        role="region"
        ref={tijeloRef}
        style={{
          maxHeight: otvoren ? `${visina}px` : "0px",
          overflow: "hidden",
          transition: "max-height 300ms ease",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 400,
            fontSize: "0.9375rem",
            lineHeight: 1.65,
            color: "var(--text-secondary)",
            paddingBottom: "20px",
            margin: 0,
          }}
        >
          {stavka.odgovor}
        </p>
      </div>
    </li>
  );
}

/* ══════════════════════════════════════════════════════════
   STRANICA
   ══════════════════════════════════════════════════════════ */
export default function KontaktPage() {
  /* Forma stanje */
  const [forma, setForma] = useState({
    ime: "",
    telefon: "",
    email: "",
    lokacija: "",
    usluga: "",
    opis: "",
  });
  const [poslan, setPoslan] = useState(false);

  function onFormaSubmit(e: React.FormEvent) {
    e.preventDefault();
    /* TODO: integrirati server action ili API rutu */
    setPoslan(true);
  }

  /* FAQ stanje */
  const [otvorenFaq, setOtvorenFaq] = useState<number | null>(null);

  return (
    <main>

      {/* ════════════════════════════════════════════════
          PAGE HERO — min-height 35vh
          Breakdance: Section, bg #263344 (--brand-dark)
          min-height 35vh, padding 64px 0
          ════════════════════════════════════════════════ */}
      <section
        aria-label="Kontakt — hero"
        style={{
          backgroundColor: "var(--brand-dark)",
          minHeight: "35vh",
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
          {/* Chip */}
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
            Kontakt
          </span>

          {/* H1 */}
          <h1
            className="text-h1"
            style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-4)", maxWidth: "600px" }}
          >
            Javite nam se
          </h1>

          {/* Podnaslov */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "1.125rem",
              lineHeight: 1.6,
              color: "var(--text-muted)",
              maxWidth: "520px",
              margin: 0,
            }}
          >
            Odgovaramo brzo — idealno pošaljite opis i fotografiju lokacije
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          GLAVNI SADRŽAJ — forma + info
          Breakdance: Section, bg #F0F2F5 (--bg), padding 80px 0
          Grid: 1 kol (mob) → 2 kol (lg 1024px), gap 48px
          ════════════════════════════════════════════════ */}
      <section
        aria-label="Kontakt forma i informacije"
        style={{
          backgroundColor: "var(--bg)",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        <div className="container-site">
          <div className="kontakt-grid">

            {/* ══ LIJEVA KOLONA — FORMA ══════════════════════
                Breakdance: Column + Form widget
            ════════════════════════════════════════════════ */}
            <div>
              {/* H2
                  Breakdance: Heading H2, Archivo 700, color #1A2530 */}
              <h2
                className="text-h2"
                style={{ color: "var(--text-primary)", marginBottom: "var(--sp-5)" }}
              >
                Pošaljite upit
              </h2>

              {/* Forma kartica
                  Breakdance: Container, bg #FFFFFF, border 1px solid #D8DCE3
                  border-radius 16px, padding 40px */}
              <div
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--r-lg)",
                  padding: "40px",
                }}
              >
                {poslan ? (
                  /* Uspješno slanje
                     Breakdance: Success state, text-align center, padding 40px 0 */
                  <div style={{ textAlign: "center", padding: "40px 0" }}>
                    <div
                      aria-hidden="true"
                      style={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "50%",
                        backgroundColor: "rgba(31,169,113,.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginInline: "auto",
                        marginBottom: "var(--sp-4)",
                      }}
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <h3 className="text-h3" style={{ color: "var(--text-primary)", marginBottom: "var(--sp-3)" }}>
                      Upit poslan!
                    </h3>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9375rem", color: "var(--text-secondary)", margin: 0 }}>
                      Javit ćemo vam se u najkraćem roku, najkasnije unutar 24 sata.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={onFormaSubmit}
                    noValidate
                    style={{ display: "flex", flexDirection: "column", gap: "20px" }}
                  >
                    {/* ── Ime i prezime ────────────────────── */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="ime" className="forma-label">
                        Ime i prezime <span aria-hidden="true" style={{ color: "var(--brand-orange)" }}>*</span>
                      </label>
                      <input
                        id="ime"
                        type="text"
                        required
                        autoComplete="name"
                        value={forma.ime}
                        onChange={e => setForma(f => ({ ...f, ime: e.target.value }))}
                        placeholder="Npr. Marko Marković"
                        className="forma-input"
                      />
                    </div>

                    {/* ── Telefon ──────────────────────────── */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="telefon" className="forma-label">
                        Telefon <span aria-hidden="true" style={{ color: "var(--brand-orange)" }}>*</span>
                      </label>
                      <input
                        id="telefon"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={forma.telefon}
                        onChange={e => setForma(f => ({ ...f, telefon: e.target.value }))}
                        placeholder="+385 98 ..."
                        className="forma-input"
                      />
                    </div>

                    {/* ── E-mail ───────────────────────────── */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="email" className="forma-label">
                        E-mail
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={forma.email}
                        onChange={e => setForma(f => ({ ...f, email: e.target.value }))}
                        placeholder="vasa@email.com"
                        className="forma-input"
                      />
                    </div>

                    {/* ── Lokacija ─────────────────────────── */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="lokacija" className="forma-label">
                        Lokacija / adresa posla <span aria-hidden="true" style={{ color: "var(--brand-orange)" }}>*</span>
                      </label>
                      <input
                        id="lokacija"
                        type="text"
                        required
                        value={forma.lokacija}
                        onChange={e => setForma(f => ({ ...f, lokacija: e.target.value }))}
                        placeholder="Npr. Cavtat, Dubrovnik, Korčula..."
                        className="forma-input"
                      />
                    </div>

                    {/* ── Vrsta usluge ─────────────────────── */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="usluga" className="forma-label">
                        Vrsta usluge
                      </label>
                      <select
                        id="usluga"
                        value={forma.usluga}
                        onChange={e => setForma(f => ({ ...f, usluga: e.target.value }))}
                        className="forma-input forma-select"
                      >
                        <option value="">Odaberite uslugu...</option>
                        <option value="najam-autodizalice">Najam autodizalice</option>
                        <option value="dizanje-plovila">Dizanje plovila</option>
                        <option value="prijevoz-teškog-tereta">Prijevoz teškog tereta</option>
                        <option value="montaža-demontaža">Montaža i demontaža</option>
                        <option value="specijalni-zahvat">Specijalni zahvat</option>
                        <option value="ostalo">Ostalo</option>
                      </select>
                    </div>

                    {/* ── Opis posla ───────────────────────── */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="opis" className="forma-label">
                        Opis posla <span aria-hidden="true" style={{ color: "var(--brand-orange)" }}>*</span>
                      </label>
                      <textarea
                        id="opis"
                        required
                        rows={5}
                        value={forma.opis}
                        onChange={e => setForma(f => ({ ...f, opis: e.target.value }))}
                        placeholder="Opišite što trebate — vrstu tereta, visinu, pristup, željeni termin..."
                        className="forma-input"
                        style={{ resize: "vertical", minHeight: "120px" }}
                      />
                    </div>

                    {/* ── Napomena WhatsApp ─────────────────────
                        Breakdance: Info box, bg #EBF3FF (--brand-blue-tint)
                        border 1px solid rgba(43,109,178,.30), --r-base
                        padding 12px 16px, flex row, gap 10px
                    ────────────────────────────────────────── */}
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start",
                        backgroundColor: "var(--brand-blue-tint)",
                        border: "1px solid rgba(43,109,178,.30)",
                        borderRadius: "var(--r-base)",
                        padding: "12px 16px",
                        marginTop: "-4px",
                      }}
                    >
                      <Info
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        style={{ color: "var(--brand-blue)", flexShrink: 0, marginTop: "2px" }}
                      />
                      <p
                        style={{
                          fontFamily: "var(--font-body)",
                          fontWeight: 400,
                          fontSize: "0.875rem",
                          color: "var(--brand-blue)",
                          margin: 0,
                          lineHeight: 1.55,
                        }}
                      >
                        Za brži odgovor priložite 1–2 fotografije lokacije direktno na WhatsApp:{" "}
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--brand-blue)", fontWeight: 600, textDecoration: "underline" }}
                        >
                          +385 98 953 0050
                        </a>
                      </p>
                    </div>

                    {/* ── Submit gumb ──────────────────────────
                        Breakdance: Button, bg #F08B1C, hover #D4770F
                        width 100%, padding 14px, Archivo 600, --r-base
                    ─────────────────────────────────────────── */}
                    <button
                      type="submit"
                      className="btn-orange btn-orange--full"
                      style={{ marginTop: "4px" }}
                    >
                      Pošalji upit →
                    </button>

                    {/* ── Napomena ispod gumba ─────────────── */}
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontWeight: 400,
                        fontSize: "0.8rem",
                        color: "var(--text-secondary)",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      * Obavezna polja · Odgovaramo u roku 24h
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* ══ DESNA KOLONA — INFO + MAPA ════════════════
                Breakdance: Column, flex column, gap 16px
            ════════════════════════════════════════════════ */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

              {/* H2 */}
              <h2
                className="text-h2"
                style={{ color: "var(--text-primary)", marginBottom: "var(--sp-3)" }}
              >
                Kontakt informacije
              </h2>

              {/* ── Info blok 1 — Mobitel ──────────────────
                  Breakdance: Card, bg #FFFFFF, border #D8DCE3
                  --r-base, padding 20px, flex row, gap 16px
              ─────────────────────────────────────────── */}
              <div className="info-blok">
                <div
                  className="info-ikona-wrap"
                  style={{ backgroundColor: "var(--brand-blue-tint)" }}
                >
                  <Phone size={20} strokeWidth={2} aria-hidden="true" style={{ color: "var(--brand-blue)" }} />
                </div>
                <div>
                  <p className="info-label">MOBITEL</p>
                  <p className="info-vrijednost">+385 98 953 0050</p>
                  <a href={PHONE_NUMBER} className="info-link info-link--blue">
                    Pozovi odmah →
                  </a>
                </div>
              </div>

              {/* ── Info blok 2 — WhatsApp ─────────────────
                  Ikona: bg rgba(37,211,102,.10), color #25D366
              ─────────────────────────────────────────── */}
              <div className="info-blok">
                <div
                  className="info-ikona-wrap"
                  style={{ backgroundColor: "rgba(37,211,102,.10)" }}
                >
                  <MessageCircle size={20} strokeWidth={2} aria-hidden="true" style={{ color: "var(--whatsapp)" }} />
                </div>
                <div>
                  <p className="info-label">WHATSAPP</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <p className="info-vrijednost" style={{ margin: 0 }}>+385 98 953 0050</p>
                    {/* Badge "Brz odgovor"
                        Breakdance: Badge, bg rgba(37,211,102,.10), color #25D366, pill */}
                    <span
                      style={{
                        backgroundColor: "rgba(37,211,102,.10)",
                        color: "var(--whatsapp)",
                        fontFamily: "var(--font-body)",
                        fontWeight: 600,
                        fontSize: "0.72rem",
                        letterSpacing: "0.04em",
                        padding: "3px 10px",
                        borderRadius: "var(--r-pill)",
                      }}
                    >
                      Brz odgovor
                    </span>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="info-link"
                    style={{ color: "var(--whatsapp)" }}
                  >
                    Pošalji poruku →
                  </a>
                </div>
              </div>

              {/* ── Info blok 3 — Fiksni ──────────────────── */}
              <div className="info-blok">
                <div
                  className="info-ikona-wrap"
                  style={{ backgroundColor: "var(--brand-blue-tint)" }}
                >
                  <Phone size={20} strokeWidth={2} aria-hidden="true" style={{ color: "var(--brand-blue)" }} />
                </div>
                <div>
                  <p className="info-label">FIKSNI</p>
                  <p className="info-vrijednost">020 487 236</p>
                  <a href={FIXED_NUMBER} className="info-link info-link--blue">
                    Pozovi →
                  </a>
                </div>
              </div>

              {/* ── Info blok 4 — E-mail ──────────────────── */}
              <div className="info-blok">
                <div
                  className="info-ikona-wrap"
                  style={{ backgroundColor: "var(--brand-blue-tint)" }}
                >
                  <Mail size={20} strokeWidth={2} aria-hidden="true" style={{ color: "var(--brand-blue)" }} />
                </div>
                <div>
                  <p className="info-label">E-MAIL</p>
                  <p className="info-vrijednost" style={{ fontSize: "1rem" }}>
                    grbicdizalica@gmail.com
                  </p>
                  <a href={EMAIL_ADDRESS} className="info-link info-link--blue">
                    Pošalji e-mail →
                  </a>
                </div>
              </div>

              {/* ── Adresa blok ──────────────────────────────
                  Breakdance: Card, bg #FFFFFF, border #D8DCE3
                  --r-base, padding 20px, flex row, gap 14px
              ─────────────────────────────────────────── */}
              <div
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--r-base)",
                  padding: "20px",
                  display: "flex",
                  gap: "14px",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "var(--r-base)",
                    backgroundColor: "var(--brand-orange-tint)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={20} strokeWidth={2} aria-hidden="true" style={{ color: "var(--brand-orange)" }} />
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 600,
                      fontSize: "1rem",
                      color: "var(--text-primary)",
                      margin: "0 0 4px",
                    }}
                  >
                    Lokacija
                  </h3>
                  <p style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: "0.9375rem", color: "var(--text-primary)", margin: "0 0 2px" }}>
                    Međine 28, 20207 Mlini
                  </p>
                  <p style={{ fontFamily: "var(--font-body)", fontWeight: 400, fontSize: "0.875rem", color: "var(--text-secondary)", margin: "0 0 6px" }}>
                    Župa dubrovačka, Dubrovnik
                  </p>
                  <p style={{ fontFamily: "var(--font-body)", fontWeight: 400, fontSize: "0.875rem", color: "var(--text-secondary)", margin: 0 }}>
                    OIB: 80625347300
                  </p>
                </div>
              </div>

              {/* ── Placeholder mapa ─────────────────────────
                  Breakdance: zamijeni s Google Maps embed kada dodajemo
                  <iframe src="https://maps.google.com/..." .../>
                  width 100%, height 200px, border-radius 16px
              ─────────────────────────────────────────── */}
              <div
                role="img"
                aria-label="Karta lokacije — Mlini, Dubrovnik"
                style={{
                  width: "100%",
                  height: "200px",
                  backgroundColor: "rgba(38,51,68,.10)",
                  borderRadius: "var(--r-lg)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <MapPin size={32} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--brand-blue)" }} />
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                  }}
                >
                  Mlini, Dubrovnik
                </span>
              </div>

              {/* ── Radno vrijeme ────────────────────────────
                  Breakdance: Card, bg #263344 (--brand-dark), --r-base, padding 20px
              ─────────────────────────────────────────── */}
              <div
                style={{
                  backgroundColor: "var(--brand-dark)",
                  borderRadius: "var(--r-base)",
                  padding: "20px",
                }}
              >
                {/* Zaglavlje
                    Breakdance: flex row, gap 8px, align center */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <Clock size={18} strokeWidth={2} aria-hidden="true" style={{ color: "var(--brand-orange)" }} />
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      color: "#ffffff",
                    }}
                  >
                    Radno vrijeme
                  </span>
                </div>

                {/* Grid 2 kolone
                    Breakdance: Grid 2 kol, gap 0, border-bottom po redu */}
                <dl style={{ margin: 0, padding: 0 }}>
                  {RADNO_VRIJEME.map(({ dan, sati }, i) => (
                    <div
                      key={dan}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "8px 0",
                        borderBottom: i < RADNO_VRIJEME.length - 1 ? "1px solid rgba(255,255,255,.08)" : "none",
                      }}
                    >
                      <dt style={{ fontFamily: "var(--font-body)", fontWeight: 400, fontSize: "0.875rem", color: "#ffffff" }}>
                        {dan}
                      </dt>
                      <dd style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: "0.875rem", color: "var(--text-muted)", margin: 0 }}>
                        {sati}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          WHATSAPP CTA POJAS
          Breakdance: Section, bg rgba(37,211,102,.10)
          border-top 3px solid #25D366, padding 48px 0
          text-align center
          ════════════════════════════════════════════════ */}
      <section
        aria-label="WhatsApp kontakt"
        style={{
          backgroundColor: "rgba(37,211,102,.10)",
          borderTop: "3px solid var(--whatsapp)",
          paddingTop: "48px",
          paddingBottom: "48px",
        }}
      >
        <div
          className="container-site"
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--sp-4)",
          }}
        >
          {/* Ikona
              Breakdance: Icon widget, size 40px, color #25D366 */}
          <MessageCircle size={40} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--whatsapp)" }} />

          {/* H2
              Breakdance: Heading H2, Archivo 700, color #1A2530 */}
          <h2
            className="text-h2"
            style={{ color: "var(--text-primary)", margin: 0, maxWidth: "480px" }}
          >
            Najbrži način — WhatsApp
          </h2>

          {/* Tekst */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "1.0625rem",
              lineHeight: 1.6,
              color: "var(--text-secondary)",
              maxWidth: "440px",
              margin: 0,
            }}
          >
            Pošaljite poruku s opisom i fotografijom — odgovaramo u najkraćem roku
          </p>

          {/* Gumb
              Breakdance: Button, bg #25D366 (--whatsapp), hover rgba(37,211,102,.85)
              color #FFFFFF, padding 14px 32px, --r-base, Archivo 600 */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
            Otvori WhatsApp →
          </a>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FAQ MINI SEKCIJA
          Breakdance: Section, bg #FFFFFF (--surface), padding 64px 0
          H2 centrirano, accordion max-width 640px centrirano
          ════════════════════════════════════════════════ */}
      <section
        aria-labelledby="faq-mini-naslov"
        style={{
          backgroundColor: "var(--surface)",
          paddingTop: "64px",
          paddingBottom: "64px",
        }}
      >
        <div className="container-site">
          {/* H2
              Breakdance: Heading H2, Archivo 700, text-align center */}
          <h2
            id="faq-mini-naslov"
            className="text-h2"
            style={{
              color: "var(--text-primary)",
              textAlign: "center",
              marginBottom: "var(--sp-8)",
            }}
          >
            Brza pitanja
          </h2>

          {/* Accordion
              Breakdance: Accordion widget, max-width 640px, centered */}
          <div
            style={{
              maxWidth: "640px",
              marginInline: "auto",
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--r-lg)",
              padding: "0 24px",
            }}
          >
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {FAQ_MINI.map((stavka, i) => (
                <FAQMiniStavka
                  key={stavka.id}
                  stavka={stavka}
                  otvoren={otvorenFaq === stavka.id}
                  onToggle={() =>
                    setOtvorenFaq(prev => (prev === stavka.id ? null : stavka.id))
                  }
                  isLast={i === FAQ_MINI.length - 1}
                />
              ))}
            </ul>
          </div>

          {/* Link na puna pitanja
              Breakdance: Text link, color #2B6DB2, Inter 500, 0.9375rem */}
          <div style={{ textAlign: "center", marginTop: "var(--sp-6)" }}>
            <a
              href="/#faq"
              className="link-blue"
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.9375rem",
              }}
            >
              Pogledajte sva pitanja →
            </a>
          </div>
        </div>
      </section>

      {/* ── Globalni CSS za ovu stranicu ──────────────────────
          Breakdance: koristiti CSS vrijednosti iz komentara
      ─────────────────────────────────────────────────────── */}
      <style>{`
        /* Kontakt grid — 1 kol (mob) → 2 kol (lg 1024px)
           Breakdance: Grid, gap 48px, 2 kol od lg */
        .kontakt-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
          align-items: start;
        }
        @media (min-width: 1024px) {
          .kontakt-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* Forma — label
           Breakdance: Label, Inter 500, color #1A2530, 0.875rem */
        .forma-label {
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 0.875rem;
          color: var(--text-primary);
        }

        /* Forma — input / select / textarea
           Breakdance: Input widget
           bg #FFFFFF, border 1px solid #D8DCE3, border-radius 10px
           padding 12px 16px, color #1A2530, font Inter 400 1rem */
        .forma-input {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 16px;
          background-color: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-base);
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 400;
          color: var(--text-primary);
          outline: none;
          transition: border-color 200ms ease;
          appearance: none;
        }
        .forma-input::placeholder {
          color: var(--text-secondary);
        }
        .forma-input:focus {
          border-color: var(--brand-blue);
        }
        .forma-select {
          /* select arrow */
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%235A6878' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          padding-right: 40px;
          cursor: pointer;
        }

        /* Info blok — kartica
           Breakdance: Card, bg #FFFFFF, border 1px solid #D8DCE3
           --r-base (10px), padding 20px, flex row, gap 16px */
        .info-blok {
          background-color: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-base);
          padding: 20px;
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        /* Info blok — ikona wrapper
           Breakdance: Icon wrapper, 40×40px, --r-base, flex center */
        .info-ikona-wrap {
          width: 40px;
          height: 40px;
          border-radius: var(--r-base);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* Info blok — label (caption)
           Breakdance: Text caption, uppercase, Inter 600, 0.7rem, color #5A6878 */
        .info-label {
          font-family: var(--font-body);
          font-weight: 600;
          font-size: 0.7rem;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: var(--text-secondary);
          margin: 0 0 4px;
        }

        /* Info blok — vrijednost
           Breakdance: Heading, Archivo 600, color #1A2530, 1.125rem */
        .info-vrijednost {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.125rem;
          color: var(--text-primary);
          margin: 0 0 6px;
        }

        /* Info blok — link
           Breakdance: Text link, Inter 500, 0.875rem */
        .info-link {
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 0.875rem;
          text-decoration: none;
          transition: opacity 200ms ease;
        }
        .info-link:hover { opacity: 0.75; }
        .info-link--blue { color: var(--brand-blue); }

        /* Orange gumb
           Breakdance: Button, bg #F08B1C, hover #D4770F, color #FFFFFF
           padding 14px, border-radius 10px, Archivo 600, 1rem */
        .btn-orange {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 28px;
          background-color: var(--brand-orange);
          border-radius: var(--r-base);
          color: #ffffff;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          border: 2px solid transparent;
          transition: background 200ms ease, transform 150ms ease;
          cursor: pointer;
        }
        .btn-orange:hover {
          background-color: var(--brand-orange-hover);
          transform: translateY(-2px);
        }
        .btn-orange--full {
          justify-content: center;
          width: 100%;
          box-sizing: border-box;
          text-align: center;
        }

        /* WhatsApp gumb
           Breakdance: Button, bg #25D366, hover opacity .85
           color #FFFFFF, padding 14px 32px, --r-base, Archivo 600 */
        .btn-whatsapp {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 32px;
          background-color: var(--whatsapp);
          border-radius: var(--r-base);
          color: #ffffff;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          border: none;
          transition: opacity 200ms ease, transform 150ms ease;
          cursor: pointer;
        }
        .btn-whatsapp:hover {
          opacity: 0.85;
          transform: translateY(-2px);
        }

        /* Blue link */
        .link-blue {
          color: var(--brand-blue);
          text-decoration: none;
          transition: color 200ms ease;
        }
        .link-blue:hover { color: var(--brand-blue-dark); }

        /* FAQ mini — gumb hover
           Breakdance: Accordion header hover, bg rgba(43,109,178,.05) */
        .faq-mini-btn:hover {
          background-color: rgba(43,109,178,.03);
        }
        .faq-mini-btn:focus-visible {
          outline: 2px solid var(--brand-blue);
          outline-offset: 2px;
          border-radius: var(--r-sm);
        }
      `}</style>
    </main>
  );
}
