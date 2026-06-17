"use client";

/*
  Kontakt — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Section, background: #263344 (--brand-dark), padding: 96px 0
  - Layout: 2 kolone (lg ≥1024px), gap 48px
  - Forma: ne zahtijeva backend — za produkciju spojiti na
    Formspree / EmailJS / Next.js API route
  ──────────────────────────────────────────────────────────────
*/

import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Info,
  Send,
} from "lucide-react";

/* ── Konstante ───────────────────────────────────────────── */
const WHATSAPP_URL  = "https://wa.me/38598953005";
const PHONE_NUMBER  = "tel:+38598953005";
const EMAIL         = "mailto:grbicdizalica@gmail.com";

/* ── Info blok komponenta ────────────────────────────────── */
/*
  Breakdance: Row widget, align-items flex-start, gap 16px
  Ikona: bg rgba(43,109,178,.3), padding 10px, border-radius 10px, Lucide 22px bijela
  Naslov: Inter 500, 0.75rem, --text-muted, uppercase, letter-spacing 0.08em
  Vrijednost: Inter 600, 1rem, bijela; na hover --brand-orange (klikabilni)
*/
function InfoBlok({
  icon: Icon,
  naslov,
  children,
}: {
  icon: typeof Phone;
  naslov: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
      {/* Ikona kontejner
          Breakdance: Icon wrapper, bg rgba(43,109,178,.3), padding 10px, border-radius 10px */}
      <div
        aria-hidden="true"
        style={{
          flexShrink: 0,
          width: "44px",
          height: "44px",
          backgroundColor: "rgba(43,109,178,.3)",
          borderRadius: "var(--r-base)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={22} strokeWidth={1.75} color="#ffffff" aria-hidden="true" />
      </div>

      {/* Tekst */}
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {/* Naslov
            Breakdance: Text, Inter 500, --text-muted, 0.75rem, uppercase, ls 0.08em */}
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 500,
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          {naslov}
        </span>
        {children}
      </div>
    </div>
  );
}

/* ── Input komponenta (dark tema) ────────────────────────── */
/*
  Breakdance: Input widget
  bg: rgba(255,255,255,.08), border: 1px solid rgba(255,255,255,.15)
  border-radius: 10px (--r-base), padding: 12px 16px
  color: #FFFFFF, placeholder: --text-muted (#93AECC)
  focus: border-color #2B6DB2 (--brand-blue), outline: none
*/
function DarkInput({
  id,
  label,
  type = "text",
  placeholder,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label
        htmlFor={id}
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 500,
          fontSize: "0.875rem",
          color: "rgba(255,255,255,.85)",
        }}
      >
        {label}
        {required && (
          <span aria-hidden="true" style={{ color: "var(--brand-orange)", marginLeft: "3px" }}>
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          padding: "12px 16px",
          backgroundColor: "rgba(255,255,255,.08)",
          border: `1px solid ${focused ? "var(--brand-blue)" : "rgba(255,255,255,.15)"}`,
          borderRadius: "var(--r-base)",
          color: "#ffffff",
          fontFamily: "var(--font-body)",
          fontWeight: 400,
          fontSize: "0.9375rem",
          outline: "none",
          transition: "border-color 200ms ease",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

/* ── Textarea komponenta (dark tema) ─────────────────────── */
function DarkTextarea({
  id,
  label,
  placeholder,
  rows = 4,
  required,
}: {
  id: string;
  label: string;
  placeholder: string;
  rows?: number;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label
        htmlFor={id}
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 500,
          fontSize: "0.875rem",
          color: "rgba(255,255,255,.85)",
        }}
      >
        {label}
        {required && (
          <span aria-hidden="true" style={{ color: "var(--brand-orange)", marginLeft: "3px" }}>
            *
          </span>
        )}
      </label>
      <textarea
        id={id}
        name={id}
        rows={rows}
        placeholder={placeholder}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          padding: "12px 16px",
          backgroundColor: "rgba(255,255,255,.08)",
          border: `1px solid ${focused ? "var(--brand-blue)" : "rgba(255,255,255,.15)"}`,
          borderRadius: "var(--r-base)",
          color: "#ffffff",
          fontFamily: "var(--font-body)",
          fontWeight: 400,
          fontSize: "0.9375rem",
          outline: "none",
          resize: "vertical",
          transition: "border-color 200ms ease",
          boxSizing: "border-box",
          lineHeight: 1.6,
        }}
      />
    </div>
  );
}

/* ── Kontakt sekcija ─────────────────────────────────────── */
export default function Kontakt() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    /* TODO: spojiti na Formspree / EmailJS / Next.js API route */
    setSubmitted(true);
  };

  return (
    /*
      Breakdance: Section widget
      background: #263344 (--brand-dark), padding: 96px 0
    */
    <section
      aria-labelledby="kontakt-naslov"
      style={{
        backgroundColor: "var(--brand-dark)",
        paddingTop: "var(--sp-12)",
        paddingBottom: "var(--sp-12)",
      }}
    >
      <div className="container-site">

        {/* ── Zaglavlje sekcije ────────────────────────────────
            Breakdance: Text blok, text-align center, max-width 560px, centered
        ─────────────────────────────────────────────────── */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "560px",
            marginInline: "auto",
            marginBottom: "var(--sp-10)",
          }}
        >
          <p
            className="text-caption"
            style={{ color: "var(--text-muted)", marginBottom: "var(--sp-3)" }}
          >
            Kontakt
          </p>

          <h2
            id="kontakt-naslov"
            className="text-h2"
            style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-4)" }}
          >
            Kontaktirajte nas
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "1.0625rem",
              lineHeight: 1.6,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            Pošaljite upit ili nas nazovite — odgovaramo u najkraćem roku
          </p>
        </div>

        {/* ── 2-kolonski layout ─────────────────────────────────
            Breakdance: Row widget, 2 kolone (lg), gap 48px
        ─────────────────────────────────────────────────── */}
        <div className="kontakt-grid">

          {/* ══════════════════════════════════════════════════
              LIJEVA KOLONA — kontakt info
              ════════════════════════════════════════════════ */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--sp-8)",
            }}
          >

            {/* ── Info blokovi ──────────────────────────────── */}

            {/* Telefon */}
            <InfoBlok icon={Phone} naslov="Telefon">
              <a
                href={PHONE_NUMBER}
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "1rem",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "color 200ms ease",
                }}
                onMouseEnter={e =>
                  (e.currentTarget.style.color = "var(--brand-orange)")
                }
                onMouseLeave={e => (e.currentTarget.style.color = "#ffffff")}
              >
                +385 98 953 0050
              </a>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 400,
                  fontSize: "0.8125rem",
                  color: "var(--text-muted)",
                }}
              >
                020 487 236 (fiksni)
              </span>
            </InfoBlok>

            {/* WhatsApp */}
            <InfoBlok icon={MessageCircle} naslov="WhatsApp">
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "1rem",
                    color: "#ffffff",
                    textDecoration: "none",
                    transition: "color 200ms ease",
                  }}
                  onMouseEnter={e =>
                    (e.currentTarget.style.color = "var(--brand-orange)")
                  }
                  onMouseLeave={e => (e.currentTarget.style.color = "#ffffff")}
                >
                  Pošaljite poruku
                </a>
                {/* "Brz odgovor" badge
                    Breakdance: Badge, bg --whatsapp, color #FFFFFF, pill, 11px */}
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "3px 10px",
                    backgroundColor: "var(--whatsapp)",
                    borderRadius: "var(--r-pill)",
                    color: "#ffffff",
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "0.6875rem",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  Brz odgovor
                </span>
              </div>
            </InfoBlok>

            {/* E-mail */}
            <InfoBlok icon={Mail} naslov="E-mail">
              <a
                href={EMAIL}
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "1rem",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "color 200ms ease",
                  wordBreak: "break-word",
                }}
                onMouseEnter={e =>
                  (e.currentTarget.style.color = "var(--brand-orange)")
                }
                onMouseLeave={e => (e.currentTarget.style.color = "#ffffff")}
              >
                grbicdizalica@gmail.com
              </a>
            </InfoBlok>

            {/* Adresa */}
            <InfoBlok icon={MapPin} naslov="Adresa">
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "1rem",
                  color: "#ffffff",
                  lineHeight: 1.5,
                }}
              >
                Međine 28, 20207 Mlini
              </span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 400,
                  fontSize: "0.875rem",
                  color: "var(--text-muted)",
                }}
              >
                Župa dubrovačka, Dubrovnik
              </span>
            </InfoBlok>

            {/* ── Radno vrijeme ─────────────────────────────────
                Breakdance: border-top rgba(255,255,255,.12), padding-top 24px, margin-top 8px
            ─────────────────────────────────────────────────── */}
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,.12)",
                paddingTop: "var(--sp-5)",
                display: "flex",
                alignItems: "flex-start",
                gap: "14px",
              }}
            >
              <Clock
                size={18}
                strokeWidth={1.75}
                color="var(--text-muted)"
                aria-hidden="true"
                style={{ flexShrink: 0, marginTop: "2px" }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "0.9rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.5,
                  }}
                >
                  Pon – Pet: 07:00 – 18:00
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "0.9rem",
                    color: "var(--text-muted)",
                  }}
                >
                  Sub: 08:00 – 14:00
                </span>
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              DESNA KOLONA — forma
              ════════════════════════════════════════════════ */}
          {/*
            Breakdance: Form widget + Card wrapper
            bg: rgba(255,255,255,.05), border: 1px solid rgba(255,255,255,.12)
            border-radius: 16px, padding: 32px
          */}
          <div
            style={{
              backgroundColor: "rgba(255,255,255,.05)",
              border: "1px solid rgba(255,255,255,.12)",
              borderRadius: "var(--r-lg)",
              padding: "var(--sp-6)",
            }}
          >
            {submitted ? (
              /* ── Uspješno slanje ─────────────────────────── */
              <div
                role="alert"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "var(--sp-4)",
                  minHeight: "320px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "var(--r-pill)",
                    backgroundColor: "rgba(31,169,113,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Send size={24} color="var(--success)" aria-hidden="true" />
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: "1.25rem",
                    color: "#ffffff",
                    margin: 0,
                  }}
                >
                  Upit poslan!
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    fontSize: "0.9375rem",
                    color: "var(--text-muted)",
                    margin: 0,
                    maxWidth: "300px",
                  }}
                >
                  Javit ćemo vam se u najkraćem roku. Za hitan upit, slobodno nazovite.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{
                    marginTop: "var(--sp-3)",
                    padding: "10px 24px",
                    backgroundColor: "transparent",
                    border: "1px solid rgba(255,255,255,.2)",
                    borderRadius: "var(--r-base)",
                    color: "rgba(255,255,255,.7)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    transition: "border-color 200ms ease",
                  }}
                >
                  Novi upit
                </button>
              </div>
            ) : (
              /* ── Forma ───────────────────────────────────── */
              <form
                onSubmit={handleSubmit}
                noValidate
                style={{ display: "flex", flexDirection: "column", gap: "var(--sp-5)" }}
              >
                {/* Ime i prezime */}
                <DarkInput
                  id="ime"
                  label="Ime i prezime"
                  placeholder="Vaše ime i prezime"
                  required
                />

                {/* Telefon */}
                <DarkInput
                  id="telefon"
                  label="Telefon"
                  type="tel"
                  placeholder="+385 __ ___ ____"
                  required
                />

                {/* Lokacija */}
                <DarkInput
                  id="lokacija"
                  label="Lokacija / adresa posla"
                  placeholder="npr. Dubrovnik — Stari grad, Cavtat, Mlini..."
                />

                {/* Opis posla */}
                <DarkTextarea
                  id="opis"
                  label="Opis posla"
                  placeholder="Opišite što trebate podići/prevesti, procijenjenu težinu i pristup lokaciji..."
                  rows={4}
                  required
                />

                {/* ── Napomena ─────────────────────────────────
                    Breakdance: Text widget, Info ikona + tekst
                    color: --text-muted, 0.8rem, bg rgba(43,109,178,.12)
                    border-radius: --r-sm, padding: 10px 14px
                ─────────────────────────────────────────────── */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    backgroundColor: "rgba(43,109,178,.15)",
                    border: "1px solid rgba(43,109,178,.25)",
                    borderRadius: "var(--r-sm)",
                    padding: "10px 14px",
                  }}
                >
                  <Info
                    size={16}
                    strokeWidth={2}
                    color="var(--text-muted)"
                    aria-hidden="true"
                    style={{ flexShrink: 0, marginTop: "1px" }}
                  />
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontWeight: 400,
                      fontSize: "0.8rem",
                      lineHeight: 1.6,
                      color: "var(--text-muted)",
                      margin: 0,
                    }}
                  >
                    Idealno priložite 1–2 fotografije lokacije — pošaljite ih na{" "}
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "rgba(255,255,255,.7)",
                        fontWeight: 500,
                        textDecoration: "underline",
                      }}
                    >
                      WhatsApp
                    </a>{" "}
                    uz ovu poruku.
                  </p>
                </div>

                {/* ── Submit gumb ──────────────────────────────
                    Breakdance: Button, bg #F08B1C, hover #D4770F, color #FFFFFF
                    full-width, padding 14px, border-radius 10px, Archivo 600, 1rem
                ─────────────────────────────────────────────── */}
                <button
                  type="submit"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "14px",
                    backgroundColor: "var(--brand-orange)",
                    borderRadius: "var(--r-base)",
                    color: "#ffffff",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 600,
                    fontSize: "1rem",
                    border: "none",
                    cursor: "pointer",
                    transition: "background 200ms ease, transform 150ms ease",
                    minHeight: "52px",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.backgroundColor = "var(--brand-orange-hover)";
                    el.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.backgroundColor = "var(--brand-orange)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  <Send size={17} strokeWidth={2} aria-hidden="true" />
                  Pošalji upit
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* ── Responsive CSS ──────────────────────────────────────
          Breakdance: Row responsive — 2 kolone od lg (1024px), gap 48px
      ─────────────────────────────────────────────────────── */}
      <style>{`
        .kontakt-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--sp-10);
        }
        @media (min-width: 1024px) {
          .kontakt-grid {
            grid-template-columns: 1fr 1.2fr;
            gap: 48px;
            align-items: start;
          }
        }

        /* Placeholder boja u dark inputima */
        #ime::placeholder,
        #telefon::placeholder,
        #lokacija::placeholder,
        #opis::placeholder {
          color: var(--text-muted);
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
